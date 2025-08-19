import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Dotnetquestions() {
  return (
    <div className="container py-4">
      <h2 className="mb-4 text-primary">📘 .NET 100 Questions & Answers</h2>

      <div className="accordion" id="dotnetAccordion">
        {/* Question 1 */}
        <Question
          id="q1"
          question="1. What is .NET?"
          answer={`.NET is a free, cross-platform, open-source developer platform by Microsoft for building web, desktop, 
mobile, cloud, and IoT applications. Example: You can create a web API using ASP.NET Core.`}
        />

        {/* Question 2 */}
        <Question
          id="q2"
          question="2. What is CLR in .NET?"
          answer={`CLR (Common Language Runtime) is the virtual machine component of .NET responsible for managing memory, 
thread execution, and garbage collection. 
Example: When a C# program runs, CLR executes the compiled IL (Intermediate Language).`}
        />

        {/* Question 3 */}
        <Question
          id="q3"
          question="3. What is CTS in .NET?"
          answer={`CTS (Common Type System) defines how types are declared, used, and managed in the runtime.
Example: int in C# is interoperable with Integer in VB.NET because of CTS.`}
        />

        {/* Question 4 */}
        <Question
          id="q4"
          question="4. What is CLS in .NET?"
          answer={`CLS (Common Language Specification) is a set of rules that ensures interoperability between .NET languages.
Example: A method defined in C# can be used in VB.NET if it follows CLS rules.`}
        />

        {/* Question 5 */}
        <Question
          id="q5"
          question="5. What is Managed vs Unmanaged code?"
          answer={`Managed code runs under CLR and benefits from services like garbage collection.
Unmanaged code runs directly on Windows OS without CLR.
Example: C# code is managed, C++ code compiled as native exe is unmanaged.`}
        />

        {/* Question 6 */}
        <Question
          id="q6"
          question="6. What is Garbage Collection (GC) in .NET?"
          answer={`GC automatically frees memory occupied by objects no longer in use.
Example: 
MyClass obj = new MyClass();
obj = null; // GC will eventually release this memory.`}
        />

        {/* Question 7 */}
        <Question
          id="q7"
          question="7. What is JIT Compilation?"
          answer={`JIT (Just-In-Time) compiler converts IL code into machine code at runtime for execution.
Example: C# code compiled to IL is converted to x86 or x64 machine code by JIT.`}
        />

        {/* Question 8 */}
        <Question
          id="q8"
          question="8. What is the difference between .NET Framework and .NET Core?"
          answer={`.NET Framework: Windows-only, mature, supports desktop & web apps.
.NET Core: Cross-platform, lightweight, cloud-ready.
Example: ASP.NET Core web API can run on Windows, Linux, macOS.`}
        />

        {/* Question 9 */}
        <Question
          id="q9"
          question="9. What is ASP.NET Core?"
          answer={`ASP.NET Core is a cross-platform, high-performance framework for building modern web APIs and web apps.
Example: Create API using:
dotnet new webapi -n MyApi`}
        />

        {/* Question 10 */}
        <Question
          id="q10"
          question="10. What is Middleware in ASP.NET Core?"
          answer={`Middleware are software components that handle requests/responses in the ASP.NET Core pipeline.
Example: app.UseAuthentication(), app.UseAuthorization(), app.UseCors().`}
        />
      </div>
    </div>
  );
}

/* Reusable Question Component with Accordion */
function Question({ id, question, answer }) {
  return (
    <div className="accordion-item mb-2">
      <h2 className="accordion-header" id={`heading-${id}`}>
        <button
          className="accordion-button collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#collapse-${id}`}
          aria-expanded="false"
          aria-controls={`collapse-${id}`}
        >
          {question}
        </button>
      </h2>
      <div
        id={`collapse-${id}`}
        className="accordion-collapse collapse"
        aria-labelledby={`heading-${id}`}
        data-bs-parent="#dotnetAccordion"
      >
        <div className="accordion-body">
          <pre className="bg-light p-3 rounded border overflow-auto">
            <code>{answer}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
