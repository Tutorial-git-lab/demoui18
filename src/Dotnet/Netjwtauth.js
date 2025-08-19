import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Netjwtauth() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-2">
        <h1 className="h4 fw-bold text-primary">
          JWT Authentication in .NET Core API
        </h1>
        <p className="text-muted small">
          Step-by-step guide to implement JWT-based authentication using .NET
          Core API and React frontend.
        </p>
      </header>

      {/* Step 1: Install JWT Package */}
      <Section title="Install JWT Package" color="text-info">
        <CodeBlock>
          Install-Package Microsoft.AspNetCore.Authentication.JwtBearer
        </CodeBlock>
      </Section>

      {/* Step 2: Configure JWT */}
      <Section title="Configure JWT in Program.cs" color="text-success">
        <CodeBlock>
          {`using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;

var builder = WebApplication.CreateBuilder(args);
var key = Encoding.ASCII.GetBytes("YourSuperSecretKey123!");

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = false,
        ValidateAudience = false,
        ValidateIssuerSigningKey = true,
        IssuerSigningKey = new SymmetricSecurityKey(key)
    };
});

builder.Services.AddControllers();
var app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
app.Run();`}
        </CodeBlock>
      </Section>

      {/* Step 3: User Model and DTO */}
      <Section title="User Model and DTO" color="text-warning">
        <CodeBlock>
          {`public class User
{
    public int Id { get; set; }
    public string Username { get; set; }
    public string Password { get; set; } // Store hashed in real apps
}

public class LoginDTO
{
    public string Username { get; set; }
    public string Password { get; set; }
}`}
        </CodeBlock>
      </Section>

      {/* Step 4: Auth Controller */}
      <Section title="AuthController" color="text-danger">
        <CodeBlock>
          {`[Route("api/[controller]")]
[ApiController]
public class AuthController : ControllerBase
{
    private readonly IConfiguration _config;
    private readonly AppDbContext _context;
    private readonly string secretKey = "YourSuperSecretKey123!";

    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginDTO login)
    {
        var user = _context.Users.FirstOrDefault(u => u.Username == login.Username && u.Password == login.Password);
        if (user == null) return Unauthorized();

        var tokenHandler = new JwtSecurityTokenHandler();
        var key = Encoding.ASCII.GetBytes(secretKey);
        var tokenDescriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(new Claim[]
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                new Claim(ClaimTypes.Name, user.Username)
            }),
            Expires = DateTime.UtcNow.AddHours(2),
            SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
        };
        var token = tokenHandler.CreateToken(tokenDescriptor);
        return Ok(new { Token = tokenHandler.WriteToken(token) });
    }
}`}
        </CodeBlock>
      </Section>

      {/* Step 5: React Login Component */}
      <Section title="React Login Component" color="text-primary">
        <CodeBlock>
          {`import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    const response = await axios.post("/api/auth/login", { username, password });
    localStorage.setItem("token", response.data.token);
    alert("Login successful!");
  };

  return (
    <form onSubmit={handleLogin} className="d-flex flex-column gap-2">
      <input type="text" className="form-control" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
      <input type="password" className="form-control" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button type="submit" className="btn btn-primary">Login</button>
    </form>
  );
}

export default Login;`}
        </CodeBlock>
      </Section>

      {/* Step 6: Using JWT */}
      <Section
        title="Using JWT for Authenticated API Calls"
        color="text-purple"
      >
        <CodeBlock>
          {`const token = localStorage.getItem("token");
const response = await axios.get("/api/students", { headers: { Authorization: \`Bearer \${token}\`}});`}
        </CodeBlock>
      </Section>

      {/* Step 7: Summary */}
      <Section title="Summary" color="text-success">
        <ul className="list-group list-group-flush small">
          <li className="list-group-item">
            JWT token is generated on login and stored in localStorage.
          </li>
          <li className="list-group-item">
            Frontend sends token in Authorization header for secure API calls.
          </li>
          <li className="list-group-item">
            Ensures only authenticated users can access protected routes.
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

export default Netjwtauth;
