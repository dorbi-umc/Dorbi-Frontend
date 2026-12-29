import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Dorbi</h1>
      <Link to="/test" className="text-blue-500 underline">
        테스트 화면으로
      </Link>
    </div>
  )
}
