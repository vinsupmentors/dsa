import { PageWrapper } from '../components/layout/PageWrapper';

export function ProblemsPage() {
  return (
    <PageWrapper>
      <div className="text-center py-20 space-y-4">
        <div className="text-6xl mb-4">🚧</div>
        <h1 className="text-3xl font-bold text-white">Problems Section</h1>
        <p className="text-slate-400 max-w-md mx-auto">
          The coding challenges section is coming soon. You'll be able to solve problems directly in the browser with Monaco Editor and instant feedback via Judge0.
        </p>
      </div>
    </PageWrapper>
  );
}
