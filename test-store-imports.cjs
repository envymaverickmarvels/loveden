// Simple test to verify stores can be imported without syntax errors
try {
  console.log('Testing store imports...');

  // Test importing the stores
  const authStore = require('./store/auth-store.ts').default || require('./store/auth-store.ts');
  const todoStore = require('./store/todo-store.ts').default || require('./store/todo-store.ts');
  const uiStore = require('./store/ui-store.ts').default || require('./store/ui-store.ts');
  const wsStore = require('./store/websocket-store.ts').default || require('./store/websocket-store.ts');

  console.log('✓ All stores imported successfully');

  // Test that they have the expected properties
  if (typeof authStore === 'function') {
    console.log('✓ authStore is a function');
  } else {
    console.log('ℹ authStore is:', typeof authStore);
  }

  if (typeof todoStore === 'function') {
    console.log('✓ todoStore is a function');
  } else {
    console.log('ℹ todoStore is:', typeof todoStore);
  }

  console.log('\n🎉 Store import test completed!');
} catch (error) {
  console.error('❌ Error importing stores:', error.message);
  process.exit(1);
}