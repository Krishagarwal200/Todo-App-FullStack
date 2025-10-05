const WelcomeMessage = () => {
  return (
    <div className="text-center py-12">
      <div className="max-w-md mx-auto">
        <div className="text-6xl mb-4">🎉</div>
        <p className="text-2xl font-light text-gray-600 mb-2">
          No tasks yet!
        </p>
        <p className="text-lg text-gray-500">
          Add your first task above to get started.
        </p>
      </div>
    </div>
  );
};

export default WelcomeMessage;