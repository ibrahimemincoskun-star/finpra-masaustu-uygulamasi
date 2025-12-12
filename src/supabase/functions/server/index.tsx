import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { createClient } from "npm:@supabase/supabase-js@2";

const app = new Hono();

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-eff5cae8/health", (c) => {
  return c.json({ status: "ok" });
});

// ============================================
// AUTHENTICATION ROUTES
// ============================================

// Register new user
app.post("/make-server-eff5cae8/auth/signup", async (c) => {
  try {
    const { email, password, name } = await c.req.json();
    
    if (!email || !password) {
      return c.json({ error: 'Email and password are required' }, 400);
    }

    // Create user with Supabase Auth
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.log(`Signup error: ${error.message}`);
      return c.json({ error: error.message }, 400);
    }

    console.log(`User created successfully: ${data.user?.id}`);
    return c.json({ 
      user: data.user,
      message: 'User created successfully' 
    });
  } catch (error) {
    console.log(`Signup exception: ${error}`);
    return c.json({ error: 'Internal server error during signup' }, 500);
  }
});

// Login user
app.post("/make-server-eff5cae8/auth/login", async (c) => {
  try {
    const { email, password } = await c.req.json();
    
    if (!email || !password) {
      return c.json({ error: 'Email and password are required' }, 400);
    }

    // Note: This endpoint is for demonstration. In production, login should happen on the client side
    // using supabase.auth.signInWithPassword()
    return c.json({ 
      message: 'Please use client-side authentication with Supabase',
      email 
    });
  } catch (error) {
    console.log(`Login exception: ${error}`);
    return c.json({ error: 'Internal server error during login' }, 500);
  }
});

// ============================================
// ACCOUNTS ROUTES
// ============================================

// Get user accounts
app.get("/make-server-eff5cae8/accounts", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized - No token provided' }, 401);
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    if (authError || !user?.id) {
      console.log(`Auth error while getting accounts: ${authError?.message}`);
      return c.json({ error: 'Unauthorized - Invalid token' }, 401);
    }

    // Get accounts from KV store
    const accountsKey = `user:${user.id}:accounts`;
    const accounts = await kv.get(accountsKey);

    return c.json({ accounts: accounts || [] });
  } catch (error) {
    console.log(`Error fetching accounts: ${error}`);
    return c.json({ error: 'Internal server error while fetching accounts' }, 500);
  }
});

// Save user accounts
app.post("/make-server-eff5cae8/accounts", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized - No token provided' }, 401);
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    if (authError || !user?.id) {
      console.log(`Auth error while saving accounts: ${authError?.message}`);
      return c.json({ error: 'Unauthorized - Invalid token' }, 401);
    }

    const { accounts } = await c.req.json();
    
    // Save accounts to KV store
    const accountsKey = `user:${user.id}:accounts`;
    await kv.set(accountsKey, accounts);

    console.log(`Accounts saved successfully for user: ${user.id}`);
    return c.json({ message: 'Accounts saved successfully', accounts });
  } catch (error) {
    console.log(`Error saving accounts: ${error}`);
    return c.json({ error: 'Internal server error while saving accounts' }, 500);
  }
});

// ============================================
// TRANSACTIONS ROUTES
// ============================================

// Get user transactions
app.get("/make-server-eff5cae8/transactions", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized - No token provided' }, 401);
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    if (authError || !user?.id) {
      console.log(`Auth error while getting transactions: ${authError?.message}`);
      return c.json({ error: 'Unauthorized - Invalid token' }, 401);
    }

    // Get transactions from KV store
    const transactionsKey = `user:${user.id}:transactions`;
    const transactions = await kv.get(transactionsKey);

    return c.json({ transactions: transactions || [] });
  } catch (error) {
    console.log(`Error fetching transactions: ${error}`);
    return c.json({ error: 'Internal server error while fetching transactions' }, 500);
  }
});

// Add new transaction
app.post("/make-server-eff5cae8/transactions", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized - No token provided' }, 401);
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    if (authError || !user?.id) {
      console.log(`Auth error while adding transaction: ${authError?.message}`);
      return c.json({ error: 'Unauthorized - Invalid token' }, 401);
    }

    const transaction = await c.req.json();
    
    // Get existing transactions
    const transactionsKey = `user:${user.id}:transactions`;
    const transactions = await kv.get(transactionsKey) || [];
    
    // Add new transaction
    transactions.push(transaction);
    
    // Save back to KV store
    await kv.set(transactionsKey, transactions);

    console.log(`Transaction added successfully for user: ${user.id}`);
    return c.json({ message: 'Transaction added successfully', transaction });
  } catch (error) {
    console.log(`Error adding transaction: ${error}`);
    return c.json({ error: 'Internal server error while adding transaction' }, 500);
  }
});

// ============================================
// SETTINGS ROUTES
// ============================================

// Get user settings
app.get("/make-server-eff5cae8/settings", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized - No token provided' }, 401);
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    if (authError || !user?.id) {
      console.log(`Auth error while getting settings: ${authError?.message}`);
      return c.json({ error: 'Unauthorized - Invalid token' }, 401);
    }

    // Get settings from KV store
    const settingsKey = `user:${user.id}:settings`;
    const settings = await kv.get(settingsKey);

    return c.json({ settings: settings || {} });
  } catch (error) {
    console.log(`Error fetching settings: ${error}`);
    return c.json({ error: 'Internal server error while fetching settings' }, 500);
  }
});

// Update user settings
app.put("/make-server-eff5cae8/settings", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized - No token provided' }, 401);
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    if (authError || !user?.id) {
      console.log(`Auth error while updating settings: ${authError?.message}`);
      return c.json({ error: 'Unauthorized - Invalid token' }, 401);
    }

    const settings = await c.req.json();
    
    // Save settings to KV store
    const settingsKey = `user:${user.id}:settings`;
    await kv.set(settingsKey, settings);

    console.log(`Settings updated successfully for user: ${user.id}`);
    return c.json({ message: 'Settings updated successfully', settings });
  } catch (error) {
    console.log(`Error updating settings: ${error}`);
    return c.json({ error: 'Internal server error while updating settings' }, 500);
  }
});

// ============================================
// GOALS ROUTES
// ============================================

// Get user goals
app.get("/make-server-eff5cae8/goals", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized - No token provided' }, 401);
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    if (authError || !user?.id) {
      console.log(`Auth error while getting goals: ${authError?.message}`);
      return c.json({ error: 'Unauthorized - Invalid token' }, 401);
    }

    // Get goals from KV store
    const goalsKey = `user:${user.id}:goals`;
    const goals = await kv.get(goalsKey);

    return c.json({ goals: goals || [] });
  } catch (error) {
    console.log(`Error fetching goals: ${error}`);
    return c.json({ error: 'Internal server error while fetching goals' }, 500);
  }
});

// Save user goals
app.post("/make-server-eff5cae8/goals", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized - No token provided' }, 401);
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    if (authError || !user?.id) {
      console.log(`Auth error while saving goals: ${authError?.message}`);
      return c.json({ error: 'Unauthorized - Invalid token' }, 401);
    }

    const { goals } = await c.req.json();
    
    // Save goals to KV store
    const goalsKey = `user:${user.id}:goals`;
    await kv.set(goalsKey, goals);

    console.log(`Goals saved successfully for user: ${user.id}`);
    return c.json({ message: 'Goals saved successfully', goals });
  } catch (error) {
    console.log(`Error saving goals: ${error}`);
    return c.json({ error: 'Internal server error while saving goals' }, 500);
  }
});

Deno.serve(app.fetch);