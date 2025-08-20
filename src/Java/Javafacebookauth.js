import React from "react";

function Javafacebookauth() {
  return (
    <div className="p-6 space-y-6 bg-gradient-to-b from-gray-50 to-gray-100 min-h-screen text-sm text-gray-800 font-sans">
      <header className="border-b pb-3">
        <h1 className="text-xl font-bold text-indigo-700">
          Facebook Authentication in Spring Boot API
        </h1>
        <p className="text-gray-500 text-xs mt-1">
          Step-by-step guide to implement Facebook OAuth authentication using
          Java Spring Boot API and React frontend.
        </p>
      </header>

      <Section title="Add Required Dependency" color="text-indigo-600">
        <CodeBlock>
          {`// In pom.xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-oauth2-client</artifactId>
</dependency>`}
        </CodeBlock>
      </Section>

      <Section title="Configure application.properties" color="text-green-600">
        <CodeBlock>
          {`spring.security.oauth2.client.registration.facebook.client-id=YOUR_FACEBOOK_APP_ID
spring.security.oauth2.client.registration.facebook.client-secret=YOUR_FACEBOOK_APP_SECRET
spring.security.oauth2.client.registration.facebook.redirect-uri={baseUrl}/login/oauth2/code/facebook
spring.security.oauth2.client.registration.facebook.scope=email,public_profile`}
        </CodeBlock>
      </Section>

      <Section title="Security Configuration" color="text-yellow-600">
        <CodeBlock>
          {`import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityConfigurerAdapter;

@Configuration
public class SecurityConfig extends WebSecurityConfigurerAdapter {
    @Override
    protected void configure(HttpSecurity http) throws Exception {
        http
            .authorizeRequests()
                .antMatchers("/").permitAll()
                .anyRequest().authenticated()
            .and()
            .oauth2Login()
                .defaultSuccessUrl("/loginSuccess")
                .failureUrl("/loginFailure");
    }
}`}
        </CodeBlock>
      </Section>

      <Section title="Auth Controller" color="text-red-600">
        <CodeBlock>
          {`import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AuthController {

    @GetMapping("/loginSuccess")
    public Object getLoginInfo(@AuthenticationPrincipal OAuth2User principal) {
        // Returns Facebook user info
        return principal.getAttributes();
    }

    @GetMapping("/loginFailure")
    public String loginFailure() {
        return "Login Failed";
    }
}`}
        </CodeBlock>
      </Section>

      <Section title="React Component for Facebook Login" color="text-blue-600">
        <CodeBlock>
          {`import React from "react";

function FacebookLoginButton() {
  const handleFacebookLogin = () => {
    window.location.href = "http://localhost:8080/oauth2/authorization/facebook";
  };

  return (
    <button
      onClick={handleFacebookLogin}
      className="bg-blue-600 text-white px-4 py-2 rounded"
    >
      Login with Facebook
    </button>
  );
}

export default FacebookLoginButton;`}
        </CodeBlock>
      </Section>

      <Section title="Summary" color="text-purple-600">
        <ul className="list-disc ml-6 text-gray-700 space-y-1">
          <li>Backend uses Spring Boot OAuth2 client for Facebook login.</li>
          <li>
            Frontend redirects user to backend OAuth endpoint to start login.
          </li>
          <li>User info is returned via OAuth2User attributes.</li>
          <li>JWT token generation can be added for API authorization.</li>
          <li>
            Seamless integration with React frontend and Spring Boot backend.
          </li>
        </ul>
      </Section>
    </div>
  );
}

/* Reusable Section Component */
function Section({ title, color, children }) {
  return (
    <section>
      <div className="flex items-center mb-2">
        <strong className={`${color}`}>{title}</strong>
      </div>
      {children}
    </section>
  );
}

function CodeBlock({ children }) {
  return (
    <pre className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm overflow-x-auto text-[12px] leading-5">
      {children}
    </pre>
  );
}

export default Javafacebookauth;
