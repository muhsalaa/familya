import { Link } from "react-router";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-blue-600 mb-8">Familya</h1>
        <p className="text-gray-600 mb-8">Family Management Made Simple</p>
        <Link
          to="/auth/login"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Login
        </Link>
      </div>
    </div>
  );
}
