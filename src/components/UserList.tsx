import { Button, ErrorMessage, Loading } from '@/components/ui'
import { useUsers } from '@/services/api'
import type { User } from '@/types/api'

interface UserCardProps {
  user: User
  onViewPosts: (userId: number) => void
}

function UserCard({ user, onViewPosts }: UserCardProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
          <p className="text-sm text-gray-600">@{user.username}</p>
          <div className="mt-2 space-y-1">
            <p className="text-sm text-gray-600">
              <span className="font-medium">Email:</span> {user.email}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-medium">Phone:</span> {user.phone}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-medium">Website:</span>{' '}
              <a
                href={`https://${user.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800"
              >
                {user.website}
              </a>
            </p>
          </div>
          <div className="mt-3">
            <h4 className="text-sm font-medium text-gray-900">Company</h4>
            <p className="text-sm text-gray-600">{user.company.name}</p>
            <p className="text-xs text-gray-500">{user.company.catchPhrase}</p>
          </div>
        </div>
      </div>
      <div className="mt-4 flex justify-end">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewPosts(user.id)}
        >
          View Posts
        </Button>
      </div>
    </div>
  )
}

export function UserList() {
  const { data: response, isLoading, error, refetch } = useUsers()

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <Loading message="Loading users..." />
      </div>
    )
  }

  if (error) {
    return (
      <div className="py-8">
        <ErrorMessage
          error={error as Error}
          onRetry={() => refetch()}
          className="mx-auto max-w-md"
        />
      </div>
    )
  }

  const users = response?.data || []

  if (users.length === 0) {
    return (
      <div className="py-8 text-center">
        <p className="text-gray-600">No users found.</p>
        <Button onClick={() => refetch()} className="mt-4">
          Refresh
        </Button>
      </div>
    )
  }

  const handleViewPosts = (userId: number) => {
    // This would typically navigate to a posts page or open a modal
    console.log(`View posts for user ${userId}`)
    // For demo purposes, just log to console
    alert(`Would show posts for user ${userId}`)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Users</h2>
        <Button onClick={() => refetch()}>Refresh</Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {users.map(user => (
          <UserCard key={user.id} user={user} onViewPosts={handleViewPosts} />
        ))}
      </div>
    </div>
  )
}
