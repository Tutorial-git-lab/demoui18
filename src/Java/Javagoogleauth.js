import "bootstrap/dist/css/bootstrap.min.css";

function Javagoogleauth() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 text-center">
        <h2 className="fw-bold text-primary">
          Google Authentication in Spring Boot API
        </h2>
        <p className="text-muted small">
          Step-by-step guide to implement Google OAuth2 authentication in a
          Spring Boot backend with React frontend.
        </p>
      </header>

      {/* Step 1 */}
      <Section title="Add Maven Dependencies" badge="Primary">
        <CodeBlock>
          {`<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-oauth2-client</artifactId>
</dependency>
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-security</artifactId>
</dependency>`}
        </CodeBlock>
      </Section>

      {/* Step 2 */}
      <Section title="application.yml Configuration" badge="Success">
        <CodeBlock>
          {`spring:
  security:
    oauth2:
      client:
        registration:
          google:
            client-id: YOUR_GOOGLE_CLIENT_ID
            client-secret: YOUR_GOOGLE_CLIENT_SECRET
            scope:
              - email
              - profile
        provider:
          google:
            authorization-uri: https://accounts.google.com/o/oauth2/v2/auth
            token-uri: https://oauth2.googleapis.com/token
            user-info-uri: https://www.googleapis.com/oauth2/v3/userinfo`}
        </CodeBlock>
      </Section>

      {/* Step 3 */}
      <Section title="Spring Security Config" badge="Warning">
        <CodeBlock>
          {`@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/", "/login**").permitAll()
                .anyRequest().authenticated()
            )
            .oauth2Login(oauth2 -> oauth2
                .defaultSuccessUrl("/api/auth/success", true)
            );

        return http.build();
    }
}`}
        </CodeBlock>
      </Section>

      {/* Step 4 */}
      <Section title="Auth Controller" badge="Danger">
        <CodeBlock>
          {`@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @GetMapping("/success")
    public Map<String, Object> getUserInfo(@AuthenticationPrincipal OAuth2User principal) {
        return Map.of(
            "name", principal.getAttribute("name"),
            "email", principal.getAttribute("email"),
            "picture", principal.getAttribute("picture")
        );
    }
}`}
        </CodeBlock>
      </Section>

      {/* Step 5 */}
      <Section title="React Component for Google Login" badge="Info">
        <CodeBlock>
          {`import React from "react";

function GoogleLoginButton() {
  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:8080/oauth2/authorization/google";
  };

  return (
    <button
      onClick={handleGoogleLogin}
      className="btn btn-danger"
    >
      <i className="bi bi-google me-2"></i> Sign in with Google
    </button>
  );
}

export default GoogleLoginButton;`}
        </CodeBlock>
      </Section>

      {/* Summary */}
      <Section title="Summary" badge="Secondary">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Spring Boot configured with{" "}
            <code>spring-boot-starter-oauth2-client</code>.
          </li>
          <li className="list-group-item">
            Login flow handled automatically by Spring Security OAuth2.
          </li>
          <li className="list-group-item">
            Google redirects to <code>/oauth2/authorization/google</code>{" "}
            endpoint.
          </li>
          <li className="list-group-item">
            User info (name, email, picture) accessible via{" "}
            <code>@AuthenticationPrincipal</code>.
          </li>
          <li className="list-group-item">
            Frontend triggers login with a simple redirect button.
          </li>
        </ul>
      </Section>
    </div>
  );
}

/* Reusable Components */
function Section({ title, badge, children }) {
  return (
    <div className="card mb-4 shadow-sm">
      <div className="card-header">
        <span className={`badge bg-${badge.toLowerCase()} me-2`}>{badge}</span>
        <strong>{title}</strong>
      </div>
      <div className="card-body">{children}</div>
    </div>
  );
}

function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border overflow-auto small">
      <code>{children}</code>
    </pre>
  );
}

export default Javagoogleauth;
