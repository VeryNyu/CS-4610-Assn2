#!/usr/bin/env bash

set -e

echo "🚀 Setting up project..."

# 1. Install dependencies
echo "📦 Installing npm dependencies..."
npm install

# 2. Start Supabase
echo "🐳 Starting Supabase..."
SUPABASE_OUTPUT=$(npx supabase start)

echo "✅ Supabase started."

# 3. Extract credentials
echo "🔎 Extracting credentials..."

SUPABASE_URL=$(echo "$SUPABASE_OUTPUT" | grep "Project URL" | awk -F '│' '{print $3}' | xargs)
SUPABASE_ANON_KEY=$(echo "$SUPABASE_OUTPUT" | grep "Secret" | awk -F '│' '{print $3}' | xargs)

if [ -z "$SUPABASE_URL" ] || [ -z "$SUPABASE_ANON_KEY" ]; then
  echo "❌ Failed to extract Supabase credentials."
  exit 1
fi

# 4. Write .env.local
echo "📝 Writing .env.local..."

cat > .env.local <<EOF
NEXT_PUBLIC_SUPABASE_URL=$SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=$SUPABASE_ANON_KEY
EOF

echo "✅ .env.local created."

# 5. Reset DB (runs migrations)
echo "🗄 Resetting database..."
npx supabase db reset

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Run: npm run dev"
echo "2. Visit: http://localhost:3000"
echo ""