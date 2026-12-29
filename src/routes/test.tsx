import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/test')({
  component: TestPage,
})

function TestPage() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">테스트 화면</h1>
      <Link to="/" className="text-blue-500 underline">
        홈으로
      </Link>
    </div>
  )
}
