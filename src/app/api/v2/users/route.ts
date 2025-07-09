import { NextRequest, NextResponse } from 'next/server';
import { User, CreateUserRequest, Gender, Status } from '@/types/user';

// In-memory storage for users
const users: User[] = [
  {
    id: "1752027230606",
    name: 'Rusman',
    email: 'rusmanplatd@gmail.com',
    gender: Gender.MALE,
    status: Status.ACTIVE
  },
];

const HARDCODED_TOKEN = 'e3015e9bbb65a10329c370b8c4367342a37891a8060c0cfd63449ff81fca8a25';

function validateAuth(request: NextRequest): boolean {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return false;
  }
  
  const token = authHeader.substring(7);
  return token === HARDCODED_TOKEN;
}

// GET /api/v2/users
export async function GET(request: NextRequest) {
  if (!validateAuth(request)) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }

  return NextResponse.json({
    success: true,
    data: users
  });
}

// POST /api/v2/users
export async function POST(request: NextRequest) {
  if (!validateAuth(request)) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }

  try {
    const body: CreateUserRequest = await request.json();
    
    // Basic validation
    if (!body.name || !body.email || !body.gender || !body.status) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingUser = users.find(user => user.email === body.email);
    if (existingUser) {
      return NextResponse.json(
        { error: 'Email already exists' },
        { status: 409 }
      );
    }

    // Create new user
    const newUser: User = {
      id: Date.now().toString(),
      name: body.name,
      email: body.email,
      gender: body.gender,
      status: body.status
    };

    users.push(newUser);

    return NextResponse.json({
      success: true,
      data: newUser
    }, { status: 201 });

  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON' },
      { status: 400 }
    );
  }
} 