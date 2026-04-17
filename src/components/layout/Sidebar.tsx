'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/cn';
import {
  HomeIcon,
  QueueListIcon,
  BuildingOfficeIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  ClipboardDocumentCheckIcon,
  ChartBarIcon,
  ShieldExclamationIcon,
  ChatBubbleBottomCenterTextIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';

const navigation = [
  { name: 'Dashboard', href: '/backoffice/dashboard', icon: HomeIcon },
  { name: 'Work Queues', href: '/backoffice/work-queues', icon: QueueListIcon },
  { name: 'Employers', href: '/backoffice/employers', icon: BuildingOfficeIcon },
  { name: 'Documents', href: '/backoffice/documents', icon: DocumentTextIcon },
  { name: 'Verification', href: '/backoffice/verification', icon: CheckCircleIcon },
  { name: 'Approvals', href: '/backoffice/approvals', icon: ClipboardDocumentCheckIcon },
  { name: 'Reports', href: '/backoffice/reports', icon: ChartBarIcon },
  { name: 'Fraud & Risk', href: '/backoffice/fraud', icon: ShieldExclamationIcon },
  { name: 'Communications', href: '/backoffice/communications', icon: ChatBubbleBottomCenterTextIcon },
  { name: 'User Management', href: '/backoffice/users', icon: UserGroupIcon },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-full w-64 flex-col border-r border-gray-200 bg-white">
      <nav className="flex-1 space-y-1 px-2 py-4">
        {navigation.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-secondary text-white'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              )}
            >
              <item.icon
                className={cn(
                  'mr-3 h-5 w-5 flex-shrink-0',
                  isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-500'
                )}
              />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Version Info */}
      <div className="border-t border-gray-200 px-4 py-3">
        <p className="text-xs text-gray-500">Version 1.0.0</p>
      </div>
    </div>
  );
}
