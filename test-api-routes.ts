// Test to verify API route exports
import { readFileSync } from 'fs';
import { join } from 'path';

console.log('Testing API route exports...');

const filePath = join(process.cwd(), './app/(features)/todos/api/route.ts');
const content = readFileSync(filePath, 'utf8');

// Check if all required HTTP methods are exported
const methods = ['GET', 'POST', 'PUT', 'DELETE'];
let allMethodsPresent = true;

methods.forEach(method => {
  if (content.includes(`export async function ${method}`)) {
    console.log(`✓ ${method} method is exported`);
  } else {
    console.log(`✗ ${method} method is missing`);
    allMethodsPresent = false;
  }
});

if (allMethodsPresent) {
  console.log('✅ All HTTP methods are properly exported');
} else {
  console.log('❌ Some HTTP methods are missing');
  process.exit(1);
}

// Check for required imports
const requiredImports = [
  'import { NextRequest, NextResponse }',
  'import { connectToDatabase }',
  'import { ObjectId }'
];

let allImportsPresent = true;
requiredImports.forEach(imp => {
  if (content.includes(imp)) {
    console.log(`✓ ${imp.split(' ')[1]} is imported`);
  } else {
    console.log(`✗ ${imp.split(' ')[1]} is missing`);
    allImportsPresent = false;
  }
});

if (allImportsPresent) {
  console.log('✅ All required imports are present');
} else {
  console.log('❌ Some imports are missing');
  process.exit(1);
}

console.log('\n🎉 API route structure test completed!');