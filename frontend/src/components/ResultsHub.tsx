import { Info } from 'lucide-react';
import { ResultBlock } from './ResultBlock';

interface ResultsHubProps {
  submissionId: string;
}

export function ResultsHub({ submissionId }: ResultsHubProps) {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-gray-900 mb-2">Fetch Results</h2>
        <p className="text-gray-600">Each result is fetched independently from its own API.</p>
      </div>

      <div className="space-y-6">
        <ResultBlock
          title="General Information"
          buttonLabel="Get General Info"
          icon="info"
          fetchData={() => mockFetchGeneralInfo(submissionId)}
        />

        <div className="h-px bg-gray-200" />

        <ResultBlock
          title="File Summary"
          buttonLabel="Get File Summary"
          icon="file"
          fetchData={() => mockFetchFileSummary(submissionId)}
        />

        <div className="h-px bg-gray-200" />

        <ResultBlock
          title="LLM Result"
          buttonLabel="Run LLM"
          icon="cpu"
          fetchData={() => mockFetchLLMResult(submissionId)}
        />

        <div className="h-px bg-gray-200" />

        <ResultBlock
          title="DynamoDB Result"
          buttonLabel="Fetch from DynamoDB"
          icon="database"
          fetchData={() => mockFetchDynamoDB(submissionId)}
        />

        <div className="h-px bg-gray-200" />

        <ResultBlock
          title="RDS Result"
          buttonLabel="Fetch from RDS"
          icon="server"
          fetchData={() => mockFetchRDS(submissionId)}
        />
      </div>

      <div className="mt-6 flex items-start gap-2 p-3 bg-blue-50 rounded-lg">
        <Info className="size-5 text-blue-600 mt-0.5 flex-shrink-0" />
        <p className="text-blue-900">Tip: You can fetch these in any order.</p>
      </div>
    </div>
  );
}

// Mock API functions
async function mockFetchGeneralInfo(submissionId: string): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 1200));
  
  // Simulate occasional errors
  if (Math.random() < 0.1) {
    throw new Error('Failed to fetch general information from API');
  }
  
  return `Submission ID: ${submissionId}
Status: Processing
Created: ${new Date().toLocaleString()}
Source: Web Form
Environment: Production
Region: us-east-1`;
}

async function mockFetchFileSummary(submissionId: string): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  if (Math.random() < 0.1) {
    throw new Error('File summary service unavailable');
  }
  
  return `Files Uploaded: 3
Total Size: 2.4 MB
File Types: PDF (1), PNG (1), CSV (1)
Scan Status: Clean
Storage Location: s3://uploads-bucket/2025/${submissionId}/
Retention Policy: 90 days`;
}

async function mockFetchLLMResult(submissionId: string): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  if (Math.random() < 0.1) {
    throw new Error('LLM processing timeout');
  }
  
  return `Model: GPT-4
Analysis Complete: ✓

Summary: The submitted content appears to be a data processing request with medium priority. The text indicates a need for analytics processing with multiple file attachments.

Key Entities Detected:
- Purpose: Data Analysis
- Urgency: Medium
- Category: Analytics

Recommended Actions:
1. Route to analytics pipeline
2. Schedule processing within 24 hours
3. Notify user upon completion

Confidence Score: 0.87`;
}

async function mockFetchDynamoDB(submissionId: string): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if (Math.random() < 0.1) {
    throw new Error('DynamoDB query failed');
  }
  
  return `Table: submissions-prod
Partition Key: ${submissionId}
Sort Key: metadata#v1

Retrieved Record:
{
  "id": "${submissionId}",
  "timestamp": "${Date.now()}",
  "status": "pending",
  "processingStage": "validation",
  "metadata": {
    "source": "web-form",
    "version": "2.1.0"
  }
}

Read Capacity: 1 unit
Query Latency: 12ms`;
}

async function mockFetchRDS(submissionId: string): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 1300));
  
  if (Math.random() < 0.1) {
    throw new Error('RDS connection timeout');
  }
  
  return `Database: submissions_db
Instance: prod-submissions-1

Query Results (1 row):
┌──────────────┬────────────┬────────────┬──────────┐
│ submission_id│ user_name  │ priority   │ created_at│
├──────────────┼────────────┼────────────┼──────────┤
│ ${submissionId.slice(0, 12)}  │ John Doe   │ medium     │ 2025-12-26│
└──────────────┴────────────┴────────────┴──────────┘

Related Records: 0
Execution Time: 45ms
Connection Pool: Available`;
}
