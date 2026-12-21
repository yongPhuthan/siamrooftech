import LoadingSpinner from '@/app/components/ui/LoadingSpinner';

export default function ServicesLoading() {
  return (
    <div data-site-theme className="grid min-h-screen place-items-center bg-site-surface">
      <LoadingSpinner />
    </div>
  );
}
