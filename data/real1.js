/* 실전 모의고사 12
 * 실제 SAA-C03 출제 범위·난이도 분포를 따라 새로 만든 실전형 세트 (오답 통계와 무관하게 전 범위를 고르게 출제).
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 *
 * 파일 이름이 exam*.js 가 아니므로 scripts/build-mock-exams.js 의 원본 풀에 섞이지 않는다
 * (기존 실전 모의고사 배치와 응시 기록이 그대로 유지됨). index.html 에서 mock-exams.js 다음에 로드한다.
 */
window.SAA_EXAMS = window.SAA_EXAMS || [];
window.SAA_EXAMS.push({
  "id": "real1",
  "title": "실전 모의고사 12",
  "note": "실전 난이도 · 65문항",
  "questions": [
    {
      "id": "real1-1",
      "number": 1,
      "domain": "resilient",
      "tags": [
        "NAT Gateway",
        "High Availability",
        "Amazon VPC"
      ],
      "question": {
        "en": "A VPC has private subnets in three Availability Zones that all route internet-bound traffic to a single NAT gateway in AZ-a. During an AZ-a outage, instances in the other AZs lost outbound internet access.\nHow should the architecture be changed?",
        "ko": "VPC에는 세 가용 영역에 프라이빗 서브넷이 있고, 모두 인터넷 트래픽을 AZ-a의 NAT 게이트웨이 하나로 보냅니다. AZ-a 장애 때 다른 AZ의 인스턴스도 아웃바운드 인터넷이 끊겼습니다.\n아키텍처를 어떻게 바꿔야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Replace the NAT gateway with a larger NAT instance",
          "ko": "NAT 게이트웨이를 더 큰 NAT 인스턴스로 교체한다"
        },
        {
          "k": "B",
          "en": "Create a NAT gateway in a public subnet of each AZ and give each AZ's private route table a route to the NAT gateway in the same AZ",
          "ko": "AZ마다 퍼블릭 서브넷에 NAT 게이트웨이를 만들고, 각 AZ의 프라이빗 라우팅 테이블이 같은 AZ의 NAT 게이트웨이를 가리키게 한다"
        },
        {
          "k": "C",
          "en": "Add a second internet gateway in AZ-b",
          "ko": "AZ-b에 두 번째 인터넷 게이트웨이를 추가한다"
        },
        {
          "k": "D",
          "en": "Give the private instances public IP addresses",
          "ko": "프라이빗 인스턴스에 퍼블릭 IP를 부여한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A NAT gateway is redundant only **within its AZ**. One NAT gateway per AZ, with **AZ-local routes**, removes the cross-AZ dependency.",
        "ko": "NAT 게이트웨이는 **자기 AZ 안에서만** 이중화됩니다. AZ마다 NAT 게이트웨이를 두고 **같은 AZ로 라우팅**하면 AZ 간 의존성이 사라집니다."
      },
      "why_wrong": {
        "A": {
          "en": "Still a single point of failure in one AZ.",
          "ko": "여전히 한 AZ의 단일 장애 지점입니다."
        },
        "C": {
          "en": "A VPC can have only one internet gateway, and it is already Regional.",
          "ko": "VPC에는 인터넷 게이트웨이를 하나만 둘 수 있고 이미 리전 단위로 동작합니다."
        },
        "D": {
          "en": "Exposes instances that should stay private.",
          "ko": "프라이빗이어야 할 인스턴스를 노출합니다."
        }
      }
    },
    {
      "id": "real1-2",
      "number": 2,
      "domain": "cost",
      "tags": [
        "AWS Fargate Spot",
        "Amazon ECS",
        "Containers"
      ],
      "question": {
        "en": "A company runs a queue-processing service as Amazon ECS tasks on AWS Fargate. The tasks are stateless and can be stopped at any time because unprocessed messages return to the SQS queue. The company wants to cut compute cost without managing servers.\nWhich solution meets these requirements?",
        "ko": "회사는 대기열 처리 서비스를 AWS Fargate의 Amazon ECS 작업으로 실행합니다. 작업은 상태 비저장이고, 처리되지 않은 메시지는 SQS 대기열로 돌아가므로 언제든 중지되어도 됩니다. 서버를 관리하지 않고 컴퓨팅 비용을 줄이려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the task size so fewer tasks are needed",
          "ko": "작업 크기를 키워 작업 수를 줄인다"
        },
        {
          "k": "B",
          "en": "Use Dedicated Hosts",
          "ko": "전용 호스트를 사용한다"
        },
        {
          "k": "C",
          "en": "Use a capacity provider strategy that runs the tasks on Fargate Spot",
          "ko": "작업을 Fargate Spot에서 실행하는 용량 공급자 전략을 사용한다"
        },
        {
          "k": "D",
          "en": "Move the tasks to EC2 On-Demand Instances",
          "ko": "작업을 EC2 온디맨드 인스턴스로 옮긴다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Fargate Spot** runs interruption-tolerant tasks at up to a 70% discount and stays serverless; a **capacity provider strategy** selects it per service.",
        "ko": "**Fargate Spot**은 중단을 견디는 작업을 최대 70% 할인으로 실행하면서 서버리스를 유지합니다. **용량 공급자 전략**으로 서비스별로 지정합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not lower the unit price.",
          "ko": "단가가 낮아지지 않습니다."
        },
        "B": {
          "en": "Expensive and requires managing hosts.",
          "ko": "비싸고 호스트를 관리해야 합니다."
        },
        "D": {
          "en": "Requires managing servers and is not cheaper.",
          "ko": "서버를 관리해야 하고 더 싸지도 않습니다."
        }
      }
    },
    {
      "id": "real1-3",
      "number": 3,
      "domain": "secure",
      "tags": [
        "Amazon Macie",
        "PII",
        "Data Discovery"
      ],
      "question": {
        "en": "A company stores millions of objects from many teams in hundreds of S3 buckets. Auditors ask the company to identify which buckets contain personally identifiable information (PII) such as passport numbers and credit card numbers, and to keep monitoring for new occurrences.\nWhich service should be used?",
        "ko": "회사는 여러 팀의 객체 수백만 개를 S3 버킷 수백 개에 저장합니다. 감사인은 여권 번호, 신용카드 번호 같은 개인 식별 정보(PII)가 어느 버킷에 있는지 찾고 새로 생기는지 계속 모니터링하라고 요구합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Inspector",
          "ko": "Amazon Inspector"
        },
        {
          "k": "B",
          "en": "AWS Config",
          "ko": "AWS Config"
        },
        {
          "k": "C",
          "en": "Amazon Detective",
          "ko": "Amazon Detective"
        },
        {
          "k": "D",
          "en": "Amazon Macie",
          "ko": "Amazon Macie"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Macie** uses managed data identifiers and machine learning to discover sensitive data such as PII and financial data in S3, and can run automated discovery continuously.",
        "ko": "**Macie**는 관리형 데이터 식별자와 머신러닝으로 S3의 PII, 금융 정보 같은 민감 데이터를 찾으며, 자동 검색을 지속적으로 실행할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Inspector scans workloads for vulnerabilities.",
          "ko": "Inspector는 워크로드 취약점을 점검합니다."
        },
        "B": {
          "en": "Config tracks resource configuration, not object contents.",
          "ko": "Config는 리소스 구성을 추적할 뿐 객체 내용은 보지 않습니다."
        },
        "C": {
          "en": "Detective helps investigate security findings.",
          "ko": "Detective는 보안 탐지 결과 조사를 돕습니다."
        }
      }
    },
    {
      "id": "real1-4",
      "number": 4,
      "domain": "secure",
      "tags": [
        "Choose two",
        "AWS Lambda",
        "Amazon RDS",
        "IAM Authentication"
      ],
      "question": {
        "en": "A Lambda function needs to query an Amazon Aurora MySQL database in private subnets. The security team does not allow database passwords in environment variables or code, and the database must not be reachable from the internet.\nWhich steps should be taken? (Choose two.)",
        "ko": "Lambda 함수가 프라이빗 서브넷의 Amazon Aurora MySQL에 쿼리해야 합니다. 보안팀은 환경 변수나 코드에 DB 암호를 두는 것을 허용하지 않으며, DB는 인터넷에서 접근할 수 없어야 합니다.\n어떤 단계를 수행해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable IAM database authentication and grant the Lambda execution role rds-db:connect",
          "ko": "IAM 데이터베이스 인증을 켜고 Lambda 실행 역할에 rds-db:connect 권한을 준다"
        },
        {
          "k": "B",
          "en": "Make the Aurora cluster publicly accessible and restrict it by IP",
          "ko": "Aurora 클러스터를 퍼블릭 접근 가능하게 하고 IP로 제한한다"
        },
        {
          "k": "C",
          "en": "Hard-code a read-only database user in the function",
          "ko": "함수에 읽기 전용 DB 사용자를 하드코딩한다"
        },
        {
          "k": "D",
          "en": "Store the password in a Lambda layer",
          "ko": "암호를 Lambda 계층에 저장한다"
        },
        {
          "k": "E",
          "en": "Configure the Lambda function to connect to the VPC private subnets with a security group allowed by the database security group",
          "ko": "Lambda 함수를 VPC 프라이빗 서브넷에 연결하고, DB 보안 그룹이 허용하는 보안 그룹을 지정한다"
        }
      ],
      "answer": [
        "A",
        "E"
      ],
      "explanation": {
        "en": "Attaching the function to the **VPC** keeps database traffic private. **IAM database authentication** lets the function connect with a short-lived token generated from its execution role, so no password is stored.",
        "ko": "함수를 **VPC**에 연결하면 DB 트래픽이 프라이빗하게 유지됩니다. **IAM 데이터베이스 인증**을 쓰면 실행 역할로 만든 단기 토큰으로 접속하므로 암호를 저장할 필요가 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Violates the requirement that the database not be internet-reachable.",
          "ko": "DB가 인터넷에서 접근 불가해야 한다는 요구를 어깁니다."
        },
        "C": {
          "en": "Hard-coding credentials is explicitly forbidden.",
          "ko": "자격 증명 하드코딩은 금지되어 있습니다."
        },
        "D": {
          "en": "A layer is still code packaged with the function.",
          "ko": "계층도 결국 함수와 함께 배포되는 코드입니다."
        }
      }
    },
    {
      "id": "real1-5",
      "number": 5,
      "domain": "performance",
      "tags": [
        "Amazon EBS",
        "gp3",
        "Provisioned IOPS"
      ],
      "question": {
        "en": "A self-managed database on EC2 needs a 2 TB volume that sustains 12,000 IOPS and 500 MiB/s throughput. The current gp2 volume of 2 TB delivers only 6,000 IOPS.\nWhich solution meets the requirement MOST cost-effectively?",
        "ko": "EC2의 자체 관리형 DB는 12,000 IOPS와 500MiB/s 처리량을 유지하는 2TB 볼륨이 필요합니다. 현재 2TB gp2 볼륨은 6,000 IOPS만 냅니다.\n가장 비용 효율적으로 요구 사항을 충족하는 방법은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change the volume to io2 Block Express with 12,000 provisioned IOPS",
          "ko": "볼륨을 프로비저닝 IOPS 12,000의 io2 Block Express로 바꾼다"
        },
        {
          "k": "B",
          "en": "Increase the gp2 volume to 4 TB",
          "ko": "gp2 볼륨을 4TB로 늘린다"
        },
        {
          "k": "C",
          "en": "Change the volume to st1",
          "ko": "볼륨을 st1로 바꾼다"
        },
        {
          "k": "D",
          "en": "Change the volume to gp3 and provision 12,000 IOPS and 500 MiB/s throughput",
          "ko": "볼륨을 gp3로 바꾸고 12,000 IOPS와 500MiB/s 처리량을 프로비저닝한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**gp3** lets you provision IOPS (up to 16,000) and throughput (up to 1,000 MiB/s) independently of size, and is cheaper per GB than gp2 and io2.",
        "ko": "**gp3**는 크기와 무관하게 IOPS(최대 16,000)와 처리량(최대 1,000MiB/s)을 따로 프로비저닝할 수 있고, GB당 가격이 gp2와 io2보다 쌉니다."
      },
      "why_wrong": {
        "A": {
          "en": "Works but costs much more than gp3 for this level.",
          "ko": "동작하지만 이 수준에서는 gp3보다 훨씬 비쌉니다."
        },
        "B": {
          "en": "Paying for 2 TB of unneeded storage just to get IOPS.",
          "ko": "IOPS를 얻으려고 필요 없는 2TB 용량을 사는 셈입니다."
        },
        "C": {
          "en": "st1 is throughput-optimized HDD with low IOPS, not for databases.",
          "ko": "st1은 처리량 위주 HDD라 IOPS가 낮아 DB에 맞지 않습니다."
        }
      }
    },
    {
      "id": "real1-6",
      "number": 6,
      "domain": "cost",
      "tags": [
        "Choose two",
        "AWS Budgets",
        "Cost Allocation Tags",
        "Cost Visibility"
      ],
      "question": {
        "en": "A company with several project teams sharing one AWS account wants to see monthly costs per project and to notify each project lead when the project's spending is forecast to exceed its budget.\nWhich actions should be taken? (Choose two.)",
        "ko": "여러 프로젝트 팀이 한 AWS 계정을 공유하는 회사는 프로젝트별 월 비용을 보고, 프로젝트 지출이 예산을 넘을 것으로 예측되면 각 프로젝트 리더에게 알리려 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable AWS CloudTrail in all Regions",
          "ko": "모든 리전에서 AWS CloudTrail을 켠다"
        },
        {
          "k": "B",
          "en": "Create an AWS Budgets budget for each project filtered by the Project tag, with forecasted-spend alerts to the project lead",
          "ko": "Project 태그로 필터링한 프로젝트별 AWS Budgets 예산을 만들고, 예측 지출 알림을 프로젝트 리더에게 보낸다"
        },
        {
          "k": "C",
          "en": "Use Trusted Advisor cost checks",
          "ko": "Trusted Advisor 비용 점검을 사용한다"
        },
        {
          "k": "D",
          "en": "Create a separate VPC for each project",
          "ko": "프로젝트마다 별도 VPC를 만든다"
        },
        {
          "k": "E",
          "en": "Tag resources with a Project tag and activate it as a cost allocation tag",
          "ko": "리소스에 Project 태그를 달고 비용 할당 태그로 활성화한다"
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "Activated **cost allocation tags** let Cost Explorer and budgets break down costs by project. **AWS Budgets** can alert on **forecasted** spend for a tag-filtered budget.",
        "ko": "활성화한 **비용 할당 태그**로 Cost Explorer와 예산에서 프로젝트별 비용을 나눌 수 있습니다. **AWS Budgets**는 태그로 필터링한 예산에 대해 **예측** 지출 알림을 보낼 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Records API activity, not costs.",
          "ko": "API 활동을 기록할 뿐 비용과 무관합니다."
        },
        "C": {
          "en": "Finds savings opportunities but does not track per-project budgets.",
          "ko": "절감 기회를 찾을 뿐 프로젝트별 예산을 추적하지 않습니다."
        },
        "D": {
          "en": "VPCs do not separate billing.",
          "ko": "VPC로는 청구가 나뉘지 않습니다."
        }
      }
    },
    {
      "id": "real1-7",
      "number": 7,
      "domain": "resilient",
      "tags": [
        "AWS Lambda",
        "Asynchronous Invocation",
        "Failure Handling"
      ],
      "question": {
        "en": "An S3 event invokes a Lambda function asynchronously to process each uploaded file. Occasionally a file fails processing even after Lambda's automatic retries, and those events are lost. The team must capture failed events with details for later reprocessing.\nWhat should a solutions architect do?",
        "ko": "S3 이벤트가 업로드된 파일마다 Lambda 함수를 비동기로 호출합니다. 가끔 Lambda 자동 재시도 후에도 처리에 실패하고 그 이벤트는 사라집니다. 나중에 재처리할 수 있도록 실패한 이벤트를 상세 정보와 함께 보관해야 합니다.\n솔루션스 아키텍트는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Versioning on the bucket",
          "ko": "버킷에 S3 버전 관리를 켠다"
        },
        {
          "k": "B",
          "en": "Increase the function's timeout to 15 minutes",
          "ko": "함수 제한 시간을 15분으로 늘린다"
        },
        {
          "k": "C",
          "en": "Set reserved concurrency to 1",
          "ko": "예약된 동시성을 1로 설정한다"
        },
        {
          "k": "D",
          "en": "Configure an on-failure destination that sends failed invocation records to an SQS queue",
          "ko": "실패한 호출 기록을 SQS 대기열로 보내는 실패 시 대상(on-failure destination)을 구성한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "For asynchronous invocations, an **on-failure destination** (SQS, SNS, Lambda or EventBridge) receives the event plus error details after all retries fail, so nothing is lost.",
        "ko": "비동기 호출에서 **실패 시 대상**(SQS, SNS, Lambda, EventBridge)을 지정하면 모든 재시도가 실패한 뒤 이벤트와 오류 정보를 받아 두므로 유실되지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Keeps object versions but does not capture failed events.",
          "ko": "객체 버전은 남지만 실패 이벤트를 보관하지 않습니다."
        },
        "B": {
          "en": "Does not help failures caused by bad input or errors.",
          "ko": "잘못된 입력이나 오류로 인한 실패에는 도움이 안 됩니다."
        },
        "C": {
          "en": "Causes throttling and more failures.",
          "ko": "스로틀링이 생겨 실패가 더 늘어납니다."
        }
      }
    },
    {
      "id": "real1-8",
      "number": 8,
      "domain": "performance",
      "tags": [
        "Amazon FSx for Lustre",
        "High Performance Computing",
        "Amazon S3"
      ],
      "question": {
        "en": "A genomics company keeps raw data in Amazon S3. Compute jobs on hundreds of EC2 instances need a POSIX file system with hundreds of GB/s throughput and sub-millisecond latency, reading from and writing results back to S3.\nWhich storage solution should be used?",
        "ko": "유전체 분석 회사는 원시 데이터를 Amazon S3에 보관합니다. EC2 인스턴스 수백 대의 컴퓨팅 작업은 수백 GB/s 처리량과 밀리초 미만 지연의 POSIX 파일 시스템이 필요하며, S3에서 읽고 결과를 S3에 다시 써야 합니다.\n어떤 스토리지 솔루션을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon EFS with Bursting Throughput",
          "ko": "버스팅 처리량 모드의 Amazon EFS"
        },
        {
          "k": "B",
          "en": "Amazon FSx for Lustre linked to the S3 bucket",
          "ko": "S3 버킷에 연결한 Amazon FSx for Lustre"
        },
        {
          "k": "C",
          "en": "Amazon FSx for Windows File Server",
          "ko": "Amazon FSx for Windows File Server"
        },
        {
          "k": "D",
          "en": "Mount the S3 bucket on each instance with a FUSE tool",
          "ko": "FUSE 도구로 각 인스턴스에 S3 버킷을 마운트한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**FSx for Lustre** is built for HPC with very high throughput and sub-millisecond latency, and a **data repository association** loads from and exports back to S3 transparently.",
        "ko": "**FSx for Lustre**는 매우 높은 처리량과 밀리초 미만 지연을 내는 HPC용 파일 시스템이며, **데이터 리포지토리 연결**로 S3에서 투명하게 읽고 다시 내보냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "EFS cannot reach this throughput level for HPC.",
          "ko": "EFS는 이 수준의 HPC 처리량을 내지 못합니다."
        },
        "C": {
          "en": "SMB for Windows workloads, not HPC.",
          "ko": "Windows용 SMB이지 HPC용이 아닙니다."
        },
        "D": {
          "en": "Not a high-performance POSIX file system.",
          "ko": "고성능 POSIX 파일 시스템이 아닙니다."
        }
      }
    },
    {
      "id": "real1-9",
      "number": 9,
      "domain": "secure",
      "tags": [
        "AWS Organizations",
        "Service Control Policy",
        "Region Restriction"
      ],
      "question": {
        "en": "A company uses AWS Organizations with dozens of member accounts. Compliance requires that no workloads run outside eu-west-1 and eu-central-1, but global services such as IAM and CloudFront must keep working.\nWhat should a solutions architect implement?",
        "ko": "회사는 수십 개의 멤버 계정이 있는 AWS Organizations를 사용합니다. 규정상 eu-west-1과 eu-central-1 밖에서는 워크로드를 실행하면 안 되지만, IAM과 CloudFront 같은 글로벌 서비스는 계속 동작해야 합니다.\n솔루션스 아키텍트는 무엇을 구현해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A VPC in each allowed Region with no VPCs in other Regions",
          "ko": "허용된 리전에만 VPC를 두고 다른 리전에는 VPC를 두지 않는다"
        },
        {
          "k": "B",
          "en": "An SCP attached to the root that denies actions when aws:RequestedRegion is not one of the two Regions, with an exception for global services",
          "ko": "aws:RequestedRegion이 두 리전이 아니면 거부하되 글로벌 서비스는 예외로 둔 SCP를 루트에 연결한다"
        },
        {
          "k": "C",
          "en": "An IAM permissions boundary in every account",
          "ko": "모든 계정에 IAM 권한 경계를 설정한다"
        },
        {
          "k": "D",
          "en": "An AWS Config rule that deletes resources created in other Regions",
          "ko": "다른 리전에 만들어진 리소스를 삭제하는 AWS Config 규칙"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "An **SCP** at the organization root applies to every account and principal, including account admins. Using `aws:RequestedRegion` with a `NotAction` exception for global services is the standard pattern.",
        "ko": "조직 루트의 **SCP**는 계정 관리자를 포함한 모든 계정과 보안 주체에 적용됩니다. `aws:RequestedRegion` 조건에 글로벌 서비스를 `NotAction`으로 예외 처리하는 것이 표준 패턴입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Many services do not need a VPC, so this blocks nothing.",
          "ko": "VPC가 필요 없는 서비스가 많아 아무것도 막지 못합니다."
        },
        "C": {
          "en": "Boundaries must be set on each principal and can be removed by account admins.",
          "ko": "권한 경계는 보안 주체마다 설정해야 하고 계정 관리자가 제거할 수 있습니다."
        },
        "D": {
          "en": "Detective and reactive only; resources still get created.",
          "ko": "사후 탐지·대응일 뿐 리소스는 일단 생성됩니다."
        }
      }
    },
    {
      "id": "real1-10",
      "number": 10,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon API Gateway",
        "API Caching",
        "Latency"
      ],
      "question": {
        "en": "A public weather API built on API Gateway, Lambda and DynamoDB returns forecasts that are updated every 10 minutes. Many clients request the same city forecasts, and response times have increased as traffic has grown.\nWhich actions will reduce latency for clients? (Choose two.)",
        "ko": "API Gateway, Lambda, DynamoDB로 만든 공개 날씨 API는 10분마다 갱신되는 예보를 반환합니다. 많은 클라이언트가 같은 도시 예보를 요청하고, 트래픽이 늘면서 응답 시간이 길어졌습니다.\n클라이언트 지연을 줄이는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Attach the Lambda functions to a larger VPC subnet",
          "ko": "Lambda 함수를 더 큰 VPC 서브넷에 연결한다"
        },
        {
          "k": "B",
          "en": "Switch DynamoDB to provisioned capacity",
          "ko": "DynamoDB를 프로비저닝된 용량으로 바꾼다"
        },
        {
          "k": "C",
          "en": "Add DynamoDB Accelerator (DAX) in front of the table",
          "ko": "테이블 앞에 DynamoDB Accelerator(DAX)를 둔다"
        },
        {
          "k": "D",
          "en": "Enable API Gateway access logging",
          "ko": "API Gateway 액세스 로깅을 켠다"
        },
        {
          "k": "E",
          "en": "Enable API Gateway stage caching with a TTL of up to 10 minutes",
          "ko": "TTL을 최대 10분으로 둔 API Gateway 스테이지 캐싱을 켠다"
        }
      ],
      "answer": [
        "C",
        "E"
      ],
      "explanation": {
        "en": "**API Gateway caching** returns repeated responses without invoking Lambda at all. For cache misses, **DAX** speeds up the DynamoDB reads behind the function.",
        "ko": "**API Gateway 캐싱**은 반복 요청에 Lambda를 호출하지 않고 응답합니다. 캐시 미스일 때는 **DAX**가 함수 뒤의 DynamoDB 읽기를 빠르게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Subnet size does not change latency.",
          "ko": "서브넷 크기는 지연과 무관합니다."
        },
        "B": {
          "en": "Capacity mode affects throttling and cost, not baseline latency.",
          "ko": "용량 모드는 스로틀링과 비용에 영향을 줄 뿐 기본 지연과 무관합니다."
        },
        "D": {
          "en": "Logging adds visibility, not speed.",
          "ko": "로깅은 가시성을 줄 뿐 속도와 무관합니다."
        }
      }
    },
    {
      "id": "real1-11",
      "number": 11,
      "domain": "resilient",
      "tags": [
        "Amazon SQS FIFO",
        "Message Ordering",
        "Exactly-Once Processing"
      ],
      "question": {
        "en": "A banking application sends account transactions to a queue. Transactions for the same account must be processed in the exact order they were sent and must never be processed twice. Transactions for different accounts can be processed in parallel.\nWhich solution meets these requirements?",
        "ko": "은행 애플리케이션이 계좌 거래를 대기열로 보냅니다. 같은 계좌의 거래는 보낸 순서 그대로 처리되어야 하고 절대 두 번 처리되면 안 됩니다. 다른 계좌의 거래는 병렬로 처리해도 됩니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Kinesis Data Streams with a random partition key",
          "ko": "임의 파티션 키를 쓰는 Kinesis Data Streams"
        },
        {
          "k": "B",
          "en": "SQS FIFO queue with the account ID as the message group ID and deduplication enabled",
          "ko": "계좌 ID를 메시지 그룹 ID로 쓰고 중복 제거를 켠 SQS FIFO 대기열"
        },
        {
          "k": "C",
          "en": "SQS standard queue with a delay queue",
          "ko": "지연 대기열이 있는 SQS 표준 대기열"
        },
        {
          "k": "D",
          "en": "SNS standard topic with Lambda subscribers",
          "ko": "Lambda 구독자가 있는 SNS 표준 주제"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**SQS FIFO** preserves order within a **message group** and provides deduplication for exactly-once processing. Different group IDs are processed in parallel.",
        "ko": "**SQS FIFO**는 **메시지 그룹** 안에서 순서를 지키고 중복 제거로 정확히 한 번 처리를 제공합니다. 그룹 ID가 다르면 병렬로 처리됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "A random key spreads one account's records across shards, losing order.",
          "ko": "임의 키는 한 계좌의 레코드를 여러 샤드로 흩어 순서가 깨집니다."
        },
        "C": {
          "en": "Standard queues give best-effort ordering and at-least-once delivery.",
          "ko": "표준 대기열은 순서를 보장하지 않고 최소 1회 전달입니다."
        },
        "D": {
          "en": "Standard topics do not guarantee order.",
          "ko": "표준 주제는 순서를 보장하지 않습니다."
        }
      }
    },
    {
      "id": "real1-12",
      "number": 12,
      "domain": "secure",
      "tags": [
        "Amazon EBS",
        "Encryption by Default",
        "AWS KMS"
      ],
      "question": {
        "en": "A security audit requires that every new Amazon EBS volume created in an AWS Region is encrypted, including volumes created by developers who might forget to select encryption.\nWhich action meets this requirement with the LEAST effort?",
        "ko": "보안 감사에서 한 AWS 리전에 새로 만드는 모든 Amazon EBS 볼륨이 암호화되어야 한다고 요구합니다. 암호화 선택을 잊을 수 있는 개발자가 만든 볼륨도 포함됩니다.\n가장 적은 노력으로 이를 충족하는 작업은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use instance store volumes instead of EBS",
          "ko": "EBS 대신 인스턴스 스토어 볼륨을 사용한다"
        },
        {
          "k": "B",
          "en": "Create an IAM policy that requires developers to tag volumes as encrypted",
          "ko": "개발자가 볼륨에 encrypted 태그를 달도록 요구하는 IAM 정책을 만든다"
        },
        {
          "k": "C",
          "en": "Write a Lambda function that encrypts volumes after they are created",
          "ko": "볼륨이 생성된 뒤 암호화하는 Lambda 함수를 작성한다"
        },
        {
          "k": "D",
          "en": "Enable EBS encryption by default for the account in that Region",
          "ko": "해당 리전에서 계정의 EBS 기본 암호화를 활성화한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**EBS encryption by default** is a per-Region account setting. After it is enabled, every new volume and snapshot copy is encrypted with the default or a chosen KMS key automatically.",
        "ko": "**EBS 기본 암호화**는 리전별 계정 설정입니다. 켜면 이후 새로 만드는 모든 볼륨과 스냅샷 복사본이 기본 키나 지정한 KMS 키로 자동 암호화됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Instance store is ephemeral and does not satisfy the requirement.",
          "ko": "인스턴스 스토어는 임시 스토리지이며 요구 사항과 무관합니다."
        },
        "B": {
          "en": "A tag does not encrypt anything.",
          "ko": "태그는 아무것도 암호화하지 않습니다."
        },
        "C": {
          "en": "An existing volume cannot be encrypted in place; this would require snapshot-copy-restore and is complex.",
          "ko": "기존 볼륨은 그 자리에서 암호화할 수 없어 스냅샷 복사·복원이 필요하고 복잡합니다."
        }
      }
    },
    {
      "id": "real1-13",
      "number": 13,
      "domain": "cost",
      "tags": [
        "Spot Instances",
        "Batch Processing",
        "Fault Tolerance"
      ],
      "question": {
        "en": "A company runs a nightly image-rendering batch job that takes about 6 hours on 50 instances. The job splits work into small independent tasks that are checkpointed, so an interrupted task can simply be retried. The job must finish by morning.\nWhich purchasing option is MOST cost-effective?",
        "ko": "회사는 인스턴스 50대로 약 6시간 걸리는 야간 이미지 렌더링 배치를 실행합니다. 작업은 체크포인트되는 작고 독립적인 작업으로 나뉘어, 중단되면 다시 시도하면 됩니다. 아침까지 끝나야 합니다.\n가장 비용 효율적인 구매 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Dedicated Hosts",
          "ko": "전용 호스트"
        },
        {
          "k": "B",
          "en": "3-year Standard Reserved Instances",
          "ko": "3년 표준 예약 인스턴스"
        },
        {
          "k": "C",
          "en": "Spot Instances across multiple instance types and AZs",
          "ko": "여러 인스턴스 유형과 AZ에 걸친 스팟 인스턴스"
        },
        {
          "k": "D",
          "en": "On-Demand Instances",
          "ko": "온디맨드 인스턴스"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Interruptible, checkpointed batch work is the classic **Spot** use case, with discounts of up to 90%. Diversifying **instance types and AZs** keeps capacity available.",
        "ko": "중단 가능하고 체크포인트가 있는 배치는 최대 90% 할인되는 **스팟**의 대표적 용도입니다. **인스턴스 유형과 AZ**를 다양화하면 용량 확보가 쉬워집니다."
      },
      "why_wrong": {
        "A": {
          "en": "Most expensive option, for licensing or compliance needs.",
          "ko": "가장 비싼 옵션으로 라이선스·규정 요구용입니다."
        },
        "B": {
          "en": "Pays for 24 hours a day for a 6-hour job.",
          "ko": "6시간 작업에 하루 24시간 비용을 냅니다."
        },
        "D": {
          "en": "Works but costs far more.",
          "ko": "동작하지만 훨씬 비쌉니다."
        }
      }
    },
    {
      "id": "real1-14",
      "number": 14,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Stateless Architecture",
        "Session Management",
        "Amazon ElastiCache"
      ],
      "question": {
        "en": "A web application stores user session data in the memory of each EC2 instance. When Auto Scaling terminates an instance, users on that instance are logged out. The company wants to scale freely without losing sessions.\nWhich actions should the solutions architect take? (Choose two.)",
        "ko": "웹 애플리케이션은 사용자 세션 데이터를 각 EC2 인스턴스 메모리에 저장합니다. Auto Scaling이 인스턴스를 종료하면 그 인스턴스의 사용자가 로그아웃됩니다. 세션을 잃지 않고 자유롭게 확장하려 합니다.\n솔루션스 아키텍트는 어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Store sessions in an Amazon DynamoDB table with TTL",
          "ko": "TTL을 설정한 Amazon DynamoDB 테이블에 세션을 저장한다"
        },
        {
          "k": "B",
          "en": "Enable sticky sessions with a long duration and disable scale-in",
          "ko": "긴 기간의 고정 세션을 켜고 축소를 비활성화한다"
        },
        {
          "k": "C",
          "en": "Store sessions in Amazon ElastiCache for Redis",
          "ko": "세션을 Amazon ElastiCache for Redis에 저장한다"
        },
        {
          "k": "D",
          "en": "Increase the instance size to hold more sessions",
          "ko": "더 많은 세션을 담도록 인스턴스 크기를 키운다"
        },
        {
          "k": "E",
          "en": "Store sessions on an EBS volume attached to each instance",
          "ko": "각 인스턴스에 연결한 EBS 볼륨에 세션을 저장한다"
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "Moving session state to a shared external store such as **ElastiCache for Redis** or **DynamoDB** makes instances stateless, so any instance can serve any user and terminations lose nothing.",
        "ko": "세션 상태를 **ElastiCache for Redis**나 **DynamoDB** 같은 공유 외부 저장소로 옮기면 인스턴스가 상태 비저장이 됩니다. 어떤 인스턴스든 모든 사용자를 처리할 수 있고 종료되어도 잃는 것이 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Disabling scale-in defeats elasticity, and sessions are still lost on failure.",
          "ko": "축소를 끄면 탄력성이 사라지고 장애 시 세션도 여전히 사라집니다."
        },
        "D": {
          "en": "Does not address losing sessions on termination.",
          "ko": "종료 시 세션 손실 문제를 해결하지 못합니다."
        },
        "E": {
          "en": "Still tied to one instance and deleted or orphaned on termination.",
          "ko": "여전히 한 인스턴스에 묶여 종료 시 삭제되거나 방치됩니다."
        }
      }
    },
    {
      "id": "real1-15",
      "number": 15,
      "domain": "cost",
      "tags": [
        "AWS Compute Optimizer",
        "Right-Sizing"
      ],
      "question": {
        "en": "A company has hundreds of EC2 instances that were sized years ago. The finance team suspects many are oversized but has no time to analyze each one manually. The company wants data-driven recommendations for instance types based on actual utilization.\nWhich service should be used?",
        "ko": "회사는 수년 전에 크기를 정한 EC2 인스턴스가 수백 대 있습니다. 재무팀은 많은 인스턴스가 과하게 크다고 의심하지만 하나씩 분석할 시간이 없습니다. 실제 사용률에 기반한 인스턴스 유형 권장 사항을 원합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Compute Optimizer",
          "ko": "AWS Compute Optimizer"
        },
        {
          "k": "B",
          "en": "Amazon Inspector",
          "ko": "Amazon Inspector"
        },
        {
          "k": "C",
          "en": "AWS Budgets",
          "ko": "AWS Budgets"
        },
        {
          "k": "D",
          "en": "AWS Pricing Calculator",
          "ko": "AWS 요금 계산기"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Compute Optimizer** analyzes CloudWatch utilization history with machine learning and recommends right-sized instance types, with projected savings and performance risk.",
        "ko": "**Compute Optimizer**는 머신러닝으로 CloudWatch 사용률 이력을 분석해 적정 인스턴스 유형을 예상 절감액, 성능 위험과 함께 권장합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Security vulnerability scanning.",
          "ko": "보안 취약점 점검 도구입니다."
        },
        "C": {
          "en": "Budgets alerts on spending; it does not size instances.",
          "ko": "Budgets는 지출 알림만 하고 인스턴스 크기를 제안하지 않습니다."
        },
        "D": {
          "en": "Estimates prices for planned architectures; it does not analyze usage.",
          "ko": "계획한 아키텍처의 가격을 추정할 뿐 사용량을 분석하지 않습니다."
        }
      }
    },
    {
      "id": "real1-16",
      "number": 16,
      "domain": "performance",
      "tags": [
        "Placement Group",
        "High Performance Computing",
        "Low Latency"
      ],
      "question": {
        "en": "A research team runs a tightly coupled HPC simulation across 16 EC2 instances. Nodes exchange messages constantly, and the job is limited by network latency between instances.\nWhich deployment gives the BEST network performance?",
        "ko": "연구팀은 EC2 인스턴스 16대에 걸쳐 밀결합 HPC 시뮬레이션을 실행합니다. 노드끼리 계속 메시지를 주고받으며, 작업은 인스턴스 간 네트워크 지연에 좌우됩니다.\n네트워크 성능이 가장 좋은 배포는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A cluster placement group in a single AZ using instances with Elastic Fabric Adapter (EFA)",
          "ko": "Elastic Fabric Adapter(EFA)를 지원하는 인스턴스로 단일 AZ에 클러스터 배치 그룹"
        },
        {
          "k": "B",
          "en": "Instances in different Regions connected with VPC peering",
          "ko": "VPC 피어링으로 연결한 여러 리전의 인스턴스"
        },
        {
          "k": "C",
          "en": "A partition placement group with one instance per partition",
          "ko": "파티션마다 인스턴스 1대를 둔 파티션 배치 그룹"
        },
        {
          "k": "D",
          "en": "A spread placement group across three AZs",
          "ko": "세 AZ에 걸친 분산 배치 그룹"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **cluster placement group** places instances close together for the lowest latency and highest throughput, and **EFA** adds OS-bypass networking for MPI-style HPC traffic.",
        "ko": "**클러스터 배치 그룹**은 인스턴스를 가깝게 배치해 지연은 가장 낮고 처리량은 가장 높으며, **EFA**는 MPI 같은 HPC 트래픽에 OS 우회 네트워킹을 더합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Cross-Region latency is much higher.",
          "ko": "리전 간 지연은 훨씬 큽니다."
        },
        "C": {
          "en": "Partition groups isolate failure domains, not optimize latency.",
          "ko": "파티션 그룹은 장애 도메인 격리용이지 지연 최적화용이 아닙니다."
        },
        "D": {
          "en": "Spread groups maximize separation, increasing latency.",
          "ko": "분산 그룹은 최대한 떨어뜨려 지연이 늘어납니다."
        }
      }
    },
    {
      "id": "real1-17",
      "number": 17,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Amazon RDS",
        "Encryption at Rest",
        "Encryption in Transit"
      ],
      "question": {
        "en": "An existing Amazon RDS for MySQL DB instance was created without encryption. A new requirement says data must be encrypted at rest and all client connections must be encrypted in transit.\nWhich actions should a solutions architect take? (Choose two.)",
        "ko": "기존 Amazon RDS for MySQL DB 인스턴스는 암호화 없이 만들어졌습니다. 새 요구 사항은 저장 데이터를 암호화하고 모든 클라이언트 연결을 전송 중에 암호화하라고 합니다.\n솔루션스 아키텍트는 어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Modify the DB instance and select the Enable encryption option",
          "ko": "DB 인스턴스를 수정해 암호화 활성화 옵션을 선택한다"
        },
        {
          "k": "B",
          "en": "Place the DB instance in a private subnet",
          "ko": "DB 인스턴스를 프라이빗 서브넷에 둔다"
        },
        {
          "k": "C",
          "en": "Take a snapshot, copy it with encryption enabled using a KMS key, and restore a new DB instance from the encrypted copy",
          "ko": "스냅샷을 만들고 KMS 키로 암호화해 복사한 뒤, 암호화된 복사본에서 새 DB 인스턴스를 복원한다"
        },
        {
          "k": "D",
          "en": "Set the require_secure_transport parameter to ON in the DB parameter group",
          "ko": "DB 파라미터 그룹에서 require_secure_transport 파라미터를 ON으로 설정한다"
        },
        {
          "k": "E",
          "en": "Enable encryption on the EBS volumes of the client EC2 instances",
          "ko": "클라이언트 EC2 인스턴스의 EBS 볼륨 암호화를 켠다"
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": {
        "en": "RDS encryption at rest cannot be turned on for an existing instance; you **copy a snapshot with encryption and restore** it. `require_secure_transport=ON` forces **TLS** for all MySQL connections.",
        "ko": "기존 RDS 인스턴스에는 저장 암호화를 켤 수 없어 **스냅샷을 암호화 복사한 뒤 복원**해야 합니다. `require_secure_transport=ON`은 모든 MySQL 연결에 **TLS**를 강제합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Encryption can only be chosen at creation time.",
          "ko": "암호화는 생성할 때만 선택할 수 있습니다."
        },
        "B": {
          "en": "Good practice but does not encrypt anything.",
          "ko": "좋은 관행이지만 아무것도 암호화하지 않습니다."
        },
        "E": {
          "en": "Encrypts the clients' disks, not the database or connections.",
          "ko": "클라이언트 디스크를 암호화할 뿐 DB나 연결과 무관합니다."
        }
      }
    },
    {
      "id": "real1-18",
      "number": 18,
      "domain": "resilient",
      "tags": [
        "Amazon Aurora",
        "Aurora Global Database",
        "Disaster Recovery"
      ],
      "question": {
        "en": "A company runs a global application on Amazon Aurora PostgreSQL in us-east-1. The business requires a disaster recovery plan with an RPO of about 1 second and an RTO of about 1 minute if the entire Region fails.\nWhich solution meets these requirements?",
        "ko": "회사는 us-east-1의 Amazon Aurora PostgreSQL에서 글로벌 애플리케이션을 운영합니다. 리전 전체가 장애 나도 RPO 약 1초, RTO 약 1분인 재해 복구 계획이 필요합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use AWS Backup with cross-Region copy every 15 minutes",
          "ko": "15분마다 리전 간 복사하는 AWS Backup을 사용한다"
        },
        {
          "k": "B",
          "en": "Take hourly snapshots and copy them to another Region",
          "ko": "매시간 스냅샷을 만들어 다른 리전에 복사한다"
        },
        {
          "k": "C",
          "en": "Enable Multi-AZ on the Aurora cluster",
          "ko": "Aurora 클러스터에 다중 AZ를 켠다"
        },
        {
          "k": "D",
          "en": "Configure an Aurora Global Database with a secondary cluster in another Region and promote it on failure",
          "ko": "다른 리전에 보조 클러스터를 둔 Aurora Global Database를 구성하고 장애 시 승격한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Aurora Global Database** replicates storage to secondary Regions with typical lag under a second, and a secondary cluster can be promoted in about a minute.",
        "ko": "**Aurora Global Database**는 보통 1초 미만의 지연으로 보조 리전에 스토리지를 복제하며, 보조 클러스터를 약 1분 안에 승격할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "RPO of 15 minutes and a slow restore.",
          "ko": "RPO가 15분이고 복원도 느립니다."
        },
        "B": {
          "en": "RPO up to an hour and restore takes much longer than a minute.",
          "ko": "RPO가 최대 1시간이고 복원도 1분보다 훨씬 오래 걸립니다."
        },
        "C": {
          "en": "Multi-AZ protects against AZ failure, not Region failure.",
          "ko": "다중 AZ는 AZ 장애만 막고 리전 장애는 못 막습니다."
        }
      }
    },
    {
      "id": "real1-19",
      "number": 19,
      "domain": "secure",
      "tags": [
        "IAM Role",
        "Cross-Account Access",
        "External ID"
      ],
      "question": {
        "en": "A company hires a third-party monitoring vendor that needs read-only access to CloudWatch metrics in the company's AWS account. The vendor operates its own AWS account and serves many customers.\nWhat is the MOST secure way to grant access?",
        "ko": "회사는 자사 AWS 계정의 CloudWatch 지표를 읽기 전용으로 봐야 하는 외부 모니터링 업체를 고용했습니다. 이 업체는 자체 AWS 계정을 운영하며 많은 고객을 상대합니다.\n가장 안전한 접근 권한 부여 방법은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Share the root user credentials protected with MFA",
          "ko": "MFA로 보호된 루트 사용자 자격 증명을 공유한다"
        },
        {
          "k": "B",
          "en": "Create an IAM role with read-only permissions that trusts the vendor's account and requires an external ID in the trust policy",
          "ko": "업체 계정을 신뢰하고 신뢰 정책에 외부 ID를 요구하는 읽기 전용 IAM 역할을 만든다"
        },
        {
          "k": "C",
          "en": "Add the vendor's account to the company's AWS Organization",
          "ko": "업체 계정을 회사의 AWS Organization에 추가한다"
        },
        {
          "k": "D",
          "en": "Create an IAM user with read-only permissions and send the access keys to the vendor",
          "ko": "읽기 전용 권한의 IAM 사용자를 만들고 액세스 키를 업체에 전달한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **cross-account role** gives temporary credentials with no long-term keys to manage. The **external ID** prevents the *confused deputy* problem when a vendor assumes roles for many customers.",
        "ko": "**교차 계정 역할**은 장기 키 없이 임시 자격 증명을 줍니다. **외부 ID**는 업체가 여러 고객의 역할을 맡을 때 생기는 *혼동된 대리자(confused deputy)* 문제를 막습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Root credentials must never be shared.",
          "ko": "루트 자격 증명은 절대 공유하면 안 됩니다."
        },
        "C": {
          "en": "Joining an organization gives the company control over the vendor's account and is inappropriate.",
          "ko": "조직에 합류시키면 업체 계정까지 회사가 통제하게 되어 부적절합니다."
        },
        "D": {
          "en": "Long-term access keys outside the company are hard to control and rotate.",
          "ko": "회사 밖에 있는 장기 액세스 키는 통제와 교체가 어렵습니다."
        }
      }
    },
    {
      "id": "real1-20",
      "number": 20,
      "domain": "secure",
      "tags": [
        "Security Group",
        "Three-Tier Architecture",
        "Least Privilege"
      ],
      "question": {
        "en": "A three-tier application has an internet-facing ALB, web servers in an Auto Scaling group, and an Amazon RDS for MySQL database. Instance IP addresses change frequently during scaling.\nHow should the database security group be configured to follow least privilege?",
        "ko": "3계층 애플리케이션은 인터넷용 ALB, Auto Scaling 그룹의 웹 서버, Amazon RDS for MySQL로 구성됩니다. 확장 중에 인스턴스 IP가 자주 바뀝니다.\n최소 권한을 따르려면 DB 보안 그룹을 어떻게 구성해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Allow inbound TCP 3306 from 0.0.0.0/0 and rely on the database password",
          "ko": "0.0.0.0/0에서 TCP 3306을 허용하고 DB 암호에 의존한다"
        },
        {
          "k": "B",
          "en": "Allow inbound TCP 3306 from the VPC CIDR block",
          "ko": "VPC CIDR 블록에서 TCP 3306 인바운드를 허용한다"
        },
        {
          "k": "C",
          "en": "Use a network ACL that allows port 3306 from the web subnets only",
          "ko": "웹 서브넷에서만 3306을 허용하는 네트워크 ACL을 사용한다"
        },
        {
          "k": "D",
          "en": "Allow inbound TCP 3306 only from the web tier's security group ID",
          "ko": "웹 계층 보안 그룹 ID에서만 TCP 3306 인바운드를 허용한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Referencing the **web tier security group** as the source allows exactly the instances in that group, whatever their IPs, and nothing else.",
        "ko": "**웹 계층 보안 그룹**을 소스로 참조하면 IP와 상관없이 그 그룹의 인스턴스만 정확히 허용합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Exposes the database to the internet.",
          "ko": "DB를 인터넷에 노출합니다."
        },
        "B": {
          "en": "Any resource in the VPC could reach the database.",
          "ko": "VPC의 어떤 리소스든 DB에 접근할 수 있습니다."
        },
        "C": {
          "en": "NACLs work at subnet level and are stateless; other resources in those subnets would also be allowed.",
          "ko": "NACL은 서브넷 단위의 상태 비저장 규칙이라 해당 서브넷의 다른 리소스도 허용됩니다."
        }
      }
    },
    {
      "id": "real1-21",
      "number": 21,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon S3",
        "Multipart Upload",
        "Upload Performance"
      ],
      "question": {
        "en": "A data science team uploads 200 GB files from an on-premises data center to Amazon S3 over a 1 Gbps internet link. Uploads often fail partway and must restart from the beginning, and throughput is low.\nWhich actions will improve upload reliability and speed? (Choose two.)",
        "ko": "데이터 과학팀은 온프레미스 데이터 센터에서 1Gbps 인터넷 회선으로 200GB 파일을 Amazon S3에 업로드합니다. 업로드가 자주 중간에 실패해 처음부터 다시 해야 하고 처리량도 낮습니다.\n업로드 안정성과 속도를 높이는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Use multipart upload with parallel part uploads",
          "ko": "병렬 파트 업로드로 멀티파트 업로드를 사용한다"
        },
        {
          "k": "B",
          "en": "Upload to S3 Glacier Flexible Retrieval first",
          "ko": "먼저 S3 Glacier Flexible Retrieval에 업로드한다"
        },
        {
          "k": "C",
          "en": "Compress the files into a single larger archive",
          "ko": "파일을 하나의 더 큰 아카이브로 압축한다"
        },
        {
          "k": "D",
          "en": "Enable S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration을 켠다"
        },
        {
          "k": "E",
          "en": "Enable S3 Versioning",
          "ko": "S3 버전 관리를 켠다"
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "**Multipart upload** sends parts in parallel and retries only failed parts instead of the whole file. **Transfer Acceleration** routes the data over the AWS edge network to improve long-distance throughput.",
        "ko": "**멀티파트 업로드**는 파트를 병렬로 보내고 실패한 파트만 재시도합니다. **Transfer Acceleration**은 AWS 엣지 네트워크로 데이터를 보내 먼 거리 처리량을 높입니다."
      },
      "why_wrong": {
        "B": {
          "en": "Storage class does not affect upload speed and makes the data slow to access.",
          "ko": "스토리지 클래스는 업로드 속도와 무관하고 데이터 접근만 느려집니다."
        },
        "C": {
          "en": "A bigger single file makes failures more costly.",
          "ko": "파일이 더 커지면 실패 시 손해가 더 큽니다."
        },
        "E": {
          "en": "Versioning protects objects; it does not speed uploads.",
          "ko": "버전 관리는 객체를 보호할 뿐 업로드 속도와 무관합니다."
        }
      }
    },
    {
      "id": "real1-22",
      "number": 22,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Amazon EC2 Auto Scaling",
        "Application Load Balancer",
        "High Availability"
      ],
      "question": {
        "en": "A web application runs on EC2 instances in one Availability Zone behind an ALB. Sometimes the application hangs while the instance itself stays running, and users get errors until an engineer restarts it.\nWhich changes will improve availability? (Choose two.)",
        "ko": "웹 애플리케이션이 ALB 뒤에서 한 가용 영역의 EC2 인스턴스에서 실행됩니다. 가끔 인스턴스는 살아 있는데 애플리케이션이 멈추고, 엔지니어가 재시작할 때까지 사용자에게 오류가 납니다.\n가용성을 높이는 변경은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Place the instances in a cluster placement group",
          "ko": "인스턴스를 클러스터 배치 그룹에 둔다"
        },
        {
          "k": "B",
          "en": "Use larger instance types",
          "ko": "더 큰 인스턴스 유형을 사용한다"
        },
        {
          "k": "C",
          "en": "Enable detailed CloudWatch monitoring",
          "ko": "CloudWatch 세부 모니터링을 켠다"
        },
        {
          "k": "D",
          "en": "Configure the Auto Scaling group to span at least two Availability Zones",
          "ko": "Auto Scaling 그룹이 최소 두 개의 가용 영역에 걸치도록 구성한다"
        },
        {
          "k": "E",
          "en": "Set the Auto Scaling group health check type to ELB so that instances failing ALB health checks are replaced",
          "ko": "ALB 상태 확인에 실패한 인스턴스가 교체되도록 Auto Scaling 그룹 상태 확인 유형을 ELB로 설정한다"
        }
      ],
      "answer": [
        "D",
        "E"
      ],
      "explanation": {
        "en": "Spreading across **multiple AZs** removes the single-AZ failure point. The default EC2 health check only sees instance status, so **ELB health checks** are needed to replace instances whose application hangs.",
        "ko": "**여러 AZ**에 분산하면 단일 AZ 장애 지점이 사라집니다. 기본 EC2 상태 확인은 인스턴스 상태만 보므로 애플리케이션이 멈춘 인스턴스를 교체하려면 **ELB 상태 확인**이 필요합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Cluster groups pack instances together in one AZ and reduce availability.",
          "ko": "클러스터 그룹은 한 AZ에 몰아 배치해 가용성을 낮춥니다."
        },
        "B": {
          "en": "Bigger instances can still hang.",
          "ko": "큰 인스턴스도 멈출 수 있습니다."
        },
        "C": {
          "en": "More frequent metrics do not replace anything.",
          "ko": "지표 주기만 짧아질 뿐 교체는 일어나지 않습니다."
        }
      }
    },
    {
      "id": "real1-23",
      "number": 23,
      "domain": "performance",
      "tags": [
        "Amazon Athena",
        "Apache Parquet",
        "Partitioning"
      ],
      "question": {
        "en": "A company stores 50 TB of application logs as gzip-compressed JSON in S3 and queries them with Amazon Athena. Most queries filter by date and read only 4 of 60 fields, but they are slow and scan the entire dataset.\nWhich change will MOST improve query performance and reduce cost?",
        "ko": "회사는 50TB의 애플리케이션 로그를 gzip 압축 JSON으로 S3에 저장하고 Amazon Athena로 쿼리합니다. 대부분의 쿼리는 날짜로 필터링하고 60개 필드 중 4개만 읽지만 느리고 전체 데이터를 스캔합니다.\n쿼리 성능을 가장 크게 높이고 비용을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move the logs to S3 Standard-IA",
          "ko": "로그를 S3 Standard-IA로 옮긴다"
        },
        {
          "k": "B",
          "en": "Convert the data to Apache Parquet and partition it by date",
          "ko": "데이터를 Apache Parquet로 변환하고 날짜로 파티셔닝한다"
        },
        {
          "k": "C",
          "en": "Split the data into more, smaller gzip files",
          "ko": "데이터를 더 작은 gzip 파일 여러 개로 나눈다"
        },
        {
          "k": "D",
          "en": "Load all data into Amazon RDS",
          "ko": "모든 데이터를 Amazon RDS에 적재한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Partitioning by date** lets Athena skip irrelevant prefixes, and **Parquet** is columnar, so only the 4 needed columns are read. Both cut scanned bytes, which drives speed and cost.",
        "ko": "**날짜 파티셔닝**으로 Athena가 관련 없는 접두사를 건너뛰고, 컬럼 형식인 **Parquet**는 필요한 4개 열만 읽습니다. 둘 다 스캔 바이트를 줄여 속도와 비용을 개선합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Storage class does not change bytes scanned; retrieval fees may increase cost.",
          "ko": "스토리지 클래스는 스캔 양을 바꾸지 않고 검색 요금이 생길 수 있습니다."
        },
        "C": {
          "en": "Many small files usually make Athena slower.",
          "ko": "작은 파일이 많으면 보통 Athena가 더 느려집니다."
        },
        "D": {
          "en": "Not suited for 50 TB of log analytics.",
          "ko": "50TB 로그 분석에는 맞지 않습니다."
        }
      }
    },
    {
      "id": "real1-24",
      "number": 24,
      "domain": "cost",
      "tags": [
        "AWS Lambda",
        "Sporadic Workload",
        "Serverless"
      ],
      "question": {
        "en": "A small internal tool processes uploaded CSV files. About 30 files arrive per day at random times, and each takes about 20 seconds to process. It currently runs on an always-on m5.large instance.\nWhich solution is MOST cost-effective?",
        "ko": "작은 내부 도구가 업로드된 CSV 파일을 처리합니다. 하루에 약 30개 파일이 무작위 시간에 도착하고 각각 처리에 약 20초가 걸립니다. 현재 상시 실행되는 m5.large 인스턴스에서 돌아갑니다.\n가장 비용 효율적인 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Purchase a Reserved Instance for the m5.large",
          "ko": "m5.large 예약 인스턴스를 구매한다"
        },
        {
          "k": "B",
          "en": "Move to a smaller instance that runs 24/7",
          "ko": "24시간 실행되는 더 작은 인스턴스로 옮긴다"
        },
        {
          "k": "C",
          "en": "Run the tool on Amazon EMR",
          "ko": "Amazon EMR에서 도구를 실행한다"
        },
        {
          "k": "D",
          "en": "Use an S3 event notification to trigger a Lambda function that processes each file",
          "ko": "S3 이벤트 알림으로 각 파일을 처리하는 Lambda 함수를 호출한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "With **Lambda** you pay only for about 10 minutes of compute per day, compared with 24 hours for any always-on instance.",
        "ko": "**Lambda**를 쓰면 하루 약 10분의 컴퓨팅만 비용을 내고, 상시 인스턴스는 24시간 비용을 냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Still pays for idle time, even with the discount.",
          "ko": "할인을 받아도 유휴 시간 비용을 냅니다."
        },
        "B": {
          "en": "Still mostly idle.",
          "ko": "여전히 대부분 놀고 있습니다."
        },
        "C": {
          "en": "A cluster is far too large and costly for this.",
          "ko": "클러스터는 이 작업에 너무 크고 비쌉니다."
        }
      }
    },
    {
      "id": "real1-25",
      "number": 25,
      "domain": "resilient",
      "tags": [
        "AWS Backup",
        "Cross-Region Copy",
        "Compliance"
      ],
      "question": {
        "en": "A company must back up its Amazon EBS volumes, RDS databases and DynamoDB tables daily, keep the backups for 35 days, and store a copy in a second Region. The company wants one central place to define and monitor this.\nWhich solution meets these requirements with the LEAST operational overhead?",
        "ko": "회사는 Amazon EBS 볼륨, RDS DB, DynamoDB 테이블을 매일 백업해 35일 보관하고, 두 번째 리전에 사본을 둬야 합니다. 이를 한곳에서 정의하고 모니터링하려 합니다.\n운영 부담이 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an AWS Backup plan with a daily rule, 35-day retention and a cross-Region copy action, and assign resources by tag",
          "ko": "일일 규칙, 35일 보존, 리전 간 복사 작업이 있는 AWS Backup 계획을 만들고 태그로 리소스를 할당한다"
        },
        {
          "k": "B",
          "en": "Use Amazon Data Lifecycle Manager for all three services",
          "ko": "세 서비스 모두에 Amazon Data Lifecycle Manager를 사용한다"
        },
        {
          "k": "C",
          "en": "Enable automated backups for RDS only and export the rest to S3 manually",
          "ko": "RDS 자동 백업만 켜고 나머지는 수동으로 S3에 내보낸다"
        },
        {
          "k": "D",
          "en": "Write Lambda functions for each service's snapshot API and schedule them with EventBridge",
          "ko": "서비스별 스냅샷 API를 호출하는 Lambda를 작성해 EventBridge로 예약한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**AWS Backup** centrally manages backups for EBS, RDS, DynamoDB and more. One **backup plan** sets frequency, retention and **cross-Region copy**, and tag-based assignment picks up new resources automatically.",
        "ko": "**AWS Backup**은 EBS, RDS, DynamoDB 등의 백업을 중앙에서 관리합니다. **백업 계획** 하나로 빈도, 보존 기간, **리전 간 복사**를 정하고, 태그 기반 할당으로 새 리소스도 자동 포함됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "DLM manages EBS snapshots and AMIs only.",
          "ko": "DLM은 EBS 스냅샷과 AMI만 관리합니다."
        },
        "C": {
          "en": "Manual and incomplete.",
          "ko": "수작업이고 요구 사항도 다 못 채웁니다."
        },
        "D": {
          "en": "Custom code for each service is high overhead.",
          "ko": "서비스마다 직접 코드를 짜야 해 부담이 큽니다."
        }
      }
    },
    {
      "id": "real1-26",
      "number": 26,
      "domain": "secure",
      "tags": [
        "Amazon Cognito",
        "Identity Pool",
        "Mobile Application"
      ],
      "question": {
        "en": "A mobile app lets users sign up with email or sign in with Google. After sign-in, each user must upload photos directly to an S3 prefix that only that user can access.\nWhich combination of services should be used?",
        "ko": "모바일 앱은 이메일 가입이나 Google 로그인을 허용합니다. 로그인한 사용자는 자신만 접근할 수 있는 S3 접두사에 사진을 직접 업로드해야 합니다.\n어떤 서비스 조합을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "An S3 bucket policy that allows public writes to a random prefix",
          "ko": "임의 접두사에 퍼블릭 쓰기를 허용하는 S3 버킷 정책"
        },
        {
          "k": "B",
          "en": "IAM users for every app user with S3 permissions",
          "ko": "앱 사용자마다 S3 권한이 있는 IAM 사용자를 만든다"
        },
        {
          "k": "C",
          "en": "Amazon Cognito user pool for sign-in and a Cognito identity pool that issues temporary AWS credentials scoped by the user's identity ID",
          "ko": "로그인에는 Cognito 사용자 풀, 사용자 identity ID로 범위가 지정된 임시 AWS 자격 증명 발급에는 Cognito 자격 증명 풀"
        },
        {
          "k": "D",
          "en": "AWS IAM Identity Center with permission sets for each user",
          "ko": "사용자마다 권한 세트를 둔 AWS IAM Identity Center"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**User pools** handle sign-up and federation with Google. **Identity pools** exchange the token for temporary credentials, and the policy variable `${cognito-identity.amazonaws.com:sub}` restricts each user to their own prefix.",
        "ko": "**사용자 풀**이 가입과 Google 연동을 처리하고, **자격 증명 풀**이 토큰을 임시 자격 증명으로 바꿉니다. 정책 변수 `${cognito-identity.amazonaws.com:sub}`로 사용자마다 자기 접두사만 쓰게 제한합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Public writes are insecure and do not isolate users.",
          "ko": "퍼블릭 쓰기는 안전하지 않고 사용자를 격리하지도 못합니다."
        },
        "B": {
          "en": "IAM users do not scale to millions of app users and require long-term keys.",
          "ko": "IAM 사용자는 수백만 앱 사용자로 확장되지 않고 장기 키가 필요합니다."
        },
        "D": {
          "en": "Identity Center is for workforce access, not customer-facing apps.",
          "ko": "Identity Center는 직원용이며 고객용 앱에는 맞지 않습니다."
        }
      }
    },
    {
      "id": "real1-27",
      "number": 27,
      "domain": "cost",
      "tags": [
        "Amazon EBS",
        "gp2 to gp3",
        "Storage Cost"
      ],
      "question": {
        "en": "A company has 300 TB of EBS gp2 volumes attached to many workloads. None of the workloads needs more than 3,000 IOPS or 125 MiB/s per volume. The company wants to reduce EBS costs without downtime.\nWhat should a solutions architect recommend?",
        "ko": "회사는 여러 워크로드에 연결된 300TB의 EBS gp2 볼륨이 있습니다. 볼륨당 3,000 IOPS나 125MiB/s를 넘게 필요한 워크로드는 없습니다. 중단 없이 EBS 비용을 줄이려 합니다.\n솔루션스 아키텍트는 무엇을 권장해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Snapshot the volumes and delete them",
          "ko": "볼륨 스냅샷을 만들고 삭제한다"
        },
        {
          "k": "B",
          "en": "Change the volumes to io1",
          "ko": "볼륨을 io1로 바꾼다"
        },
        {
          "k": "C",
          "en": "Migrate the volumes to sc1",
          "ko": "볼륨을 sc1로 마이그레이션한다"
        },
        {
          "k": "D",
          "en": "Modify the volumes to gp3 using Elastic Volumes",
          "ko": "Elastic Volumes로 볼륨을 gp3로 수정한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**gp3** is about 20% cheaper per GB than gp2 and includes a baseline of 3,000 IOPS and 125 MiB/s. **Elastic Volumes** changes the type online without detaching.",
        "ko": "**gp3**는 gp2보다 GB당 약 20% 싸고 기본 3,000 IOPS와 125MiB/s를 포함합니다. **Elastic Volumes**로 분리하지 않고 온라인 상태에서 유형을 바꿀 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "The workloads still need the volumes.",
          "ko": "워크로드가 여전히 볼륨을 필요로 합니다."
        },
        "B": {
          "en": "io1 is more expensive.",
          "ko": "io1이 더 비쌉니다."
        },
        "C": {
          "en": "Cold HDD is unsuitable for general workloads and boot volumes.",
          "ko": "콜드 HDD는 일반 워크로드와 부팅 볼륨에 맞지 않습니다."
        }
      }
    },
    {
      "id": "real1-28",
      "number": 28,
      "domain": "secure",
      "tags": [
        "AWS Systems Manager",
        "Session Manager",
        "Bastion Host"
      ],
      "question": {
        "en": "Administrators currently connect to Linux instances in private subnets through a bastion host with SSH keys. The security team wants to remove the bastion host, close inbound port 22, and log every session command to S3.\nWhich solution meets these requirements?",
        "ko": "관리자는 현재 SSH 키로 배스천 호스트를 거쳐 프라이빗 서브넷의 Linux 인스턴스에 접속합니다. 보안팀은 배스천 호스트를 없애고, 인바운드 22번 포트를 닫고, 모든 세션 명령을 S3에 기록하려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move the instances to public subnets with Elastic IP addresses",
          "ko": "인스턴스를 탄력적 IP가 있는 퍼블릭 서브넷으로 옮긴다"
        },
        {
          "k": "B",
          "en": "Use AWS Systems Manager Session Manager with the SSM Agent and an instance profile, and enable session logging to S3",
          "ko": "SSM Agent와 인스턴스 프로필로 Systems Manager Session Manager를 사용하고 S3 세션 로깅을 켠다"
        },
        {
          "k": "C",
          "en": "Set up AWS Client VPN and keep using SSH keys",
          "ko": "AWS Client VPN을 구성하고 SSH 키를 계속 사용한다"
        },
        {
          "k": "D",
          "en": "Use EC2 Instance Connect from the internet with port 22 open to 0.0.0.0/0",
          "ko": "포트 22를 0.0.0.0/0에 열고 인터넷에서 EC2 Instance Connect를 사용한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Session Manager** opens shells through the SSM Agent's outbound connection, so no inbound ports or bastion are needed. Access is controlled by IAM and sessions can be logged to S3 or CloudWatch Logs.",
        "ko": "**Session Manager**는 SSM Agent의 아웃바운드 연결로 셸을 열기 때문에 인바운드 포트나 배스천이 필요 없습니다. 접근은 IAM으로 제어하고 세션은 S3나 CloudWatch Logs에 기록할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Increases exposure.",
          "ko": "노출만 늘어납니다."
        },
        "C": {
          "en": "Still needs port 22 and SSH key management, and does not log commands.",
          "ko": "여전히 22번 포트와 SSH 키 관리가 필요하고 명령도 기록하지 않습니다."
        },
        "D": {
          "en": "Opens port 22 to the internet.",
          "ko": "22번 포트를 인터넷에 엽니다."
        }
      }
    },
    {
      "id": "real1-29",
      "number": 29,
      "domain": "performance",
      "tags": [
        "DynamoDB Accelerator",
        "Amazon DynamoDB",
        "Microsecond Latency"
      ],
      "question": {
        "en": "A real-time bidding application reads item data from Amazon DynamoDB. Read latency is single-digit milliseconds, but the business now needs microsecond read latency for the same hot items without changing the data model, and with minimal application code changes.\nWhich solution meets these requirements?",
        "ko": "실시간 입찰 애플리케이션이 Amazon DynamoDB에서 항목을 읽습니다. 읽기 지연은 한 자릿수 밀리초지만, 이제 데이터 모델을 바꾸지 않고 애플리케이션 코드 변경도 최소화하면서 같은 인기 항목에 마이크로초 지연이 필요합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the table's read capacity units",
          "ko": "테이블 읽기 용량 단위를 늘린다"
        },
        {
          "k": "B",
          "en": "Add a global secondary index",
          "ko": "글로벌 보조 인덱스를 추가한다"
        },
        {
          "k": "C",
          "en": "Deploy a DynamoDB Accelerator (DAX) cluster and use the DAX client",
          "ko": "DynamoDB Accelerator(DAX) 클러스터를 배포하고 DAX 클라이언트를 사용한다"
        },
        {
          "k": "D",
          "en": "Use strongly consistent reads",
          "ko": "강력한 일관된 읽기를 사용한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**DAX** is an in-memory cache for DynamoDB with microsecond reads. Its client is API-compatible with DynamoDB, so only the client initialization changes.",
        "ko": "**DAX**는 마이크로초 읽기를 제공하는 DynamoDB 인메모리 캐시입니다. 클라이언트가 DynamoDB API와 호환되어 클라이언트 초기화만 바꾸면 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "More capacity avoids throttling but does not reach microseconds.",
          "ko": "용량을 늘리면 스로틀링은 피하지만 마이크로초가 되지는 않습니다."
        },
        "B": {
          "en": "Adds access patterns, not speed.",
          "ko": "접근 패턴을 늘릴 뿐 속도를 높이지 않습니다."
        },
        "D": {
          "en": "Strong consistency does not lower latency.",
          "ko": "강력한 일관성은 지연을 줄이지 않습니다."
        }
      }
    },
    {
      "id": "real1-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "Amazon EC2 Auto Scaling",
        "Self-Healing",
        "Single Instance"
      ],
      "question": {
        "en": "A legacy license server can run on only one EC2 instance at a time. If the instance or its Availability Zone fails, a replacement must start automatically in another AZ with the same configuration. A few minutes of downtime is acceptable.\nWhich solution is the MOST cost-effective?",
        "ko": "레거시 라이선스 서버는 한 번에 EC2 인스턴스 하나에서만 실행할 수 있습니다. 인스턴스나 그 가용 영역이 장애 나면 같은 구성의 대체 인스턴스가 다른 AZ에서 자동으로 시작되어야 합니다. 몇 분의 중단은 허용됩니다.\n가장 비용 효율적인 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Take daily AMIs and launch manually when needed",
          "ko": "매일 AMI를 만들고 필요할 때 수동으로 시작한다"
        },
        {
          "k": "B",
          "en": "Create an Auto Scaling group with minimum, maximum and desired capacity of 1 across multiple AZs, using a launch template",
          "ko": "시작 템플릿을 쓰고 여러 AZ에 걸쳐 최소·최대·원하는 용량을 모두 1로 둔 Auto Scaling 그룹을 만든다"
        },
        {
          "k": "C",
          "en": "Run two instances in different AZs behind a Network Load Balancer",
          "ko": "서로 다른 AZ의 인스턴스 2개를 Network Load Balancer 뒤에서 실행한다"
        },
        {
          "k": "D",
          "en": "Create a CloudWatch alarm that reboots the instance",
          "ko": "인스턴스를 재부팅하는 CloudWatch 경보를 만든다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "An **Auto Scaling group of 1** across multiple AZs automatically replaces a failed instance, in another AZ if needed, at the cost of one instance.",
        "ko": "여러 AZ에 걸친 **크기 1의 Auto Scaling 그룹**은 실패한 인스턴스를 필요하면 다른 AZ에 자동으로 다시 만들며, 비용은 인스턴스 1대분입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Manual recovery is not automatic.",
          "ko": "수동 복구는 자동이 아닙니다."
        },
        "C": {
          "en": "The license allows only one running instance, and two cost double.",
          "ko": "라이선스상 한 대만 실행할 수 있고 비용도 두 배입니다."
        },
        "D": {
          "en": "A reboot does not help if the AZ fails.",
          "ko": "AZ가 장애 나면 재부팅으로는 소용없습니다."
        }
      }
    },
    {
      "id": "real1-31",
      "number": 31,
      "domain": "secure",
      "tags": [
        "AWS Secrets Manager",
        "Amazon RDS",
        "Credential Rotation"
      ],
      "question": {
        "en": "An application on EC2 connects to an Amazon RDS for PostgreSQL database with a user name and password stored in a configuration file. A new policy requires that database credentials be rotated automatically every 30 days without code changes on each rotation.\nWhich solution meets these requirements with the LEAST operational overhead?",
        "ko": "EC2의 애플리케이션이 구성 파일에 저장된 사용자 이름과 암호로 Amazon RDS for PostgreSQL에 연결합니다. 새 정책은 DB 자격 증명을 30일마다 자동 교체하고, 교체할 때마다 코드를 바꾸지 않아야 한다고 요구합니다.\n운영 부담이 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the credentials in an encrypted S3 object and trigger a Lambda function from S3 events to rotate them",
          "ko": "자격 증명을 암호화된 S3 객체에 저장하고 S3 이벤트로 Lambda를 호출해 교체한다"
        },
        {
          "k": "B",
          "en": "Store the credentials in AWS Secrets Manager with managed rotation enabled, and have the application retrieve the secret at runtime",
          "ko": "자격 증명을 관리형 교체가 켜진 AWS Secrets Manager에 저장하고, 애플리케이션이 런타임에 보안 암호를 가져오게 한다"
        },
        {
          "k": "C",
          "en": "Store the credentials in Systems Manager Parameter Store as a SecureString and rotate them with a cron job on the instance",
          "ko": "자격 증명을 Parameter Store SecureString으로 저장하고 인스턴스의 cron 작업으로 교체한다"
        },
        {
          "k": "D",
          "en": "Encrypt the configuration file with AWS KMS and replace the file every 30 days",
          "ko": "구성 파일을 AWS KMS로 암호화하고 30일마다 파일을 교체한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Secrets Manager** has built-in rotation for RDS that updates both the database and the secret on a schedule. The app reads the current value at runtime, so no code changes are needed.",
        "ko": "**Secrets Manager**는 RDS용 교체 기능이 내장되어 일정에 따라 DB와 보안 암호를 함께 갱신합니다. 앱은 런타임에 현재 값을 읽으므로 코드 변경이 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Custom-built rotation that also requires the app to parse S3 objects; more overhead.",
          "ko": "직접 만든 교체 로직이고 앱이 S3 객체도 읽어야 해 부담이 더 큽니다."
        },
        "C": {
          "en": "Parameter Store has no built-in rotation; a custom cron job is extra work and a single point of failure.",
          "ko": "Parameter Store에는 내장 교체가 없고, 직접 만든 cron 작업은 부담이자 단일 장애 지점입니다."
        },
        "D": {
          "en": "Manual file replacement is not automatic rotation.",
          "ko": "파일을 수동 교체하는 것은 자동 교체가 아닙니다."
        }
      }
    },
    {
      "id": "real1-32",
      "number": 32,
      "domain": "resilient",
      "tags": [
        "Amazon Route 53",
        "Failover Routing",
        "Static Website"
      ],
      "question": {
        "en": "A company's web application runs in a single Region. If the application becomes unhealthy, the company wants users automatically sent to a static \"under maintenance\" page hosted in Amazon S3.\nWhich solution meets this requirement?",
        "ko": "회사 웹 애플리케이션은 단일 리전에서 실행됩니다. 애플리케이션이 비정상이 되면 사용자를 Amazon S3에 호스팅한 정적 \"점검 중\" 페이지로 자동으로 보내려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Route 53 failover routing with a health check on the primary record and the S3 website as the secondary record",
          "ko": "기본 레코드에 상태 확인을 둔 Route 53 장애 조치 라우팅과 S3 웹사이트를 보조 레코드로 사용"
        },
        {
          "k": "B",
          "en": "Configure the ALB to redirect to S3 when CPU is high",
          "ko": "CPU가 높을 때 ALB가 S3로 리디렉션하도록 구성한다"
        },
        {
          "k": "C",
          "en": "Use Route 53 weighted routing with 90% to the application and 10% to S3",
          "ko": "Route 53 가중치 라우팅으로 애플리케이션 90%, S3 10%"
        },
        {
          "k": "D",
          "en": "Use Route 53 geolocation routing",
          "ko": "Route 53 지리적 위치 라우팅을 사용한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Failover routing** answers with the primary while its **health check** passes and switches to the secondary (S3 static site) when it fails.",
        "ko": "**장애 조치 라우팅**은 **상태 확인**이 통과하는 동안 기본 레코드로 응답하고, 실패하면 보조 레코드(S3 정적 사이트)로 전환합니다."
      },
      "why_wrong": {
        "B": {
          "en": "High CPU is not the same as unhealthy, and ALB has no such rule.",
          "ko": "CPU가 높다고 비정상인 것도 아니고 ALB에 그런 규칙도 없습니다."
        },
        "C": {
          "en": "Sends 10% of users to the maintenance page even when healthy.",
          "ko": "정상일 때도 사용자 10%를 점검 페이지로 보냅니다."
        },
        "D": {
          "en": "Routes by location, not health.",
          "ko": "상태가 아니라 위치 기준입니다."
        }
      }
    },
    {
      "id": "real1-33",
      "number": 33,
      "domain": "performance",
      "tags": [
        "Amazon CloudFront",
        "Caching",
        "Global Users"
      ],
      "question": {
        "en": "A news website hosted on EC2 instances behind an ALB in us-west-2 has readers worldwide. Readers in Asia and Europe report slow page loads. Most of the content is images, CSS and articles that change every few minutes.\nWhich solution will MOST improve performance for these readers?",
        "ko": "us-west-2의 ALB 뒤 EC2 인스턴스에서 호스팅하는 뉴스 웹사이트는 전 세계 독자가 있습니다. 아시아와 유럽 독자가 페이지 로드가 느리다고 합니다. 콘텐츠 대부분은 이미지, CSS, 몇 분마다 바뀌는 기사입니다.\n이 독자들의 성능을 가장 크게 개선하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable cross-zone load balancing on the ALB",
          "ko": "ALB의 교차 영역 로드 밸런싱을 켠다"
        },
        {
          "k": "B",
          "en": "Increase the instance size in us-west-2",
          "ko": "us-west-2의 인스턴스 크기를 키운다"
        },
        {
          "k": "C",
          "en": "Move the instances to a cluster placement group",
          "ko": "인스턴스를 클러스터 배치 그룹으로 옮긴다"
        },
        {
          "k": "D",
          "en": "Deploy an Amazon CloudFront distribution in front of the ALB with appropriate cache TTLs",
          "ko": "ALB 앞에 적절한 캐시 TTL을 둔 Amazon CloudFront 배포를 둔다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**CloudFront** caches content at edge locations close to readers, and even short TTLs (minutes) cut most round trips to the distant origin.",
        "ko": "**CloudFront**는 독자와 가까운 엣지 로케이션에 콘텐츠를 캐시합니다. TTL이 몇 분으로 짧아도 먼 원본까지 가는 왕복을 대부분 줄입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Balances load inside one Region only.",
          "ko": "한 리전 안에서만 부하를 나눕니다."
        },
        "B": {
          "en": "Network distance, not server capacity, is the problem.",
          "ko": "문제는 서버 용량이 아니라 네트워크 거리입니다."
        },
        "C": {
          "en": "Lowers latency between instances, not to users.",
          "ko": "인스턴스 간 지연을 줄일 뿐 사용자와는 무관합니다."
        }
      }
    },
    {
      "id": "real1-34",
      "number": 34,
      "domain": "secure",
      "tags": [
        "Network ACL",
        "IP Blocking",
        "Amazon VPC"
      ],
      "question": {
        "en": "A security engineer finds that a single IP address is scanning all instances in a public subnet. The instances are behind no load balancer, and the team wants to block that IP for the whole subnet immediately while all other traffic continues.\nWhat should the engineer do?",
        "ko": "보안 엔지니어가 한 IP 주소가 퍼블릭 서브넷의 모든 인스턴스를 스캔하는 것을 발견했습니다. 인스턴스 앞에 로드 밸런서는 없으며, 다른 트래픽은 유지한 채 서브넷 전체에서 그 IP를 즉시 차단하려 합니다.\n엔지니어는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add an inbound deny rule for the IP to the subnet's network ACL with a rule number lower than the allow rules",
          "ko": "서브넷 네트워크 ACL에 허용 규칙보다 낮은 번호로 해당 IP 인바운드 거부 규칙을 추가한다"
        },
        {
          "k": "B",
          "en": "Add a deny rule for the IP to every security group",
          "ko": "모든 보안 그룹에 해당 IP 거부 규칙을 추가한다"
        },
        {
          "k": "C",
          "en": "Enable VPC Flow Logs on the subnet",
          "ko": "서브넷에 VPC 흐름 로그를 켠다"
        },
        {
          "k": "D",
          "en": "Remove the internet gateway route",
          "ko": "인터넷 게이트웨이 라우트를 제거한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Network ACLs** support explicit **deny** rules and are evaluated in rule-number order, so a low-numbered deny blocks the IP for the whole subnet.",
        "ko": "**네트워크 ACL**은 명시적 **거부** 규칙을 지원하고 규칙 번호 순으로 평가되므로, 낮은 번호의 거부 규칙이 서브넷 전체에서 그 IP를 막습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Security groups support only allow rules.",
          "ko": "보안 그룹은 허용 규칙만 지원합니다."
        },
        "C": {
          "en": "Flow logs only record traffic.",
          "ko": "흐름 로그는 트래픽을 기록할 뿐입니다."
        },
        "D": {
          "en": "Cuts off all internet traffic, not just the attacker.",
          "ko": "공격자뿐 아니라 모든 인터넷 트래픽이 끊깁니다."
        }
      }
    },
    {
      "id": "real1-35",
      "number": 35,
      "domain": "cost",
      "tags": [
        "Amazon CloudFront",
        "Data Transfer Cost",
        "Amazon S3"
      ],
      "question": {
        "en": "A company serves 200 TB per month of software downloads directly from an S3 bucket to users worldwide. Data transfer out from S3 is the largest item on the bill.\nWhich solution will MOST reduce the cost of delivering the files?",
        "ko": "회사는 매월 200TB의 소프트웨어 다운로드를 S3 버킷에서 전 세계 사용자에게 직접 제공합니다. S3 데이터 송신이 청구서에서 가장 큰 항목입니다.\n파일 전송 비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move the files to S3 Standard-IA",
          "ko": "파일을 S3 Standard-IA로 옮긴다"
        },
        {
          "k": "B",
          "en": "Serve the files through an Amazon CloudFront distribution with the bucket as the origin",
          "ko": "버킷을 원본으로 둔 Amazon CloudFront 배포로 파일을 제공한다"
        },
        {
          "k": "C",
          "en": "Copy the bucket to every Region with Cross-Region Replication",
          "ko": "Cross-Region Replication으로 모든 리전에 버킷을 복사한다"
        },
        {
          "k": "D",
          "en": "Enable S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration을 켠다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Transfer from S3 to **CloudFront** is free, and CloudFront's data transfer out rates are generally lower than S3's (with volume tiers), while caching also improves speed.",
        "ko": "S3에서 **CloudFront**로의 전송은 무료이고, CloudFront의 데이터 송신 요금은 (구간 할인 포함) 대체로 S3보다 낮으며, 캐싱으로 속도도 빨라집니다."
      },
      "why_wrong": {
        "A": {
          "en": "Lowers storage cost slightly but adds retrieval fees on every download.",
          "ko": "스토리지 비용은 조금 줄지만 다운로드마다 검색 요금이 붙습니다."
        },
        "C": {
          "en": "Adds replication and storage costs; still pays S3 egress.",
          "ko": "복제와 스토리지 비용이 늘고 S3 송신 요금도 그대로입니다."
        },
        "D": {
          "en": "Adds a per-GB charge on top.",
          "ko": "GB당 요금이 추가됩니다."
        }
      }
    },
    {
      "id": "real1-36",
      "number": 36,
      "domain": "cost",
      "tags": [
        "S3 Lifecycle",
        "S3 Glacier Deep Archive",
        "Archiving"
      ],
      "question": {
        "en": "A healthcare company must retain medical images for 10 years. Images are viewed frequently in the first 30 days, rarely between 30 and 180 days with millisecond access when needed, and almost never after 180 days, when a 48-hour retrieval time is acceptable.\nWhich lifecycle configuration is the MOST cost-effective?",
        "ko": "의료 회사는 의료 영상을 10년간 보관해야 합니다. 처음 30일은 자주 조회하고, 30~180일에는 드물게 조회하지만 필요하면 밀리초 접근이 필요하며, 180일 이후에는 거의 조회하지 않고 48시간 검색 시간도 허용됩니다.\n가장 비용 효율적인 수명 주기 구성은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Standard → S3 Standard-IA after 30 days → S3 Glacier Deep Archive after 180 days, expire after 10 years",
          "ko": "S3 Standard → 30일 후 S3 Standard-IA → 180일 후 S3 Glacier Deep Archive, 10년 후 만료"
        },
        {
          "k": "B",
          "en": "S3 Standard → S3 Glacier Flexible Retrieval after 30 days, expire after 10 years",
          "ko": "S3 Standard → 30일 후 S3 Glacier Flexible Retrieval, 10년 후 만료"
        },
        {
          "k": "C",
          "en": "S3 Standard for 10 years",
          "ko": "10년간 S3 Standard"
        },
        {
          "k": "D",
          "en": "S3 Standard → S3 One Zone-IA after 30 days → S3 Glacier Instant Retrieval after 180 days",
          "ko": "S3 Standard → 30일 후 S3 One Zone-IA → 180일 후 S3 Glacier Instant Retrieval"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Standard-IA** keeps millisecond access at lower storage cost for rarely read data, and **Glacier Deep Archive** is the cheapest class, with retrieval within 12–48 hours.",
        "ko": "**Standard-IA**는 드물게 읽는 데이터를 더 싼 스토리지 비용으로 밀리초 접근을 유지하고, **Glacier Deep Archive**는 12~48시간 안에 검색되는 가장 저렴한 클래스입니다."
      },
      "why_wrong": {
        "B": {
          "en": "Flexible Retrieval needs minutes to hours, which breaks the 30–180 day millisecond requirement.",
          "ko": "Flexible Retrieval은 몇 분~몇 시간이 걸려 30~180일의 밀리초 요구를 어깁니다."
        },
        "C": {
          "en": "Most expensive.",
          "ko": "가장 비쌉니다."
        },
        "D": {
          "en": "One Zone-IA risks losing medical records in an AZ failure, and Instant Retrieval costs more than Deep Archive for long-term storage.",
          "ko": "One Zone-IA는 AZ 장애 시 의료 기록을 잃을 수 있고, 장기 보관에는 Instant Retrieval이 Deep Archive보다 비쌉니다."
        }
      }
    },
    {
      "id": "real1-37",
      "number": 37,
      "domain": "secure",
      "tags": [
        "AWS Config",
        "Auto Remediation",
        "Compliance"
      ],
      "question": {
        "en": "A company must ensure that S3 buckets in its account never stay publicly readable. If someone makes a bucket public, the setting must be reverted automatically within minutes and the event recorded for auditors.\nWhich solution meets these requirements?",
        "ko": "회사는 계정의 S3 버킷이 퍼블릭 읽기 상태로 남지 않도록 해야 합니다. 누군가 버킷을 공개하면 몇 분 안에 자동으로 되돌리고 감사용으로 기록해야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use the AWS Config managed rule s3-bucket-public-read-prohibited with an automatic remediation action using Systems Manager Automation",
          "ko": "AWS Config 관리형 규칙 s3-bucket-public-read-prohibited에 Systems Manager Automation 자동 수정 작업을 연결한다"
        },
        {
          "k": "B",
          "en": "Use Trusted Advisor to check bucket permissions weekly",
          "ko": "Trusted Advisor로 매주 버킷 권한을 점검한다"
        },
        {
          "k": "C",
          "en": "Run a daily Lambda function that lists all buckets and emails the security team",
          "ko": "모든 버킷을 나열해 보안팀에 메일을 보내는 Lambda를 매일 실행한다"
        },
        {
          "k": "D",
          "en": "Enable S3 server access logging on all buckets",
          "ko": "모든 버킷에 S3 서버 액세스 로깅을 켠다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**AWS Config** evaluates buckets when their configuration changes and keeps a compliance history. An **automatic remediation** through an SSM Automation document reverts the setting without human action.",
        "ko": "**AWS Config**는 구성이 바뀔 때 버킷을 평가하고 규정 준수 이력을 남깁니다. SSM Automation 문서로 **자동 수정**을 걸면 사람 개입 없이 설정을 되돌립니다."
      },
      "why_wrong": {
        "B": {
          "en": "Weekly checks without remediation.",
          "ko": "주 단위 점검이고 수정 기능이 없습니다."
        },
        "C": {
          "en": "Daily, not within minutes, and does not remediate.",
          "ko": "하루 단위라 몇 분 안에 처리하지 못하고 수정도 하지 않습니다."
        },
        "D": {
          "en": "Logs access only; does not detect or fix configuration.",
          "ko": "접근만 기록할 뿐 구성을 탐지하거나 고치지 않습니다."
        }
      }
    },
    {
      "id": "real1-38",
      "number": 38,
      "domain": "resilient",
      "tags": [
        "Amazon DynamoDB",
        "Global Tables",
        "Multi-Region"
      ],
      "question": {
        "en": "A gaming company stores player profiles in Amazon DynamoDB. Players in North America and Europe must be able to read and write their profiles with low latency, and the game must keep working if one Region becomes unavailable.\nWhich solution meets these requirements?",
        "ko": "게임 회사는 플레이어 프로필을 Amazon DynamoDB에 저장합니다. 북미와 유럽 플레이어가 낮은 지연으로 프로필을 읽고 써야 하며, 한 리전을 쓸 수 없어도 게임은 계속 동작해야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Point-in-time recovery with daily exports to the other Region",
          "ko": "특정 시점 복구와 다른 리전으로 매일 내보내기"
        },
        {
          "k": "B",
          "en": "DynamoDB global tables with replicas in both Regions",
          "ko": "두 리전에 복제본을 둔 DynamoDB 글로벌 테이블"
        },
        {
          "k": "C",
          "en": "DynamoDB Accelerator (DAX) in each Region",
          "ko": "리전마다 DynamoDB Accelerator(DAX)"
        },
        {
          "k": "D",
          "en": "DynamoDB Streams to a Lambda function that copies items to a table in the other Region",
          "ko": "DynamoDB Streams와 Lambda로 다른 리전 테이블에 항목을 복사"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Global tables** provide fully managed **multi-active** replication: each Region accepts reads and writes locally, and the other Region keeps serving if one fails.",
        "ko": "**글로벌 테이블**은 완전 관리형 **다중 활성** 복제를 제공합니다. 각 리전이 로컬에서 읽기·쓰기를 받고, 한 리전이 장애 나도 다른 리전이 계속 서비스합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Daily exports give large data loss and no active writes.",
          "ko": "매일 내보내기는 데이터 손실이 크고 다른 리전에서 쓰기도 못 합니다."
        },
        "C": {
          "en": "DAX is a cache in one Region, not replication.",
          "ko": "DAX는 한 리전의 캐시이지 복제가 아닙니다."
        },
        "D": {
          "en": "Custom one-way replication with conflict handling left to you.",
          "ko": "직접 만든 단방향 복제이고 충돌 처리도 직접 해야 합니다."
        }
      }
    },
    {
      "id": "real1-39",
      "number": 39,
      "domain": "performance",
      "tags": [
        "Amazon Aurora Serverless v2",
        "Unpredictable Workload",
        "Auto Scaling"
      ],
      "question": {
        "en": "A SaaS startup's database load is highly unpredictable: near zero at night and sudden spikes of 20x during marketing campaigns. The team wants a MySQL-compatible relational database that scales capacity in fine-grained steps within seconds without manual intervention.\nWhich solution meets these requirements?",
        "ko": "SaaS 스타트업의 DB 부하는 예측이 매우 어렵습니다. 밤에는 거의 0이고 마케팅 캠페인 때 갑자기 20배로 늘어납니다. 수동 개입 없이 몇 초 안에 세밀한 단위로 용량이 조정되는 MySQL 호환 관계형 DB를 원합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon RDS for MySQL with storage autoscaling",
          "ko": "스토리지 자동 확장을 켠 Amazon RDS for MySQL"
        },
        {
          "k": "B",
          "en": "Amazon DynamoDB on-demand",
          "ko": "Amazon DynamoDB 온디맨드"
        },
        {
          "k": "C",
          "en": "Amazon Aurora Serverless v2",
          "ko": "Amazon Aurora Serverless v2"
        },
        {
          "k": "D",
          "en": "Amazon RDS for MySQL with a scheduled instance resize",
          "ko": "인스턴스 크기를 예약 변경하는 Amazon RDS for MySQL"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Aurora Serverless v2** scales compute in fine-grained ACU increments within seconds based on load, while remaining MySQL-compatible.",
        "ko": "**Aurora Serverless v2**는 부하에 따라 몇 초 안에 ACU 단위로 컴퓨팅을 세밀하게 조정하며 MySQL과 호환됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Storage autoscaling does not scale compute.",
          "ko": "스토리지 자동 확장은 컴퓨팅을 조정하지 않습니다."
        },
        "B": {
          "en": "Not relational or MySQL-compatible.",
          "ko": "관계형도 MySQL 호환도 아닙니다."
        },
        "D": {
          "en": "Spikes are unpredictable, so a schedule does not fit; resizing also causes downtime.",
          "ko": "급증이 예측 불가라 일정이 맞지 않고, 크기 변경 때 중단도 생깁니다."
        }
      }
    },
    {
      "id": "real1-40",
      "number": 40,
      "domain": "resilient",
      "tags": [
        "S3 Cross-Region Replication",
        "Disaster Recovery",
        "Amazon S3"
      ],
      "question": {
        "en": "A company stores critical documents in an S3 bucket in eu-west-1. For disaster recovery, new and updated objects must be copied automatically to a bucket in eu-central-1, and 99.99% of objects must be replicated within 15 minutes.\nWhich solution meets these requirements?",
        "ko": "회사는 eu-west-1의 S3 버킷에 중요 문서를 저장합니다. 재해 복구를 위해 새로 만들거나 수정한 객체를 eu-central-1 버킷으로 자동 복사해야 하며, 객체의 99.99%가 15분 안에 복제되어야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an S3 Lifecycle rule that copies objects to the other Region",
          "ko": "객체를 다른 리전으로 복사하는 S3 수명 주기 규칙을 만든다"
        },
        {
          "k": "B",
          "en": "Run the aws s3 sync command every 15 minutes from an EC2 instance",
          "ko": "EC2 인스턴스에서 15분마다 aws s3 sync를 실행한다"
        },
        {
          "k": "C",
          "en": "Enable versioning on both buckets and configure S3 Cross-Region Replication with S3 Replication Time Control",
          "ko": "두 버킷에 버전 관리를 켜고 S3 복제 시간 제어(RTC)를 사용하는 S3 리전 간 복제를 구성한다"
        },
        {
          "k": "D",
          "en": "Use S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration을 사용한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**CRR** requires versioning on both buckets and copies objects asynchronously. **Replication Time Control** adds an SLA of 99.99% of objects within 15 minutes with metrics.",
        "ko": "**CRR**은 두 버킷 모두 버전 관리가 필요하며 객체를 비동기 복사합니다. **복제 시간 제어(RTC)**는 15분 안에 객체 99.99% 복제라는 SLA와 지표를 제공합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Lifecycle rules transition or expire objects; they cannot copy to another Region.",
          "ko": "수명 주기 규칙은 전환·만료만 하고 다른 리전으로 복사하지 못합니다."
        },
        "B": {
          "en": "Self-managed, not event driven, and has no SLA.",
          "ko": "직접 관리해야 하고 이벤트 기반도 아니며 SLA도 없습니다."
        },
        "D": {
          "en": "Speeds up uploads; does not replicate.",
          "ko": "업로드 속도만 높일 뿐 복제하지 않습니다."
        }
      }
    },
    {
      "id": "real1-41",
      "number": 41,
      "domain": "secure",
      "tags": [
        "S3 Object Lock",
        "WORM",
        "Compliance"
      ],
      "question": {
        "en": "A financial firm must store trade records in Amazon S3 for 7 years so that no one, including the root user, can delete or overwrite them during that time.\nWhich configuration meets this requirement?",
        "ko": "금융 회사는 거래 기록을 Amazon S3에 7년간 저장해야 하며, 그 기간 동안 루트 사용자를 포함한 누구도 삭제하거나 덮어쓸 수 없어야 합니다.\n이를 충족하는 구성은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A bucket policy that denies s3:DeleteObject for all principals",
          "ko": "모든 보안 주체의 s3:DeleteObject를 거부하는 버킷 정책"
        },
        {
          "k": "B",
          "en": "S3 Versioning with MFA Delete",
          "ko": "MFA Delete를 켠 S3 버전 관리"
        },
        {
          "k": "C",
          "en": "S3 Object Lock in compliance mode with a 7-year retention period",
          "ko": "보존 기간 7년의 규정 준수 모드 S3 객체 잠금"
        },
        {
          "k": "D",
          "en": "S3 Object Lock in governance mode with a 7-year retention period",
          "ko": "보존 기간 7년의 거버넌스 모드 S3 객체 잠금"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Compliance mode** prevents any user, including root, from deleting or shortening retention of a locked object version until the period ends.",
        "ko": "**규정 준수 모드**에서는 보존 기간이 끝날 때까지 루트를 포함한 누구도 잠긴 객체 버전을 삭제하거나 보존 기간을 줄일 수 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "An administrator or root can change the bucket policy.",
          "ko": "관리자나 루트가 버킷 정책을 바꿀 수 있습니다."
        },
        "B": {
          "en": "MFA Delete adds a step but an authorized root user can still delete.",
          "ko": "MFA Delete는 단계를 추가할 뿐 권한 있는 루트는 여전히 삭제할 수 있습니다."
        },
        "D": {
          "en": "Users with s3:BypassGovernanceRetention can override governance mode.",
          "ko": "s3:BypassGovernanceRetention 권한이 있으면 거버넌스 모드를 우회할 수 있습니다."
        }
      }
    },
    {
      "id": "real1-42",
      "number": 42,
      "domain": "performance",
      "tags": [
        "S3 Transfer Acceleration",
        "Global Uploads"
      ],
      "question": {
        "en": "Users around the world upload video files of 1–5 GB to a single S3 bucket in us-east-1. Users far from the Region report slow uploads over the internet.\nWhich solution will improve upload speed with the LEAST change to the application?",
        "ko": "전 세계 사용자가 us-east-1의 S3 버킷 하나에 1~5GB 동영상을 업로드합니다. 리전에서 먼 사용자는 인터넷 업로드가 느리다고 합니다.\n애플리케이션 변경을 가장 적게 하면서 업로드 속도를 개선하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Transfer Acceleration and use the accelerate endpoint",
          "ko": "S3 Transfer Acceleration을 켜고 가속 엔드포인트를 사용한다"
        },
        {
          "k": "B",
          "en": "Put an ALB in front of the bucket",
          "ko": "버킷 앞에 ALB를 둔다"
        },
        {
          "k": "C",
          "en": "Use AWS Direct Connect from each user",
          "ko": "사용자마다 AWS Direct Connect를 쓴다"
        },
        {
          "k": "D",
          "en": "Create buckets in every Region and replicate them",
          "ko": "모든 리전에 버킷을 만들고 복제한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Transfer Acceleration** sends uploads to the nearest edge location and over the optimized AWS backbone to the bucket. Only the endpoint name changes.",
        "ko": "**Transfer Acceleration**은 업로드를 가장 가까운 엣지 로케이션으로 보내 최적화된 AWS 백본으로 버킷까지 전달합니다. 엔드포인트 이름만 바꾸면 됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "An ALB cannot front S3 for uploads like this.",
          "ko": "ALB를 이런 식으로 S3 업로드 앞에 둘 수 없습니다."
        },
        "C": {
          "en": "Not feasible for end users worldwide.",
          "ko": "전 세계 최종 사용자에게는 불가능합니다."
        },
        "D": {
          "en": "Large application change and extra storage cost.",
          "ko": "애플리케이션 변경이 크고 스토리지 비용이 늘어납니다."
        }
      }
    },
    {
      "id": "real1-43",
      "number": 43,
      "domain": "resilient",
      "tags": [
        "Amazon SQS",
        "Decoupling",
        "Visibility Timeout"
      ],
      "question": {
        "en": "An order service sends messages to an Amazon SQS standard queue. Worker instances take up to 4 minutes to process an order. The team notices that some orders are processed twice by different workers.\nWhat is the MOST likely fix?",
        "ko": "주문 서비스가 Amazon SQS 표준 대기열로 메시지를 보냅니다. 워커 인스턴스는 주문 하나를 처리하는 데 최대 4분이 걸립니다. 일부 주문이 서로 다른 워커에 의해 두 번 처리되는 것이 발견되었습니다.\n가장 가능성 높은 해결책은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add more worker instances",
          "ko": "워커 인스턴스를 늘린다"
        },
        {
          "k": "B",
          "en": "Decrease the message retention period",
          "ko": "메시지 보존 기간을 줄인다"
        },
        {
          "k": "C",
          "en": "Increase the visibility timeout to longer than the maximum processing time",
          "ko": "가시성 제한 시간을 최대 처리 시간보다 길게 늘린다"
        },
        {
          "k": "D",
          "en": "Enable long polling",
          "ko": "긴 폴링을 켠다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "If processing takes longer than the **visibility timeout** (default 30 seconds), the message becomes visible again and another worker receives it. Setting it above 4 minutes prevents the duplicate work.",
        "ko": "처리가 **가시성 제한 시간**(기본 30초)보다 오래 걸리면 메시지가 다시 보이게 되어 다른 워커가 받습니다. 4분보다 길게 설정하면 중복 처리가 사라집니다."
      },
      "why_wrong": {
        "A": {
          "en": "More workers make duplicates more likely.",
          "ko": "워커가 늘면 중복이 더 자주 생깁니다."
        },
        "B": {
          "en": "Retention controls how long unprocessed messages are kept.",
          "ko": "보존 기간은 처리되지 않은 메시지를 얼마나 보관할지 정합니다."
        },
        "D": {
          "en": "Long polling reduces empty receives, not duplicates.",
          "ko": "긴 폴링은 빈 응답을 줄일 뿐 중복과 무관합니다."
        }
      }
    },
    {
      "id": "real1-44",
      "number": 44,
      "domain": "secure",
      "tags": [
        "Amazon CloudFront",
        "Amazon S3",
        "Origin Access Control"
      ],
      "question": {
        "en": "A company hosts a static website in an S3 bucket and serves it through Amazon CloudFront. The security team requires that users cannot bypass CloudFront to read objects directly from the bucket URL.\nWhat should a solutions architect do?",
        "ko": "회사는 S3 버킷에 정적 웹사이트를 호스팅하고 Amazon CloudFront로 제공합니다. 보안팀은 사용자가 CloudFront를 우회해 버킷 URL로 객체를 직접 읽을 수 없어야 한다고 요구합니다.\n솔루션스 아키텍트는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure an origin access control (OAC) on the distribution and update the bucket policy to allow only the CloudFront service principal for that distribution",
          "ko": "배포에 원본 액세스 제어(OAC)를 구성하고, 해당 배포의 CloudFront 서비스 보안 주체만 허용하도록 버킷 정책을 수정한다"
        },
        {
          "k": "B",
          "en": "Use signed URLs for every object and share the key pair with all users",
          "ko": "모든 객체에 서명된 URL을 사용하고 키 페어를 모든 사용자와 공유한다"
        },
        {
          "k": "C",
          "en": "Enable S3 Block Public Access and turn on S3 static website hosting",
          "ko": "S3 퍼블릭 액세스 차단을 켜고 S3 정적 웹사이트 호스팅을 활성화한다"
        },
        {
          "k": "D",
          "en": "Add a bucket policy that allows access only from the CloudFront edge IP ranges",
          "ko": "CloudFront 엣지 IP 범위에서만 접근을 허용하는 버킷 정책을 추가한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**OAC** lets CloudFront sign requests to the S3 REST endpoint. A bucket policy that trusts only `cloudfront.amazonaws.com` with the distribution's `AWS:SourceArn` blocks direct access while the bucket stays private.",
        "ko": "**OAC**는 CloudFront가 S3 REST 엔드포인트로 보내는 요청에 서명하게 합니다. `cloudfront.amazonaws.com`과 해당 배포의 `AWS:SourceArn`만 허용하는 버킷 정책을 쓰면 버킷은 비공개로 유지되면서 직접 접근이 차단됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Sharing a signing key with everyone defeats the purpose and does not stop direct S3 access.",
          "ko": "서명 키를 모두와 공유하면 의미가 없고 S3 직접 접근도 막지 못합니다."
        },
        "C": {
          "en": "Website endpoints require public access and do not support OAC, and Block Public Access alone would break CloudFront.",
          "ko": "웹사이트 엔드포인트는 퍼블릭 접근이 필요하고 OAC를 지원하지 않으며, 퍼블릭 액세스 차단만으로는 CloudFront도 막힙니다."
        },
        "D": {
          "en": "Edge IP ranges are large, change often and are shared by all CloudFront customers.",
          "ko": "엣지 IP 범위는 넓고 자주 바뀌며 모든 CloudFront 고객이 공유합니다."
        }
      }
    },
    {
      "id": "real1-45",
      "number": 45,
      "domain": "cost",
      "tags": [
        "S3 Intelligent-Tiering",
        "Unknown Access Patterns"
      ],
      "question": {
        "en": "A company stores 400 TB of user-generated content in S3 Standard. Some objects are accessed heavily for weeks, others are never read again, and the pattern is impossible to predict. The company wants to lower storage cost without retrieval fees or performance impact.\nWhich storage class should be used?",
        "ko": "회사는 사용자 생성 콘텐츠 400TB를 S3 Standard에 저장합니다. 몇 주간 많이 접근되는 객체도 있고 다시는 읽지 않는 객체도 있으며, 패턴을 예측할 수 없습니다. 검색 요금이나 성능 영향 없이 스토리지 비용을 낮추려 합니다.\n어떤 스토리지 클래스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Glacier Instant Retrieval",
          "ko": "S3 Glacier Instant Retrieval"
        },
        {
          "k": "B",
          "en": "S3 One Zone-IA",
          "ko": "S3 One Zone-IA"
        },
        {
          "k": "C",
          "en": "S3 Intelligent-Tiering",
          "ko": "S3 Intelligent-Tiering"
        },
        {
          "k": "D",
          "en": "S3 Standard-IA",
          "ko": "S3 Standard-IA"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Intelligent-Tiering** moves each object between access tiers automatically based on its own access pattern, with no retrieval fees and millisecond access in the frequent and infrequent tiers.",
        "ko": "**Intelligent-Tiering**은 객체별 접근 패턴에 따라 액세스 계층 간에 자동으로 옮기며, 검색 요금이 없고 자주·드물게 액세스 계층에서 밀리초 접근이 가능합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Higher retrieval fees; meant for rarely accessed data.",
          "ko": "검색 요금이 더 높고 거의 접근하지 않는 데이터용입니다."
        },
        "B": {
          "en": "Retrieval fees and lower resilience.",
          "ko": "검색 요금이 있고 복원력도 낮습니다."
        },
        "D": {
          "en": "Retrieval fees for the heavily accessed objects would add up.",
          "ko": "많이 접근되는 객체에서 검색 요금이 쌓입니다."
        }
      }
    },
    {
      "id": "real1-46",
      "number": 46,
      "domain": "performance",
      "tags": [
        "AWS Global Accelerator",
        "UDP",
        "Static IP"
      ],
      "question": {
        "en": "A multiplayer game uses UDP servers behind Network Load Balancers in three Regions. Players worldwide need the lowest possible latency, automatic routing to the nearest healthy Region, and a fixed set of IP addresses that never change.\nWhich solution meets these requirements?",
        "ko": "멀티플레이어 게임은 세 리전의 Network Load Balancer 뒤에 UDP 서버를 운영합니다. 전 세계 플레이어에게 가능한 한 낮은 지연, 가장 가까운 정상 리전으로의 자동 라우팅, 절대 바뀌지 않는 고정 IP가 필요합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Global Accelerator with an endpoint group in each Region",
          "ko": "리전마다 엔드포인트 그룹을 둔 AWS Global Accelerator"
        },
        {
          "k": "B",
          "en": "Amazon CloudFront with the NLBs as origins",
          "ko": "NLB를 원본으로 둔 Amazon CloudFront"
        },
        {
          "k": "C",
          "en": "An Application Load Balancer in each Region",
          "ko": "리전마다 Application Load Balancer"
        },
        {
          "k": "D",
          "en": "Route 53 latency routing to each NLB",
          "ko": "각 NLB로의 Route 53 지연 시간 라우팅"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Global Accelerator** provides two **static anycast IPs**, carries **TCP and UDP** over the AWS backbone from the nearest edge, and fails over between Regions based on health checks.",
        "ko": "**Global Accelerator**는 **고정 애니캐스트 IP** 2개를 제공하고, 가장 가까운 엣지에서 AWS 백본으로 **TCP와 UDP**를 전달하며, 상태 확인에 따라 리전 간 장애 조치를 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "CloudFront does not support arbitrary UDP traffic.",
          "ko": "CloudFront는 일반 UDP 트래픽을 지원하지 않습니다."
        },
        "C": {
          "en": "ALB does not support UDP.",
          "ko": "ALB는 UDP를 지원하지 않습니다."
        },
        "D": {
          "en": "NLB IPs differ per Region and DNS caching slows failover; no single fixed IP set.",
          "ko": "리전마다 NLB IP가 다르고 DNS 캐싱으로 장애 조치가 느리며 고정 IP 집합이 없습니다."
        }
      }
    },
    {
      "id": "real1-47",
      "number": 47,
      "domain": "secure",
      "tags": [
        "VPC Endpoint",
        "Amazon S3",
        "Bucket Policy"
      ],
      "question": {
        "en": "EC2 instances in private subnets write sensitive reports to an S3 bucket. The security team requires that the bucket accept requests only if they come through the company's VPC, and that traffic never traverse the internet.\nWhich solution meets these requirements?",
        "ko": "프라이빗 서브넷의 EC2 인스턴스가 민감한 보고서를 S3 버킷에 씁니다. 보안팀은 버킷이 회사 VPC를 거친 요청만 받고, 트래픽이 인터넷을 지나지 않아야 한다고 요구합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Attach an internet gateway and use security groups to restrict outbound traffic to S3",
          "ko": "인터넷 게이트웨이를 연결하고 보안 그룹으로 S3 아웃바운드만 허용한다"
        },
        {
          "k": "B",
          "en": "Route traffic through a NAT gateway and allow the NAT gateway's Elastic IP in the bucket policy",
          "ko": "NAT 게이트웨이로 라우팅하고 버킷 정책에서 NAT 게이트웨이의 탄력적 IP를 허용한다"
        },
        {
          "k": "C",
          "en": "Create a gateway VPC endpoint for S3 and add a bucket policy that denies requests where aws:SourceVpce does not match the endpoint ID",
          "ko": "S3용 게이트웨이 VPC 엔드포인트를 만들고, aws:SourceVpce가 해당 엔드포인트 ID가 아니면 거부하는 버킷 정책을 추가한다"
        },
        {
          "k": "D",
          "en": "Enable S3 Transfer Acceleration and require HTTPS",
          "ko": "S3 Transfer Acceleration을 켜고 HTTPS를 요구한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **gateway endpoint** keeps S3 traffic on the AWS network. The `aws:SourceVpce` condition in the bucket policy rejects any request not arriving through that endpoint.",
        "ko": "**게이트웨이 엔드포인트**는 S3 트래픽을 AWS 네트워크 안에 둡니다. 버킷 정책의 `aws:SourceVpce` 조건은 그 엔드포인트를 거치지 않은 요청을 거부합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Uses the internet, and security groups cannot restrict by S3 service.",
          "ko": "인터넷을 쓰며, 보안 그룹으로 S3 서비스 단위 제한도 어렵습니다."
        },
        "B": {
          "en": "NAT traffic goes to the public S3 endpoint over the internet path.",
          "ko": "NAT 트래픽은 인터넷 경로로 퍼블릭 S3 엔드포인트에 갑니다."
        },
        "D": {
          "en": "Transfer Acceleration uses public edge locations.",
          "ko": "Transfer Acceleration은 퍼블릭 엣지 로케이션을 사용합니다."
        }
      }
    },
    {
      "id": "real1-48",
      "number": 48,
      "domain": "resilient",
      "tags": [
        "AWS Step Functions",
        "Retry",
        "Workflow Orchestration"
      ],
      "question": {
        "en": "A media company processes uploaded videos in several steps: validate, transcode, generate thumbnails, and notify. Each step is a Lambda function. Transient failures in the transcode step must be retried with exponential backoff, and failed workflows must be visible for troubleshooting.\nWhich solution requires the LEAST custom code?",
        "ko": "미디어 회사는 업로드된 동영상을 검증, 트랜스코딩, 썸네일 생성, 알림의 여러 단계로 처리하며 각 단계는 Lambda 함수입니다. 트랜스코딩 단계의 일시적 실패는 지수 백오프로 재시도해야 하고, 실패한 워크플로는 문제 해결을 위해 볼 수 있어야 합니다.\n사용자 지정 코드가 가장 적게 드는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Orchestrate the functions with an AWS Step Functions state machine that uses Retry and Catch fields",
          "ko": "Retry와 Catch 필드를 쓰는 AWS Step Functions 상태 머신으로 함수를 조정한다"
        },
        {
          "k": "B",
          "en": "Use an SQS queue between each step",
          "ko": "단계 사이마다 SQS 대기열을 둔다"
        },
        {
          "k": "C",
          "en": "Chain the functions by having each function invoke the next one",
          "ko": "각 함수가 다음 함수를 호출하도록 연결한다"
        },
        {
          "k": "D",
          "en": "Run all steps in a single Lambda function with try/catch blocks",
          "ko": "모든 단계를 try/catch가 있는 하나의 Lambda 함수에서 실행한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Step Functions** has declarative **Retry** (with `BackoffRate`) and **Catch** blocks, and the console shows each execution's history, making failures easy to inspect.",
        "ko": "**Step Functions**는 선언형 **Retry**(`BackoffRate` 포함)와 **Catch** 블록을 제공하고, 콘솔에서 실행별 이력을 보여 주어 실패를 쉽게 살펴볼 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Retries without backoff control and no end-to-end view of a workflow.",
          "ko": "백오프 제어가 없고 워크플로 전체를 보기 어렵습니다."
        },
        "C": {
          "en": "Retry and visibility logic must be written by hand.",
          "ko": "재시도와 가시성 로직을 직접 작성해야 합니다."
        },
        "D": {
          "en": "Hits the 15-minute limit and needs custom retry code.",
          "ko": "15분 제한에 걸릴 수 있고 재시도 코드를 직접 써야 합니다."
        }
      }
    },
    {
      "id": "real1-49",
      "number": 49,
      "domain": "cost",
      "tags": [
        "Reserved Instances",
        "Amazon RDS",
        "Steady-State Workload"
      ],
      "question": {
        "en": "A company's production Amazon RDS for PostgreSQL Multi-AZ database runs 24/7 on a db.r6g.2xlarge instance and is expected to stay that size for at least 3 years.\nWhich option will reduce the database cost the MOST?",
        "ko": "회사의 운영 Amazon RDS for PostgreSQL 다중 AZ DB는 db.r6g.2xlarge에서 연중무휴로 실행되며 최소 3년간 같은 크기를 유지할 예정입니다.\nDB 비용을 가장 많이 줄이는 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Switch to Spot Instances",
          "ko": "스팟 인스턴스로 바꾼다"
        },
        {
          "k": "B",
          "en": "Stop the database at night",
          "ko": "야간에 DB를 중지한다"
        },
        {
          "k": "C",
          "en": "Purchase a Compute Savings Plan",
          "ko": "Compute Savings Plan을 구매한다"
        },
        {
          "k": "D",
          "en": "Purchase a 3-year All Upfront RDS Reserved Instance for the Multi-AZ db.r6g.2xlarge",
          "ko": "다중 AZ db.r6g.2xlarge용 3년 전액 선결제 RDS 예약 인스턴스를 구매한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**RDS Reserved Instances** give the largest discount for steady databases, and **3-year All Upfront** is the deepest discount. Savings Plans do not apply to RDS instances.",
        "ko": "꾸준히 실행되는 DB에는 **RDS 예약 인스턴스**의 할인이 가장 크고, **3년 전액 선결제**가 가장 깊은 할인입니다. Compute Savings Plans는 RDS에 적용되지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "RDS does not offer Spot.",
          "ko": "RDS에는 스팟이 없습니다."
        },
        "B": {
          "en": "A production database must stay available.",
          "ko": "운영 DB는 계속 사용 가능해야 합니다."
        },
        "C": {
          "en": "Compute Savings Plans cover EC2, Fargate and Lambda, not RDS.",
          "ko": "Compute Savings Plans는 EC2, Fargate, Lambda용이지 RDS에는 적용되지 않습니다."
        }
      }
    },
    {
      "id": "real1-50",
      "number": 50,
      "domain": "performance",
      "tags": [
        "AWS Lambda",
        "Provisioned Concurrency",
        "Cold Start"
      ],
      "question": {
        "en": "A REST API built with API Gateway and Java-based Lambda functions has predictable traffic peaks every weekday at 9 AM. During peaks, some requests take several seconds because of cold starts, which violates the 500 ms latency goal.\nWhich solution addresses the issue?",
        "ko": "API Gateway와 Java Lambda 함수로 만든 REST API는 평일 오전 9시마다 예측 가능한 트래픽 피크가 있습니다. 피크 때 콜드 스타트 때문에 일부 요청이 수 초 걸려 500ms 지연 목표를 어깁니다.\n이 문제를 해결하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Set reserved concurrency equal to the peak",
          "ko": "예약된 동시성을 피크 값으로 설정한다"
        },
        {
          "k": "B",
          "en": "Increase the function memory to the maximum",
          "ko": "함수 메모리를 최대로 늘린다"
        },
        {
          "k": "C",
          "en": "Configure provisioned concurrency with Application Auto Scaling scheduled to increase before 9 AM",
          "ko": "9시 전에 늘어나도록 Application Auto Scaling 일정을 건 프로비저닝된 동시성을 구성한다"
        },
        {
          "k": "D",
          "en": "Enable API Gateway caching for all methods",
          "ko": "모든 메서드에 API Gateway 캐싱을 켠다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Provisioned concurrency** keeps execution environments initialized and ready, removing cold starts. A **schedule** raises it only around the known peak to control cost.",
        "ko": "**프로비저닝된 동시성**은 실행 환경을 미리 초기화해 두어 콜드 스타트를 없앱니다. **일정**으로 알려진 피크 시간대에만 늘려 비용을 조절합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Reserved concurrency only caps and reserves capacity; it does not pre-warm.",
          "ko": "예약된 동시성은 용량을 확보·제한할 뿐 미리 초기화하지 않습니다."
        },
        "B": {
          "en": "Helps somewhat but does not eliminate Java cold starts.",
          "ko": "어느 정도 도움은 되지만 Java 콜드 스타트를 없애지는 못합니다."
        },
        "D": {
          "en": "Only helps identical GET requests, not all traffic.",
          "ko": "같은 GET 요청에만 도움이 되고 모든 트래픽에는 안 됩니다."
        }
      }
    },
    {
      "id": "real1-51",
      "number": 51,
      "domain": "secure",
      "tags": [
        "AWS WAF",
        "Rate-Based Rule",
        "HTTP Flood"
      ],
      "question": {
        "en": "An e-commerce site behind an Application Load Balancer is being hit by an HTTP flood from a few thousand rotating IP addresses. Each attacking IP sends hundreds of requests per minute to the login page, while real users send only a few.\nWhich solution mitigates the attack with the LEAST operational effort?",
        "ko": "Application Load Balancer 뒤의 쇼핑몰이 계속 바뀌는 수천 개의 IP에서 오는 HTTP 플러드를 받고 있습니다. 공격 IP는 로그인 페이지에 분당 수백 건을 보내고, 실제 사용자는 몇 건만 보냅니다.\n운영 노력이 가장 적게 드는 완화 방법은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the maximum size of the Auto Scaling group",
          "ko": "Auto Scaling 그룹 최대 크기를 늘린다"
        },
        {
          "k": "B",
          "en": "Add the attacking IP addresses to network ACL deny rules",
          "ko": "공격 IP를 네트워크 ACL 거부 규칙에 추가한다"
        },
        {
          "k": "C",
          "en": "Associate an AWS WAF web ACL with the ALB and add a rate-based rule scoped to the login URI",
          "ko": "ALB에 AWS WAF 웹 ACL을 연결하고 로그인 URI에 범위를 둔 속도 기반 규칙을 추가한다"
        },
        {
          "k": "D",
          "en": "Move the login page to a separate ALB",
          "ko": "로그인 페이지를 별도의 ALB로 옮긴다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **WAF rate-based rule** counts requests per IP over a rolling window and blocks IPs above the threshold automatically, which handles rotating sources without manual lists.",
        "ko": "**WAF 속도 기반 규칙**은 일정 시간 동안 IP별 요청 수를 세고 임계값을 넘은 IP를 자동 차단합니다. 출발지가 계속 바뀌어도 목록을 직접 관리할 필요가 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Absorbs load at higher cost but does not stop the attack.",
          "ko": "비용을 더 들여 부하를 흡수할 뿐 공격을 막지 못합니다."
        },
        "B": {
          "en": "NACLs hold few rules and IPs rotate; manual and ineffective.",
          "ko": "NACL은 규칙 수가 적고 IP가 계속 바뀌어 수작업이며 효과가 없습니다."
        },
        "D": {
          "en": "Moves the problem without filtering anything.",
          "ko": "아무것도 걸러내지 않고 문제를 옮길 뿐입니다."
        }
      }
    },
    {
      "id": "real1-52",
      "number": 52,
      "domain": "resilient",
      "tags": [
        "Disaster Recovery",
        "Warm Standby",
        "RTO"
      ],
      "question": {
        "en": "A company's critical application must recover from a Regional outage within 15 minutes, with minimal data loss. Running a full-size copy in a second Region at all times is considered too expensive.\nWhich disaster recovery strategy is MOST appropriate?",
        "ko": "회사의 핵심 애플리케이션은 리전 장애 시 15분 안에 최소한의 데이터 손실로 복구해야 합니다. 두 번째 리전에 전체 규모 사본을 상시 운영하는 것은 너무 비쌉니다.\n가장 적절한 재해 복구 전략은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Pilot light with only the database replicated",
          "ko": "DB만 복제하는 파일럿 라이트"
        },
        {
          "k": "B",
          "en": "Backup and restore",
          "ko": "백업 및 복원"
        },
        {
          "k": "C",
          "en": "Multi-site active-active",
          "ko": "다중 사이트 액티브-액티브"
        },
        {
          "k": "D",
          "en": "Warm standby with a scaled-down but running copy that is scaled up on failover",
          "ko": "축소된 상태로 실행 중인 사본을 두고 장애 시 확장하는 웜 스탠바이"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Warm standby** keeps a smaller, fully working environment running, so failover only needs scaling and a DNS change, which fits a 15-minute RTO at lower cost than active-active.",
        "ko": "**웜 스탠바이**는 작지만 완전히 동작하는 환경을 실행해 두어, 장애 시 확장과 DNS 변경만 하면 됩니다. 액티브-액티브보다 싸면서 15분 RTO를 맞출 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Application servers must be provisioned first; usually tens of minutes or more.",
          "ko": "애플리케이션 서버를 먼저 띄워야 해서 보통 수십 분 이상 걸립니다."
        },
        "B": {
          "en": "Restoring from backups usually takes hours.",
          "ko": "백업에서 복원하면 보통 몇 시간이 걸립니다."
        },
        "C": {
          "en": "Meets the RTO but is the full-cost option the company rejected.",
          "ko": "RTO는 맞지만 회사가 거절한 전체 비용 옵션입니다."
        }
      }
    },
    {
      "id": "real1-53",
      "number": 53,
      "domain": "secure",
      "tags": [
        "AWS IAM Identity Center",
        "Active Directory",
        "Single Sign-On"
      ],
      "question": {
        "en": "A company has 40 AWS accounts in AWS Organizations and an on-premises Microsoft Active Directory. Employees should sign in to the AWS console of any account with their existing AD credentials, and access should be managed by AD group membership.\nWhich solution requires the LEAST operational overhead?",
        "ko": "회사는 AWS Organizations에 40개 계정이 있고 온프레미스 Microsoft Active Directory를 운영합니다. 직원은 기존 AD 자격 증명으로 모든 계정의 AWS 콘솔에 로그인해야 하며, 접근은 AD 그룹 멤버십으로 관리해야 합니다.\n운영 부담이 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create IAM users in each account that match AD user names",
          "ko": "각 계정에 AD 사용자 이름과 같은 IAM 사용자를 만든다"
        },
        {
          "k": "B",
          "en": "Enable IAM Identity Center, connect it to AD through AWS Directory Service AD Connector, and assign permission sets to AD groups",
          "ko": "IAM Identity Center를 켜고 AWS Directory Service AD Connector로 AD에 연결한 뒤, AD 그룹에 권한 세트를 할당한다"
        },
        {
          "k": "C",
          "en": "Replicate the AD to Amazon Cognito user pools",
          "ko": "AD를 Amazon Cognito 사용자 풀로 복제한다"
        },
        {
          "k": "D",
          "en": "Set up a SAML identity provider separately in each of the 40 accounts",
          "ko": "40개 계정마다 SAML 자격 증명 공급자를 따로 설정한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**IAM Identity Center** gives one sign-in portal for all accounts in the organization. Through **AD Connector** it uses existing AD identities, and **permission sets** assigned to AD groups become roles in each account.",
        "ko": "**IAM Identity Center**는 조직의 모든 계정에 하나의 로그인 포털을 제공합니다. **AD Connector**로 기존 AD 사용자를 쓰고, AD 그룹에 할당한 **권한 세트**가 각 계정의 역할로 만들어집니다."
      },
      "why_wrong": {
        "A": {
          "en": "Duplicates identities in 40 accounts; heavy to manage.",
          "ko": "40개 계정에 사용자를 중복 생성해 관리가 무겁습니다."
        },
        "C": {
          "en": "Cognito is for customer apps, and there is no built-in AD replication.",
          "ko": "Cognito는 고객 앱용이며 AD 복제 기능도 없습니다."
        },
        "D": {
          "en": "Works but must be configured and maintained 40 times.",
          "ko": "동작은 하지만 40번 설정하고 유지해야 합니다."
        }
      }
    },
    {
      "id": "real1-54",
      "number": 54,
      "domain": "performance",
      "tags": [
        "Amazon ElastiCache",
        "Read-Heavy Workload",
        "Amazon RDS"
      ],
      "question": {
        "en": "An e-commerce product catalog on Amazon RDS for PostgreSQL receives the same few thousand product queries repeatedly. Database CPU is at 90% during sales, and product data changes only a few times per day.\nWhich solution will reduce database load and improve response times?",
        "ko": "Amazon RDS for PostgreSQL의 쇼핑몰 상품 카탈로그는 같은 상품 쿼리 수천 개를 반복해서 받습니다. 세일 기간에 DB CPU가 90%이고, 상품 데이터는 하루에 몇 번만 바뀝니다.\nDB 부하를 줄이고 응답 시간을 개선하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change the storage to Provisioned IOPS",
          "ko": "스토리지를 프로비저닝된 IOPS로 바꾼다"
        },
        {
          "k": "B",
          "en": "Move the database to Amazon Redshift",
          "ko": "DB를 Amazon Redshift로 옮긴다"
        },
        {
          "k": "C",
          "en": "Add an Amazon ElastiCache for Redis cache using a lazy-loading strategy with a TTL",
          "ko": "TTL이 있는 지연 로딩 전략으로 Amazon ElastiCache for Redis 캐시를 추가한다"
        },
        {
          "k": "D",
          "en": "Enable Multi-AZ on the DB instance",
          "ko": "DB 인스턴스에 다중 AZ를 켠다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Repeated reads of rarely changing data are ideal for an in-memory **cache**. **Lazy loading** stores results on a cache miss, and a **TTL** limits staleness.",
        "ko": "거의 바뀌지 않는 데이터를 반복해서 읽는 경우는 인메모리 **캐시**에 딱 맞습니다. **지연 로딩**은 캐시 미스 때 결과를 저장하고, **TTL**로 오래된 데이터를 제한합니다."
      },
      "why_wrong": {
        "A": {
          "en": "The bottleneck is CPU from repeated queries, not storage I/O.",
          "ko": "병목은 반복 쿼리로 인한 CPU이지 스토리지 I/O가 아닙니다."
        },
        "B": {
          "en": "Redshift is for analytics, not low-latency OLTP lookups.",
          "ko": "Redshift는 분석용이지 저지연 OLTP 조회용이 아닙니다."
        },
        "D": {
          "en": "The standby does not serve reads.",
          "ko": "대기 인스턴스는 읽기를 처리하지 않습니다."
        }
      }
    },
    {
      "id": "real1-55",
      "number": 55,
      "domain": "cost",
      "tags": [
        "Gateway VPC Endpoint",
        "NAT Gateway",
        "Data Transfer Cost"
      ],
      "question": {
        "en": "EC2 instances in private subnets process data stored in S3 and DynamoDB in the same Region. The monthly bill shows high NAT gateway data processing charges, almost all of it from traffic to S3 and DynamoDB.\nWhich change will reduce these costs the MOST?",
        "ko": "프라이빗 서브넷의 EC2 인스턴스가 같은 리전의 S3와 DynamoDB에 저장된 데이터를 처리합니다. 월 청구서에 NAT 게이트웨이 데이터 처리 요금이 높게 나오며, 거의 전부 S3와 DynamoDB 트래픽입니다.\n이 비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create gateway VPC endpoints for S3 and DynamoDB and add them to the private route tables",
          "ko": "S3와 DynamoDB용 게이트웨이 VPC 엔드포인트를 만들어 프라이빗 라우팅 테이블에 추가한다"
        },
        {
          "k": "B",
          "en": "Create interface VPC endpoints for S3 and DynamoDB",
          "ko": "S3와 DynamoDB용 인터페이스 VPC 엔드포인트를 만든다"
        },
        {
          "k": "C",
          "en": "Move the instances to public subnets",
          "ko": "인스턴스를 퍼블릭 서브넷으로 옮긴다"
        },
        {
          "k": "D",
          "en": "Replace the NAT gateway with a NAT instance",
          "ko": "NAT 게이트웨이를 NAT 인스턴스로 교체한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Gateway endpoints** for S3 and DynamoDB are **free** and route that traffic directly, bypassing the NAT gateway's per-GB processing charge.",
        "ko": "S3와 DynamoDB용 **게이트웨이 엔드포인트**는 **무료**이며 해당 트래픽을 NAT 게이트웨이를 거치지 않고 바로 보내 GB당 처리 요금을 없앱니다."
      },
      "why_wrong": {
        "B": {
          "en": "Interface endpoints charge hourly and per GB; gateway endpoints are free.",
          "ko": "인터페이스 엔드포인트는 시간당·GB당 요금이 있고, 게이트웨이 엔드포인트는 무료입니다."
        },
        "C": {
          "en": "Weakens security.",
          "ko": "보안이 약해집니다."
        },
        "D": {
          "en": "Adds management burden and limited throughput.",
          "ko": "관리 부담이 늘고 처리량이 제한됩니다."
        }
      }
    },
    {
      "id": "real1-56",
      "number": 56,
      "domain": "secure",
      "tags": [
        "AWS Shield Advanced",
        "DDoS Protection",
        "Cost Protection"
      ],
      "question": {
        "en": "A company runs a high-profile ticket sales site on CloudFront, an ALB and Route 53. During a past DDoS attack, Auto Scaling launched hundreds of instances and the bill spiked. The company now wants 24/7 access to the AWS DDoS response team and financial protection against scaling charges caused by DDoS attacks.\nWhich solution meets these requirements?",
        "ko": "회사는 CloudFront, ALB, Route 53으로 주목도가 높은 티켓 판매 사이트를 운영합니다. 지난 DDoS 공격 때 Auto Scaling이 인스턴스를 수백 대 띄워 요금이 급증했습니다. 이제 AWS DDoS 대응팀에 24시간 접근하고, DDoS로 인한 확장 요금을 보호받고 싶습니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon GuardDuty",
          "ko": "Amazon GuardDuty"
        },
        {
          "k": "B",
          "en": "AWS Shield Advanced on the CloudFront distribution, ALB and hosted zone",
          "ko": "CloudFront 배포, ALB, 호스팅 영역에 AWS Shield Advanced 적용"
        },
        {
          "k": "C",
          "en": "AWS Shield Standard",
          "ko": "AWS Shield Standard"
        },
        {
          "k": "D",
          "en": "AWS WAF managed rule groups only",
          "ko": "AWS WAF 관리형 규칙 그룹만 사용"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Shield Advanced** adds the **Shield Response Team (SRT)** and **DDoS cost protection**, which credits scaling charges caused by a DDoS attack on protected resources.",
        "ko": "**Shield Advanced**는 **Shield 대응팀(SRT)** 지원과 **DDoS 비용 보호**를 제공합니다. 보호 대상 리소스에 대한 DDoS 공격으로 생긴 확장 요금을 크레딧으로 돌려받습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Threat detection, not DDoS mitigation.",
          "ko": "위협 탐지 서비스이지 DDoS 완화가 아닙니다."
        },
        "C": {
          "en": "Free baseline protection without the response team or cost protection.",
          "ko": "무료 기본 보호이며 대응팀이나 비용 보호가 없습니다."
        },
        "D": {
          "en": "Filters web requests but offers no response team or cost protection.",
          "ko": "웹 요청을 거를 뿐 대응팀이나 비용 보호가 없습니다."
        }
      }
    },
    {
      "id": "real1-57",
      "number": 57,
      "domain": "resilient",
      "tags": [
        "Amazon EFS",
        "Shared Storage",
        "Multi-AZ"
      ],
      "question": {
        "en": "A content management system runs on Linux EC2 instances in an Auto Scaling group across three Availability Zones. All instances must read and write the same set of uploaded files, and the storage must remain available if an AZ fails.\nWhich storage should be used?",
        "ko": "콘텐츠 관리 시스템이 세 개 가용 영역에 걸친 Auto Scaling 그룹의 Linux EC2 인스턴스에서 실행됩니다. 모든 인스턴스가 같은 업로드 파일을 읽고 써야 하며, AZ 하나가 장애 나도 스토리지는 사용 가능해야 합니다.\n어떤 스토리지를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon FSx for Windows File Server",
          "ko": "Amazon FSx for Windows File Server"
        },
        {
          "k": "B",
          "en": "Amazon EFS Standard with mount targets in each AZ",
          "ko": "AZ마다 탑재 대상을 둔 Amazon EFS Standard"
        },
        {
          "k": "C",
          "en": "Instance store volumes synchronized with rsync",
          "ko": "rsync로 동기화하는 인스턴스 스토어 볼륨"
        },
        {
          "k": "D",
          "en": "Amazon EBS Multi-Attach io2 volumes",
          "ko": "Amazon EBS Multi-Attach io2 볼륨"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**EFS Standard** stores data redundantly across multiple AZs and supports concurrent NFS access from many Linux instances, with a mount target in each AZ.",
        "ko": "**EFS Standard**는 여러 AZ에 데이터를 중복 저장하고, AZ마다 탑재 대상을 두어 많은 Linux 인스턴스가 NFS로 동시에 접근할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "SMB for Windows workloads, not the natural fit for Linux.",
          "ko": "Windows용 SMB 서비스로 Linux에는 맞지 않습니다."
        },
        "C": {
          "en": "Ephemeral and complex to keep consistent.",
          "ko": "임시 스토리지이고 일관성 유지가 복잡합니다."
        },
        "D": {
          "en": "Multi-Attach works only within one AZ and needs a cluster-aware file system.",
          "ko": "Multi-Attach는 한 AZ 안에서만 되고 클러스터 인식 파일 시스템이 필요합니다."
        }
      }
    },
    {
      "id": "real1-58",
      "number": 58,
      "domain": "performance",
      "tags": [
        "Amazon RDS",
        "Read Replica",
        "Reporting"
      ],
      "question": {
        "en": "Analysts run long reporting queries against the production Amazon RDS for MySQL database every morning, which slows down the customer-facing application. The reports can tolerate data that is a few seconds old.\nWhat should a solutions architect do?",
        "ko": "분석가들이 매일 아침 운영 중인 Amazon RDS for MySQL에 긴 리포트 쿼리를 실행해 고객용 애플리케이션이 느려집니다. 리포트는 몇 초 지난 데이터여도 괜찮습니다.\n솔루션스 아키텍트는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a read replica and point the reporting queries to the replica endpoint",
          "ko": "읽기 전용 복제본을 만들고 리포트 쿼리가 복제본 엔드포인트를 쓰게 한다"
        },
        {
          "k": "B",
          "en": "Enable Multi-AZ and point the analysts to the standby",
          "ko": "다중 AZ를 켜고 분석가가 대기 인스턴스를 쓰게 한다"
        },
        {
          "k": "C",
          "en": "Double the primary instance size",
          "ko": "기본 인스턴스 크기를 두 배로 늘린다"
        },
        {
          "k": "D",
          "en": "Schedule the reports at night",
          "ko": "리포트를 야간에 실행하도록 예약한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **read replica** is updated asynchronously and has its own endpoint, so heavy reporting runs there without consuming the primary's resources.",
        "ko": "**읽기 전용 복제본**은 비동기로 갱신되고 별도 엔드포인트를 가지므로, 무거운 리포트를 기본 인스턴스 리소스를 쓰지 않고 실행할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "The Multi-AZ standby of a DB instance cannot be read.",
          "ko": "DB 인스턴스의 다중 AZ 대기 인스턴스는 읽을 수 없습니다."
        },
        "C": {
          "en": "Costly and still lets reports compete with the app.",
          "ko": "비싸고 리포트가 여전히 앱과 경쟁합니다."
        },
        "D": {
          "en": "Changes the business process and analysts need morning reports.",
          "ko": "업무 방식을 바꾸는 것이고 분석가는 아침 리포트가 필요합니다."
        }
      }
    },
    {
      "id": "real1-59",
      "number": 59,
      "domain": "cost",
      "tags": [
        "AWS Snowball",
        "Data Migration",
        "One-Time Transfer"
      ],
      "question": {
        "en": "A company must move 80 TB of archived files from its data center to Amazon S3 within 2 weeks for a one-time migration. The data center has a 100 Mbps internet connection that is already 70% utilized.\nWhich solution is the MOST cost-effective?",
        "ko": "회사는 일회성 마이그레이션으로 데이터 센터의 아카이브 파일 80TB를 2주 안에 Amazon S3로 옮겨야 합니다. 데이터 센터의 인터넷 연결은 100Mbps이고 이미 70% 사용 중입니다.\n가장 비용 효율적인 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Upload over the internet with S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration으로 인터넷 업로드한다"
        },
        {
          "k": "B",
          "en": "Use AWS DataSync over the existing internet connection",
          "ko": "기존 인터넷 연결로 AWS DataSync를 사용한다"
        },
        {
          "k": "C",
          "en": "Order a 10 Gbps AWS Direct Connect connection",
          "ko": "10Gbps AWS Direct Connect 연결을 주문한다"
        },
        {
          "k": "D",
          "en": "Use AWS Snowball Edge Storage Optimized devices",
          "ko": "AWS Snowball Edge Storage Optimized 장치를 사용한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "About 30 Mbps of spare bandwidth would need roughly 8 months to move 80 TB. **Snowball Edge** ships the data physically within days at a low, one-time cost.",
        "ko": "여유 대역폭 약 30Mbps로는 80TB를 옮기는 데 대략 8개월이 걸립니다. **Snowball Edge**는 며칠 만에 물리적으로 데이터를 옮기며 일회성 비용도 낮습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Still limited by the saturated local link.",
          "ko": "포화된 로컬 회선의 한계는 그대로입니다."
        },
        "B": {
          "en": "DataSync cannot exceed the available bandwidth either.",
          "ko": "DataSync도 가용 대역폭을 넘을 수 없습니다."
        },
        "C": {
          "en": "Provisioning takes weeks to months and has ongoing costs, too much for one transfer.",
          "ko": "구축에 몇 주~몇 달이 걸리고 지속 비용이 있어 일회성 전송에 과합니다."
        }
      }
    },
    {
      "id": "real1-60",
      "number": 60,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Multi-AZ",
        "Failover"
      ],
      "question": {
        "en": "A company runs a production Amazon RDS for MySQL DB instance in a single Availability Zone. Management wants the database to survive the loss of an AZ automatically, without changing the application's connection string.\nWhat should a solutions architect do?",
        "ko": "회사는 단일 가용 영역에서 운영 중인 Amazon RDS for MySQL DB 인스턴스가 있습니다. 경영진은 애플리케이션 연결 문자열을 바꾸지 않고 AZ 손실을 자동으로 견디기를 원합니다.\n솔루션스 아키텍트는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Modify the DB instance to be a Multi-AZ deployment",
          "ko": "DB 인스턴스를 다중 AZ 배포로 수정한다"
        },
        {
          "k": "B",
          "en": "Create a read replica in another AZ and update the application to fail over to it",
          "ko": "다른 AZ에 읽기 전용 복제본을 만들고 애플리케이션이 그쪽으로 장애 조치하도록 수정한다"
        },
        {
          "k": "C",
          "en": "Take automated backups every 5 minutes",
          "ko": "5분마다 자동 백업을 만든다"
        },
        {
          "k": "D",
          "en": "Move the database to an EC2 instance in an Auto Scaling group",
          "ko": "DB를 Auto Scaling 그룹의 EC2 인스턴스로 옮긴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Multi-AZ** keeps a synchronous standby in another AZ. On failure RDS flips the **DNS endpoint** to the standby, so the connection string stays the same.",
        "ko": "**다중 AZ**는 다른 AZ에 동기식 대기 인스턴스를 둡니다. 장애가 나면 RDS가 **DNS 엔드포인트**를 대기 인스턴스로 바꾸므로 연결 문자열은 그대로입니다."
      },
      "why_wrong": {
        "B": {
          "en": "Read replica promotion is manual and changes the endpoint.",
          "ko": "읽기 전용 복제본 승격은 수동이고 엔드포인트가 바뀝니다."
        },
        "C": {
          "en": "Backups need a restore, which is not automatic failover.",
          "ko": "백업은 복원이 필요해 자동 장애 조치가 아닙니다."
        },
        "D": {
          "en": "Self-managed and loses data on instance replacement.",
          "ko": "직접 관리해야 하고 인스턴스 교체 시 데이터가 사라집니다."
        }
      }
    },
    {
      "id": "real1-61",
      "number": 61,
      "domain": "secure",
      "tags": [
        "Amazon GuardDuty",
        "Threat Detection"
      ],
      "question": {
        "en": "A company wants to detect compromised EC2 instances that communicate with known malicious IP addresses, and unusual API calls such as disabling CloudTrail, across all accounts. The solution must require no agents or log pipelines to build.\nWhich service should be enabled?",
        "ko": "회사는 알려진 악성 IP와 통신하는 침해된 EC2 인스턴스와, CloudTrail 비활성화 같은 비정상 API 호출을 모든 계정에서 탐지하려 합니다. 에이전트를 설치하거나 로그 파이프라인을 만들지 않아야 합니다.\n어떤 서비스를 활성화해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon GuardDuty with a delegated administrator account",
          "ko": "위임된 관리자 계정을 둔 Amazon GuardDuty"
        },
        {
          "k": "B",
          "en": "Amazon Macie",
          "ko": "Amazon Macie"
        },
        {
          "k": "C",
          "en": "AWS Trusted Advisor",
          "ko": "AWS Trusted Advisor"
        },
        {
          "k": "D",
          "en": "Amazon Inspector",
          "ko": "Amazon Inspector"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**GuardDuty** analyzes VPC Flow Logs, DNS logs and CloudTrail events using threat intelligence, with no agents. A **delegated administrator** in Organizations enables it for every account centrally.",
        "ko": "**GuardDuty**는 위협 인텔리전스로 VPC 흐름 로그, DNS 로그, CloudTrail 이벤트를 분석하며 에이전트가 필요 없습니다. Organizations의 **위임된 관리자**로 모든 계정에 중앙에서 켤 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Macie discovers sensitive data in S3.",
          "ko": "Macie는 S3의 민감 데이터를 찾습니다."
        },
        "C": {
          "en": "Trusted Advisor gives best-practice checks, not threat detection.",
          "ko": "Trusted Advisor는 모범 사례 점검이지 위협 탐지가 아닙니다."
        },
        "D": {
          "en": "Inspector scans for software vulnerabilities and network exposure, not active threats.",
          "ko": "Inspector는 소프트웨어 취약점과 네트워크 노출을 점검할 뿐 진행 중인 위협은 탐지하지 않습니다."
        }
      }
    },
    {
      "id": "real1-62",
      "number": 62,
      "domain": "cost",
      "tags": [
        "Savings Plans",
        "Compute Savings Plans",
        "Commitment"
      ],
      "question": {
        "en": "A company runs steady compute usage of about $20/hour on EC2 today. Over the next 3 years it plans to move some workloads to AWS Fargate and Lambda, and to switch instance families and Regions as needed.\nWhich option provides the largest discount while allowing this flexibility?",
        "ko": "회사는 현재 EC2에서 시간당 약 20달러의 꾸준한 컴퓨팅을 사용합니다. 앞으로 3년간 일부 워크로드를 AWS Fargate와 Lambda로 옮기고, 필요에 따라 인스턴스 패밀리와 리전도 바꿀 계획입니다.\n이 유연성을 유지하면서 할인이 가장 큰 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Spot Instances",
          "ko": "스팟 인스턴스"
        },
        {
          "k": "B",
          "en": "EC2 Instance Savings Plan",
          "ko": "EC2 Instance Savings Plan"
        },
        {
          "k": "C",
          "en": "Standard Reserved Instances for the current instance type",
          "ko": "현재 인스턴스 유형의 표준 예약 인스턴스"
        },
        {
          "k": "D",
          "en": "Compute Savings Plan with a 3-year term",
          "ko": "3년 약정 Compute Savings Plan"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **Compute Savings Plan** applies automatically to EC2 in any family or Region, **Fargate** and **Lambda**, and a 3-year term gives the biggest commitment discount with that flexibility.",
        "ko": "**Compute Savings Plan**은 패밀리·리전과 무관하게 EC2, **Fargate**, **Lambda**에 자동 적용되며, 3년 약정은 이런 유연성을 유지하면서 가장 큰 할인을 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Interruptible, unsuitable for steady workloads.",
          "ko": "중단될 수 있어 꾸준한 워크로드에 맞지 않습니다."
        },
        "B": {
          "en": "Locked to one instance family in one Region and does not cover Fargate or Lambda.",
          "ko": "한 리전의 한 인스턴스 패밀리에 묶이고 Fargate와 Lambda에는 적용되지 않습니다."
        },
        "C": {
          "en": "Locked to the instance type and cannot cover serverless.",
          "ko": "인스턴스 유형에 묶이고 서버리스에 적용되지 않습니다."
        }
      }
    },
    {
      "id": "real1-63",
      "number": 63,
      "domain": "secure",
      "tags": [
        "AWS Certificate Manager",
        "Amazon CloudFront",
        "HTTPS"
      ],
      "question": {
        "en": "A company serves www.example.com through Amazon CloudFront with an origin ALB in ap-northeast-2. The company wants to use free public certificates from AWS Certificate Manager (ACM) for HTTPS on both CloudFront and the ALB.\nWhere must the certificates be requested?",
        "ko": "회사는 ap-northeast-2의 ALB를 원본으로 두고 Amazon CloudFront로 www.example.com을 제공합니다. CloudFront와 ALB 양쪽 HTTPS에 AWS Certificate Manager(ACM)의 무료 퍼블릭 인증서를 쓰려 합니다.\n인증서는 어디에서 요청해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Both certificates in ap-northeast-2",
          "ko": "두 인증서 모두 ap-northeast-2"
        },
        {
          "k": "B",
          "en": "One certificate in any Region shared by both",
          "ko": "아무 리전에서나 하나 만들어 둘이 공유한다"
        },
        {
          "k": "C",
          "en": "The CloudFront certificate in us-east-1 and the ALB certificate in ap-northeast-2",
          "ko": "CloudFront 인증서는 us-east-1, ALB 인증서는 ap-northeast-2"
        },
        {
          "k": "D",
          "en": "Both certificates in us-east-1",
          "ko": "두 인증서 모두 us-east-1"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "CloudFront only uses ACM certificates from **us-east-1 (N. Virginia)**. A regional resource such as an ALB needs a certificate **in its own Region**.",
        "ko": "CloudFront는 **us-east-1(버지니아 북부)**의 ACM 인증서만 사용합니다. ALB 같은 리전 리소스는 **같은 리전**의 인증서가 필요합니다."
      },
      "why_wrong": {
        "A": {
          "en": "CloudFront cannot use a certificate from ap-northeast-2.",
          "ko": "CloudFront는 ap-northeast-2 인증서를 쓸 수 없습니다."
        },
        "B": {
          "en": "ACM certificates are regional and cannot be shared across Regions.",
          "ko": "ACM 인증서는 리전 리소스라 리전 간 공유가 안 됩니다."
        },
        "D": {
          "en": "The ALB cannot use a certificate from another Region.",
          "ko": "ALB는 다른 리전의 인증서를 쓸 수 없습니다."
        }
      }
    },
    {
      "id": "real1-64",
      "number": 64,
      "domain": "performance",
      "tags": [
        "Amazon Kinesis Data Streams",
        "Real-Time Processing",
        "Clickstream"
      ],
      "question": {
        "en": "A company collects clickstream events from a website at about 50,000 events per second. Several applications must read the same stream independently in real time, with sub-second latency, and be able to replay the last 24 hours of data.\nWhich service should be used?",
        "ko": "회사는 웹사이트에서 초당 약 50,000개의 클릭스트림 이벤트를 수집합니다. 여러 애플리케이션이 같은 스트림을 실시간으로 각자 읽어야 하고, 1초 미만 지연이어야 하며, 최근 24시간 데이터를 다시 재생할 수 있어야 합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Data Firehose",
          "ko": "Amazon Data Firehose"
        },
        {
          "k": "B",
          "en": "Amazon SNS",
          "ko": "Amazon SNS"
        },
        {
          "k": "C",
          "en": "Amazon SQS standard queue",
          "ko": "Amazon SQS 표준 대기열"
        },
        {
          "k": "D",
          "en": "Amazon Kinesis Data Streams",
          "ko": "Amazon Kinesis Data Streams"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Kinesis Data Streams** stores records for 24 hours by default (extendable), lets multiple consumers read the same data independently, and supports replay from any position with sub-second latency.",
        "ko": "**Kinesis Data Streams**는 기본 24시간(연장 가능) 레코드를 보관하고, 여러 소비자가 같은 데이터를 각자 읽으며, 1초 미만 지연으로 원하는 위치부터 재생할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Firehose buffers and delivers to destinations; consumers cannot replay.",
          "ko": "Firehose는 버퍼링 후 대상에 전달할 뿐 소비자가 재생할 수 없습니다."
        },
        "B": {
          "en": "Push-only with no retention or replay.",
          "ko": "푸시만 하며 보관이나 재생이 없습니다."
        },
        "C": {
          "en": "Messages are deleted after one consumer processes them; no replay.",
          "ko": "한 소비자가 처리하면 메시지가 삭제되어 재생이 안 됩니다."
        }
      }
    },
    {
      "id": "real1-65",
      "number": 65,
      "domain": "resilient",
      "tags": [
        "Amazon SNS",
        "Amazon SQS",
        "Fan-Out"
      ],
      "question": {
        "en": "A ticketing platform emits a \"ticket sold\" event for every purchase. Three independent services (payments, e-mail receipts, fraud scoring) must each receive every event. If one service is down for an hour, it must process the missed events when it recovers, without affecting the others.\nWhich design meets these requirements?",
        "ko": "티켓 판매 플랫폼은 구매마다 \"티켓 판매됨\" 이벤트를 냅니다. 독립된 세 서비스(결제, 이메일 영수증, 사기 점수)가 모든 이벤트를 각각 받아야 합니다. 한 서비스가 1시간 다운되더라도 복구 후 놓친 이벤트를 처리해야 하고 다른 서비스에는 영향이 없어야 합니다.\n이를 충족하는 설계는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Publish to one SQS queue that all three services poll",
          "ko": "세 서비스가 모두 폴링하는 하나의 SQS 대기열에 게시한다"
        },
        {
          "k": "B",
          "en": "Publish to an SNS topic with an SQS queue subscribed for each service",
          "ko": "SNS 주제에 게시하고 서비스마다 SQS 대기열을 구독시킨다"
        },
        {
          "k": "C",
          "en": "Call each service's API synchronously from the order service",
          "ko": "주문 서비스에서 각 서비스 API를 동기 호출한다"
        },
        {
          "k": "D",
          "en": "Publish to an SNS topic with an HTTP subscription for each service",
          "ko": "SNS 주제에 서비스마다 HTTP 구독을 둔다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**SNS-to-SQS fan-out** gives each service its own durable queue. A service that is down simply accumulates messages in its queue and catches up later.",
        "ko": "**SNS→SQS 팬아웃**은 서비스마다 자체 내구성 대기열을 줍니다. 다운된 서비스의 대기열에는 메시지가 쌓였다가 나중에 처리됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Each message would be consumed by only one service.",
          "ko": "메시지마다 한 서비스만 소비하게 됩니다."
        },
        "C": {
          "en": "Tight coupling; a down service breaks or loses orders.",
          "ko": "강한 결합이라 한 서비스가 다운되면 주문이 실패하거나 유실됩니다."
        },
        "D": {
          "en": "HTTP retries are limited; an hour-long outage can lose messages.",
          "ko": "HTTP 재시도는 제한적이라 1시간 장애면 메시지가 유실될 수 있습니다."
        }
      }
    }
  ]
});

/* 같은 문제를 실전 시험 세트 목록에도 노출한다 (mock-exams.js 다음에 로드되어야 함). */
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "real1",
  title: "실전 모의고사 12",
  note: "실전 난이도 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
