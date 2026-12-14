/* 실전 모의고사 18
 * 실제 SAA-C03 출제 범위·난이도 분포를 따라 새로 만든 실전형 세트 (오답 통계와 무관하게 전 범위를 고르게 출제).
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 *
 * 파일 이름이 exam*.js 가 아니므로 scripts/build-mock-exams.js 의 원본 풀에 섞이지 않는다
 * (기존 실전 모의고사 배치와 응시 기록이 그대로 유지됨). index.html 에서 mock-exams.js 다음에 로드한다.
 */
window.SAA_EXAMS = window.SAA_EXAMS || [];
window.SAA_EXAMS.push({
  "id": "real7",
  "title": "실전 모의고사 18",
  "note": "실전 난이도 · 65문항",
  "questions": [
    {
      "id": "real7-1",
      "number": 1,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Root User Activity",
        "Amazon EventBridge",
        "Alerting"
      ],
      "question": {
        "en": "The security team wants to be notified within minutes whenever the root user signs in to any account in the organization.\nWhich actions should be taken? (Choose two.)",
        "ko": "보안팀은 조직의 어느 계정에서든 루트 사용자가 로그인하면 몇 분 안에 알림을 받고 싶어 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Run AWS Trusted Advisor weekly",
          "ko": "AWS Trusted Advisor를 매주 실행한다"
        },
        {
          "k": "B",
          "en": "Enable VPC Flow Logs",
          "ko": "VPC 흐름 로그를 켠다"
        },
        {
          "k": "C",
          "en": "Enable S3 server access logging",
          "ko": "S3 서버 액세스 로깅을 켠다"
        },
        {
          "k": "D",
          "en": "Ensure an organization trail in CloudTrail records management events, including console sign-in events",
          "ko": "CloudTrail 조직 추적이 콘솔 로그인 이벤트를 포함한 관리 이벤트를 기록하게 한다"
        },
        {
          "k": "E",
          "en": "Create an EventBridge rule that matches ConsoleLogin events where userIdentity.type is Root and targets an SNS topic",
          "ko": "userIdentity.type이 Root인 ConsoleLogin 이벤트와 일치하는 EventBridge 규칙을 만들어 SNS 주제로 보낸다"
        }
      ],
      "answer": [
        "D",
        "E"
      ],
      "explanation": {
        "en": "**CloudTrail** records `ConsoleLogin` events, and an **EventBridge rule** filtering on the root identity type sends a near-real-time notification through **SNS**.",
        "ko": "**CloudTrail**은 `ConsoleLogin` 이벤트를 기록하고, 루트 ID 유형으로 거르는 **EventBridge 규칙**이 **SNS**로 거의 실시간 알림을 보냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Not near real time and not sign-in alerts.",
          "ko": "거의 실시간도 아니고 로그인 알림도 아닙니다."
        },
        "B": {
          "en": "Network traffic, not sign-ins.",
          "ko": "네트워크 트래픽이지 로그인 기록이 아닙니다."
        },
        "C": {
          "en": "Records S3 requests only.",
          "ko": "S3 요청만 기록합니다."
        }
      }
    },
    {
      "id": "real7-2",
      "number": 2,
      "domain": "performance",
      "tags": [
        "AWS App Runner",
        "Container Web Apps",
        "Automatic Scaling"
      ],
      "question": {
        "en": "A small team has a containerized web API and wants AWS to handle load balancing, TLS, auto scaling and deployments from a container registry. It does not want to configure clusters, VPCs or load balancers.\nWhich service requires the LEAST configuration?",
        "ko": "작은 팀에 컨테이너화된 웹 API가 있으며, 로드 밸런싱, TLS, 자동 확장, 컨테이너 레지스트리에서의 배포를 AWS가 처리하길 원합니다. 클러스터, VPC, 로드 밸런서는 구성하고 싶지 않습니다.\n구성이 가장 적게 드는 서비스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon EKS",
          "ko": "Amazon EKS"
        },
        {
          "k": "B",
          "en": "AWS App Runner",
          "ko": "AWS App Runner"
        },
        {
          "k": "C",
          "en": "Amazon ECS on EC2",
          "ko": "EC2 기반 Amazon ECS"
        },
        {
          "k": "D",
          "en": "Amazon EC2 with Docker",
          "ko": "Docker를 쓰는 Amazon EC2"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**App Runner** deploys containers or source code as a web service with built-in load balancing, TLS, scaling on concurrent requests, and automatic deployments.",
        "ko": "**App Runner**는 컨테이너나 소스 코드를 웹 서비스로 배포하며, 로드 밸런싱, TLS, 동시 요청 기반 확장, 자동 배포를 기본 제공합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Requires cluster and Kubernetes management.",
          "ko": "클러스터와 Kubernetes 관리가 필요합니다."
        },
        "C": {
          "en": "Requires clusters, load balancers and capacity.",
          "ko": "클러스터, 로드 밸런서, 용량을 구성해야 합니다."
        },
        "D": {
          "en": "Everything is managed manually.",
          "ko": "모든 것을 수동으로 관리합니다."
        }
      }
    },
    {
      "id": "real7-3",
      "number": 3,
      "domain": "resilient",
      "tags": [
        "Amazon SNS",
        "Subscription Dead-Letter Queue",
        "Delivery Failures"
      ],
      "question": {
        "en": "An SNS topic delivers events to an HTTPS endpoint owned by a partner. When the endpoint is down for longer than SNS's retry policy, messages are lost.\nWhich change keeps undeliverable messages for later reprocessing?",
        "ko": "SNS 주제가 파트너 소유 HTTPS 엔드포인트로 이벤트를 전달합니다. 엔드포인트가 SNS 재시도 정책보다 오래 내려가 있으면 메시지가 유실됩니다.\n전달하지 못한 메시지를 나중에 재처리하도록 보관하는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Switch to an SNS FIFO topic",
          "ko": "SNS FIFO 주제로 바꾼다"
        },
        {
          "k": "B",
          "en": "Increase the topic's message size",
          "ko": "주제 메시지 크기를 늘린다"
        },
        {
          "k": "C",
          "en": "Configure a redrive policy with an SQS dead-letter queue on the subscription",
          "ko": "구독에 SQS 배달 못한 편지 대기열을 둔 재구동 정책을 구성한다"
        },
        {
          "k": "D",
          "en": "Enable SNS message filtering",
          "ko": "SNS 메시지 필터링을 켠다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An SNS **subscription DLQ** (redrive policy) captures messages that cannot be delivered after retries are exhausted, so they can be inspected and redelivered later.",
        "ko": "SNS **구독 DLQ**(재구동 정책)는 재시도를 다 써도 전달하지 못한 메시지를 받아 두어, 나중에 확인하고 다시 보낼 수 있게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "FIFO topics support SQS subscribers, not HTTPS, and do not retain failures by themselves.",
          "ko": "FIFO 주제는 HTTPS가 아니라 SQS 구독자용이고, 실패를 스스로 보관하지 않습니다."
        },
        "B": {
          "en": "Unrelated.",
          "ko": "무관합니다."
        },
        "D": {
          "en": "Controls which messages are delivered, not failures.",
          "ko": "어떤 메시지를 전달할지 정할 뿐 실패 처리와 무관합니다."
        }
      }
    },
    {
      "id": "real7-4",
      "number": 4,
      "domain": "secure",
      "tags": [
        "Amazon GuardDuty",
        "RDS Protection",
        "Anomalous Logins"
      ],
      "question": {
        "en": "A company wants to be alerted automatically when there are suspicious login attempts to its Aurora databases, such as successful logins from an unusual location after many failures, without installing agents or changing the database.\nWhich solution meets these requirements?",
        "ko": "회사는 여러 번 실패한 뒤 낯선 위치에서 로그인에 성공하는 경우처럼 Aurora DB에 대한 의심스러운 로그인 시도가 있으면, 에이전트 설치나 DB 변경 없이 자동으로 알림을 받고 싶습니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Amazon Inspector",
          "ko": "Amazon Inspector를 켠다"
        },
        {
          "k": "B",
          "en": "Enable RDS Enhanced Monitoring",
          "ko": "RDS 향상된 모니터링을 켠다"
        },
        {
          "k": "C",
          "en": "Enable Performance Insights",
          "ko": "Performance Insights를 켠다"
        },
        {
          "k": "D",
          "en": "Enable GuardDuty RDS Protection",
          "ko": "GuardDuty RDS Protection을 켠다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**GuardDuty RDS Protection** analyzes Aurora (and RDS) login activity with ML to detect anomalous access, with no agents or performance impact.",
        "ko": "**GuardDuty RDS Protection**은 Aurora(와 RDS) 로그인 활동을 ML로 분석해 이상 접근을 탐지하며, 에이전트도 성능 영향도 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Scans for software vulnerabilities.",
          "ko": "소프트웨어 취약점을 스캔합니다."
        },
        "B": {
          "en": "OS-level metrics.",
          "ko": "OS 수준 지표입니다."
        },
        "C": {
          "en": "Performance tuning, not threat detection.",
          "ko": "성능 튜닝이지 위협 탐지가 아닙니다."
        }
      }
    },
    {
      "id": "real7-5",
      "number": 5,
      "domain": "cost",
      "tags": [
        "Reserved Instances",
        "RI Marketplace",
        "Unused Commitments"
      ],
      "question": {
        "en": "A company bought 3-year Standard Reserved Instances for c5 instances, but after a re-architecture it moved the workload to Lambda. 20 months of the RI term remain unused.\nWhat can the company do to recover some of the cost?",
        "ko": "회사는 c5 인스턴스용 3년 표준 예약 인스턴스를 샀지만, 재설계 후 워크로드를 Lambda로 옮겼습니다. RI 기간 20개월이 쓰이지 않은 채 남았습니다.\n비용 일부를 회수하려면 무엇을 할 수 있습니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Ask AWS to cancel the RIs",
          "ko": "AWS에 RI 취소를 요청한다"
        },
        {
          "k": "B",
          "en": "Sell the remaining term on the Reserved Instance Marketplace",
          "ko": "남은 기간을 예약 인스턴스 마켓플레이스에서 판매한다"
        },
        {
          "k": "C",
          "en": "Convert the Standard RIs to Savings Plans",
          "ko": "표준 RI를 Savings Plans로 전환한다"
        },
        {
          "k": "D",
          "en": "Apply the RIs to Lambda",
          "ko": "RI를 Lambda에 적용한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Unused **Standard RIs** can be listed on the **Reserved Instance Marketplace** for other AWS customers to buy. Convertible RIs cannot be sold there, and RIs do not apply to Lambda.",
        "ko": "쓰지 않는 **표준 RI**는 **예약 인스턴스 마켓플레이스**에 올려 다른 AWS 고객이 사게 할 수 있습니다. 전환형 RI는 판매할 수 없고, RI는 Lambda에 적용되지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "RIs are not refundable.",
          "ko": "RI는 환불되지 않습니다."
        },
        "C": {
          "en": "RIs cannot be converted to Savings Plans.",
          "ko": "RI는 Savings Plans로 전환할 수 없습니다."
        },
        "D": {
          "en": "EC2 RIs only cover EC2 usage.",
          "ko": "EC2 RI는 EC2 사용량에만 적용됩니다."
        }
      }
    },
    {
      "id": "real7-6",
      "number": 6,
      "domain": "resilient",
      "tags": [
        "Amazon Data Lifecycle Manager",
        "Cross-Region Snapshot Copy",
        "EBS Disaster Recovery"
      ],
      "question": {
        "en": "A company runs a self-managed database on EC2 with EBS volumes in us-east-1. It needs daily snapshots kept for 14 days locally and automatically copied to us-west-2 for disaster recovery, with no custom scripts.\nWhich solution meets these requirements?",
        "ko": "회사는 us-east-1에서 EBS 볼륨을 쓰는 자체 관리형 DB를 EC2에서 운영합니다. 매일 스냅샷을 만들어 로컬에 14일 보관하고, 재해 복구를 위해 us-west-2로 자동 복사해야 하며, 사용자 지정 스크립트는 쓰지 않아야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A cron job calling CreateSnapshot and CopySnapshot",
          "ko": "CreateSnapshot과 CopySnapshot을 호출하는 cron 작업"
        },
        {
          "k": "B",
          "en": "Amazon Data Lifecycle Manager policy with a daily schedule, 14-day retention and a cross-Region copy rule",
          "ko": "일일 일정, 14일 보존, 리전 간 복사 규칙을 둔 Amazon Data Lifecycle Manager 정책"
        },
        {
          "k": "C",
          "en": "S3 Cross-Region Replication",
          "ko": "S3 리전 간 복제"
        },
        {
          "k": "D",
          "en": "EBS Multi-Attach",
          "ko": "EBS Multi-Attach"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Amazon Data Lifecycle Manager** automates EBS snapshot creation, retention and **cross-Region copy** (AWS Backup can do the same).",
        "ko": "**Amazon Data Lifecycle Manager**는 EBS 스냅샷 생성, 보존, **리전 간 복사**를 자동화합니다(AWS Backup으로도 가능)."
      },
      "why_wrong": {
        "A": {
          "en": "Custom scripting.",
          "ko": "스크립트를 직접 짜야 합니다."
        },
        "C": {
          "en": "Applies to S3 objects, not EBS snapshots.",
          "ko": "S3 객체용이지 EBS 스냅샷과 무관합니다."
        },
        "D": {
          "en": "Attaches volumes to multiple instances; not backup.",
          "ko": "여러 인스턴스 연결 기능이지 백업이 아닙니다."
        }
      }
    },
    {
      "id": "real7-7",
      "number": 7,
      "domain": "performance",
      "tags": [
        "Aurora Zero-ETL",
        "Amazon Redshift",
        "Near Real-Time Analytics"
      ],
      "question": {
        "en": "Analysts want near real-time analytics on data from an Aurora MySQL OLTP database. Running analytical queries on Aurora hurts transaction performance, and the company does not want to build and maintain ETL pipelines.\nWhich solution meets these requirements?",
        "ko": "분석가는 Aurora MySQL OLTP DB 데이터를 거의 실시간으로 분석하고 싶어 합니다. Aurora에서 분석 쿼리를 돌리면 트랜잭션 성능이 떨어지고, 회사는 ETL 파이프라인을 만들고 유지하고 싶지 않습니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add more Aurora replicas",
          "ko": "Aurora 복제본을 더 추가한다"
        },
        {
          "k": "B",
          "en": "Nightly mysqldump into Redshift",
          "ko": "매일 밤 mysqldump로 Redshift에 적재"
        },
        {
          "k": "C",
          "en": "Aurora zero-ETL integration with Amazon Redshift",
          "ko": "Amazon Redshift와의 Aurora zero-ETL 통합"
        },
        {
          "k": "D",
          "en": "AWS Glue jobs every hour",
          "ko": "매시간 AWS Glue 작업"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Zero-ETL integration** replicates Aurora data into Redshift within seconds without pipelines, so analytics run on Redshift without affecting the OLTP database.",
        "ko": "**Zero-ETL 통합**은 파이프라인 없이 Aurora 데이터를 몇 초 안에 Redshift로 복제하므로, OLTP DB에 영향 없이 Redshift에서 분석할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Still row-based OLTP engine for analytics.",
          "ko": "여전히 분석용으로는 행 기반 OLTP 엔진입니다."
        },
        "B": {
          "en": "Not near real time and adds load.",
          "ko": "거의 실시간이 아니고 부하도 늘어납니다."
        },
        "D": {
          "en": "Pipelines to build and maintain, with hourly delay.",
          "ko": "만들고 유지할 파이프라인이며 1시간 지연이 있습니다."
        }
      }
    },
    {
      "id": "real7-8",
      "number": 8,
      "domain": "cost",
      "tags": [
        "Choose two",
        "Static Website",
        "Amazon S3",
        "Amazon CloudFront"
      ],
      "question": {
        "en": "A marketing website of static HTML, CSS, JavaScript and images runs on two EC2 instances behind an ALB 24/7. Traffic is global and modest.\nWhich actions will reduce cost while keeping good performance? (Choose two.)",
        "ko": "정적 HTML, CSS, JavaScript, 이미지로 된 마케팅 웹사이트가 ALB 뒤 EC2 인스턴스 두 대에서 24시간 실행됩니다. 트래픽은 전 세계에서 오지만 많지 않습니다.\n좋은 성능을 유지하면서 비용을 줄이는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Host the files in an S3 bucket",
          "ko": "파일을 S3 버킷에 둔다"
        },
        {
          "k": "B",
          "en": "Serve the site through a CloudFront distribution with the bucket as origin (using OAC)",
          "ko": "버킷을 원본(OAC 사용)으로 하는 CloudFront 배포로 사이트를 제공한다"
        },
        {
          "k": "C",
          "en": "Add a NAT gateway",
          "ko": "NAT 게이트웨이를 추가한다"
        },
        {
          "k": "D",
          "en": "Move the instances to larger types",
          "ko": "인스턴스를 더 큰 유형으로 옮긴다"
        },
        {
          "k": "E",
          "en": "Buy Reserved Instances for the web servers",
          "ko": "웹 서버용 예약 인스턴스를 구매한다"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": {
        "en": "Static content needs no servers: **S3** stores it cheaply, and **CloudFront** caches it globally, removing EC2 and ALB costs entirely.",
        "ko": "정적 콘텐츠에는 서버가 필요 없습니다. **S3**에 싸게 저장하고 **CloudFront**로 전 세계에 캐싱하면 EC2와 ALB 비용이 완전히 사라집니다."
      },
      "why_wrong": {
        "C": {
          "en": "Adds cost; unrelated.",
          "ko": "비용만 늘고 무관합니다."
        },
        "D": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        },
        "E": {
          "en": "Still pays for unnecessary servers.",
          "ko": "여전히 불필요한 서버에 비용을 냅니다."
        }
      }
    },
    {
      "id": "real7-9",
      "number": 9,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "SSE-KMS",
        "Specific KMS Key"
      ],
      "question": {
        "en": "A bucket that holds HR documents must only accept uploads encrypted with one specific customer managed KMS key. Uploads that use SSE-S3, no encryption header or a different KMS key must be rejected.\nWhich bucket policy condition enforces this?",
        "ko": "인사 문서를 담는 버킷은 특정 고객 관리형 KMS 키 하나로 암호화된 업로드만 받아야 합니다. SSE-S3, 암호화 헤더 없음, 다른 KMS 키를 쓰는 업로드는 거부해야 합니다.\n이를 강제하는 버킷 정책 조건은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Deny s3:PutObject when s3:x-amz-server-side-encryption-aws-kms-key-id does not equal the key's ARN",
          "ko": "s3:x-amz-server-side-encryption-aws-kms-key-id가 키 ARN과 다르면 s3:PutObject를 거부한다"
        },
        {
          "k": "B",
          "en": "Allow s3:PutObject for all principals in the account",
          "ko": "계정의 모든 보안 주체에 s3:PutObject를 허용한다"
        },
        {
          "k": "C",
          "en": "Enable default encryption with SSE-S3",
          "ko": "SSE-S3로 기본 암호화를 켠다"
        },
        {
          "k": "D",
          "en": "Deny s3:PutObject when aws:SecureTransport is false",
          "ko": "aws:SecureTransport가 false면 s3:PutObject를 거부한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "The **`s3:x-amz-server-side-encryption-aws-kms-key-id`** condition key checks which KMS key the request uses. Denying requests where it does not match the approved key ARN blocks every other option.",
        "ko": "**`s3:x-amz-server-side-encryption-aws-kms-key-id`** 조건 키는 요청이 어떤 KMS 키를 쓰는지 확인합니다. 승인된 키 ARN과 다르면 거부해 다른 모든 선택지를 막습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Does not restrict encryption.",
          "ko": "암호화를 제한하지 않습니다."
        },
        "C": {
          "en": "Uses the wrong encryption type.",
          "ko": "잘못된 암호화 유형입니다."
        },
        "D": {
          "en": "Enforces TLS, not the encryption key.",
          "ko": "TLS를 강제할 뿐 암호화 키와 무관합니다."
        }
      }
    },
    {
      "id": "real7-10",
      "number": 10,
      "domain": "resilient",
      "tags": [
        "Amazon EventBridge Scheduler",
        "Scheduled Jobs",
        "Single Point of Failure"
      ],
      "question": {
        "en": "Dozens of scheduled jobs (invoking Lambda functions, starting Step Functions and sending SQS messages) are triggered by cron on a single EC2 instance. When the instance failed, no jobs ran for a day.\nWhich solution removes this single point of failure with the LEAST operational overhead?",
        "ko": "수십 개의 예약 작업(Lambda 함수 호출, Step Functions 시작, SQS 메시지 전송)이 EC2 인스턴스 한 대의 cron으로 실행됩니다. 인스턴스가 장애 나자 하루 동안 작업이 하나도 실행되지 않았습니다.\n가장 적은 운영 부담으로 이 단일 장애 지점을 없애는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use an Auto Scaling group of size 1 for the cron host",
          "ko": "cron 호스트에 크기 1의 Auto Scaling 그룹을 쓴다"
        },
        {
          "k": "B",
          "en": "Use Amazon EventBridge Scheduler schedules that invoke the targets directly, with retries and DLQs",
          "ko": "재시도와 DLQ를 두고 대상을 직접 호출하는 Amazon EventBridge Scheduler 일정을 쓴다"
        },
        {
          "k": "C",
          "en": "Run cron on two instances",
          "ko": "두 인스턴스에서 cron을 실행한다"
        },
        {
          "k": "D",
          "en": "Use a larger instance",
          "ko": "더 큰 인스턴스를 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**EventBridge Scheduler** is a serverless, highly available scheduler that invokes AWS targets directly with built-in retry policies and dead-letter queues.",
        "ko": "**EventBridge Scheduler**는 서버리스 고가용 스케줄러로, 재시도 정책과 배달 못한 편지 대기열을 갖추고 AWS 대상을 직접 호출합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Improves recovery but still has gaps and a server to manage.",
          "ko": "복구는 나아지지만 공백이 생기고 서버도 관리해야 합니다."
        },
        "C": {
          "en": "Jobs would run twice.",
          "ko": "작업이 두 번 실행됩니다."
        },
        "D": {
          "en": "Still a single point of failure.",
          "ko": "여전히 단일 장애 지점입니다."
        }
      }
    },
    {
      "id": "real7-11",
      "number": 11,
      "domain": "performance",
      "tags": [
        "Amazon Personalize",
        "Recommendations",
        "Managed ML"
      ],
      "question": {
        "en": "An online bookstore wants real-time, personalized \"recommended for you\" lists based on users' browsing and purchase history. The team has no machine learning experience.\nWhich service should be used?",
        "ko": "온라인 서점은 사용자의 탐색·구매 이력을 바탕으로 실시간 개인화 \"추천\" 목록을 원합니다. 팀에는 머신러닝 경험이 없습니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Personalize",
          "ko": "Amazon Personalize"
        },
        {
          "k": "B",
          "en": "Amazon Comprehend",
          "ko": "Amazon Comprehend"
        },
        {
          "k": "C",
          "en": "Amazon Kendra",
          "ko": "Amazon Kendra"
        },
        {
          "k": "D",
          "en": "Amazon QuickSight",
          "ko": "Amazon QuickSight"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Amazon Personalize** builds and hosts real-time recommendation models from interaction data without requiring ML expertise.",
        "ko": "**Amazon Personalize**는 ML 전문성 없이도 상호 작용 데이터로 실시간 추천 모델을 만들고 호스팅합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Text analysis.",
          "ko": "텍스트 분석입니다."
        },
        "C": {
          "en": "Enterprise search.",
          "ko": "엔터프라이즈 검색입니다."
        },
        "D": {
          "en": "BI dashboards.",
          "ko": "BI 대시보드입니다."
        }
      }
    },
    {
      "id": "real7-12",
      "number": 12,
      "domain": "resilient",
      "tags": [
        "Amazon EFS",
        "Mount Targets",
        "Multi-AZ Access"
      ],
      "question": {
        "en": "An Auto Scaling group spans three AZs and mounts an EFS Standard file system. Instances in AZ-c fail to mount the file system or have high latency, while instances in other AZs work fine.\nWhat is the MOST likely cause?",
        "ko": "Auto Scaling 그룹이 세 AZ에 걸쳐 있고 EFS Standard 파일 시스템을 마운트합니다. AZ-c의 인스턴스는 마운트에 실패하거나 지연이 크고, 다른 AZ 인스턴스는 정상입니다.\n가장 가능성 높은 원인은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "There is no EFS mount target in AZ-c (or its security group does not allow NFS)",
          "ko": "AZ-c에 EFS 마운트 대상이 없다(또는 그 보안 그룹이 NFS를 허용하지 않는다)"
        },
        {
          "k": "B",
          "en": "The instances are too small",
          "ko": "인스턴스가 너무 작다"
        },
        {
          "k": "C",
          "en": "The file system is full",
          "ko": "파일 시스템이 가득 찼다"
        },
        {
          "k": "D",
          "en": "EFS does not support more than two AZs",
          "ko": "EFS는 두 AZ를 넘게 지원하지 않는다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Clients should mount EFS through a **mount target in their own AZ**. Creating a mount target in each AZ used, with a security group allowing NFS (TCP 2049), provides availability and low latency.",
        "ko": "클라이언트는 **자기 AZ의 마운트 대상**으로 EFS를 마운트해야 합니다. 쓰는 AZ마다 마운트 대상을 만들고 NFS(TCP 2049)를 허용하는 보안 그룹을 두면 가용성과 낮은 지연을 얻습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Would not cause AZ-specific failures.",
          "ko": "특정 AZ에만 생기는 실패의 원인이 아닙니다."
        },
        "C": {
          "en": "EFS grows elastically.",
          "ko": "EFS는 탄력적으로 커집니다."
        },
        "D": {
          "en": "EFS Standard supports mount targets in every AZ of the Region.",
          "ko": "EFS Standard는 리전의 모든 AZ에 마운트 대상을 둘 수 있습니다."
        }
      }
    },
    {
      "id": "real7-13",
      "number": 13,
      "domain": "secure",
      "tags": [
        "AWS Verified Access",
        "Zero Trust",
        "VPN-less Access"
      ],
      "question": {
        "en": "A company wants employees to reach internal web applications in a VPC without a VPN. Each request must be evaluated against the user's identity from the corporate IdP and the security posture of their device.\nWhich service meets these requirements?",
        "ko": "회사는 직원이 VPN 없이 VPC의 내부 웹 애플리케이션에 접근하기를 원합니다. 요청마다 회사 IdP의 사용자 ID와 기기 보안 상태를 기준으로 평가해야 합니다.\n이를 충족하는 서비스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Client VPN",
          "ko": "AWS Client VPN"
        },
        {
          "k": "B",
          "en": "A public ALB with security groups",
          "ko": "보안 그룹을 둔 퍼블릭 ALB"
        },
        {
          "k": "C",
          "en": "Amazon WorkSpaces",
          "ko": "Amazon WorkSpaces"
        },
        {
          "k": "D",
          "en": "AWS Verified Access",
          "ko": "AWS Verified Access"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**AWS Verified Access** provides zero-trust access to applications without a VPN, evaluating each request against identity and device-posture trust providers.",
        "ko": "**AWS Verified Access**는 VPN 없이 애플리케이션에 제로 트러스트 접근을 제공하며, 요청마다 ID와 기기 상태 신뢰 공급자를 기준으로 평가합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A VPN, which the company wants to avoid.",
          "ko": "회사가 피하려는 VPN입니다."
        },
        "B": {
          "en": "No identity or device checks.",
          "ko": "ID나 기기 확인이 없습니다."
        },
        "C": {
          "en": "Virtual desktops, not per-request application access.",
          "ko": "가상 데스크톱이지 요청 단위 애플리케이션 접근이 아닙니다."
        }
      }
    },
    {
      "id": "real7-14",
      "number": 14,
      "domain": "performance",
      "tags": [
        "Amazon Lex",
        "Conversational Interface",
        "Chatbot"
      ],
      "question": {
        "en": "A bank wants a chatbot on its website and phone line that understands customer intents such as \"check my balance\" and \"report a lost card\", and calls Lambda functions to fulfill them.\nWhich service should be used?",
        "ko": "은행은 웹사이트와 전화 회선에 \"잔액 확인\", \"분실 카드 신고\" 같은 고객 의도를 이해하고 Lambda 함수를 호출해 처리하는 챗봇을 원합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Textract",
          "ko": "Amazon Textract"
        },
        {
          "k": "B",
          "en": "Amazon Rekognition",
          "ko": "Amazon Rekognition"
        },
        {
          "k": "C",
          "en": "Amazon Lex",
          "ko": "Amazon Lex"
        },
        {
          "k": "D",
          "en": "Amazon Polly",
          "ko": "Amazon Polly"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Amazon Lex** builds conversational interfaces with speech and text, recognizing intents and slots and invoking Lambda for fulfillment; it integrates with Amazon Connect for phone lines.",
        "ko": "**Amazon Lex**는 음성·텍스트 대화형 인터페이스를 만들어 의도와 슬롯을 인식하고 Lambda를 호출해 처리하며, 전화 회선용 Amazon Connect와 통합됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Document text extraction.",
          "ko": "문서 텍스트 추출입니다."
        },
        "B": {
          "en": "Image and video analysis.",
          "ko": "이미지·동영상 분석입니다."
        },
        "D": {
          "en": "Only text to speech.",
          "ko": "텍스트를 음성으로 바꿀 뿐입니다."
        }
      }
    },
    {
      "id": "real7-15",
      "number": 15,
      "domain": "cost",
      "tags": [
        "Amazon EBS",
        "io1 to gp3",
        "Overprovisioned Storage"
      ],
      "question": {
        "en": "A database runs on a 1 TB io1 volume provisioned with 3,000 IOPS. Monitoring shows peaks of 2,500 IOPS and 200 MB/s, and the workload does not need sub-millisecond latency or io1 durability.\nWhich change reduces cost while meeting performance needs?",
        "ko": "DB가 3,000 IOPS로 프로비저닝된 1TB io1 볼륨에서 실행됩니다. 모니터링 결과 피크가 2,500 IOPS와 200MB/s이고, 워크로드는 1ms 미만 지연이나 io1의 내구성이 필요 없습니다.\n성능 요구를 충족하면서 비용을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change to io2 Block Express",
          "ko": "io2 Block Express로 바꾼다"
        },
        {
          "k": "B",
          "en": "Keep io1 and add a second volume",
          "ko": "io1을 유지하고 볼륨을 하나 더 추가한다"
        },
        {
          "k": "C",
          "en": "Change to gp3 with 3,000 IOPS (included) and 250 MB/s throughput",
          "ko": "gp3(기본 포함 3,000 IOPS)에 처리량 250MB/s로 바꾼다"
        },
        {
          "k": "D",
          "en": "Change to sc1",
          "ko": "sc1로 바꾼다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**gp3** includes 3,000 IOPS and 125 MB/s at a much lower price than io1, and throughput can be raised separately, so it covers this workload for far less.",
        "ko": "**gp3**는 3,000 IOPS와 125MB/s를 기본 포함하면서 io1보다 훨씬 싸고, 처리량은 따로 올릴 수 있어 이 워크로드를 훨씬 적은 비용으로 감당합니다."
      },
      "why_wrong": {
        "A": {
          "en": "More expensive than needed.",
          "ko": "필요 이상으로 비쌉니다."
        },
        "B": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        },
        "D": {
          "en": "HDD cannot deliver the IOPS.",
          "ko": "HDD로는 IOPS를 낼 수 없습니다."
        }
      }
    },
    {
      "id": "real7-16",
      "number": 16,
      "domain": "secure",
      "tags": [
        "Route 53 Resolver Query Logging",
        "DNS Visibility",
        "Incident Investigation"
      ],
      "question": {
        "en": "During an investigation, the security team needs to know which domain names EC2 instances in several VPCs looked up over the past month, including queries for internal private hosted zones.\nWhich feature should have been enabled?",
        "ko": "조사 중 보안팀은 지난 한 달간 여러 VPC의 EC2 인스턴스가 어떤 도메인 이름을 조회했는지, 내부 프라이빗 호스팅 영역 조회까지 포함해 알아야 합니다.\n어떤 기능이 켜져 있어야 했습니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "CloudTrail management events",
          "ko": "CloudTrail 관리 이벤트"
        },
        {
          "k": "B",
          "en": "Route 53 Resolver query logging for the VPCs, sent to CloudWatch Logs or S3",
          "ko": "CloudWatch Logs나 S3로 보내는 VPC의 Route 53 Resolver 쿼리 로깅"
        },
        {
          "k": "C",
          "en": "Route 53 public hosted zone query logging only",
          "ko": "Route 53 퍼블릭 호스팅 영역 쿼리 로깅만"
        },
        {
          "k": "D",
          "en": "VPC Flow Logs",
          "ko": "VPC 흐름 로그"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Resolver query logging** records DNS queries made by resources in a VPC, including private hosted zone and forwarded queries, and can be shared across VPCs and accounts.",
        "ko": "**Resolver 쿼리 로깅**은 VPC 리소스가 보낸 DNS 쿼리를 프라이빗 호스팅 영역과 전달 쿼리까지 기록하며, 여러 VPC와 계정에 공유할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Records AWS API calls.",
          "ko": "AWS API 호출을 기록합니다."
        },
        "C": {
          "en": "Covers queries to public zones from resolvers on the internet, not VPC lookups.",
          "ko": "인터넷 리졸버의 퍼블릭 영역 쿼리만 다루고 VPC 조회는 아닙니다."
        },
        "D": {
          "en": "Records IP flows, not domain names.",
          "ko": "IP 흐름을 기록할 뿐 도메인 이름은 없습니다."
        }
      }
    },
    {
      "id": "real7-17",
      "number": 17,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Amazon EFS",
        "Encryption at Rest",
        "Encryption in Transit"
      ],
      "question": {
        "en": "An existing Amazon EFS file system was created without encryption. A new policy requires that data be encrypted at rest and that all NFS traffic between clients and EFS be encrypted.\nWhich actions should be taken? (Choose two.)",
        "ko": "기존 Amazon EFS 파일 시스템은 암호화 없이 생성되었습니다. 새 정책은 저장 데이터 암호화와 클라이언트·EFS 간 모든 NFS 트래픽 암호화를 요구합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a new encrypted EFS file system and copy the data to it (for example with AWS DataSync)",
          "ko": "암호화된 새 EFS 파일 시스템을 만들고 데이터를 복사한다(예: AWS DataSync)"
        },
        {
          "k": "B",
          "en": "Mount the file system with the EFS mount helper using the TLS option, and enforce it with a file system policy denying non-secure transport",
          "ko": "EFS 마운트 도우미의 TLS 옵션으로 마운트하고, 보안 전송이 아니면 거부하는 파일 시스템 정책으로 강제한다"
        },
        {
          "k": "C",
          "en": "Enable encryption on the existing file system in the console",
          "ko": "콘솔에서 기존 파일 시스템의 암호화를 켠다"
        },
        {
          "k": "D",
          "en": "Enable EFS lifecycle management",
          "ko": "EFS 수명 주기 관리를 켠다"
        },
        {
          "k": "E",
          "en": "Use security groups to encrypt traffic",
          "ko": "보안 그룹으로 트래픽을 암호화한다"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": {
        "en": "**Encryption at rest** can only be chosen when an EFS file system is **created**, so data must be moved to a new encrypted file system. **In-transit encryption** uses TLS through the mount helper, enforceable with `aws:SecureTransport` in the file system policy.",
        "ko": "EFS **저장 데이터 암호화**는 파일 시스템을 **생성할 때만** 고를 수 있어, 데이터를 암호화된 새 파일 시스템으로 옮겨야 합니다. **전송 중 암호화**는 마운트 도우미의 TLS를 쓰며, 파일 시스템 정책의 `aws:SecureTransport`로 강제할 수 있습니다."
      },
      "why_wrong": {
        "C": {
          "en": "Not possible for an existing file system.",
          "ko": "기존 파일 시스템에서는 불가능합니다."
        },
        "D": {
          "en": "Moves data between storage classes; no encryption.",
          "ko": "스토리지 클래스 간 이동일 뿐 암호화와 무관합니다."
        },
        "E": {
          "en": "Security groups do not encrypt.",
          "ko": "보안 그룹은 암호화하지 않습니다."
        }
      }
    },
    {
      "id": "real7-18",
      "number": 18,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "EC2 Spot",
        "Capacity Rebalancing",
        "Instance Diversification"
      ],
      "question": {
        "en": "A stateless web tier runs mostly on Spot Instances in an Auto Scaling group that uses a single instance type. When that Spot pool is interrupted, many instances are lost at once and capacity drops sharply.\nWhich actions will improve availability? (Choose two.)",
        "ko": "상태 비저장 웹 계층이 단일 인스턴스 유형을 쓰는 Auto Scaling 그룹에서 주로 스팟 인스턴스로 실행됩니다. 그 스팟 풀이 중단되면 많은 인스턴스를 한꺼번에 잃어 용량이 크게 떨어집니다.\n가용성을 높이는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Capacity Rebalancing so the group launches replacements when a rebalance recommendation arrives",
          "ko": "재조정 권고가 오면 그룹이 교체 인스턴스를 띄우도록 Capacity Rebalancing을 켠다"
        },
        {
          "k": "B",
          "en": "Put all instances in one AZ",
          "ko": "모든 인스턴스를 한 AZ에 둔다"
        },
        {
          "k": "C",
          "en": "Use a single larger instance type",
          "ko": "더 큰 단일 인스턴스 유형을 쓴다"
        },
        {
          "k": "D",
          "en": "Configure multiple instance types across multiple AZs with the price-capacity-optimized allocation strategy",
          "ko": "price-capacity-optimized 할당 전략으로 여러 AZ에 걸쳐 여러 인스턴스 유형을 구성한다"
        },
        {
          "k": "E",
          "en": "Set the maximum Spot price very high",
          "ko": "최대 스팟 가격을 매우 높게 설정한다"
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "**Diversifying** across many Spot pools reduces the impact of any single pool's interruption, and **Capacity Rebalancing** proactively replaces instances at elevated risk before they are interrupted.",
        "ko": "여러 스팟 풀로 **분산**하면 한 풀의 중단 영향이 줄고, **Capacity Rebalancing**은 중단 위험이 커진 인스턴스를 중단 전에 미리 교체합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Reduces diversity further.",
          "ko": "분산이 더 줄어듭니다."
        },
        "C": {
          "en": "Still one pool.",
          "ko": "여전히 풀 하나입니다."
        },
        "E": {
          "en": "Does not prevent interruptions due to capacity.",
          "ko": "용량 부족으로 인한 중단은 막지 못합니다."
        }
      }
    },
    {
      "id": "real7-19",
      "number": 19,
      "domain": "resilient",
      "tags": [
        "AWS Backup",
        "Restore Testing",
        "Recovery Validation"
      ],
      "question": {
        "en": "Auditors ask a company to prove that its backups of RDS databases and EBS volumes can actually be restored and to report how long restores take. The company wants this done regularly and automatically.\nWhich solution requires the LEAST effort?",
        "ko": "감사인은 회사에 RDS DB와 EBS 볼륨 백업이 실제로 복원되는지 증명하고 복원에 걸리는 시간을 보고하라고 요구합니다. 회사는 이를 정기적이고 자동으로 하길 원합니다.\n가장 적은 노력이 드는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Backup restore testing plans",
          "ko": "AWS Backup 복원 테스트 계획"
        },
        {
          "k": "B",
          "en": "Enable Backup Vault Lock",
          "ko": "Backup Vault Lock을 켠다"
        },
        {
          "k": "C",
          "en": "AWS Config rules",
          "ko": "AWS Config 규칙"
        },
        {
          "k": "D",
          "en": "Manual quarterly restores by engineers",
          "ko": "엔지니어의 분기별 수동 복원"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**AWS Backup restore testing** periodically restores selected recovery points automatically, can run validation, records restore job durations, and cleans up the test resources.",
        "ko": "**AWS Backup 복원 테스트**는 선택한 복구 지점을 주기적으로 자동 복원하고, 검증을 실행할 수 있으며, 복원 작업 시간을 기록하고 테스트 리소스를 정리합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Prevents deletion; does not test restores.",
          "ko": "삭제를 막을 뿐 복원을 테스트하지 않습니다."
        },
        "C": {
          "en": "Check configuration, not restorability.",
          "ko": "구성을 확인할 뿐 복원 가능성과 무관합니다."
        },
        "D": {
          "en": "Manual and error-prone.",
          "ko": "수작업이고 실수하기 쉽습니다."
        }
      }
    },
    {
      "id": "real7-20",
      "number": 20,
      "domain": "performance",
      "tags": [
        "Amazon SageMaker",
        "Asynchronous Inference",
        "Large Payloads"
      ],
      "question": {
        "en": "A medical imaging model takes up to 10 minutes per request and processes input files of about 500 MB. Requests arrive sporadically, and the company wants to scale the endpoint down to zero instances when idle.\nWhich inference option is MOST suitable?",
        "ko": "의료 영상 모델은 요청마다 최대 10분이 걸리고 약 500MB의 입력 파일을 처리합니다. 요청은 드문드문 들어오며, 회사는 유휴 시 엔드포인트를 인스턴스 0개까지 줄이고 싶어 합니다.\n가장 적합한 추론 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "SageMaker Asynchronous Inference",
          "ko": "SageMaker 비동기 추론"
        },
        {
          "k": "B",
          "en": "SageMaker Serverless Inference",
          "ko": "SageMaker Serverless Inference"
        },
        {
          "k": "C",
          "en": "AWS Lambda",
          "ko": "AWS Lambda"
        },
        {
          "k": "D",
          "en": "SageMaker real-time inference",
          "ko": "SageMaker 실시간 추론"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Asynchronous Inference** queues requests with payloads up to 1 GB and processing times up to an hour, reads input from S3, and can **scale to zero** when there are no requests.",
        "ko": "**비동기 추론**은 최대 1GB 페이로드와 최대 1시간 처리 시간의 요청을 대기열에 넣고, S3에서 입력을 읽으며, 요청이 없으면 **0까지 축소**할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Small payloads and short timeouts.",
          "ko": "페이로드가 작고 제한 시간이 짧습니다."
        },
        "C": {
          "en": "15-minute limit and memory limits make it a poor fit.",
          "ko": "15분 한도와 메모리 한도 때문에 맞지 않습니다."
        },
        "D": {
          "en": "Payload limit of about 25 MB and 60-second timeout; does not scale to zero.",
          "ko": "페이로드 한도가 약 25MB이고 제한 시간이 60초이며, 0까지 줄지 않습니다."
        }
      }
    },
    {
      "id": "real7-21",
      "number": 21,
      "domain": "cost",
      "tags": [
        "Amazon Route 53",
        "Alias Records",
        "Query Charges"
      ],
      "question": {
        "en": "A high-traffic website receives billions of DNS queries per month for www.example.com, which is a CNAME pointing to a CloudFront distribution. The team wants to reduce Route 53 query costs.\nWhat should be changed?",
        "ko": "트래픽이 많은 웹사이트가 www.example.com에 대해 매월 수십억 건의 DNS 쿼리를 받으며, 이 레코드는 CloudFront 배포를 가리키는 CNAME입니다. 팀은 Route 53 쿼리 비용을 줄이려 합니다.\n무엇을 바꿔야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Replace the CNAME with an alias record that points to the CloudFront distribution",
          "ko": "CNAME을 CloudFront 배포를 가리키는 별칭 레코드로 바꾼다"
        },
        {
          "k": "B",
          "en": "Lower the TTL",
          "ko": "TTL을 낮춘다"
        },
        {
          "k": "C",
          "en": "Use a private hosted zone",
          "ko": "프라이빗 호스팅 영역을 쓴다"
        },
        {
          "k": "D",
          "en": "Enable DNSSEC",
          "ko": "DNSSEC을 켠다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Route 53 does **not charge for alias queries** to AWS resources such as CloudFront distributions, ELBs and S3 website endpoints, unlike CNAME queries.",
        "ko": "Route 53은 CNAME 쿼리와 달리 CloudFront 배포, ELB, S3 웹사이트 엔드포인트 같은 AWS 리소스를 가리키는 **별칭 쿼리에는 요금을 받지 않습니다**."
      },
      "why_wrong": {
        "B": {
          "en": "Increases the number of queries.",
          "ko": "쿼리 수가 늘어납니다."
        },
        "C": {
          "en": "Not reachable from the internet.",
          "ko": "인터넷에서 접근할 수 없습니다."
        },
        "D": {
          "en": "Security feature; no savings.",
          "ko": "보안 기능이고 절감이 없습니다."
        }
      }
    },
    {
      "id": "real7-22",
      "number": 22,
      "domain": "secure",
      "tags": [
        "AWS Organizations",
        "SCP",
        "aws:RequestTag"
      ],
      "question": {
        "en": "Finance requires every new EC2 instance and EBS volume in the organization to have a CostCenter tag at creation time. Resources without the tag must not be created in any account.\nWhich solution enforces this preventively?",
        "ko": "재무팀은 조직의 모든 새 EC2 인스턴스와 EBS 볼륨이 생성 시점에 CostCenter 태그를 갖기를 요구합니다. 태그가 없는 리소스는 어떤 계정에서도 만들어지면 안 됩니다.\n이를 사전에 강제하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A weekly Lambda function that deletes untagged resources",
          "ko": "태그 없는 리소스를 지우는 주간 Lambda 함수"
        },
        {
          "k": "B",
          "en": "Cost allocation tags in the billing console",
          "ko": "결제 콘솔의 비용 할당 태그"
        },
        {
          "k": "C",
          "en": "An AWS Config rule that reports untagged resources",
          "ko": "태그 없는 리소스를 보고하는 AWS Config 규칙"
        },
        {
          "k": "D",
          "en": "An SCP that denies ec2:RunInstances and ec2:CreateVolume when aws:RequestTag/CostCenter is null",
          "ko": "aws:RequestTag/CostCenter가 없으면 ec2:RunInstances와 ec2:CreateVolume을 거부하는 SCP"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "An **SCP** with the **`aws:RequestTag`** condition key (using the `Null` operator) denies create requests that do not include the required tag, across all accounts.",
        "ko": "**`aws:RequestTag`** 조건 키(`Null` 연산자)를 쓰는 **SCP**는 필수 태그가 없는 생성 요청을 모든 계정에서 거부합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Reactive and destructive.",
          "ko": "사후 대응이고 파괴적입니다."
        },
        "B": {
          "en": "Activates tags for reports; does not enforce them.",
          "ko": "보고서용으로 태그를 활성화할 뿐 강제하지 않습니다."
        },
        "C": {
          "en": "Detective, not preventive.",
          "ko": "사후 탐지이지 사전 예방이 아닙니다."
        }
      }
    },
    {
      "id": "real7-23",
      "number": 23,
      "domain": "performance",
      "tags": [
        "Amazon API Gateway",
        "Payload Limits",
        "Direct Upload to S3"
      ],
      "question": {
        "en": "Users upload video files of up to 2 GB through an API Gateway REST API that proxies to a Lambda function, which writes the files to S3. Uploads larger than a few megabytes fail.\nWhich design fixes this and improves upload performance?",
        "ko": "사용자가 Lambda 함수로 프록시하는 API Gateway REST API를 통해 최대 2GB 동영상 파일을 올리고, 함수가 파일을 S3에 씁니다. 몇 MB를 넘는 업로드는 실패합니다.\n이를 해결하고 업로드 성능도 높이는 설계는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable API caching",
          "ko": "API 캐싱을 켠다"
        },
        {
          "k": "B",
          "en": "Use an edge-optimized API",
          "ko": "엣지 최적화 API를 쓴다"
        },
        {
          "k": "C",
          "en": "Increase the Lambda timeout and memory",
          "ko": "Lambda 제한 시간과 메모리를 늘린다"
        },
        {
          "k": "D",
          "en": "Have the API return a presigned S3 URL (or multipart presigned URLs) so clients upload directly to S3",
          "ko": "API가 미리 서명된 S3 URL(또는 멀티파트용 미리 서명된 URL)을 반환해 클라이언트가 S3에 직접 올리게 한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "API Gateway payloads are limited to **10 MB** and Lambda request payloads to 6 MB. **Presigned URLs** let clients upload large files straight to S3 (with multipart for speed).",
        "ko": "API Gateway 페이로드는 **10MB**, Lambda 요청 페이로드는 6MB로 제한됩니다. **미리 서명된 URL**을 쓰면 클라이언트가 큰 파일을 S3에 바로 올립니다(속도를 위해 멀티파트 사용)."
      },
      "why_wrong": {
        "A": {
          "en": "Irrelevant to uploads.",
          "ko": "업로드와 무관합니다."
        },
        "B": {
          "en": "Same payload limit.",
          "ko": "페이로드 한도가 같습니다."
        },
        "C": {
          "en": "Payload limits remain.",
          "ko": "페이로드 한도는 그대로입니다."
        }
      }
    },
    {
      "id": "real7-24",
      "number": 24,
      "domain": "secure",
      "tags": [
        "AWS CloudTrail Lake",
        "SQL Queries",
        "Audit Investigation"
      ],
      "question": {
        "en": "Auditors frequently ask questions such as \"which users deleted security groups in any account in the last 9 months?\". The security team wants to run SQL queries directly on CloudTrail events with long retention, without building an ETL pipeline.\nWhich solution meets these requirements?",
        "ko": "감사인은 \"지난 9개월 동안 어느 계정에서든 보안 그룹을 삭제한 사용자는 누구인가?\" 같은 질문을 자주 합니다. 보안팀은 ETL 파이프라인을 만들지 않고 장기 보존된 CloudTrail 이벤트에 SQL을 바로 실행하려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "CloudTrail Event history in the console",
          "ko": "콘솔의 CloudTrail 이벤트 기록"
        },
        {
          "k": "B",
          "en": "An AWS CloudTrail Lake event data store with organization events",
          "ko": "조직 이벤트를 담는 AWS CloudTrail Lake 이벤트 데이터 저장소"
        },
        {
          "k": "C",
          "en": "Amazon Detective",
          "ko": "Amazon Detective"
        },
        {
          "k": "D",
          "en": "VPC Flow Logs in CloudWatch",
          "ko": "CloudWatch의 VPC 흐름 로그"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**CloudTrail Lake** stores events in a managed, immutable event data store (retention up to years) and lets you query them with SQL directly, including organization-wide events.",
        "ko": "**CloudTrail Lake**는 이벤트를 관리형·변경 불가 이벤트 데이터 저장소에 (수년까지) 보관하고, 조직 전체 이벤트까지 SQL로 바로 조회할 수 있게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Limited to 90 days of management events and simple filters.",
          "ko": "관리 이벤트 90일과 단순 필터로 제한됩니다."
        },
        "C": {
          "en": "Visual investigation of findings, not arbitrary SQL over events.",
          "ko": "탐지 결과를 시각적으로 조사할 뿐 이벤트에 대한 임의 SQL이 아닙니다."
        },
        "D": {
          "en": "Network flows, not API events.",
          "ko": "네트워크 흐름이지 API 이벤트가 아닙니다."
        }
      }
    },
    {
      "id": "real7-25",
      "number": 25,
      "domain": "cost",
      "tags": [
        "Aurora Serverless v2",
        "Auto-Pause",
        "Idle Databases"
      ],
      "question": {
        "en": "A company has 30 small development Aurora PostgreSQL databases that are idle most of the day and overnight, but must keep their data and be available within seconds when a developer connects.\nWhich solution reduces cost the MOST?",
        "ko": "회사에는 하루 대부분과 밤새 놀고 있는 작은 개발용 Aurora PostgreSQL DB가 30개 있습니다. 데이터는 유지되어야 하고, 개발자가 연결하면 몇 초 안에 쓸 수 있어야 합니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Buy Reserved Instances for all 30",
          "ko": "30개 모두 예약 인스턴스를 구매한다"
        },
        {
          "k": "B",
          "en": "Add Aurora Replicas",
          "ko": "Aurora 복제본을 추가한다"
        },
        {
          "k": "C",
          "en": "Use provisioned db.r6g.large instances",
          "ko": "프로비저닝된 db.r6g.large 인스턴스를 쓴다"
        },
        {
          "k": "D",
          "en": "Use Aurora Serverless v2 with a minimum capacity of 0 ACUs so the databases pause automatically when idle",
          "ko": "최소 용량 0 ACU의 Aurora Serverless v2를 써서 유휴 시 DB가 자동으로 일시 중지되게 한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Aurora Serverless v2** scales capacity with load, and with a **0 ACU minimum** it auto-pauses when idle so you pay only for storage, resuming when a connection arrives.",
        "ko": "**Aurora Serverless v2**는 부하에 따라 용량을 조정하며, **최소 0 ACU**로 두면 유휴 시 자동으로 일시 중지되어 스토리지 요금만 내고, 연결이 오면 재개됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Commits to paying for idle time.",
          "ko": "유휴 시간에 비용을 내기로 약정합니다."
        },
        "B": {
          "en": "Adds cost.",
          "ko": "비용이 늘어납니다."
        },
        "C": {
          "en": "Pays for idle instances.",
          "ko": "노는 인스턴스에 비용을 냅니다."
        }
      }
    },
    {
      "id": "real7-26",
      "number": 26,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "AWS Lambda",
        "Amazon Kinesis Data Streams",
        "Poison Records"
      ],
      "question": {
        "en": "A Lambda function consumes a Kinesis data stream. One malformed record causes the function to fail, and Lambda keeps retrying the same batch, blocking the shard for hours.\nWhich actions will keep the shard moving while preserving the bad records for analysis? (Choose two.)",
        "ko": "Lambda 함수가 Kinesis 데이터 스트림을 소비합니다. 잘못된 레코드 하나 때문에 함수가 실패하고, Lambda가 같은 배치를 계속 재시도해 샤드가 몇 시간씩 막힙니다.\n잘못된 레코드를 분석용으로 보존하면서 샤드 처리를 계속 진행시키는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the function timeout",
          "ko": "함수 제한 시간을 늘린다"
        },
        {
          "k": "B",
          "en": "Reduce the stream's retention period to 1 hour",
          "ko": "스트림 보존 기간을 1시간으로 줄인다"
        },
        {
          "k": "C",
          "en": "Enable bisect batch on function error and set a maximum retry attempts / record age limit",
          "ko": "함수 오류 시 배치 분할을 켜고 최대 재시도 횟수·레코드 나이 한도를 설정한다"
        },
        {
          "k": "D",
          "en": "Configure an on-failure destination (SQS or SNS) on the event source mapping",
          "ko": "이벤트 소스 매핑에 실패 시 대상(SQS 또는 SNS)을 구성한다"
        },
        {
          "k": "E",
          "en": "Increase the shard count",
          "ko": "샤드 수를 늘린다"
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": {
        "en": "**Bisect batch on error** splits failing batches to isolate the bad record, retry and age limits stop infinite retries, and an **on-failure destination** keeps metadata of discarded records for later analysis.",
        "ko": "**오류 시 배치 분할**은 실패한 배치를 나눠 잘못된 레코드를 골라내고, 재시도·나이 한도는 무한 재시도를 멈추며, **실패 시 대상**은 버린 레코드의 정보를 나중에 분석하도록 남깁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not fix a malformed record.",
          "ko": "잘못된 레코드는 그대로입니다."
        },
        "B": {
          "en": "Causes data loss.",
          "ko": "데이터가 유실됩니다."
        },
        "E": {
          "en": "The bad record still blocks its shard.",
          "ko": "잘못된 레코드가 여전히 자기 샤드를 막습니다."
        }
      }
    },
    {
      "id": "real7-27",
      "number": 27,
      "domain": "cost",
      "tags": [
        "Amazon Redshift",
        "Pause and Resume",
        "Development Cluster"
      ],
      "question": {
        "en": "A provisioned Redshift RA3 cluster is used by developers only on weekdays from 9:00 AM to 7:00 PM. It runs 24/7 today.\nWhich change reduces cost with the LEAST effort while keeping the cluster's data?",
        "ko": "프로비저닝된 Redshift RA3 클러스터를 개발자가 평일 오전 9시부터 오후 7시까지만 씁니다. 지금은 24시간 실행됩니다.\n클러스터 데이터를 유지하면서 가장 적은 노력으로 비용을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Resize to a single node",
          "ko": "단일 노드로 크기를 줄인다"
        },
        {
          "k": "B",
          "en": "Delete the cluster each night and restore from snapshot",
          "ko": "매일 밤 클러스터를 삭제하고 스냅샷에서 복원한다"
        },
        {
          "k": "C",
          "en": "Schedule pause and resume actions for the cluster outside working hours",
          "ko": "근무 시간 외에 클러스터 일시 중지·재개 작업을 예약한다"
        },
        {
          "k": "D",
          "en": "Buy reserved nodes",
          "ko": "예약 노드를 구매한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Redshift **pause/resume** stops compute billing while paused (only storage is charged), and can be **scheduled** in the console.",
        "ko": "Redshift **일시 중지·재개**는 중지된 동안 컴퓨팅 요금을 멈추며(스토리지 요금만 과금), 콘솔에서 **예약**할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "May not meet developer needs and still runs 24/7.",
          "ko": "개발자 요구를 못 맞출 수 있고 여전히 24시간 실행됩니다."
        },
        "B": {
          "en": "More effort and longer restores.",
          "ko": "노력이 더 들고 복원이 오래 걸립니다."
        },
        "D": {
          "en": "Commits to 24/7 usage.",
          "ko": "24시간 사용을 약정하는 셈입니다."
        }
      }
    },
    {
      "id": "real7-28",
      "number": 28,
      "domain": "performance",
      "tags": [
        "EC2 Auto Scaling",
        "Request Count per Target",
        "Scaling Metric"
      ],
      "question": {
        "en": "A web tier behind an ALB is I/O-bound: response times rise sharply above about 1,000 requests per instance per minute, while CPU stays under 30%. The CPU-based target tracking policy never scales out.\nWhich scaling metric should be used?",
        "ko": "ALB 뒤 웹 계층은 I/O 위주입니다. 인스턴스당 분당 약 1,000건을 넘으면 응답 시간이 크게 오르지만, CPU는 30% 아래에 머뭅니다. CPU 기반 목표 추적 정책은 확장되지 않습니다.\n어떤 조정 지표를 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Lower CPU target to 10%",
          "ko": "CPU 목표를 10%로 낮춘다"
        },
        {
          "k": "B",
          "en": "Memory utilization",
          "ko": "메모리 사용률"
        },
        {
          "k": "C",
          "en": "ALBRequestCountPerTarget with a target near 1,000",
          "ko": "목표를 약 1,000으로 둔 ALBRequestCountPerTarget"
        },
        {
          "k": "D",
          "en": "NetworkIn of the ALB",
          "ko": "ALB의 NetworkIn"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**ALBRequestCountPerTarget** tracks the actual load per instance for request-bound workloads, so target tracking keeps each instance below its capacity.",
        "ko": "**ALBRequestCountPerTarget**은 요청이 병목인 워크로드에서 인스턴스당 실제 부하를 추적하므로, 목표 추적이 인스턴스마다 용량 아래로 유지합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Unrelated to the real bottleneck and wasteful.",
          "ko": "실제 병목과 무관하고 낭비입니다."
        },
        "B": {
          "en": "Not the bottleneck and needs the CloudWatch agent.",
          "ko": "병목이 아니고 CloudWatch 에이전트도 필요합니다."
        },
        "D": {
          "en": "Not a per-target load indicator.",
          "ko": "대상별 부하 지표가 아닙니다."
        }
      }
    },
    {
      "id": "real7-29",
      "number": 29,
      "domain": "secure",
      "tags": [
        "IAM Policy Variables",
        "Amazon S3",
        "Per-User Folders"
      ],
      "question": {
        "en": "A company stores files for 3,000 employees in one S3 bucket under the prefix home/<username>/. Each IAM Identity Center user must access only their own folder, and administrators do not want to write one policy per user.\nWhich approach meets these requirements?",
        "ko": "회사는 직원 3,000명의 파일을 한 S3 버킷의 home/<사용자이름>/ 접두사 아래에 저장합니다. IAM Identity Center 사용자는 자기 폴더에만 접근해야 하고, 관리자는 사용자마다 정책을 쓰고 싶지 않습니다.\n이를 충족하는 방식은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use S3 ACLs on every object",
          "ko": "모든 객체에 S3 ACL을 쓴다"
        },
        {
          "k": "B",
          "en": "Use a single policy that puts a policy variable for the username, such as ${aws:PrincipalTag/username} from a session tag, in the resource ARN",
          "ko": "리소스 ARN에 세션 태그에서 온 ${aws:PrincipalTag/username} 같은 사용자 이름 정책 변수를 넣은 정책 하나를 쓴다"
        },
        {
          "k": "C",
          "en": "Create one bucket per employee",
          "ko": "직원마다 버킷을 하나씩 만든다"
        },
        {
          "k": "D",
          "en": "Write 3,000 inline policies",
          "ko": "인라인 정책 3,000개를 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Policy variables** are replaced at evaluation time with values from the request context (for example a username session tag), so one policy can scope each user to `home/${...}/*`.",
        "ko": "**정책 변수**는 평가 시점에 요청 컨텍스트 값(예: 사용자 이름 세션 태그)으로 바뀌므로, 정책 하나로 사용자마다 `home/${...}/*` 범위를 지정할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "ACLs are legacy and hard to manage at scale.",
          "ko": "ACL은 구식이고 대규모 관리가 어렵습니다."
        },
        "C": {
          "en": "Exceeds bucket quotas and adds management.",
          "ko": "버킷 할당량을 넘고 관리가 늘어납니다."
        },
        "D": {
          "en": "Unmanageable.",
          "ko": "관리할 수 없습니다."
        }
      }
    },
    {
      "id": "real7-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "Amazon S3",
        "Strong Consistency",
        "Read-After-Write"
      ],
      "question": {
        "en": "A pipeline writes a new version of a manifest file to S3 and immediately triggers a job that reads it. Engineers added a 60-second sleep \"to wait for S3 to become consistent\", which slows the pipeline.\nWhat should the solutions architect advise?",
        "ko": "파이프라인이 S3에 매니페스트 파일 새 버전을 쓰고 바로 그 파일을 읽는 작업을 실행합니다. 엔지니어들이 \"S3가 일관성을 갖출 때까지\" 60초 대기를 넣어 파이프라인이 느려졌습니다.\n솔루션스 아키텍트는 무엇을 조언해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the sleep to 5 minutes",
          "ko": "대기를 5분으로 늘린다"
        },
        {
          "k": "B",
          "en": "Store the manifest in DynamoDB instead",
          "ko": "매니페스트를 대신 DynamoDB에 저장한다"
        },
        {
          "k": "C",
          "en": "Remove the sleep, because S3 provides strong read-after-write consistency for PUTs and overwrites",
          "ko": "S3는 PUT과 덮어쓰기에 강력한 쓰기 후 읽기 일관성을 제공하므로 대기를 없앤다"
        },
        {
          "k": "D",
          "en": "Use S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration을 쓴다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Amazon S3 delivers **strong read-after-write consistency** for all PUT, overwrite and DELETE operations, and for LIST, so a successful write is immediately visible to subsequent reads.",
        "ko": "Amazon S3는 모든 PUT, 덮어쓰기, DELETE와 LIST에 **강력한 쓰기 후 읽기 일관성**을 제공하므로, 쓰기가 성공하면 이후 읽기에 바로 보입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Unnecessary delay.",
          "ko": "불필요한 지연입니다."
        },
        "B": {
          "en": "Unnecessary redesign.",
          "ko": "불필요한 재설계입니다."
        },
        "D": {
          "en": "Unrelated to consistency.",
          "ko": "일관성과 무관합니다."
        }
      }
    },
    {
      "id": "real7-31",
      "number": 31,
      "domain": "secure",
      "tags": [
        "AWS Lambda",
        "Code Signing",
        "AWS Signer"
      ],
      "question": {
        "en": "A bank requires that only Lambda code packages approved by its release pipeline can be deployed to production functions. A developer uploading a modified zip file directly must be blocked.\nWhich solution meets this requirement?",
        "ko": "은행은 배포 파이프라인이 승인한 Lambda 코드 패키지만 운영 함수에 배포될 수 있기를 요구합니다. 개발자가 수정한 zip 파일을 직접 올리면 차단되어야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable function URLs",
          "ko": "함수 URL을 켠다"
        },
        {
          "k": "B",
          "en": "Encrypt environment variables",
          "ko": "환경 변수를 암호화한다"
        },
        {
          "k": "C",
          "en": "Use Lambda layers",
          "ko": "Lambda 계층을 쓴다"
        },
        {
          "k": "D",
          "en": "Configure Lambda code signing with an AWS Signer signing profile and set the policy to enforce (reject unsigned code)",
          "ko": "AWS Signer 서명 프로필로 Lambda 코드 서명을 구성하고, 정책을 강제(서명 안 된 코드 거부)로 설정한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Lambda code signing** with **AWS Signer** verifies that code was signed by an approved profile and has not been altered; with the enforce policy, unsigned or tampered code is rejected at deployment.",
        "ko": "**AWS Signer**를 쓰는 **Lambda 코드 서명**은 코드가 승인된 프로필로 서명되었고 변경되지 않았는지 확인하며, 강제 정책이면 서명 안 됐거나 변조된 코드는 배포 시 거부됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Exposes an HTTPS endpoint; unrelated.",
          "ko": "HTTPS 엔드포인트를 노출할 뿐 무관합니다."
        },
        "B": {
          "en": "Protects configuration, not code integrity.",
          "ko": "구성을 보호할 뿐 코드 무결성과 무관합니다."
        },
        "C": {
          "en": "Packaging; no integrity checks.",
          "ko": "패키징일 뿐 무결성 확인이 없습니다."
        }
      }
    },
    {
      "id": "real7-32",
      "number": 32,
      "domain": "resilient",
      "tags": [
        "Amazon CloudWatch Synthetics",
        "Canaries",
        "Proactive Monitoring"
      ],
      "question": {
        "en": "A company learns about outages of its checkout flow only when customers complain. It wants to detect failures in the multi-step web flow every 5 minutes from outside the application, even when there is little real traffic at night.\nWhich solution meets this requirement?",
        "ko": "회사는 결제 흐름 장애를 고객 불만이 들어와서야 압니다. 밤에 실제 트래픽이 거의 없을 때도 애플리케이션 바깥에서 5분마다 다단계 웹 흐름의 장애를 감지하고 싶습니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "CloudWatch Logs metric filters",
          "ko": "CloudWatch Logs 지표 필터"
        },
        {
          "k": "B",
          "en": "CloudWatch Synthetics canaries that script the checkout flow, with alarms on failures",
          "ko": "결제 흐름을 스크립트로 실행하는 CloudWatch Synthetics 카나리와 실패 경보"
        },
        {
          "k": "C",
          "en": "VPC Flow Logs",
          "ko": "VPC 흐름 로그"
        },
        {
          "k": "D",
          "en": "AWS X-Ray",
          "ko": "AWS X-Ray"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Synthetics canaries** run scripted user journeys on a schedule, so failures are detected even without real traffic, and CloudWatch alarms notify the team.",
        "ko": "**Synthetics 카나리**는 스크립트로 만든 사용자 여정을 일정에 따라 실행하므로 실제 트래픽 없이도 장애를 감지하고, CloudWatch 경보로 팀에 알립니다."
      },
      "why_wrong": {
        "A": {
          "en": "Depends on real traffic generating logs.",
          "ko": "로그를 만드는 실제 트래픽에 의존합니다."
        },
        "C": {
          "en": "Network metadata only.",
          "ko": "네트워크 메타데이터뿐입니다."
        },
        "D": {
          "en": "Traces real requests; does not generate tests.",
          "ko": "실제 요청을 추적할 뿐 테스트를 만들지 않습니다."
        }
      }
    },
    {
      "id": "real7-33",
      "number": 33,
      "domain": "cost",
      "tags": [
        "AWS Glue",
        "Flex Execution",
        "Non-Urgent ETL"
      ],
      "question": {
        "en": "A company runs dozens of AWS Glue Spark ETL jobs for nightly reporting that must finish by 8:00 AM but have no strict start time. Glue costs are rising.\nWhich option reduces Glue costs with minimal changes?",
        "ko": "회사는 야간 보고용 AWS Glue Spark ETL 작업 수십 개를 실행합니다. 오전 8시까지 끝나기만 하면 되고 시작 시각은 엄격하지 않습니다. Glue 비용이 오르고 있습니다.\n최소한의 변경으로 Glue 비용을 줄이는 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run the jobs every hour instead",
          "ko": "대신 매시간 작업을 실행한다"
        },
        {
          "k": "B",
          "en": "Use the Flex execution class for the jobs",
          "ko": "작업에 Flex 실행 클래스를 쓴다"
        },
        {
          "k": "C",
          "en": "Run the jobs with more DPUs",
          "ko": "DPU를 더 써서 작업을 실행한다"
        },
        {
          "k": "D",
          "en": "Move the jobs to a 24/7 EMR cluster",
          "ko": "작업을 24시간 EMR 클러스터로 옮긴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Glue Flex** runs non-urgent jobs on spare capacity at a significantly lower price per DPU-hour, with possibly longer start and run times.",
        "ko": "**Glue Flex**는 급하지 않은 작업을 여유 용량에서 DPU 시간당 훨씬 낮은 가격으로 실행하며, 시작·실행 시간은 길어질 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "More runs, more cost.",
          "ko": "실행이 많아져 비용이 늘어납니다."
        },
        "C": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        },
        "D": {
          "en": "Pays for idle capacity and adds management.",
          "ko": "유휴 용량에 비용을 내고 관리도 늘어납니다."
        }
      }
    },
    {
      "id": "real7-34",
      "number": 34,
      "domain": "secure",
      "tags": [
        "AWS Secrets Manager",
        "Alternating Users Rotation",
        "Zero Downtime"
      ],
      "question": {
        "en": "An application suffers brief authentication failures every time Secrets Manager rotates the database password, because connections opened with the old password fail while the change propagates.\nWhich rotation strategy avoids these failures?",
        "ko": "Secrets Manager가 DB 암호를 교체할 때마다 애플리케이션에 잠깐씩 인증 실패가 생깁니다. 변경이 퍼지는 동안 옛 암호로 연 연결이 실패하기 때문입니다.\n이 실패를 피하는 교체 전략은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "The alternating users rotation strategy, which switches between two database users",
          "ko": "두 DB 사용자를 번갈아 쓰는 교대 사용자 교체 전략"
        },
        {
          "k": "B",
          "en": "Rotate less often",
          "ko": "덜 자주 교체한다"
        },
        {
          "k": "C",
          "en": "Store the password in an environment variable",
          "ko": "암호를 환경 변수에 저장한다"
        },
        {
          "k": "D",
          "en": "Disable rotation",
          "ko": "교체를 끈다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "With **alternating users**, Secrets Manager updates the password of a clone user that is not currently in use and then switches the secret, so the current credentials keep working during rotation.",
        "ko": "**교대 사용자** 전략에서는 Secrets Manager가 지금 쓰이지 않는 복제 사용자의 암호를 바꾼 뒤 비밀을 전환하므로, 교체 중에도 현재 자격 증명이 계속 동작합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Still fails at each rotation.",
          "ko": "교체할 때마다 여전히 실패합니다."
        },
        "C": {
          "en": "Insecure and does not handle rotation.",
          "ko": "안전하지 않고 교체도 처리하지 못합니다."
        },
        "D": {
          "en": "Weakens security.",
          "ko": "보안이 약해집니다."
        }
      }
    },
    {
      "id": "real7-35",
      "number": 35,
      "domain": "performance",
      "tags": [
        "Amazon Redshift",
        "Materialized Views",
        "Dashboard Queries"
      ],
      "question": {
        "en": "A Redshift dashboard repeatedly runs the same expensive aggregation joining three large tables. Results only need to reflect data loaded in the last hour, and each query takes 40 seconds.\nWhich solution speeds up the dashboard the MOST?",
        "ko": "Redshift 대시보드가 큰 테이블 세 개를 조인하는 같은 고비용 집계를 반복 실행합니다. 결과는 최근 1시간 안에 적재된 데이터만 반영하면 되고, 쿼리마다 40초가 걸립니다.\n대시보드를 가장 빠르게 만드는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the number of dashboard users",
          "ko": "대시보드 사용자 수를 늘린다"
        },
        {
          "k": "B",
          "en": "Export the tables to CSV",
          "ko": "테이블을 CSV로 내보낸다"
        },
        {
          "k": "C",
          "en": "Disable result caching",
          "ko": "결과 캐시를 끈다"
        },
        {
          "k": "D",
          "en": "Create a materialized view for the aggregation with auto refresh",
          "ko": "자동 새로 고침을 켠 집계용 구체화된 뷰를 만든다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **materialized view** stores precomputed join and aggregation results and can refresh incrementally, so dashboard queries read the small result instead of recomputing.",
        "ko": "**구체화된 뷰**는 미리 계산한 조인·집계 결과를 저장하고 증분 새로 고침도 되므로, 대시보드 쿼리가 다시 계산하지 않고 작은 결과만 읽습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds load.",
          "ko": "부하만 늘어납니다."
        },
        "B": {
          "en": "Slower to query.",
          "ko": "쿼리가 더 느려집니다."
        },
        "C": {
          "en": "Makes queries slower.",
          "ko": "쿼리가 더 느려집니다."
        }
      }
    },
    {
      "id": "real7-36",
      "number": 36,
      "domain": "performance",
      "tags": [
        "Amazon DynamoDB",
        "Query vs Scan",
        "Key Design"
      ],
      "question": {
        "en": "An application fetches all orders for one customer from a 2 TB DynamoDB table by running a Scan with a FilterExpression on customer_id. The request takes seconds and consumes huge read capacity.\nWhich change improves performance the MOST?",
        "ko": "애플리케이션이 2TB DynamoDB 테이블에서 customer_id에 FilterExpression을 건 Scan으로 고객 한 명의 모든 주문을 가져옵니다. 요청에 몇 초가 걸리고 읽기 용량을 엄청나게 씁니다.\n성능을 가장 크게 개선하는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use strongly consistent reads",
          "ko": "강력한 일관성 읽기를 쓴다"
        },
        {
          "k": "B",
          "en": "Increase read capacity",
          "ko": "읽기 용량을 늘린다"
        },
        {
          "k": "C",
          "en": "Use parallel scans",
          "ko": "병렬 스캔을 쓴다"
        },
        {
          "k": "D",
          "en": "Design the key so customer_id is the partition key (in the table or a GSI) and use Query",
          "ko": "customer_id가 (테이블이나 GSI의) 파티션 키가 되도록 키를 설계하고 Query를 쓴다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **Scan** reads the whole table and filters afterward, paying for every item read. A **Query** on a partition key reads only the matching items.",
        "ko": "**Scan**은 테이블 전체를 읽은 뒤 거르므로 읽은 모든 항목에 비용을 냅니다. 파티션 키에 대한 **Query**는 일치하는 항목만 읽습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Doubles read cost; no speedup.",
          "ko": "읽기 비용이 두 배가 되고 빨라지지 않습니다."
        },
        "B": {
          "en": "Costs more and the scan remains slow.",
          "ko": "비용만 늘고 스캔은 여전히 느립니다."
        },
        "C": {
          "en": "Faster but reads even more capacity at once.",
          "ko": "빨라지지만 한꺼번에 더 많은 용량을 씁니다."
        }
      }
    },
    {
      "id": "real7-37",
      "number": 37,
      "domain": "resilient",
      "tags": [
        "Amazon SQS FIFO",
        "Message Deduplication",
        "Duplicate Prevention"
      ],
      "question": {
        "en": "A payment service sometimes retries SendMessage after a network timeout even though the first send succeeded, which creates duplicate charge requests in a FIFO queue.\nWhat prevents these duplicates from being delivered?",
        "ko": "결제 서비스는 첫 전송이 성공했는데도 네트워크 시간 초과 뒤 SendMessage를 재시도하는 경우가 있어, FIFO 대기열에 중복 청구 요청이 생깁니다.\n이 중복이 전달되지 않게 하는 방법은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the visibility timeout",
          "ko": "가시성 제한 시간을 늘린다"
        },
        {
          "k": "B",
          "en": "Use a standard queue",
          "ko": "표준 대기열을 쓴다"
        },
        {
          "k": "C",
          "en": "Set a message deduplication ID (or enable content-based deduplication) so retries within 5 minutes are accepted but not delivered twice",
          "ko": "메시지 중복 제거 ID를 설정해(또는 콘텐츠 기반 중복 제거를 켜) 5분 안의 재시도는 받아들이되 두 번 전달되지 않게 한다"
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
        "en": "FIFO queues use the **deduplication ID** to drop messages with the same ID sent within the **5-minute deduplication interval**, making producer retries safe.",
        "ko": "FIFO 대기열은 **중복 제거 ID**로 **5분 중복 제거 기간** 안에 같은 ID로 보낸 메시지를 버려, 생산자 재시도를 안전하게 만듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Affects consumers, not duplicate sends.",
          "ko": "소비자에 관한 설정이지 중복 전송과 무관합니다."
        },
        "B": {
          "en": "Standard queues can deliver duplicates.",
          "ko": "표준 대기열은 중복 전달이 생길 수 있습니다."
        },
        "D": {
          "en": "Reduces empty receives only.",
          "ko": "빈 응답만 줄입니다."
        }
      }
    },
    {
      "id": "real7-38",
      "number": 38,
      "domain": "secure",
      "tags": [
        "S3 Object Lock",
        "Legal Hold",
        "Litigation"
      ],
      "question": {
        "en": "Because of a lawsuit, a company must prevent specific S3 objects from being deleted or overwritten until the case is closed, but it does not know how long that will take. Other objects in the bucket must not be affected.\nWhich solution meets these requirements?",
        "ko": "소송 때문에 회사는 특정 S3 객체가 사건이 끝날 때까지 삭제되거나 덮어써지지 않게 해야 하지만, 그 기간이 얼마나 될지 모릅니다. 버킷의 다른 객체는 영향을 받으면 안 됩니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable MFA delete",
          "ko": "MFA 삭제를 켠다"
        },
        {
          "k": "B",
          "en": "Set a 10-year compliance-mode retention on the bucket default",
          "ko": "버킷 기본값에 10년 규정 준수 모드 보존을 설정한다"
        },
        {
          "k": "C",
          "en": "Apply an S3 Object Lock legal hold to those object versions",
          "ko": "해당 객체 버전에 S3 Object Lock 법적 보존을 적용한다"
        },
        {
          "k": "D",
          "en": "Copy the objects to Glacier Deep Archive",
          "ko": "객체를 Glacier Deep Archive로 복사한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **legal hold** protects an object version from deletion or overwrite with **no expiration date** until it is removed by an authorized user, and can be applied to individual objects.",
        "ko": "**법적 보존**은 권한 있는 사용자가 해제할 때까지 **만료일 없이** 객체 버전의 삭제·덮어쓰기를 막으며, 객체 단위로 적용할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds friction but does not lock the objects.",
          "ko": "번거로움만 더할 뿐 객체를 잠그지 않습니다."
        },
        "B": {
          "en": "Affects all new objects and fixes a retention period.",
          "ko": "모든 새 객체에 영향을 주고 보존 기간이 고정됩니다."
        },
        "D": {
          "en": "Copies can still be deleted.",
          "ko": "사본도 삭제될 수 있습니다."
        }
      }
    },
    {
      "id": "real7-39",
      "number": 39,
      "domain": "cost",
      "tags": [
        "Amazon DynamoDB",
        "On-Demand Capacity",
        "Sporadic Traffic"
      ],
      "question": {
        "en": "A DynamoDB table for an internal tool is provisioned with 1,000 WCU and 1,000 RCU, but it receives traffic only a few times a day in short bursts, and is idle the rest of the time.\nWhich change reduces cost the MOST?",
        "ko": "내부 도구용 DynamoDB 테이블이 1,000 WCU와 1,000 RCU로 프로비저닝되어 있지만, 트래픽은 하루에 몇 번 짧게 몰려 들어오고 나머지 시간은 놀고 있습니다.\n비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a GSI",
          "ko": "GSI를 추가한다"
        },
        {
          "k": "B",
          "en": "Switch the table to on-demand capacity mode",
          "ko": "테이블을 온디맨드 용량 모드로 바꾼다"
        },
        {
          "k": "C",
          "en": "Buy reserved capacity",
          "ko": "예약 용량을 구매한다"
        },
        {
          "k": "D",
          "en": "Add DAX",
          "ko": "DAX를 추가한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**On-demand mode** charges per request with no charge for idle capacity, which is cheapest for sporadic, low-utilization tables.",
        "ko": "**온디맨드 모드**는 요청마다 과금하고 유휴 용량에는 요금이 없어, 드문드문 쓰이는 저사용 테이블에 가장 쌉니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds cost.",
          "ko": "비용이 늘어납니다."
        },
        "C": {
          "en": "Commits to capacity that is mostly idle.",
          "ko": "대부분 노는 용량을 약정합니다."
        },
        "D": {
          "en": "Adds node cost.",
          "ko": "노드 비용이 추가됩니다."
        }
      }
    },
    {
      "id": "real7-40",
      "number": 40,
      "domain": "secure",
      "tags": [
        "Application Load Balancer",
        "TLS Security Policy",
        "Encryption in Transit"
      ],
      "question": {
        "en": "A compliance audit requires that the company's public HTTPS endpoints on an Application Load Balancer reject TLS 1.0 and TLS 1.1 and use only strong ciphers.\nWhat should be changed?",
        "ko": "규정 준수 감사에서 Application Load Balancer의 공개 HTTPS 엔드포인트가 TLS 1.0과 TLS 1.1을 거부하고 강력한 암호 제품군만 쓰도록 요구합니다.\n무엇을 바꿔야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use AWS WAF rate-based rules",
          "ko": "AWS WAF 속도 기반 규칙을 쓴다"
        },
        {
          "k": "B",
          "en": "Replace the certificate with a larger key",
          "ko": "더 큰 키의 인증서로 교체한다"
        },
        {
          "k": "C",
          "en": "Add a security group rule that blocks old TLS",
          "ko": "옛 TLS를 막는 보안 그룹 규칙을 추가한다"
        },
        {
          "k": "D",
          "en": "Select an ELB security policy on the HTTPS listener that supports only TLS 1.2 and above",
          "ko": "HTTPS 리스너에서 TLS 1.2 이상만 지원하는 ELB 보안 정책을 선택한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "The **listener security policy** determines which TLS protocol versions and ciphers the ALB negotiates; choosing a TLS 1.2+ (or TLS 1.3) policy rejects older versions.",
        "ko": "**리스너 보안 정책**이 ALB가 협상하는 TLS 프로토콜 버전과 암호 제품군을 정하므로, TLS 1.2 이상(또는 TLS 1.3) 정책을 고르면 옛 버전이 거부됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Rate limiting, not TLS settings.",
          "ko": "속도 제한일 뿐 TLS 설정과 무관합니다."
        },
        "B": {
          "en": "Key size does not control protocol versions.",
          "ko": "키 크기는 프로토콜 버전을 정하지 않습니다."
        },
        "C": {
          "en": "Security groups work at layers 3–4 and cannot see TLS versions.",
          "ko": "보안 그룹은 3~4계층에서 동작해 TLS 버전을 볼 수 없습니다."
        }
      }
    },
    {
      "id": "real7-41",
      "number": 41,
      "domain": "cost",
      "tags": [
        "Amazon EMR",
        "Transient Clusters",
        "Batch Jobs"
      ],
      "question": {
        "en": "A long-running EMR cluster processes one 3-hour Spark batch job each night and is idle for the remaining 21 hours. Data is stored in S3.\nWhich change reduces cost the MOST?",
        "ko": "상시 실행 EMR 클러스터가 매일 밤 3시간짜리 Spark 배치 작업 하나를 처리하고, 나머지 21시간은 놉니다. 데이터는 S3에 있습니다.\n비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store data in HDFS instead of S3",
          "ko": "데이터를 S3 대신 HDFS에 저장한다"
        },
        {
          "k": "B",
          "en": "Add more core nodes",
          "ko": "코어 노드를 늘린다"
        },
        {
          "k": "C",
          "en": "Use a transient cluster that is created for the job and terminates automatically when the steps finish",
          "ko": "작업 때 만들고 단계가 끝나면 자동 종료되는 일시적 클러스터를 쓴다"
        },
        {
          "k": "D",
          "en": "Buy Reserved Instances for the cluster",
          "ko": "클러스터용 예약 인스턴스를 구매한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Because data lives in S3, a **transient cluster** that exists only during the job eliminates 21 idle hours per day (Spot task nodes can save more).",
        "ko": "데이터가 S3에 있으므로, 작업 중에만 존재하는 **일시적 클러스터**를 쓰면 하루 21시간의 유휴 시간이 사라집니다(스팟 작업 노드로 더 절감 가능)."
      },
      "why_wrong": {
        "A": {
          "en": "Requires a persistent cluster.",
          "ko": "상시 클러스터가 필요해집니다."
        },
        "B": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        },
        "D": {
          "en": "Commits to paying for idle time.",
          "ko": "유휴 시간에 비용을 내기로 약정하는 셈입니다."
        }
      }
    },
    {
      "id": "real7-42",
      "number": 42,
      "domain": "performance",
      "tags": [
        "Amazon ElastiCache for Memcached",
        "Multithreaded Cache",
        "Simple Caching"
      ],
      "question": {
        "en": "A web application needs a simple object cache for rendered page fragments. Data can be lost on node failure, there is no need for persistence, replication or complex data types, and the cache should use many CPU cores per node.\nWhich solution is the BEST fit?",
        "ko": "웹 애플리케이션에 렌더링된 페이지 조각용 단순 객체 캐시가 필요합니다. 노드 장애 때 데이터가 사라져도 되고, 영속성·복제·복잡한 데이터 유형은 필요 없으며, 캐시는 노드마다 여러 CPU 코어를 써야 합니다.\n가장 적합한 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon RDS",
          "ko": "Amazon RDS"
        },
        {
          "k": "B",
          "en": "Amazon ElastiCache for Memcached",
          "ko": "Amazon ElastiCache for Memcached"
        },
        {
          "k": "C",
          "en": "Amazon S3",
          "ko": "Amazon S3"
        },
        {
          "k": "D",
          "en": "Amazon MemoryDB",
          "ko": "Amazon MemoryDB"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Memcached** is a simple, **multithreaded** key-value cache that scales horizontally by adding nodes, which suits non-persistent caching without replication.",
        "ko": "**Memcached**는 단순한 **멀티스레드** 키-값 캐시로, 노드를 추가해 수평 확장하며 복제 없는 비영속 캐싱에 맞습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A database, not a cache.",
          "ko": "캐시가 아니라 DB입니다."
        },
        "C": {
          "en": "Too slow for an in-memory cache.",
          "ko": "인메모리 캐시로 쓰기엔 너무 느립니다."
        },
        "D": {
          "en": "Durable primary database; more than needed.",
          "ko": "내구성 있는 기본 DB라 필요 이상입니다."
        }
      }
    },
    {
      "id": "real7-43",
      "number": 43,
      "domain": "resilient",
      "tags": [
        "S3 Batch Replication",
        "Existing Objects",
        "Replication Backfill"
      ],
      "question": {
        "en": "A company just configured S3 Cross-Region Replication on a bucket that already holds 200 million objects. Only new objects are being replicated, but the DR Region must also contain all existing objects.\nWhich solution meets this requirement with the LEAST effort?",
        "ko": "회사는 이미 객체 2억 개가 있는 버킷에 S3 리전 간 복제를 막 구성했습니다. 새 객체만 복제되고 있지만, DR 리전에는 기존 객체도 모두 있어야 합니다.\n가장 적은 노력으로 이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run S3 Batch Replication for the existing objects",
          "ko": "기존 객체에 S3 Batch Replication을 실행한다"
        },
        {
          "k": "B",
          "en": "Delete and re-upload all objects",
          "ko": "모든 객체를 지우고 다시 올린다"
        },
        {
          "k": "C",
          "en": "Copy objects with the AWS CLI from a laptop",
          "ko": "노트북에서 AWS CLI로 객체를 복사한다"
        },
        {
          "k": "D",
          "en": "Enable S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration을 켠다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**S3 Batch Replication** replicates objects that existed before replication was configured (and objects that previously failed), using an S3 Batch Operations job.",
        "ko": "**S3 Batch Replication**은 S3 배치 작업으로 복제 구성 이전에 있던 객체(와 이전에 실패한 객체)를 복제합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Risky and expensive.",
          "ko": "위험하고 비쌉니다."
        },
        "C": {
          "en": "Impractical for 200 million objects.",
          "ko": "2억 개 객체에는 비현실적입니다."
        },
        "D": {
          "en": "Unrelated to replication.",
          "ko": "복제와 무관합니다."
        }
      }
    },
    {
      "id": "real7-44",
      "number": 44,
      "domain": "resilient",
      "tags": [
        "Amazon API Gateway",
        "Throttling",
        "Backend Protection"
      ],
      "question": {
        "en": "A public API in API Gateway calls a legacy backend that crashes above 500 requests per second. A single misbehaving client recently sent thousands of requests per second and brought the backend down for everyone.\nWhich solution protects the backend?",
        "ko": "API Gateway의 공개 API가 초당 500개 요청을 넘으면 죽는 레거시 백엔드를 호출합니다. 최근 문제 있는 클라이언트 하나가 초당 수천 개 요청을 보내 모두가 쓰는 백엔드를 다운시켰습니다.\n백엔드를 보호하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable CloudWatch detailed metrics",
          "ko": "CloudWatch 세부 지표를 켠다"
        },
        {
          "k": "B",
          "en": "Configure stage-level throttling below the backend limit and per-client limits with usage plans and API keys",
          "ko": "백엔드 한도 아래로 스테이지 수준 스로틀링을 두고, 사용량 계획과 API 키로 클라이언트별 한도를 둔다"
        },
        {
          "k": "C",
          "en": "Use an edge-optimized endpoint",
          "ko": "엣지 최적화 엔드포인트를 쓴다"
        },
        {
          "k": "D",
          "en": "Increase the backend instance size only",
          "ko": "백엔드 인스턴스 크기만 늘린다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "API Gateway **throttling** caps the steady and burst request rate at the stage or method level, and **usage plans** limit each client so one client cannot exhaust the shared capacity.",
        "ko": "API Gateway **스로틀링**은 스테이지나 메서드 수준에서 정상·버스트 요청 속도에 상한을 두고, **사용량 계획**은 클라이언트별로 제한해 한 클라이언트가 공유 용량을 다 쓰지 못하게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Observability only.",
          "ko": "관측만 할 뿐입니다."
        },
        "C": {
          "en": "Changes network path, not request rates.",
          "ko": "네트워크 경로만 바뀔 뿐 요청 속도와 무관합니다."
        },
        "D": {
          "en": "Does not stop a client from overwhelming it.",
          "ko": "클라이언트가 압도하는 것을 막지 못합니다."
        }
      }
    },
    {
      "id": "real7-45",
      "number": 45,
      "domain": "secure",
      "tags": [
        "IAM Roles Anywhere",
        "On-Premises Workloads",
        "Temporary Credentials"
      ],
      "question": {
        "en": "On-premises servers upload backups to S3 using long-term IAM user access keys stored in configuration files. The company already runs an internal certificate authority and wants the servers to use temporary AWS credentials instead.\nWhich solution meets these requirements?",
        "ko": "온프레미스 서버가 구성 파일에 저장된 장기 IAM 사용자 액세스 키로 S3에 백업을 올립니다. 회사는 이미 내부 인증 기관을 운영하며, 서버가 임시 AWS 자격 증명을 쓰기를 원합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use an EC2 instance profile on the servers",
          "ko": "서버에 EC2 인스턴스 프로필을 쓴다"
        },
        {
          "k": "B",
          "en": "Rotate the access keys every 30 days",
          "ko": "액세스 키를 30일마다 교체한다"
        },
        {
          "k": "C",
          "en": "Store the keys in Secrets Manager on each server",
          "ko": "각 서버에서 키를 Secrets Manager에 저장한다"
        },
        {
          "k": "D",
          "en": "IAM Roles Anywhere with the internal CA as a trust anchor, so servers exchange their X.509 certificates for role credentials",
          "ko": "내부 CA를 신뢰 앵커로 둔 IAM Roles Anywhere를 써서, 서버가 X.509 인증서를 역할 자격 증명으로 교환한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**IAM Roles Anywhere** lets workloads outside AWS obtain temporary credentials for an IAM role by authenticating with X.509 certificates issued by a trusted CA.",
        "ko": "**IAM Roles Anywhere**는 AWS 밖의 워크로드가 신뢰하는 CA가 발급한 X.509 인증서로 인증해 IAM 역할의 임시 자격 증명을 받게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Instance profiles work only on EC2.",
          "ko": "인스턴스 프로필은 EC2에서만 동작합니다."
        },
        "B": {
          "en": "Still long-term credentials.",
          "ko": "여전히 장기 자격 증명입니다."
        },
        "C": {
          "en": "Still needs credentials to read the secret.",
          "ko": "비밀을 읽는 데도 자격 증명이 필요합니다."
        }
      }
    },
    {
      "id": "real7-46",
      "number": 46,
      "domain": "secure",
      "tags": [
        "Gateway Load Balancer",
        "Third-Party Firewalls",
        "Traffic Inspection"
      ],
      "question": {
        "en": "A company must route all inbound internet traffic to its VPC through a fleet of third-party virtual firewall appliances before it reaches the application. The firewall fleet must scale and remain highly available, and traffic must be transparently inspected.\nWhich solution meets these requirements?",
        "ko": "회사는 VPC로 들어오는 모든 인터넷 트래픽이 애플리케이션에 닿기 전에 서드파티 가상 방화벽 어플라이언스 집합을 거치게 해야 합니다. 방화벽 집합은 확장 가능하고 고가용성이어야 하며, 트래픽은 투명하게 검사되어야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS WAF on the ALB",
          "ko": "ALB의 AWS WAF"
        },
        {
          "k": "B",
          "en": "An Application Load Balancer in front of the firewalls",
          "ko": "방화벽 앞에 Application Load Balancer"
        },
        {
          "k": "C",
          "en": "Security groups that reference the firewall instances",
          "ko": "방화벽 인스턴스를 참조하는 보안 그룹"
        },
        {
          "k": "D",
          "en": "A Gateway Load Balancer with the appliances as targets and Gateway Load Balancer endpoints in the traffic path",
          "ko": "어플라이언스를 대상으로 하는 Gateway Load Balancer와 트래픽 경로의 Gateway Load Balancer 엔드포인트"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **Gateway Load Balancer** distributes traffic across virtual appliances using GENEVE, preserving original packets, while **GWLB endpoints** placed in route tables insert inspection transparently.",
        "ko": "**Gateway Load Balancer**는 GENEVE로 원래 패킷을 보존하며 가상 어플라이언스들에 트래픽을 분산하고, 라우팅 테이블에 둔 **GWLB 엔드포인트**가 검사를 투명하게 끼워 넣습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A web application firewall, not third-party network appliances.",
          "ko": "웹 애플리케이션 방화벽이지 서드파티 네트워크 어플라이언스가 아닙니다."
        },
        "B": {
          "en": "Layer 7 proxy; not transparent appliance insertion.",
          "ko": "7계층 프록시이지 투명한 어플라이언스 삽입이 아닙니다."
        },
        "C": {
          "en": "Do not route traffic through appliances.",
          "ko": "트래픽을 어플라이언스로 보내지 않습니다."
        }
      }
    },
    {
      "id": "real7-47",
      "number": 47,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon EBS",
        "gp3 Throughput",
        "Instance EBS Bandwidth"
      ],
      "question": {
        "en": "A data processing job on an m5.large instance reads a 2 TB gp3 volume and is limited at about 125 MB/s. Monitoring shows the volume is at its throughput limit and the instance's EBS bandwidth is also nearly saturated.\nWhich actions will increase throughput? (Choose two.)",
        "ko": "m5.large 인스턴스의 데이터 처리 작업이 2TB gp3 볼륨을 읽는데 약 125MB/s에서 막힙니다. 모니터링 결과 볼륨이 처리량 한도에 있고 인스턴스 EBS 대역폭도 거의 포화 상태입니다.\n처리량을 늘리는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable EBS encryption",
          "ko": "EBS 암호화를 켠다"
        },
        {
          "k": "B",
          "en": "Increase the gp3 volume's provisioned throughput (up to 1,000 MB/s)",
          "ko": "gp3 볼륨의 프로비저닝된 처리량을 늘린다(최대 1,000MB/s)"
        },
        {
          "k": "C",
          "en": "Change the volume to sc1",
          "ko": "볼륨을 sc1로 바꾼다"
        },
        {
          "k": "D",
          "en": "Move to an instance type with higher EBS bandwidth",
          "ko": "EBS 대역폭이 더 큰 인스턴스 유형으로 옮긴다"
        },
        {
          "k": "E",
          "en": "Take more frequent snapshots",
          "ko": "스냅샷을 더 자주 만든다"
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": {
        "en": "gp3 has a 125 MB/s baseline that can be **provisioned up to 1,000 MB/s**, but the **instance's EBS bandwidth** caps total throughput, so both must be raised.",
        "ko": "gp3는 기본 125MB/s이고 **최대 1,000MB/s까지 프로비저닝**할 수 있지만, **인스턴스 EBS 대역폭**이 전체 처리량을 제한하므로 둘 다 올려야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "No throughput gain.",
          "ko": "처리량이 늘지 않습니다."
        },
        "C": {
          "en": "Cold HDD is slower.",
          "ko": "콜드 HDD는 더 느립니다."
        },
        "E": {
          "en": "Does not increase throughput.",
          "ko": "처리량이 늘지 않습니다."
        }
      }
    },
    {
      "id": "real7-48",
      "number": 48,
      "domain": "resilient",
      "tags": [
        "Amazon DynamoDB",
        "Transactions",
        "Data Consistency"
      ],
      "question": {
        "en": "When an order is placed, the application must decrement inventory in one DynamoDB table and create an order item in another table. If either write fails, neither change may persist.\nWhich solution meets this requirement?",
        "ko": "주문이 들어오면 애플리케이션은 한 DynamoDB 테이블에서 재고를 줄이고 다른 테이블에 주문 항목을 만들어야 합니다. 어느 쪽 쓰기라도 실패하면 둘 다 남지 않아야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Two separate PutItem calls with retries",
          "ko": "재시도를 둔 별도 PutItem 호출 두 번"
        },
        {
          "k": "B",
          "en": "DynamoDB Streams to fix inconsistencies later",
          "ko": "나중에 불일치를 고치는 DynamoDB Streams"
        },
        {
          "k": "C",
          "en": "TransactWriteItems with a condition check on the inventory level",
          "ko": "재고 수준 조건 확인을 넣은 TransactWriteItems"
        },
        {
          "k": "D",
          "en": "BatchWriteItem",
          "ko": "BatchWriteItem"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**DynamoDB transactions** (`TransactWriteItems`) apply multiple writes across tables **all-or-nothing**, and condition expressions can ensure inventory is sufficient.",
        "ko": "**DynamoDB 트랜잭션**(`TransactWriteItems`)은 여러 테이블에 걸친 쓰기를 **전부 아니면 전무**로 적용하며, 조건식으로 재고가 충분한지 확인할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "One can succeed while the other fails.",
          "ko": "하나는 성공하고 다른 하나는 실패할 수 있습니다."
        },
        "B": {
          "en": "Leaves a window of inconsistency and complex repair logic.",
          "ko": "불일치 구간이 생기고 복구 로직이 복잡합니다."
        },
        "D": {
          "en": "Not atomic; individual writes can fail.",
          "ko": "원자적이지 않아 개별 쓰기가 실패할 수 있습니다."
        }
      }
    },
    {
      "id": "real7-49",
      "number": 49,
      "domain": "cost",
      "tags": [
        "S3 Lifecycle",
        "Transition Request Charges",
        "Small Objects"
      ],
      "question": {
        "en": "A bucket holds 2 billion objects averaging 16 KB. A new lifecycle rule transitions everything to S3 Glacier Flexible Retrieval after 30 days, and the bill went up instead of down.\nWhat is the MOST likely reason?",
        "ko": "버킷에 평균 16KB 객체가 20억 개 있습니다. 새 수명 주기 규칙이 30일 후 모든 객체를 S3 Glacier Flexible Retrieval로 옮기는데, 요금이 줄기는커녕 늘었습니다.\n가장 가능성 높은 이유는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Versioning doubled the storage",
          "ko": "버전 관리로 스토리지가 두 배가 되었다"
        },
        {
          "k": "B",
          "en": "Lifecycle rules are billed per rule",
          "ko": "수명 주기 규칙은 규칙마다 과금된다"
        },
        {
          "k": "C",
          "en": "Per-object transition request charges and per-object archive overhead (about 40 KB of metadata) outweigh the savings for tiny objects",
          "ko": "아주 작은 객체에서는 객체당 전환 요청 요금과 객체당 아카이브 오버헤드(약 40KB 메타데이터)가 절감액보다 크다"
        },
        {
          "k": "D",
          "en": "Glacier storage is more expensive than S3 Standard",
          "ko": "Glacier 스토리지가 S3 Standard보다 비싸다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Transitions are billed **per object**, and each archived object adds metadata overhead billed at Standard and Glacier rates. For billions of tiny objects this can exceed the savings; aggregating objects or using size filters in the rule helps.",
        "ko": "전환은 **객체당** 과금되고, 아카이브된 객체마다 Standard·Glacier 요금으로 과금되는 메타데이터 오버헤드가 붙습니다. 아주 작은 객체가 수십억 개면 절감액보다 커질 수 있으니, 객체를 묶거나 규칙에 크기 필터를 쓰는 편이 좋습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Nothing indicates versioning changed.",
          "ko": "버전 관리가 바뀌었다는 근거가 없습니다."
        },
        "B": {
          "en": "Lifecycle rules themselves are free.",
          "ko": "수명 주기 규칙 자체는 무료입니다."
        },
        "D": {
          "en": "Glacier storage is much cheaper per GB.",
          "ko": "Glacier 스토리지는 GB당 훨씬 쌉니다."
        }
      }
    },
    {
      "id": "real7-50",
      "number": 50,
      "domain": "secure",
      "tags": [
        "Amazon VPC Lattice",
        "Service-to-Service Auth",
        "Auth Policies"
      ],
      "question": {
        "en": "Microservices owned by different teams run in many VPCs and accounts on EC2, ECS and Lambda. The company wants service-to-service connectivity without managing peering or overlapping CIDRs, and wants each service to allow calls only from specific IAM principals.\nWhich solution meets these requirements?",
        "ko": "여러 팀의 마이크로서비스가 여러 VPC와 계정의 EC2, ECS, Lambda에서 실행됩니다. 회사는 피어링이나 CIDR 겹침을 관리하지 않고 서비스 간 연결을 원하며, 서비스마다 특정 IAM 보안 주체의 호출만 허용하려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon VPC Lattice service network with IAM auth policies",
          "ko": "IAM 인증 정책을 둔 Amazon VPC Lattice 서비스 네트워크"
        },
        {
          "k": "B",
          "en": "VPC peering between every VPC",
          "ko": "모든 VPC 간 VPC 피어링"
        },
        {
          "k": "C",
          "en": "Public ALBs with API keys",
          "ko": "API 키를 쓰는 퍼블릭 ALB"
        },
        {
          "k": "D",
          "en": "NAT gateways in each VPC",
          "ko": "VPC마다 NAT 게이트웨이"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**VPC Lattice** connects services across VPCs and accounts at the application layer (overlapping CIDRs are fine), and **auth policies** use IAM (SigV4) to allow only specific callers.",
        "ko": "**VPC Lattice**는 애플리케이션 계층에서 VPC와 계정을 넘어 서비스를 연결하고(CIDR가 겹쳐도 됨), **인증 정책**으로 IAM(SigV4)을 써서 특정 호출자만 허용합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Does not work with overlapping CIDRs and scales poorly.",
          "ko": "CIDR가 겹치면 안 되고 확장성이 나쁩니다."
        },
        "C": {
          "en": "Exposes services publicly; API keys are not authorization.",
          "ko": "서비스를 공개하며 API 키는 권한 부여 수단이 아닙니다."
        },
        "D": {
          "en": "Outbound internet only.",
          "ko": "아웃바운드 인터넷용일 뿐입니다."
        }
      }
    },
    {
      "id": "real7-51",
      "number": 51,
      "domain": "performance",
      "tags": [
        "AWS IoT Core",
        "Rules Engine",
        "Device Telemetry"
      ],
      "question": {
        "en": "Millions of connected devices send small MQTT messages. Temperature readings must go to a time-series store, alerts above a threshold must trigger a Lambda function, and raw data must be archived to S3, without managing servers.\nWhich solution meets these requirements?",
        "ko": "연결된 기기 수백만 대가 작은 MQTT 메시지를 보냅니다. 온도 값은 시계열 저장소로, 임계값을 넘는 경보는 Lambda 함수로, 원시 데이터는 S3로 보관해야 하며 서버는 관리하지 않아야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon SQS",
          "ko": "Amazon SQS"
        },
        {
          "k": "B",
          "en": "Amazon API Gateway REST API",
          "ko": "Amazon API Gateway REST API"
        },
        {
          "k": "C",
          "en": "AWS IoT Core with rules that route messages to Timestream, Lambda and Firehose/S3",
          "ko": "메시지를 Timestream, Lambda, Firehose/S3로 보내는 규칙을 둔 AWS IoT Core"
        },
        {
          "k": "D",
          "en": "An MQTT broker on EC2",
          "ko": "EC2의 MQTT 브로커"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS IoT Core** is a managed MQTT broker at scale, and its **rules engine** filters messages with SQL and routes them to many AWS services.",
        "ko": "**AWS IoT Core**는 대규모 관리형 MQTT 브로커이고, **규칙 엔진**은 SQL로 메시지를 걸러 여러 AWS 서비스로 보냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Not an MQTT endpoint for devices.",
          "ko": "기기용 MQTT 엔드포인트가 아닙니다."
        },
        "B": {
          "en": "HTTP request/response; not efficient for millions of MQTT devices.",
          "ko": "HTTP 요청·응답이라 수백만 MQTT 기기에 비효율적입니다."
        },
        "D": {
          "en": "Must be scaled and managed manually.",
          "ko": "직접 확장하고 관리해야 합니다."
        }
      }
    },
    {
      "id": "real7-52",
      "number": 52,
      "domain": "cost",
      "tags": [
        "AWS Data Exports",
        "Cost and Usage Report",
        "Amazon Athena"
      ],
      "question": {
        "en": "The FinOps team needs line-item, hourly billing data for all accounts, including resource IDs and tags, to build custom chargeback queries with SQL.\nWhich solution meets these requirements?",
        "ko": "FinOps팀은 리소스 ID와 태그를 포함한 모든 계정의 시간별 항목 단위 결제 데이터로 SQL 기반 사용자 지정 비용 배분 쿼리를 만들어야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Cost and Usage Report (CUR 2.0) through AWS Data Exports to S3, queried with Athena",
          "ko": "AWS Data Exports로 S3에 보낸 Cost and Usage Report(CUR 2.0)를 Athena로 쿼리한다"
        },
        {
          "k": "B",
          "en": "AWS Budgets reports",
          "ko": "AWS Budgets 보고서"
        },
        {
          "k": "C",
          "en": "Cost Explorer graphs",
          "ko": "Cost Explorer 그래프"
        },
        {
          "k": "D",
          "en": "The monthly invoice PDF",
          "ko": "월별 청구서 PDF"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "The **Cost and Usage Report** delivered by **Data Exports** contains the most granular billing data (hourly, resource IDs, tags) in S3, ready for SQL queries in **Athena**.",
        "ko": "**Data Exports**로 받는 **Cost and Usage Report**는 가장 세분화된 결제 데이터(시간별, 리소스 ID, 태그)를 S3에 담아 **Athena**로 SQL 쿼리할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Track budgets, not line items.",
          "ko": "예산을 추적할 뿐 항목 단위가 아닙니다."
        },
        "C": {
          "en": "Aggregated views; limited custom SQL analysis.",
          "ko": "집계 화면이라 사용자 지정 SQL 분석이 제한됩니다."
        },
        "D": {
          "en": "Not machine-readable line items.",
          "ko": "기계가 읽을 수 있는 항목 데이터가 아닙니다."
        }
      }
    },
    {
      "id": "real7-53",
      "number": 53,
      "domain": "performance",
      "tags": [
        "Amazon Redshift",
        "Data Sharing",
        "Workload Isolation"
      ],
      "question": {
        "en": "A central Redshift cluster loads data for the company. The marketing team's heavy queries slow down finance reports running on the same cluster. Both teams need live, consistent data without copying it.\nWhich solution isolates the workloads?",
        "ko": "중앙 Redshift 클러스터가 회사 데이터를 적재합니다. 같은 클러스터에서 마케팅팀의 무거운 쿼리가 재무 보고서를 느리게 만듭니다. 두 팀 모두 데이터를 복사하지 않고 실시간·일관된 데이터가 필요합니다.\n워크로드를 격리하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Give marketing its own consumer cluster or Redshift Serverless workgroup with Redshift data sharing from the producer",
          "ko": "마케팅에 자체 소비자 클러스터나 Redshift Serverless 작업 그룹을 주고, 생산자에서 Redshift 데이터 공유를 한다"
        },
        {
          "k": "B",
          "en": "Create a second cluster and copy data with ETL",
          "ko": "두 번째 클러스터를 만들고 ETL로 데이터를 복사한다"
        },
        {
          "k": "C",
          "en": "Resize the cluster to double the nodes",
          "ko": "클러스터 노드를 두 배로 늘린다"
        },
        {
          "k": "D",
          "en": "Unload data to S3 for marketing every night",
          "ko": "매일 밤 마케팅용으로 S3에 데이터를 내보낸다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Redshift data sharing** gives consumer clusters live, transactionally consistent read access to producer data **without copying**, while each consumer uses its own compute.",
        "ko": "**Redshift 데이터 공유**는 소비자 클러스터가 **복사 없이** 생산자 데이터에 실시간·트랜잭션 일관 읽기 접근을 하게 하고, 소비자마다 자기 컴퓨팅을 씁니다."
      },
      "why_wrong": {
        "B": {
          "en": "Copies data and adds pipelines.",
          "ko": "데이터를 복사하고 파이프라인이 늘어납니다."
        },
        "C": {
          "en": "Workloads still compete.",
          "ko": "워크로드가 여전히 경쟁합니다."
        },
        "D": {
          "en": "Data is a day old.",
          "ko": "데이터가 하루 늦습니다."
        }
      }
    },
    {
      "id": "real7-54",
      "number": 54,
      "domain": "resilient",
      "tags": [
        "Elastic Load Balancing",
        "Health Check Design",
        "Application Health"
      ],
      "question": {
        "en": "An ALB's health check uses TCP on port 80. When the application's worker threads hang, the instance still accepts TCP connections, so the ALB keeps sending traffic and users receive errors.\nWhat should be changed?",
        "ko": "ALB 상태 확인이 80번 포트 TCP를 씁니다. 애플리케이션 워커 스레드가 멈춰도 인스턴스는 여전히 TCP 연결을 받으므로, ALB가 계속 트래픽을 보내 사용자에게 오류가 납니다.\n무엇을 바꿔야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use HTTP health checks on a /health path that verifies the application can actually process requests",
          "ko": "애플리케이션이 실제로 요청을 처리할 수 있는지 확인하는 /health 경로에 HTTP 상태 확인을 쓴다"
        },
        {
          "k": "B",
          "en": "Use a Network Load Balancer instead",
          "ko": "대신 Network Load Balancer를 쓴다"
        },
        {
          "k": "C",
          "en": "Increase the health check interval",
          "ko": "상태 확인 간격을 늘린다"
        },
        {
          "k": "D",
          "en": "Disable health checks",
          "ko": "상태 확인을 끈다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "An **HTTP health check** on an application endpoint returns failure when the app cannot serve requests, so the ALB stops routing to it (and Auto Scaling can replace it). Avoid making it depend on shared downstreams, or one dependency outage marks every target unhealthy.",
        "ko": "애플리케이션 엔드포인트에 대한 **HTTP 상태 확인**은 앱이 요청을 처리하지 못하면 실패를 반환해, ALB가 그 대상으로 보내지 않게 합니다(Auto Scaling이 교체할 수도 있음). 다만 공유 하위 시스템에 의존하게 하면 그 하나의 장애로 모든 대상이 비정상이 되니 피해야 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Same shallow check problem.",
          "ko": "얕은 확인 문제가 그대로입니다."
        },
        "C": {
          "en": "Detects failures even more slowly.",
          "ko": "장애를 더 늦게 감지합니다."
        },
        "D": {
          "en": "No failure detection.",
          "ko": "장애를 감지할 수 없습니다."
        }
      }
    },
    {
      "id": "real7-55",
      "number": 55,
      "domain": "secure",
      "tags": [
        "EC2 Image Builder",
        "Hardened AMIs",
        "Automated Patching"
      ],
      "question": {
        "en": "A company wants every new EC2 instance to launch from a monthly hardened image that includes the latest OS patches, CIS hardening and security agents, and is tested before being distributed to accounts.\nWhich service automates this pipeline?",
        "ko": "회사는 모든 새 EC2 인스턴스가 최신 OS 패치, CIS 강화, 보안 에이전트를 포함하고 계정에 배포되기 전에 테스트된 월간 강화 이미지에서 시작되기를 원합니다.\n이 파이프라인을 자동화하는 서비스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Inspector only",
          "ko": "Amazon Inspector만"
        },
        {
          "k": "B",
          "en": "EC2 Image Builder",
          "ko": "EC2 Image Builder"
        },
        {
          "k": "C",
          "en": "AWS Backup",
          "ko": "AWS Backup"
        },
        {
          "k": "D",
          "en": "AWS Elastic Beanstalk",
          "ko": "AWS Elastic Beanstalk"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**EC2 Image Builder** automates building, hardening (including CIS components), testing and distributing AMIs across Regions and accounts on a schedule.",
        "ko": "**EC2 Image Builder**는 AMI의 빌드, 강화(CIS 구성 요소 포함), 테스트, 리전·계정 간 배포를 일정에 따라 자동화합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Finds vulnerabilities but does not build images.",
          "ko": "취약점을 찾을 뿐 이미지를 만들지 않습니다."
        },
        "C": {
          "en": "Backs up resources.",
          "ko": "리소스를 백업합니다."
        },
        "D": {
          "en": "Deploys applications, not hardened images.",
          "ko": "애플리케이션을 배포할 뿐 강화 이미지를 만들지 않습니다."
        }
      }
    },
    {
      "id": "real7-56",
      "number": 56,
      "domain": "resilient",
      "tags": [
        "AWS Lambda",
        "VPC Configuration",
        "Multi-AZ Subnets"
      ],
      "question": {
        "en": "A Lambda function connected to a VPC is configured with only one private subnet. During an AZ disruption, all invocations failed even though the RDS Multi-AZ database failed over successfully.\nWhat should be changed?",
        "ko": "VPC에 연결된 Lambda 함수가 프라이빗 서브넷 하나로만 구성되어 있습니다. AZ 장애 때 RDS 다중 AZ DB는 정상적으로 장애 조치되었는데도 모든 호출이 실패했습니다.\n무엇을 바꿔야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the function's reserved concurrency",
          "ko": "함수의 예약된 동시성을 늘린다"
        },
        {
          "k": "B",
          "en": "Configure the function with private subnets in at least two AZs",
          "ko": "최소 두 AZ의 프라이빗 서브넷으로 함수를 구성한다"
        },
        {
          "k": "C",
          "en": "Remove the function from the VPC and connect over the internet",
          "ko": "함수를 VPC에서 빼고 인터넷으로 연결한다"
        },
        {
          "k": "D",
          "en": "Increase the function's timeout",
          "ko": "함수 제한 시간을 늘린다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Lambda places VPC network interfaces in the configured subnets. Selecting **subnets in multiple AZs** lets Lambda keep running in healthy AZs.",
        "ko": "Lambda는 구성된 서브넷에 VPC 네트워크 인터페이스를 둡니다. **여러 AZ의 서브넷**을 고르면 정상 AZ에서 계속 실행할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not add AZs.",
          "ko": "AZ가 늘지 않습니다."
        },
        "C": {
          "en": "Exposes the database.",
          "ko": "DB를 노출합니다."
        },
        "D": {
          "en": "Does not fix the AZ dependency.",
          "ko": "AZ 의존성은 그대로입니다."
        }
      }
    },
    {
      "id": "real7-57",
      "number": 57,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "kms:ViaService",
        "Key Usage Restriction"
      ],
      "question": {
        "en": "A customer managed KMS key encrypts data in Amazon S3. Security wants the key to be usable for encrypt and decrypt only when requests come through Amazon S3 in the same Region, not by calling KMS directly.\nWhich key policy condition should be used?",
        "ko": "고객 관리형 KMS 키가 Amazon S3의 데이터를 암호화합니다. 보안팀은 KMS를 직접 호출할 때가 아니라, 같은 리전의 Amazon S3를 거쳐 들어온 요청일 때만 키로 암호화·복호화할 수 있기를 원합니다.\n어떤 키 정책 조건을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "kms:ViaService set to s3.<region>.amazonaws.com",
          "ko": "s3.<region>.amazonaws.com으로 설정한 kms:ViaService"
        },
        {
          "k": "B",
          "en": "kms:KeySpec",
          "ko": "kms:KeySpec"
        },
        {
          "k": "C",
          "en": "aws:SourceIp",
          "ko": "aws:SourceIp"
        },
        {
          "k": "D",
          "en": "aws:MultiFactorAuthPresent",
          "ko": "aws:MultiFactorAuthPresent"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**`kms:ViaService`** limits key use to requests made on the principal's behalf by a specified AWS service, so direct KMS API calls are denied.",
        "ko": "**`kms:ViaService`**는 지정한 AWS 서비스가 보안 주체를 대신해 보낸 요청에만 키 사용을 허용하므로, KMS API를 직접 호출하면 거부됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Describes the key type.",
          "ko": "키 유형을 나타낼 뿐입니다."
        },
        "C": {
          "en": "Restricts network source, not the calling service.",
          "ko": "네트워크 출처를 제한할 뿐 호출 서비스와 무관합니다."
        },
        "D": {
          "en": "Requires MFA, not a specific service path.",
          "ko": "MFA를 요구할 뿐 특정 서비스 경로와 무관합니다."
        }
      }
    },
    {
      "id": "real7-58",
      "number": 58,
      "domain": "cost",
      "tags": [
        "AWS Cost Categories",
        "Chargeback",
        "Business Units"
      ],
      "question": {
        "en": "A company has 150 accounts and inconsistent tags. Finance wants to group costs by business unit using rules based on account, tag and service, and see these groups in Cost Explorer and billing exports.\nWhich feature should be used?",
        "ko": "회사에는 계정 150개와 일관성 없는 태그가 있습니다. 재무팀은 계정, 태그, 서비스 기반 규칙으로 사업부별 비용을 묶고, 이 그룹을 Cost Explorer와 결제 내보내기에서 보고 싶어 합니다.\n어떤 기능을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Organizations SCPs",
          "ko": "AWS Organizations SCP"
        },
        {
          "k": "B",
          "en": "AWS Config",
          "ko": "AWS Config"
        },
        {
          "k": "C",
          "en": "AWS Cost Categories",
          "ko": "AWS Cost Categories"
        },
        {
          "k": "D",
          "en": "AWS Resource Groups",
          "ko": "AWS Resource Groups"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Cost Categories** map costs to custom groups using rules on accounts, tags, services and more, and appear in Cost Explorer, Budgets and the Cost and Usage Report.",
        "ko": "**Cost Categories**는 계정, 태그, 서비스 등에 대한 규칙으로 비용을 사용자 지정 그룹에 매핑하며, Cost Explorer, Budgets, Cost and Usage Report에 나타납니다."
      },
      "why_wrong": {
        "A": {
          "en": "Restrict permissions.",
          "ko": "권한을 제한합니다."
        },
        "B": {
          "en": "Tracks resource configuration.",
          "ko": "리소스 구성을 추적합니다."
        },
        "D": {
          "en": "Groups resources for operations, not billing.",
          "ko": "운영용으로 리소스를 묶을 뿐 결제용이 아닙니다."
        }
      }
    },
    {
      "id": "real7-59",
      "number": 59,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon Transcribe",
        "Amazon Translate",
        "Multilingual Support"
      ],
      "question": {
        "en": "A global support center wants to automatically turn recorded Spanish and Japanese customer calls into English text so that English-speaking agents can review them.\nWhich services should be combined? (Choose two.)",
        "ko": "글로벌 지원 센터는 녹음된 스페인어·일본어 고객 통화를 자동으로 영어 텍스트로 바꿔 영어권 상담원이 검토하게 하려 합니다.\n어떤 서비스를 조합해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Translate to translate the transcripts into English",
          "ko": "대본을 영어로 번역하는 Amazon Translate"
        },
        {
          "k": "B",
          "en": "Amazon Transcribe to convert speech to text in the original language",
          "ko": "원래 언어로 음성을 텍스트로 바꾸는 Amazon Transcribe"
        },
        {
          "k": "C",
          "en": "Amazon Polly",
          "ko": "Amazon Polly"
        },
        {
          "k": "D",
          "en": "Amazon Textract",
          "ko": "Amazon Textract"
        },
        {
          "k": "E",
          "en": "Amazon Rekognition",
          "ko": "Amazon Rekognition"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": {
        "en": "**Transcribe** converts the audio into text, and **Translate** produces English versions of the transcripts.",
        "ko": "**Transcribe**가 오디오를 텍스트로 바꾸고, **Translate**가 대본의 영어 버전을 만듭니다."
      },
      "why_wrong": {
        "C": {
          "en": "Text to speech.",
          "ko": "텍스트를 음성으로 바꿉니다."
        },
        "D": {
          "en": "Extracts text from documents, not audio.",
          "ko": "오디오가 아니라 문서에서 텍스트를 추출합니다."
        },
        "E": {
          "en": "Image and video analysis.",
          "ko": "이미지·동영상 분석입니다."
        }
      }
    },
    {
      "id": "real7-60",
      "number": 60,
      "domain": "resilient",
      "tags": [
        "AWS Health",
        "Amazon EventBridge",
        "Scheduled Maintenance"
      ],
      "question": {
        "en": "AWS occasionally schedules EC2 instance retirements because of hardware degradation. The operations team often misses the notification emails, and a critical standalone instance was stopped unexpectedly.\nWhich solution automates the response?",
        "ko": "AWS는 하드웨어 노후화 때문에 가끔 EC2 인스턴스 폐기를 예약합니다. 운영팀은 알림 메일을 자주 놓치고, 중요한 단독 인스턴스가 예기치 않게 중지되었습니다.\n대응을 자동화하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an EventBridge rule for AWS Health scheduled change events that triggers an automation (for example, a Systems Manager runbook to stop and start the instance during a maintenance window) and notifies the team",
          "ko": "AWS Health 예약 변경 이벤트에 대한 EventBridge 규칙을 만들어 자동화(예: 유지 관리 기간에 인스턴스를 중지·시작하는 Systems Manager 런북)를 실행하고 팀에 알린다"
        },
        {
          "k": "B",
          "en": "Check the EC2 console daily",
          "ko": "매일 EC2 콘솔을 확인한다"
        },
        {
          "k": "C",
          "en": "Enable detailed monitoring",
          "ko": "세부 모니터링을 켠다"
        },
        {
          "k": "D",
          "en": "Use a larger instance",
          "ko": "더 큰 인스턴스를 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**AWS Health** publishes events to **EventBridge**, which can trigger automation such as a stop/start that moves the instance to healthy hardware at a convenient time.",
        "ko": "**AWS Health**는 이벤트를 **EventBridge**로 보내며, 편한 시간에 인스턴스를 중지·시작해 정상 하드웨어로 옮기는 것 같은 자동화를 실행할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Manual and easy to miss.",
          "ko": "수작업이라 놓치기 쉽습니다."
        },
        "C": {
          "en": "More metrics; no response to scheduled events.",
          "ko": "지표만 늘 뿐 예약 이벤트에 대응하지 않습니다."
        },
        "D": {
          "en": "Does not avoid retirement.",
          "ko": "폐기를 피하지 못합니다."
        }
      }
    },
    {
      "id": "real7-61",
      "number": 61,
      "domain": "performance",
      "tags": [
        "Amazon ECS",
        "GPU Workloads",
        "Launch Type"
      ],
      "question": {
        "en": "A team wants to run GPU-accelerated inference containers on Amazon ECS and first tried AWS Fargate, but could not request a GPU for its tasks.\nWhich solution meets the requirement?",
        "ko": "팀은 Amazon ECS에서 GPU 가속 추론 컨테이너를 실행하려고 먼저 AWS Fargate를 시도했지만, 작업에 GPU를 요청할 수 없었습니다.\n요구를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the Fargate task size to 16 vCPU",
          "ko": "Fargate 작업 크기를 16 vCPU로 늘린다"
        },
        {
          "k": "B",
          "en": "Use the ECS EC2 launch type with GPU instances (for example G or P families) in a capacity provider",
          "ko": "용량 공급자에 GPU 인스턴스(예: G, P 패밀리)를 둔 ECS EC2 시작 유형을 쓴다"
        },
        {
          "k": "C",
          "en": "Use AWS Lambda",
          "ko": "AWS Lambda를 쓴다"
        },
        {
          "k": "D",
          "en": "Use Fargate Spot",
          "ko": "Fargate Spot을 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Fargate does **not support GPUs**. The **EC2 launch type** with GPU-enabled instances lets task definitions reserve GPUs.",
        "ko": "Fargate는 **GPU를 지원하지 않습니다**. GPU 인스턴스를 쓰는 **EC2 시작 유형**이면 작업 정의에서 GPU를 예약할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "More CPU is not a GPU.",
          "ko": "CPU가 많아도 GPU가 아닙니다."
        },
        "C": {
          "en": "No GPU support.",
          "ko": "GPU를 지원하지 않습니다."
        },
        "D": {
          "en": "Same limitation.",
          "ko": "같은 제약이 있습니다."
        }
      }
    },
    {
      "id": "real7-62",
      "number": 62,
      "domain": "secure",
      "tags": [
        "Amazon Verified Permissions",
        "Fine-Grained Authorization",
        "Cedar"
      ],
      "question": {
        "en": "A SaaS application has complex in-app authorization rules, such as \"managers can approve expenses under $5,000 for their own department\". These rules are hardcoded across many services and are difficult to audit and change.\nWhich AWS service can externalize and centrally manage these application permissions?",
        "ko": "SaaS 애플리케이션에는 \"관리자는 자기 부서의 5,000달러 미만 경비를 승인할 수 있다\" 같은 복잡한 앱 내 권한 규칙이 있습니다. 이 규칙이 여러 서비스에 하드코딩되어 감사와 변경이 어렵습니다.\n이 애플리케이션 권한을 외부로 빼서 중앙 관리할 수 있는 AWS 서비스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Verified Permissions with Cedar policies",
          "ko": "Cedar 정책을 쓰는 Amazon Verified Permissions"
        },
        {
          "k": "B",
          "en": "AWS IAM",
          "ko": "AWS IAM"
        },
        {
          "k": "C",
          "en": "Amazon Cognito user pool groups only",
          "ko": "Amazon Cognito 사용자 풀 그룹만"
        },
        {
          "k": "D",
          "en": "AWS Organizations SCPs",
          "ko": "AWS Organizations SCP"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Amazon Verified Permissions** is a managed authorization service for **your own applications**, using the Cedar policy language to evaluate fine-grained rules centrally.",
        "ko": "**Amazon Verified Permissions**는 **자체 애플리케이션**용 관리형 권한 부여 서비스로, Cedar 정책 언어로 세분화된 규칙을 중앙에서 평가합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Controls access to AWS resources, not in-app business rules.",
          "ko": "AWS 리소스 접근을 다룰 뿐 앱 내부 업무 규칙과 무관합니다."
        },
        "C": {
          "en": "Groups are too coarse for attribute-based business rules.",
          "ko": "그룹은 속성 기반 업무 규칙에는 너무 거칩니다."
        },
        "D": {
          "en": "Limit AWS account permissions only.",
          "ko": "AWS 계정 권한만 제한합니다."
        }
      }
    },
    {
      "id": "real7-63",
      "number": 63,
      "domain": "secure",
      "tags": [
        "IAM Access Analyzer",
        "Policy Generation",
        "Least Privilege"
      ],
      "question": {
        "en": "An application role was given AdministratorAccess during development. Before going to production, the team wants a least-privilege policy based on the API calls the application actually made over the last 30 days.\nWhich feature helps create this policy?",
        "ko": "개발 중 애플리케이션 역할에 AdministratorAccess를 줬습니다. 운영에 들어가기 전, 팀은 지난 30일 동안 애플리케이션이 실제로 호출한 API를 바탕으로 최소 권한 정책을 만들고 싶습니다.\n이 정책을 만드는 데 도움이 되는 기능은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Config conformance packs",
          "ko": "AWS Config 적합성 팩"
        },
        {
          "k": "B",
          "en": "AWS Trusted Advisor",
          "ko": "AWS Trusted Advisor"
        },
        {
          "k": "C",
          "en": "The IAM policy simulator only",
          "ko": "IAM 정책 시뮬레이터만"
        },
        {
          "k": "D",
          "en": "IAM Access Analyzer policy generation based on CloudTrail activity",
          "ko": "CloudTrail 활동 기반 IAM Access Analyzer 정책 생성"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Access Analyzer policy generation** reviews the role's **CloudTrail** history and generates a policy template with the actions and services actually used, which you then refine.",
        "ko": "**Access Analyzer 정책 생성**은 역할의 **CloudTrail** 기록을 검토해 실제로 쓴 서비스와 작업이 담긴 정책 템플릿을 만들고, 이를 다듬어 쓰면 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Compliance rules for resources.",
          "ko": "리소스 규정 준수 규칙입니다."
        },
        "B": {
          "en": "General best-practice checks.",
          "ko": "일반적인 모범 사례 점검입니다."
        },
        "C": {
          "en": "Tests existing policies; does not generate them from activity.",
          "ko": "기존 정책을 테스트할 뿐 활동에서 정책을 만들지 않습니다."
        }
      }
    },
    {
      "id": "real7-64",
      "number": 64,
      "domain": "resilient",
      "tags": [
        "Amazon Aurora",
        "Failover Priority",
        "Replica Tiers"
      ],
      "question": {
        "en": "An Aurora cluster has a large replica intended to take over as writer and two small replicas used for reporting. During a failover, Aurora promoted a small reporting replica and the application slowed down badly.\nWhat should be changed?",
        "ko": "Aurora 클러스터에 쓰기 인스턴스를 넘겨받을 큰 복제본 하나와 보고용 작은 복제본 두 개가 있습니다. 장애 조치 때 Aurora가 작은 보고용 복제본을 승격해 애플리케이션이 크게 느려졌습니다.\n무엇을 바꿔야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a cross-Region replica",
          "ko": "리전 간 복제본을 추가한다"
        },
        {
          "k": "B",
          "en": "Disable automatic failover",
          "ko": "자동 장애 조치를 끈다"
        },
        {
          "k": "C",
          "en": "Use the same instance size for the reporting replicas only",
          "ko": "보고용 복제본에만 같은 인스턴스 크기를 쓴다"
        },
        {
          "k": "D",
          "en": "Assign the large replica failover priority tier 0 and the reporting replicas lower-priority tiers",
          "ko": "큰 복제본에 장애 조치 우선순위 티어 0을, 보고용 복제본에 더 낮은 우선순위 티어를 지정한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Aurora promotes replicas by **promotion tier** (0 is highest), then by size. Putting the intended writer in tier 0 makes failover predictable.",
        "ko": "Aurora는 **승격 티어**(0이 가장 높음) 순으로, 그다음 크기 순으로 복제본을 승격합니다. 쓰기용으로 둘 인스턴스를 티어 0에 두면 장애 조치가 예측 가능해집니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not affect in-Region failover choice.",
          "ko": "리전 안 장애 조치 선택에는 영향이 없습니다."
        },
        "B": {
          "en": "Increases downtime.",
          "ko": "중단 시간이 늘어납니다."
        },
        "C": {
          "en": "Does not control which replica is promoted.",
          "ko": "어느 복제본이 승격될지 정하지 못합니다."
        }
      }
    },
    {
      "id": "real7-65",
      "number": 65,
      "domain": "cost",
      "tags": [
        "Amazon WorkSpaces",
        "AutoStop Running Mode",
        "Part-Time Users"
      ],
      "question": {
        "en": "A company provides 500 Amazon WorkSpaces to contractors who use them about 40 hours per month. The WorkSpaces use the AlwaysOn running mode.\nWhich change reduces cost?",
        "ko": "회사는 계약직 직원 500명에게 Amazon WorkSpaces를 제공하며, 이들은 한 달에 약 40시간 씁니다. WorkSpaces는 AlwaysOn 실행 모드를 씁니다.\n비용을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Buy Savings Plans",
          "ko": "Savings Plans를 구매한다"
        },
        {
          "k": "B",
          "en": "Switch to larger bundles",
          "ko": "더 큰 번들로 바꾼다"
        },
        {
          "k": "C",
          "en": "Use EC2 instances with RDP",
          "ko": "RDP를 쓰는 EC2 인스턴스를 쓴다"
        },
        {
          "k": "D",
          "en": "Switch to the AutoStop running mode, billed hourly",
          "ko": "시간당 과금되는 AutoStop 실행 모드로 바꾼다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**AutoStop** WorkSpaces are billed hourly plus a small monthly fee and stop after inactivity, which is cheaper than monthly **AlwaysOn** billing for light users.",
        "ko": "**AutoStop** WorkSpaces는 시간당 요금과 작은 월 요금으로 과금되고 비활성 후 중지되므로, 가볍게 쓰는 사용자에게는 월 단위 **AlwaysOn**보다 쌉니다."
      },
      "why_wrong": {
        "A": {
          "en": "Savings Plans do not cover WorkSpaces.",
          "ko": "Savings Plans는 WorkSpaces에 적용되지 않습니다."
        },
        "B": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        },
        "C": {
          "en": "More management and not clearly cheaper.",
          "ko": "관리가 늘고 확실히 싸지도 않습니다."
        }
      }
    }
  ]
});

/* 같은 문제를 실전 시험 세트 목록에도 노출한다 (mock-exams.js 다음에 로드되어야 함). */
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "real7",
  title: "실전 모의고사 18",
  note: "실전 난이도 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
