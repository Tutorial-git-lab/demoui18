import "bootstrap/dist/css/bootstrap.min.css";

export default function Awsdynamodb() {
  return (
    <div className="container my-4">
      <h2 className="text-center text-primary fw-bold mb-4">
        💾 AWS DynamoDB Setup
      </h2>

      {/* Section 1 */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-success text-white fw-bold">
          1. ✅ What is DynamoDB?
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`DynamoDB is a fully managed NoSQL database service provided by AWS.
It offers fast and predictable performance with seamless scalability.`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 2 */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-primary text-white fw-bold">
          2. 🔹 Create a DynamoDB Table
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. Log in to AWS Management Console
2. Go to Services -> DynamoDB
3. Click "Create table"
4. Table name: MyTable
5. Primary key: id (String)
6. Leave other settings default or configure as needed
7. Click "Create"`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 3 */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-info text-dark fw-bold">
          3. ⚙ Table Configuration
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`- Partition key: Unique identifier for items (e.g., id)
- Sort key (optional): secondary identifier for range queries
- Table class: Standard or Infrequent Access
- Provisioned capacity or On-demand: Choose based on expected workload`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 4 */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-warning text-dark fw-bold">
          4. 🔒 Permissions
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. DynamoDB access is controlled via IAM roles and policies
2. Attach policies to Lambda, EC2, or user roles
3. Example policy: AmazonDynamoDBFullAccess (for development only)
4. For production, restrict access to specific tables`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 5 */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-dark text-white fw-bold">
          5. 📝 CRUD Operations (AWS SDK Example)
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`import AWS from 'aws-sdk';

AWS.config.update({ region: 'us-east-1' });
const dynamodb = new AWS.DynamoDB.DocumentClient();

// Create / Put item
await dynamodb.put({
  TableName: 'MyTable',
  Item: { id: '1', name: 'John Doe', email: 'john@example.com' }
}).promise();

// Read / Get item
const result = await dynamodb.get({
  TableName: 'MyTable',
  Key: { id: '1' }
}).promise();

// Update item
await dynamodb.update({
  TableName: 'MyTable',
  Key: { id: '1' },
  UpdateExpression: 'set email = :e',
  ExpressionAttributeValues: { ':e': 'john.doe@example.com' }
}).promise();

// Delete item
await dynamodb.delete({
  TableName: 'MyTable',
  Key: { id: '1' }
}).promise();`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 6 */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-secondary text-white fw-bold">
          6. ✅ Summary
        </div>
        <div className="card-body">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              💾 DynamoDB is a serverless NoSQL database
            </li>
            <li className="list-group-item">
              ⚡ Fast, scalable, and fully managed
            </li>
            <li className="list-group-item">
              🔒 Access controlled via IAM roles and policies
            </li>
            <li className="list-group-item">
              🛠 Supports CRUD operations via AWS SDK or CLI
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
