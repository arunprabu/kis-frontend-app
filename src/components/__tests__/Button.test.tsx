import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from '@/components/ui/Button'
import { createMockUser, renderWithProviders } from '@/test/utils'

describe('Button Component', () => {
  it('renders button with text', () => {
    renderWithProviders(<Button>Click me</Button>)
    expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument()
  })

  it('handles click events', async () => {
    const user = userEvent.setup()
    const handleClick = jest.fn()

    renderWithProviders(<Button onClick={handleClick}>Click me</Button>)

    await user.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('shows loading state', () => {
    renderWithProviders(<Button loading>Loading</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('applies variant styles', () => {
    const { rerender } = renderWithProviders(
      <Button variant="primary">Primary</Button>
    )
    expect(screen.getByRole('button')).toHaveClass('bg-blue-600')

    rerender(<Button variant="secondary">Secondary</Button>)
    expect(screen.getByRole('button')).toHaveClass('bg-gray-600')
  })
})

describe('Mock Data Factories', () => {
  it('creates mock user with defaults', () => {
    const user = createMockUser()
    expect(user).toHaveProperty('id', 1)
    expect(user).toHaveProperty('name', 'John Doe')
    expect(user).toHaveProperty('email', 'john@example.com')
  })

  it('creates mock user with overrides', () => {
    const user = createMockUser({ name: 'Jane Doe', id: 2 })
    expect(user).toHaveProperty('id', 2)
    expect(user).toHaveProperty('name', 'Jane Doe')
    expect(user).toHaveProperty('email', 'john@example.com') // default value
  })
})
