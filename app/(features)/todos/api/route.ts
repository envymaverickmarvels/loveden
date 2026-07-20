import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/connect';
import { ObjectId } from 'mongodb';

// GET /api/todos - Get all todos with filtering and pagination
// GET /api/todos/[id] - Get a single todo
export async function GET(request: NextRequest, { params }: { params: { id?: string } } = { params: {} }) {
  try {
    const { db } = await connectToDatabase();
    const { searchParams } = new URL(request.url);

    // Check if we're getting a specific todo by ID
    if (params.id) {
      const { id } = params;

      // Validate ID
      if (!ObjectId.isValid(id)) {
        return NextResponse.json(
          { error: 'Invalid todo ID' },
          { status: 400 }
        );
      }

      const todo = await db.collection('todos').findOne({ _id: new ObjectId(id) });

      if (!todo) {
        return NextResponse.json(
          { error: 'Todo not found' },
          { status: 404 }
        );
      }

      return NextResponse.json(todo);
    }

    // Otherwise, get all todos with filtering and pagination
    // Pagination
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    // Filtering
    const status = searchParams.get('status');
    const priority = searchParams.get('priority');
    const search = searchParams.get('search');
    const tags = searchParams.getAll('tags');

    let filter: any = {};
    if (status && status !== 'all') filter.status = status;
    if (priority && priority !== 'all') filter.priority = priority;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    if (tags.length > 0) filter.tags = { $in: tags };

    // Get total count for pagination
    const total = await db.collection('todos').countDocuments(filter);

    // Get todos
    const todos = await db.collection('todos')
      .find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .toArray();

    return NextResponse.json({
      todos,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching todos:', error);
    return NextResponse.json(
      { error: 'Failed to fetch todos' },
      { status: 500 }
    );
  }
}

// POST /api/todos - Create a new todo
export async function POST(request: NextRequest) {
  try {
    const { db } = await connectToDatabase();
    const todoData = await request.json();

    // Validate required fields
    if (!todoData.title) {
      return NextResponse.json(
        { error: 'Title is required' },
        { status: 400 }
      );
    }

    // Create todo document
    const todo = {
      ...todoData,
      _id: new ObjectId(),
      createdAt: new Date(),
      updatedAt: new Date(),
      // In a real app, you'd get the user ID from auth
      userId: todoData.userId || 'anonymous'
    };

    const result = await db.collection('todos').insertOne(todo);
    todo._id = result.insertedId;

    return NextResponse.json(todo, { status: 201 });
  } catch (error) {
    console.error('Error creating todo:', error);
    return NextResponse.json(
      { error: 'Failed to create todo' },
      { status: 500 }
    );
  }
}

// PUT /api/todos/[id] - Update a todo
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { db } = await connectToDatabase();
    const { id } = params;
    const updateData = await request.json();

    // Validate ID
    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: 'Invalid todo ID' },
        { status: 400 }
      );
    }

    // Prepare update data
    const update = {
      ...updateData,
      updatedAt: new Date()
    };

    // Remove _id from update data if present
    delete update._id;

    const result = await db.collection('todos').updateOne(
      { _id: new ObjectId(id) },
      { $set: update }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: 'Todo not found' },
        { status: 404 }
      );
    }

    const updatedTodo = await db.collection('todos').findOne({ _id: new ObjectId(id) });
    return NextResponse.json(updatedTodo);
  } catch (error) {
    console.error('Error updating todo:', error);
    return NextResponse.json(
      { error: 'Failed to update todo' },
      { status: 500 }
    );
  }
}

// DELETE /api/todos/[id] - Delete a todo
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { db } = await connectToDatabase();
    const { id } = params;

    // Validate ID
    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: 'Invalid todo ID' },
        { status: 400 }
      );
    }

    const result = await db.collection('todos').deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'Todo not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting todo:', error);
    return NextResponse.json(
      { error: 'Failed to delete todo' },
      { status: 500 }
    );
  }
}