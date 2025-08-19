import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Netfacebookauth() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-2">
        <h1 className="h4 fw-bold text-primary">
          Facebook Authentication in .NET Core API
        </h1>
        <p className="text-muted small">
          Step-by-step guide to implement Facebook OAuth authentication using
          .NET Core API and React frontend.
        </p>
      </header>

      {/* Install Package Section */}
      <Section title="Install Required Package" color="text-info">
        <CodeBlock>
          {`// Using NuGet Package Manager
Install-Package Microsoft.AspNetCore.Authentication.Facebook`}
        </CodeBlock>
      </Section>

      {/* Program.cs Configuration */}
      <Section
        title="Configure Facebook Authentication in Program.cs"
        color="text-success"
      >
        <CodeBlock>
          {`using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authentication.Facebook;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddAuthentication(options =>
{
    options.DefaultScheme = CookieAuthenticationDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = FacebookDefaults.AuthenticationScheme;
})
.AddCookie()
.AddFacebook(options =>
{
    options.AppId = "YOUR_FACEBOOK_APP_ID";
    options.AppSecret = "YOUR_FACEBOOK_APP_SECRET";
    options.CallbackPath = "/signin-facebook";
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
    [HttpGet("facebook-login")]
    public IActionResult FacebookLogin()
    {
        var redirectUrl = Url.Action("FacebookResponse", "Auth");
        var properties = new AuthenticationProperties { RedirectUri = redirectUrl };
        return Challenge(properties, FacebookDefaults.AuthenticationScheme);
    }

    [HttpGet("facebook-response")]
    public async Task<IActionResult> FacebookResponse()
    {
        var result = await HttpContext.AuthenticateAsync(CookieAuthenticationDefaults.AuthenticationScheme);
        if (!result.Succeeded) return Unauthorized();

        var claims = result.Principal.Identities.FirstOrDefault()?.Claims.Select(c => new { c.Type, c.Value });

        // Optionally generate your own JWT token here and return to frontend
        return Ok(claims);
    }
}`}
        </CodeBlock>
      </Section>

      {/* React Component */}
      <Section title="React Component for Facebook Login" color="text-danger">
        <CodeBlock>
          {`import React from "react";

function FacebookLoginButton() {
  const handleFacebookLogin = () => {
    window.location.href = "https://localhost:7070/api/auth/facebook-login";
  };

  return (
    <button className="btn btn-primary" onClick={handleFacebookLogin}>
      Login with Facebook
    </button>
  );
}

export default FacebookLoginButton;`}
        </CodeBlock>
      </Section>

      {/* Summary */}
      <Section title="Summary" color="text-primary">
        <ul className="list-group list-group-flush small">
          <li className="list-group-item">
            Backend is configured with Facebook OAuth and cookie authentication.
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

export default Netfacebookauth;
