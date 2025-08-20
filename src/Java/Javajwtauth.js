import "bootstrap/dist/css/bootstrap.min.css";

function Javajwtauth() {
  return (
    <div className="container my-4">
      {/* Header */}
      <div className="text-center mb-4">
        <h1 className="text-success fw-bold">
          JWT Authentication in Spring Boot API
        </h1>
        <p className="text-muted small">
          Implement JWT-based authentication using Spring Boot API and React
          frontend.
        </p>
      </div>

      {/* Sections */}
      <Section title="Add Dependencies (pom.xml)" variant="success">
        <CodeBlock>
          {`<dependency>
  <groupId>io.jsonwebtoken</groupId>
  <artifactId>jjwt-api</artifactId>
  <version>0.11.5</version>
</dependency>
<dependency>
  <groupId>io.jsonwebtoken</groupId>
  <artifactId>jjwt-impl</artifactId>
  <version>0.11.5</version>
  <scope>runtime</scope>
</dependency>
<dependency>
  <groupId>io.jsonwebtoken</groupId>
  <artifactId>jjwt-jackson</artifactId>
  <version>0.11.5</version>
  <scope>runtime</scope>
</dependency>`}
        </CodeBlock>
      </Section>

      <Section title="JWT Utility Class" variant="primary">
        <CodeBlock>
          {`import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import java.util.Date;

public class JwtUtil {
    private static final String SECRET = "YourSuperSecretKey123YourSuperSecretKey123"; 
    private static final long EXPIRATION = 1000 * 60 * 60 * 2; // 2 hours

    public static String generateToken(String username) {
        return Jwts.builder()
                .setSubject(username)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION))
                .signWith(Keys.hmacShaKeyFor(SECRET.getBytes()), SignatureAlgorithm.HS256)
                .compact();
    }

    public static String validateToken(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(SECRET.getBytes())
                .build()
                .parseClaimsJws(token)
                .getBody()
                .getSubject();
    }
}`}
        </CodeBlock>
      </Section>

      <Section title="User Model and DTO" variant="warning">
        <CodeBlock>
          {`public class User {
    private int id;
    private String username;
    private String password; // store hashed in real apps
}

public class LoginDTO {
    private String username;
    private String password;
}`}
        </CodeBlock>
      </Section>

      <Section title="Auth Controller" variant="danger">
        <CodeBlock>
          {`@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginDTO login) {
        if("admin".equals(login.getUsername()) && "password".equals(login.getPassword())) {
            String token = JwtUtil.generateToken(login.getUsername());
            return ResponseEntity.ok(Collections.singletonMap("token", token));
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
    }
}`}
        </CodeBlock>
      </Section>

      <Section title="React Login Component" variant="info">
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
    <form onSubmit={handleLogin} className="p-3 border rounded bg-light">
      <div className="mb-3">
        <label className="form-label">Username</label>
        <input 
          type="text" 
          className="form-control"
          value={username} 
          onChange={(e) => setUsername(e.target.value)} 
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Password</label>
        <input 
          type="password" 
          className="form-control"
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
        />
      </div>
      <button type="submit" className="btn btn-primary w-100">Login</button>
    </form>
  );
}

export default Login;`}
        </CodeBlock>
      </Section>

      <Section
        title="Using JWT for Authenticated API Calls"
        variant="secondary"
      >
        <CodeBlock>
          {`const token = localStorage.getItem("token");
const response = await axios.get("/api/students", { 
  headers: { Authorization: \`Bearer \${token}\` }
});`}
        </CodeBlock>
      </Section>

      <Section title="Summary" variant="success">
        <ul className="list-group">
          <li className="list-group-item">
            JWT token is generated on login and returned by Spring Boot API.
          </li>
          <li className="list-group-item">
            React frontend stores token in localStorage.
          </li>
          <li className="list-group-item">
            Token is sent in <code>Authorization</code> header for protected
            APIs.
          </li>
          <li className="list-group-item">
            Spring Boot validates token using <code>JwtUtil</code>.
          </li>
        </ul>
      </Section>
    </div>
  );
}

/* Reusable Section Component */
function Section({ title, variant, children }) {
  return (
    <div className="card mb-4 shadow-sm">
      <div className={`card-header text-${variant} fw-bold`}>{title}</div>
      <div className="card-body">{children}</div>
    </div>
  );
}

/* Reusable Code Block Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-dark text-white p-3 rounded small overflow-auto">
      {children}
    </pre>
  );
}

export default Javajwtauth;
