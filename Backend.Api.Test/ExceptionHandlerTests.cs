namespace Backend.Api.Test;

[NonParallelizable]
public class ExceptionHandlerTests
{
    [Test]
    public void UnhandledException_LogsTheFailure()
    {
        var error = new InvalidOperationException("Startup failed");
        var args = new UnhandledExceptionEventArgs(error, true);

        var output = CaptureOutput(() => ExceptionHandlers.LogUnhandledException(this, args));

        Assert.That(output, Does.Contain("Unhandled exception:").And.Contain(error.Message));
    }

    [Test]
    public void UnobservedTaskException_LogsAndObservesTheFailure()
    {
        var error = new AggregateException(new InvalidOperationException("Background task failed"));
        var args = new UnobservedTaskExceptionEventArgs(error);

        var output = CaptureOutput(() => ExceptionHandlers.LogUnobservedTaskException(null, args));

        Assert.That(output, Does.Contain("Unobserved task exception:").And.Contain("Background task failed"));
        Assert.That(args.Observed, Is.True);
    }

    private static string CaptureOutput(Action action)
    {
        var original = Console.Out;
        using var writer = new StringWriter();
        try
        {
            Console.SetOut(writer);
            action();
            return writer.ToString();
        }
        finally
        {
            Console.SetOut(original);
        }
    }
}
