import { Link } from 'react-router-dom';
export default function NotFound() {
    return (
        <div className="py-20 text-center">
            <p className="text-5xl font-bold text-brand-700">404</p>
            <h1 className="mt-3 text-2xl font-bold">We couldn’t find that page</h1>
            <Link to="/" className="btn-primary mt-6">Back to home</Link>
        </div>
    );
}