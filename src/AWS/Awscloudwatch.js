import "bootstrap/dist/css/bootstrap.min.css";

export default function Awscloudwatch() {
  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">☁️ AWS CloudWatch Setup</h2>

      <div className="accordion" id="cloudwatchAccordion">
        {/* 1. What is CloudWatch */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingOne">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="true"
              aria-controls="collapseOne"
            >
              1. ✅ What is CloudWatch?
            </button>
          </h2>
          <div
            id="collapseOne"
            className="accordion-collapse collapse show"
            aria-labelledby="headingOne"
            data-bs-parent="#cloudwatchAccordion"
          >
            <div className="accordion-body bg-light">
              <pre className="p-3 bg-dark text-white rounded">
                {`AWS CloudWatch is a monitoring and observability service.
It provides metrics, logs, and alarms for your AWS resources and applications.`}
              </pre>
            </div>
          </div>
        </div>

        {/* 2. CloudWatch Metrics */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingTwo">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              aria-expanded="false"
              aria-controls="collapseTwo"
            >
              2. 🔹 CloudWatch Metrics
            </button>
          </h2>
          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
            aria-labelledby="headingTwo"
            data-bs-parent="#cloudwatchAccordion"
          >
            <div className="accordion-body">
              <pre className="p-3 bg-dark text-white rounded">
                {`- Metrics are numerical data points about your AWS resources
- Examples:
  - EC2 CPUUtilization
  - RDS FreeStorageSpace
  - Lambda Invocations`}
              </pre>
            </div>
          </div>
        </div>

        {/* 3. CloudWatch Logs */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingThree">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree"
            >
              3. 🔹 CloudWatch Logs
            </button>
          </h2>
          <div
            id="collapseThree"
            className="accordion-collapse collapse"
            aria-labelledby="headingThree"
            data-bs-parent="#cloudwatchAccordion"
          >
            <div className="accordion-body">
              <pre className="p-3 bg-dark text-white rounded">
                {`- Collect and monitor log files from AWS services
- Can create Log Groups and Log Streams
- Example: EC2 or Lambda logs`}
              </pre>
            </div>
          </div>
        </div>

        {/* 4. Create Alarm */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingFour">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseFour"
              aria-expanded="false"
              aria-controls="collapseFour"
            >
              4. 🔹 Create a CloudWatch Alarm
            </button>
          </h2>
          <div
            id="collapseFour"
            className="accordion-collapse collapse"
            aria-labelledby="headingFour"
            data-bs-parent="#cloudwatchAccordion"
          >
            <div className="accordion-body">
              <pre className="p-3 bg-dark text-white rounded">
                {`1. Go to CloudWatch -> Alarms -> Create Alarm
2. Select metric (e.g., EC2 -> CPUUtilization)
3. Set threshold (e.g., CPU > 80%)
4. Choose notification (SNS topic/email)
5. Name alarm: HighCPUAlarm
6. Click "Create Alarm"`}
              </pre>
            </div>
          </div>
        </div>

        {/* 5. Dashboards */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingFive">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseFive"
              aria-expanded="false"
              aria-controls="collapseFive"
            >
              5. 🔹 CloudWatch Dashboards
            </button>
          </h2>
          <div
            id="collapseFive"
            className="accordion-collapse collapse"
            aria-labelledby="headingFive"
            data-bs-parent="#cloudwatchAccordion"
          >
            <div className="accordion-body">
              <pre className="p-3 bg-dark text-white rounded">
                {`- Visualize metrics in dashboards
- Create widgets for CPU, memory, network, logs
- Can share dashboard with team
- Provides real-time monitoring of resources`}
              </pre>
            </div>
          </div>
        </div>

        {/* 6. Logs Insights */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingSix">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseSix"
              aria-expanded="false"
              aria-controls="collapseSix"
            >
              6. 🔹 CloudWatch Logs Insights
            </button>
          </h2>
          <div
            id="collapseSix"
            className="accordion-collapse collapse"
            aria-labelledby="headingSix"
            data-bs-parent="#cloudwatchAccordion"
          >
            <div className="accordion-body">
              <pre className="p-3 bg-dark text-white rounded">
                {`- Query and analyze log data using SQL-like syntax
- Example query:
  fields @timestamp, @message
  | filter @message like /ERROR/
  | sort @timestamp desc
  | limit 20`}
              </pre>
            </div>
          </div>
        </div>

        {/* 7. Summary */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingSeven">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseSeven"
              aria-expanded="false"
              aria-controls="collapseSeven"
            >
              7. 🔹 Summary
            </button>
          </h2>
          <div
            id="collapseSeven"
            className="accordion-collapse collapse"
            aria-labelledby="headingSeven"
            data-bs-parent="#cloudwatchAccordion"
          >
            <div className="accordion-body">
              <ul className="list-group">
                <li className="list-group-item">
                  📊 CloudWatch monitors AWS resources and applications
                </li>
                <li className="list-group-item">
                  📝 Collects metrics, logs, and custom events
                </li>
                <li className="list-group-item">
                  ⏰ Create alarms to trigger notifications
                </li>
                <li className="list-group-item">
                  📈 Build dashboards for real-time monitoring
                </li>
                <li className="list-group-item">
                  🔍 Use Logs Insights to analyze and query logs
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
