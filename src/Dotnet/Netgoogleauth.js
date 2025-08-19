import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Netgoogleauth() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-2">
        <h1 className="h4 fw-bold text-primary">
          Google Authentication in .NET Core API
        </h1>
        <p className="text-muted small">
          Step-by-step guide to implement Google OAuth authentication using .NET
          Core API and React frontend.
        </p>
      </header>

      {/* Install Packages Section */}
      <Section title="Install Required Packages" color="text-info">
        <CodeBlock>
          Install-Package Microsoft.AspNetCore.Authentication.Google
        </CodeBlock>
      </Section>

      {/* Program.cs Configuration */}
      <Section
        title="Configure Google Authentication in Program.cs"
        color="text-success"
      >
        <CodeBlock>
          {`using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authentication.Google;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddAuthentication(options =>
{
    options.DefaultScheme = CookieAuthenticationDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = GoogleDefaults.AuthenticationScheme;
})
.AddCookie()
.AddGoogle(options =>
{
    options.ClientId = "YOUR_GOOGLE_CLIENT_ID";
    options.ClientSecret = "YOUR_GOOGLE_CLIENT_SECRET";
    options.CallbackPath = "/signin-google";
});

builder.Services.AddControllers();
var app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
app.Run();`}
        </CodeBlock>
      </Section>

      {/* Auth Controller */}
      <Section title="Auth Controller" color="text-warning">
        <CodeBlock>
          {`[Route("api/[controller]")]
[ApiController]
public class AuthController : ControllerBase
{
    [HttpGet("google-login")]
    public IActionResult GoogleLogin()
    {
        var redirectUrl = Url.Action("GoogleResponse", "Auth");
        var properties = new AuthenticationProperties { RedirectUri = redirectUrl };
        return Challenge(properties, GoogleDefaults.AuthenticationScheme);
    }

    [HttpGet("google-response")]
    public async Task<IActionResult> GoogleResponse()
    {
        var result = await HttpContext.AuthenticateAsync(CookieAuthenticationDefaults.AuthenticationScheme);
        if (!result.Succeeded) return Unauthorized();

        var claims = result.Principal.Identities.FirstOrDefault()?.Claims.Select(c => new { c.Type, c.Value });

        return Ok(claims);
    }
}`}
        </CodeBlock>
      </Section>

      {/* React Component */}
      <Section title="React Component for Google Login" color="text-danger">
        <CodeBlock>
          {`import React from "react";

function GoogleLoginButton() {
  const handleGoogleLogin = () => {
    window.location.href = "https://localhost:7070/api/auth/google-login";
  };

  return (
    <button className="btn btn-danger" onClick={handleGoogleLogin}>
      Login with Google
    </button>
  );
}

export default GoogleLoginButton;`}
        </CodeBlock>
      </Section>

      {/* Summary */}
      <Section title="Summary" color="text-primary">
        <ul className="list-group list-group-flush small">
          <li className="list-group-item">
            Backend is configured with Google OAuth and cookie authentication.
          </li>
          <li className="list-group-item">
            Frontend simply redirects to the backend endpoint to handle OAuth
            flow.
          </li>
          <li className="list-group-item">
            Claims or JWT token can be returned from backend to identify
            authenticated users.
          </li>
          <li className="list-group-item">
            Can be combined with your existing JWT setup for API authorization.
          </li>
        </ul>
      </Section>
    </div>
  );
}

/* Reusable Section Component */
function Section({ title, color, children }) {
  return (
    <div className="card mb-4 shadow-sm">
      <div className={`card-header fw-bold ${color}`}>{title}</div>
      <div className="card-body">{children}</div>
    </div>
  );
}

/* Reusable Code Block Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Netgoogleauth;
