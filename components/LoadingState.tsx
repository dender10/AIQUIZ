export default function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
      <p className="mt-4 text-gray-600 font-medium">Scanning token transfers...</p>
      <p className="mt-2 text-sm text-gray-500">This may take a moment</p>
    </div>
  );
}
