import { redirect } from 'next/navigation';

const ADMIN_BASE_PATH = process.env.NEXT_PUBLIC_ADMIN_PATH;

export default function AdminRootPage() {
  const target = ADMIN_BASE_PATH ? `/${ADMIN_BASE_PATH}/dashboard` : '/';
  redirect(target);
}
