"use server";
import { PrismaClient } from '@prisma/client';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const prisma = new PrismaClient();

export async function loginAction(prevState: any, formData: FormData) {
  const username = formData.get('username') as string;
  const password = formData.get('password') as string;

  if (!username || !password) {
    return { error: 'Username and password are required' };
  }

  const user = await prisma.user.findUnique({
    where: { username }
  });

  if (!user || user.password_hash !== password) {
    return { error: 'Invalid username or password' };
  }

  // Set a mock cookie for prototype
  const cookieStore = await cookies();
  cookieStore.set('likha_session', user.id);
  cookieStore.set('likha_role', user.role);

  redirect('/dashboard');
}
