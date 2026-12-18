/* 실전 모의고사 18
 * 실제 SAA-C03 출제 범위·난이도 분포를 따라 새로 만든 실전형 세트 (오답 통계와 무관하게 전 범위를 고르게 출제).
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 * 2026-12 개편: 덤프처럼 상황·제약을 주고 고르게 하며, 오답도 실제로 쓰이는 그럴듯한 해법(조건 하나를 못 맞춤)으로 구성.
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
      "id": "real7-v2-1",
      "number": 1,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Root User Activity",
        "Amazon EventBridge",
        "Alerting"
      ],
      "question": {
        "en": "The security team wants to be notified within minutes whenever the root user signs in to any account in the organization. The solution must cover all current and future accounts with the least effort.\nWhich combination of actions will meet these requirements? (Choose two.)",
        "ko": "보안팀은 조직의 어느 계정에서든 루트 사용자가 로그인하면 몇 분 안에 알림을 받고 싶어 합니다. 솔루션은 가장 적은 노력으로 현재와 향후의 모든 계정을 다뤄야 합니다.\n이 요구 사항을 충족하는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Review the IAM credential report in each account every morning.",
          "ko": "매일 아침 계정마다 IAM 자격 증명 보고서를 검토한다."
        },
        {
          "k": "B",
          "en": "Create an organization trail in AWS CloudTrail.",
          "ko": "AWS CloudTrail에 조직 추적을 만든다."
        },
        {
          "k": "C",
          "en": "Enable AWS Config in every account with a rule for root MFA.",
          "ko": "모든 계정에 루트 MFA 규칙으로 AWS Config를 켠다."
        },
        {
          "k": "D",
          "en": "Create an EventBridge rule for ConsoleLogin events by the root user that notifies an SNS topic.",
          "ko": "루트 사용자의 ConsoleLogin 이벤트에 대해 SNS 주제로 알리는 EventBridge 규칙을 만든다."
        },
        {
          "k": "E",
          "en": "Attach an SCP that denies all actions by the root user.",
          "ko": "루트 사용자의 모든 작업을 거부하는 SCP를 연결한다."
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": {
        "en": "An **organization trail** records sign-in events from every account, including new ones. An **EventBridge rule** matching root **ConsoleLogin** events sends a notification through SNS within minutes.",
        "ko": "**조직 추적**은 새 계정을 포함한 모든 계정의 로그인 이벤트를 기록합니다. 루트 **ConsoleLogin** 이벤트에 맞는 **EventBridge 규칙**은 SNS로 몇 분 안에 알림을 보냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "A daily manual review is not within minutes and does not scale.",
          "ko": "매일 수동 검토는 몇 분 안이 아니고 확장되지도 않습니다."
        },
        "C": {
          "en": "A Config rule checks whether MFA is enabled; it does not alert on sign-ins.",
          "ko": "Config 규칙은 MFA가 켜졌는지 확인할 뿐 로그인을 알리지 않습니다."
        },
        "E": {
          "en": "An SCP blocks actions but sends no notification, and some root tasks cannot be blocked.",
          "ko": "SCP는 작업을 막을 뿐 알림을 보내지 않으며, 일부 루트 작업은 막을 수 없습니다."
        }
      }
    },
    {
      "id": "real7-v2-2",
      "number": 2,
      "domain": "performance",
      "tags": [
        "AWS App Runner",
        "Container Web Apps",
        "Automatic Scaling"
      ],
      "question": {
        "en": "A small team has a containerized web API and no infrastructure expertise. It needs load balancing, TLS, automatic scaling, and deployment from a container registry, without managing clusters, load balancers, or scaling policies.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "작은 팀에 컨테이너화된 웹 API가 있고 인프라 전문성은 없습니다. 클러스터, 로드 밸런서, 확장 정책을 관리하지 않고 로드 밸런싱, TLS, 자동 확장, 컨테이너 레지스트리에서의 배포가 필요합니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Deploy the container to Amazon ECS on Fargate behind an Application Load Balancer.",
          "ko": "Application Load Balancer 뒤에서 Fargate의 Amazon ECS로 컨테이너를 배포한다."
        },
        {
          "k": "B",
          "en": "Deploy the container image to AWS App Runner.",
          "ko": "컨테이너 이미지를 AWS App Runner에 배포한다."
        },
        {
          "k": "C",
          "en": "Deploy the container to an Amazon EKS cluster with managed node groups.",
          "ko": "관리형 노드 그룹이 있는 Amazon EKS 클러스터에 컨테이너를 배포한다."
        },
        {
          "k": "D",
          "en": "Run the container with Docker on an EC2 instance with an Elastic IP address.",
          "ko": "탄력적 IP 주소가 있는 EC2 인스턴스에서 Docker로 컨테이너를 실행한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**AWS App Runner** deploys directly from a container image and provides load balancing, TLS, automatic scaling, and deployments with no infrastructure to configure.",
        "ko": "**AWS App Runner**는 컨테이너 이미지에서 바로 배포하며, 설정할 인프라 없이 로드 밸런싱, TLS, 자동 확장, 배포를 제공합니다."
      },
      "why_wrong": {
        "A": {
          "en": "ECS on Fargate works, but the team must configure the service, the load balancer, and scaling policies.",
          "ko": "Fargate의 ECS도 동작하지만 팀이 서비스, 로드 밸런서, 확장 정책을 구성해야 합니다."
        },
        "C": {
          "en": "EKS requires Kubernetes expertise and cluster management.",
          "ko": "EKS는 Kubernetes 전문성과 클러스터 관리가 필요합니다."
        },
        "D": {
          "en": "A single instance has no load balancing or automatic scaling.",
          "ko": "인스턴스 하나에는 로드 밸런싱이나 자동 확장이 없습니다."
        }
      }
    },
    {
      "id": "real7-v2-3",
      "number": 3,
      "domain": "resilient",
      "tags": [
        "Amazon SNS",
        "Subscription Dead-Letter Queue",
        "Delivery Failures"
      ],
      "question": {
        "en": "An SNS topic delivers events to a partner-owned HTTPS endpoint. When the endpoint is down for longer than the SNS retry policy, messages are lost. The company wants to keep undelivered messages so that they can be replayed later.\nWhich solution will meet these requirements?",
        "ko": "SNS 주제가 파트너 소유 HTTPS 엔드포인트로 이벤트를 전달합니다. 엔드포인트가 SNS 재시도 정책보다 오래 다운되면 메시지가 사라집니다. 회사는 전달되지 않은 메시지를 보관해 나중에 다시 보내고 싶어 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable message archiving on a standard SNS topic.",
          "ko": "표준 SNS 주제에서 메시지 보관을 켠다."
        },
        {
          "k": "B",
          "en": "Increase the message retention period of the SNS topic to 14 days.",
          "ko": "SNS 주제의 메시지 보존 기간을 14일로 늘린다."
        },
        {
          "k": "C",
          "en": "Attach an SQS dead-letter queue to the HTTPS subscription.",
          "ko": "HTTPS 구독에 SQS 배달 못한 편지 대기열을 연결한다."
        },
        {
          "k": "D",
          "en": "Set a longer delivery retry policy with more retries on the topic.",
          "ko": "주제에 재시도 횟수가 더 많은 긴 전달 재시도 정책을 설정한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **SNS subscription dead-letter queue** (an SQS queue) receives messages that could not be delivered after the retry policy is exhausted, so they can be inspected and replayed later.",
        "ko": "**SNS 구독 배달 못한 편지 대기열**(SQS 대기열)은 재시도 정책이 끝난 뒤에도 전달하지 못한 메시지를 받아, 나중에 확인하고 다시 보낼 수 있게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Message archiving and replay are available only for SNS FIFO topics.",
          "ko": "메시지 보관과 재전송은 SNS FIFO 주제에서만 쓸 수 있습니다."
        },
        "B": {
          "en": "Standard SNS topics do not store messages, so there is no retention period to change.",
          "ko": "표준 SNS 주제는 메시지를 저장하지 않아 바꿀 보존 기간이 없습니다."
        },
        "D": {
          "en": "Retries are limited, and messages are still lost if the outage lasts longer.",
          "ko": "재시도는 한도가 있어 장애가 더 길면 여전히 메시지가 사라집니다."
        }
      }
    },
    {
      "id": "real7-v2-4",
      "number": 4,
      "domain": "secure",
      "tags": [
        "Amazon GuardDuty",
        "RDS Protection",
        "Anomalous Logins"
      ],
      "question": {
        "en": "A company wants to detect suspicious login activity on its Aurora databases, such as a successful login from an unusual location after many failures, without installing agents or writing custom log analysis.\nWhich solution will meet these requirements?",
        "ko": "회사는 여러 번 실패한 뒤 낯선 위치에서 로그인에 성공하는 경우처럼 Aurora 데이터베이스에 대한 의심스러운 로그인 활동을, 에이전트 설치나 직접 로그 분석 없이 탐지하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Amazon GuardDuty RDS Protection.",
          "ko": "Amazon GuardDuty RDS Protection을 켠다."
        },
        {
          "k": "B",
          "en": "Enable Performance Insights on the Aurora instances.",
          "ko": "Aurora 인스턴스에 Performance Insights를 켠다."
        },
        {
          "k": "C",
          "en": "Publish the database audit logs to CloudWatch Logs, and write metric filters.",
          "ko": "데이터베이스 감사 로그를 CloudWatch Logs에 게시하고, 지표 필터를 작성한다."
        },
        {
          "k": "D",
          "en": "Enable Amazon Inspector scanning for the database instances.",
          "ko": "데이터베이스 인스턴스에 Amazon Inspector 스캔을 켠다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**GuardDuty RDS Protection** profiles login activity to Aurora and RDS databases and uses ML to detect anomalous logins, without agents or extra configuration.",
        "ko": "**GuardDuty RDS Protection**은 Aurora와 RDS 데이터베이스의 로그인 활동을 분석하고 ML로 비정상 로그인을 탐지하며, 에이전트나 추가 구성이 필요 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Performance Insights analyzes database load, not security threats.",
          "ko": "Performance Insights는 데이터베이스 부하를 분석할 뿐 보안 위협은 분석하지 않습니다."
        },
        "C": {
          "en": "Metric filters are custom log analysis and cannot judge unusual locations well.",
          "ko": "지표 필터는 직접 하는 로그 분석이고, 낯선 위치를 잘 판단하지 못합니다."
        },
        "D": {
          "en": "Inspector scans EC2, ECR, and Lambda for vulnerabilities, not database logins.",
          "ko": "Inspector는 EC2, ECR, Lambda의 취약성을 스캔할 뿐 데이터베이스 로그인은 보지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-5",
      "number": 5,
      "domain": "cost",
      "tags": [
        "Reserved Instances",
        "RI Marketplace",
        "Unused Commitments"
      ],
      "question": {
        "en": "A company bought 3-year Standard Reserved Instances for c5 instances, but after a redesign, the workload moved to Lambda. Two years remain on the reservations, and no other workload in the company can use c5 instances.\nWhich solution will reduce the wasted cost?",
        "ko": "회사는 c5 인스턴스용 3년 표준 예약 인스턴스를 샀지만, 재설계 후 워크로드를 Lambda로 옮겼습니다. 예약은 2년이 남았고, 회사의 다른 워크로드는 c5 인스턴스를 쓸 수 없습니다.\n낭비되는 비용을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Exchange the Standard Reserved Instances for Convertible Reserved Instances.",
          "ko": "표준 예약 인스턴스를 전환형 예약 인스턴스로 교환한다."
        },
        {
          "k": "B",
          "en": "Ask AWS Support to cancel the reservations for a refund.",
          "ko": "AWS Support에 예약 취소와 환불을 요청한다."
        },
        {
          "k": "C",
          "en": "Apply the reservations to the Lambda functions through a Savings Plan.",
          "ko": "Savings Plan으로 예약을 Lambda 함수에 적용한다."
        },
        {
          "k": "D",
          "en": "Sell the remaining term in the Reserved Instance Marketplace.",
          "ko": "남은 기간을 예약 인스턴스 마켓플레이스에서 판매한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Standard Reserved Instances** can be sold in the **Reserved Instance Marketplace** to other customers, recovering part of the cost of the unused term.",
        "ko": "**표준 예약 인스턴스**는 **예약 인스턴스 마켓플레이스**에서 다른 고객에게 팔 수 있어, 쓰지 않는 기간의 비용을 일부 회수할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Standard Reserved Instances cannot be exchanged; only Convertible ones can.",
          "ko": "표준 예약 인스턴스는 교환할 수 없고, 전환형만 가능합니다."
        },
        "B": {
          "en": "Reservations cannot be canceled for a refund.",
          "ko": "예약은 취소해 환불받을 수 없습니다."
        },
        "C": {
          "en": "Reserved Instances cannot be converted into a Savings Plan or applied to Lambda.",
          "ko": "예약 인스턴스는 Savings Plan으로 바꾸거나 Lambda에 적용할 수 없습니다."
        }
      }
    },
    {
      "id": "real7-v2-6",
      "number": 6,
      "domain": "resilient",
      "tags": [
        "Amazon Data Lifecycle Manager",
        "Cross-Region Snapshot Copy",
        "EBS Disaster Recovery"
      ],
      "question": {
        "en": "A company runs a self-managed database on EC2 with EBS volumes in us-east-1. It wants daily snapshots, a copy of each snapshot in us-west-2 for disaster recovery, and 30 days of retention in both Regions, without writing scripts.\nWhich solution will meet these requirements?",
        "ko": "회사는 us-east-1에서 EBS 볼륨을 쓰는 자체 관리형 데이터베이스를 EC2에서 운영합니다. 스크립트 작성 없이 매일 스냅샷을 만들고, 재해 복구를 위해 스냅샷마다 us-west-2에 사본을 두며, 두 리전 모두 30일간 보관하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable EBS fast snapshot restore in us-west-2.",
          "ko": "us-west-2에서 EBS 빠른 스냅샷 복원을 켠다."
        },
        {
          "k": "B",
          "en": "Create an Amazon Data Lifecycle Manager policy with a cross-Region copy rule.",
          "ko": "리전 간 복사 규칙이 있는 Amazon Data Lifecycle Manager 정책을 만든다."
        },
        {
          "k": "C",
          "en": "Enable S3 Cross-Region Replication on the bucket that stores the snapshots.",
          "ko": "스냅샷을 저장하는 버킷에 S3 교차 리전 복제를 켠다."
        },
        {
          "k": "D",
          "en": "Configure the instance to use EBS Multi-Attach with a volume in us-west-2.",
          "ko": "인스턴스가 us-west-2의 볼륨과 함께 EBS Multi-Attach를 쓰도록 구성한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **Data Lifecycle Manager** policy creates snapshots on a schedule, **copies them to another Region**, and applies retention in both Regions, with no custom code.",
        "ko": "**Data Lifecycle Manager** 정책은 일정에 따라 스냅샷을 만들고, **다른 리전으로 복사**하며, 두 리전에 보존 기간을 적용하고, 직접 코드가 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Fast snapshot restore speeds up restores but does not create or copy snapshots.",
          "ko": "빠른 스냅샷 복원은 복원을 빠르게 할 뿐 스냅샷을 만들거나 복사하지 않습니다."
        },
        "C": {
          "en": "EBS snapshots are not stored in a customer-visible S3 bucket.",
          "ko": "EBS 스냅샷은 고객이 볼 수 있는 S3 버킷에 저장되지 않습니다."
        },
        "D": {
          "en": "Multi-Attach works only within one AZ, not across Regions.",
          "ko": "Multi-Attach는 한 AZ 안에서만 동작하고 리전 간에는 안 됩니다."
        }
      }
    },
    {
      "id": "real7-v2-7",
      "number": 7,
      "domain": "performance",
      "tags": [
        "Aurora Zero-ETL",
        "Amazon Redshift",
        "Near Real-Time Analytics"
      ],
      "question": {
        "en": "Analysts want to analyze data from an Aurora MySQL OLTP database in near real time. Running heavy queries on Aurora slows down the application, and the company does not want to build or maintain ETL pipelines.\nWhich solution will meet these requirements?",
        "ko": "분석가는 Aurora MySQL OLTP 데이터베이스의 데이터를 거의 실시간으로 분석하고 싶어 합니다. Aurora에서 무거운 쿼리를 돌리면 애플리케이션이 느려지고, 회사는 ETL 파이프라인을 만들거나 유지하고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run a nightly AWS Glue job that copies the tables into Amazon Redshift.",
          "ko": "매일 밤 테이블을 Amazon Redshift로 복사하는 AWS Glue 작업을 실행한다."
        },
        {
          "k": "B",
          "en": "Add an Aurora Replica, and let the analysts query it.",
          "ko": "Aurora 복제본을 추가하고, 분석가가 그곳을 쿼리하게 한다."
        },
        {
          "k": "C",
          "en": "Create an Aurora zero-ETL integration with Amazon Redshift.",
          "ko": "Amazon Redshift와 Aurora 제로 ETL 통합을 만든다."
        },
        {
          "k": "D",
          "en": "Use AWS DMS with CDC to replicate the data into Amazon S3, and query it with Athena.",
          "ko": "CDC를 쓰는 AWS DMS로 데이터를 Amazon S3에 복제하고, Athena로 쿼리한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **Aurora zero-ETL integration** replicates data into **Amazon Redshift** within seconds without pipelines to build or maintain, so analysts can run heavy queries in Redshift without affecting Aurora.",
        "ko": "**Aurora 제로 ETL 통합**은 만들거나 유지할 파이프라인 없이 몇 초 안에 데이터를 **Amazon Redshift**로 복제하므로, 분석가는 Aurora에 영향 없이 Redshift에서 무거운 쿼리를 실행할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A nightly job is not near real time and is an ETL pipeline to maintain.",
          "ko": "야간 작업은 거의 실시간이 아니고, 유지해야 할 ETL 파이프라인입니다."
        },
        "B": {
          "en": "A replica isolates the load, but a row-based OLTP engine is slow for large analytical queries.",
          "ko": "복제본은 부하를 분리하지만, 행 기반 OLTP 엔진은 대규모 분석 쿼리에 느립니다."
        },
        "D": {
          "en": "DMS tasks and S3 data layouts are a pipeline the company must build and maintain.",
          "ko": "DMS 작업과 S3 데이터 구조는 회사가 만들고 유지해야 하는 파이프라인입니다."
        }
      }
    },
    {
      "id": "real7-v2-8",
      "number": 8,
      "domain": "cost",
      "tags": [
        "Choose two",
        "Static Website",
        "Amazon S3",
        "Amazon CloudFront"
      ],
      "question": {
        "en": "A marketing website made of static HTML, CSS, JavaScript, and images runs on two EC2 instances behind an ALB. Traffic is global, and the company wants to cut hosting costs while improving load times.\nWhich combination of steps will meet these requirements? (Choose two.)",
        "ko": "정적 HTML, CSS, JavaScript, 이미지로 된 마케팅 웹사이트가 ALB 뒤 EC2 인스턴스 두 대에서 실행됩니다. 트래픽은 전 세계에서 오고, 회사는 로딩 시간을 개선하면서 호스팅 비용을 줄이려 합니다.\n이 요구 사항을 충족하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Move the site files to an Amazon S3 bucket.",
          "ko": "사이트 파일을 Amazon S3 버킷으로 옮긴다."
        },
        {
          "k": "B",
          "en": "Serve the bucket through Amazon CloudFront with origin access control.",
          "ko": "원본 액세스 제어를 쓰는 Amazon CloudFront로 버킷을 제공한다."
        },
        {
          "k": "C",
          "en": "Purchase Reserved Instances for the two EC2 instances.",
          "ko": "EC2 인스턴스 두 대에 대해 예약 인스턴스를 구매한다."
        },
        {
          "k": "D",
          "en": "Replace the ALB with a Network Load Balancer.",
          "ko": "ALB를 Network Load Balancer로 바꾼다."
        },
        {
          "k": "E",
          "en": "Move the instances to a Region closer to most users.",
          "ko": "인스턴스를 대부분의 사용자와 가까운 리전으로 옮긴다."
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": {
        "en": "Static content needs no servers. **Amazon S3** stores it cheaply, and **CloudFront** with **OAC** caches it at edge locations worldwide, which lowers cost and improves load times.",
        "ko": "정적 콘텐츠에는 서버가 필요 없습니다. **Amazon S3**가 저렴하게 저장하고, **OAC**를 쓰는 **CloudFront**가 전 세계 엣지 로케이션에 캐시해 비용을 낮추고 로딩 시간을 개선합니다."
      },
      "why_wrong": {
        "C": {
          "en": "Reservations lower the instance price but keep paying for servers the site does not need.",
          "ko": "예약은 인스턴스 가격을 낮출 뿐 사이트에 필요 없는 서버 비용은 계속 냅니다."
        },
        "D": {
          "en": "Changing the load balancer does not remove the servers or help global users much.",
          "ko": "로드 밸런서를 바꿔도 서버가 없어지지 않고 전 세계 사용자에게 큰 도움이 되지 않습니다."
        },
        "E": {
          "en": "One Region still leaves users elsewhere far away and keeps the server cost.",
          "ko": "한 리전이면 다른 곳의 사용자는 여전히 멀고, 서버 비용도 그대로입니다."
        }
      }
    },
    {
      "id": "real7-v2-9",
      "number": 9,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "SSE-KMS",
        "Specific KMS Key"
      ],
      "question": {
        "en": "A bucket that holds HR documents must accept only uploads encrypted with one specific customer managed KMS key. Uploads that use SSE-S3, another KMS key, or no encryption header must be rejected.\nWhich solution will meet these requirements?",
        "ko": "인사 문서를 담는 버킷은 특정 고객 관리형 KMS 키 하나로 암호화된 업로드만 받아야 합니다. SSE-S3, 다른 KMS 키를 쓰거나 암호화 헤더가 없는 업로드는 거부되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Set default bucket encryption to SSE-KMS with the key.",
          "ko": "그 키로 버킷 기본 암호화를 SSE-KMS로 설정한다."
        },
        {
          "k": "B",
          "en": "Deny s3:PutObject when s3:x-amz-server-side-encryption is not aws:kms.",
          "ko": "s3:x-amz-server-side-encryption이 aws:kms가 아니면 s3:PutObject를 거부한다."
        },
        {
          "k": "C",
          "en": "Enable S3 Bucket Keys for the bucket.",
          "ko": "버킷에 S3 버킷 키를 켠다."
        },
        {
          "k": "D",
          "en": "Deny s3:PutObject when the KMS key ID condition key does not match the key ARN.",
          "ko": "KMS 키 ID 조건 키가 그 키 ARN과 다르면 s3:PutObject를 거부한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A bucket policy that denies **s3:PutObject** unless **s3:x-amz-server-side-encryption-aws-kms-key-id** equals the specific key ARN rejects uploads that use SSE-S3, another key, or no header.",
        "ko": "**s3:x-amz-server-side-encryption-aws-kms-key-id**가 특정 키 ARN이 아니면 **s3:PutObject**를 거부하는 버킷 정책은 SSE-S3, 다른 키, 헤더 없는 업로드를 거부합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Default encryption applies to uploads without a header but accepts uploads that request SSE-S3 or another key.",
          "ko": "기본 암호화는 헤더 없는 업로드에 적용될 뿐, SSE-S3나 다른 키를 요청하는 업로드는 받아들입니다."
        },
        "B": {
          "en": "This still allows uploads that use a different KMS key.",
          "ko": "다른 KMS 키를 쓰는 업로드는 여전히 허용됩니다."
        },
        "C": {
          "en": "Bucket Keys reduce KMS request costs and do not reject uploads.",
          "ko": "버킷 키는 KMS 요청 비용을 줄일 뿐 업로드를 거부하지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-10",
      "number": 10,
      "domain": "resilient",
      "tags": [
        "Amazon EventBridge Scheduler",
        "Scheduled Jobs",
        "Single Point of Failure"
      ],
      "question": {
        "en": "Dozens of scheduled jobs (invoking Lambda functions, starting Step Functions, and sending SQS messages) run from cron on a single EC2 instance. When the instance fails, no jobs run. The company wants a managed, highly available replacement without servers.\nWhich solution will meet these requirements?",
        "ko": "수십 개의 예약 작업(Lambda 함수 호출, Step Functions 시작, SQS 메시지 전송)이 EC2 인스턴스 하나의 cron에서 실행됩니다. 인스턴스가 장애 나면 작업이 하나도 실행되지 않습니다. 회사는 서버 없이 관리형 고가용성 대체 수단을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move cron to an Auto Scaling group with a minimum and maximum of one instance.",
          "ko": "최소·최대 1대인 Auto Scaling 그룹으로 cron을 옮긴다."
        },
        {
          "k": "B",
          "en": "Create schedules in Amazon EventBridge Scheduler that target each service directly.",
          "ko": "각 서비스를 직접 대상으로 하는 Amazon EventBridge Scheduler 일정을 만든다."
        },
        {
          "k": "C",
          "en": "Run cron on two EC2 instances in different AZs.",
          "ko": "서로 다른 AZ의 EC2 인스턴스 두 대에서 cron을 실행한다."
        },
        {
          "k": "D",
          "en": "Use AWS Batch scheduling policies for each job.",
          "ko": "작업마다 AWS Batch 스케줄링 정책을 쓴다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**EventBridge Scheduler** is a serverless, highly available scheduler that invokes Lambda, Step Functions, SQS, and many other targets directly, with retries and flexible time windows.",
        "ko": "**EventBridge Scheduler**는 서버리스 고가용성 스케줄러로, 재시도와 유연한 시간 창을 갖추고 Lambda, Step Functions, SQS 등 여러 대상을 직접 호출합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Jobs stop until a replacement instance boots, and there is still a server to manage.",
          "ko": "대체 인스턴스가 부팅될 때까지 작업이 멈추고, 여전히 관리할 서버가 있습니다."
        },
        "C": {
          "en": "Two crons run every job twice, and there are still servers to manage.",
          "ko": "cron 두 개면 작업이 두 번씩 실행되고, 여전히 관리할 서버가 있습니다."
        },
        "D": {
          "en": "Batch scheduling policies control fair-share ordering of jobs, not time-based schedules.",
          "ko": "Batch 스케줄링 정책은 작업의 공정 분배 순서를 정할 뿐 시간 기반 일정이 아닙니다."
        }
      }
    },
    {
      "id": "real7-v2-11",
      "number": 11,
      "domain": "performance",
      "tags": [
        "Amazon Personalize",
        "Recommendations",
        "Managed ML"
      ],
      "question": {
        "en": "An online bookstore wants a real-time, personalized \"Recommended for you\" list based on each user's browsing and purchase history. The team has no machine learning experience.\nWhich solution will meet these requirements with the LEAST development effort?",
        "ko": "온라인 서점은 사용자마다 탐색·구매 이력을 바탕으로 실시간 개인화 \"추천\" 목록을 원합니다. 팀에는 머신러닝 경험이 없습니다.\n가장 적은 개발 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Amazon Personalize with the interaction data.",
          "ko": "상호 작용 데이터로 Amazon Personalize를 쓴다."
        },
        {
          "k": "B",
          "en": "Train a recommendation model in Amazon SageMaker.",
          "ko": "Amazon SageMaker에서 추천 모델을 학습시킨다."
        },
        {
          "k": "C",
          "en": "Show the 10 bestselling books by querying the orders table.",
          "ko": "주문 테이블을 쿼리해 베스트셀러 10권을 보여 준다."
        },
        {
          "k": "D",
          "en": "Use Amazon Comprehend to analyze book descriptions.",
          "ko": "Amazon Comprehend로 책 설명을 분석한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Amazon Personalize** builds real-time recommendation models from user interaction data without ML expertise and serves them through an API.",
        "ko": "**Amazon Personalize**는 ML 전문성 없이 사용자 상호 작용 데이터로 실시간 추천 모델을 만들고 API로 제공합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Building and tuning a recommendation model requires the ML expertise the team lacks.",
          "ko": "추천 모델을 만들고 조정하려면 팀에 없는 ML 전문성이 필요합니다."
        },
        "C": {
          "en": "A bestseller list is the same for everyone, so it is not personalized.",
          "ko": "베스트셀러 목록은 모두에게 같아서 개인화가 아닙니다."
        },
        "D": {
          "en": "Comprehend extracts text insights but does not recommend items per user.",
          "ko": "Comprehend는 텍스트 인사이트를 뽑을 뿐 사용자별로 항목을 추천하지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-12",
      "number": 12,
      "domain": "resilient",
      "tags": [
        "Amazon EFS",
        "Mount Targets",
        "Multi-AZ Access"
      ],
      "question": {
        "en": "An Auto Scaling group spans three AZs and mounts an EFS Standard file system. During an AZ outage, the instances in the remaining AZs could not mount the file system. The file system has a mount target in only one AZ.\nWhich change will improve availability?",
        "ko": "Auto Scaling 그룹이 세 AZ에 걸쳐 있고 EFS Standard 파일 시스템을 마운트합니다. AZ 장애 중 남은 AZ의 인스턴스가 파일 시스템을 마운트하지 못했습니다. 파일 시스템에는 한 AZ에만 탑재 대상이 있습니다.\n가용성을 개선하는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change the file system to the EFS One Zone storage class.",
          "ko": "파일 시스템을 EFS One Zone 스토리지 클래스로 바꾼다."
        },
        {
          "k": "B",
          "en": "Enable EFS replication to another Region.",
          "ko": "다른 리전으로 EFS 복제를 켠다."
        },
        {
          "k": "C",
          "en": "Create a mount target in each AZ, and mount using the DNS name.",
          "ko": "AZ마다 탑재 대상을 만들고, DNS 이름으로 마운트한다."
        },
        {
          "k": "D",
          "en": "Switch the file system to Provisioned Throughput mode.",
          "ko": "파일 시스템을 프로비저닝된 처리량 모드로 바꾼다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "EFS Standard stores data across AZs, but instances reach it through **mount targets**. With a **mount target in each AZ** and the file system DNS name, each instance uses its local mount target and keeps working if another AZ fails.",
        "ko": "EFS Standard는 여러 AZ에 데이터를 저장하지만, 인스턴스는 **탑재 대상**을 통해 접근합니다. **AZ마다 탑재 대상**을 두고 파일 시스템 DNS 이름을 쓰면, 인스턴스마다 로컬 탑재 대상을 써서 다른 AZ가 장애 나도 계속 동작합니다."
      },
      "why_wrong": {
        "A": {
          "en": "One Zone puts the data in a single AZ, which lowers availability.",
          "ko": "One Zone은 데이터를 한 AZ에 두어 가용성이 낮아집니다."
        },
        "B": {
          "en": "Regional replication does not fix the missing mount targets in this Region.",
          "ko": "리전 복제는 이 리전에 없는 탑재 대상 문제를 해결하지 않습니다."
        },
        "D": {
          "en": "Throughput mode has nothing to do with AZ reachability.",
          "ko": "처리량 모드는 AZ 도달 가능성과 관계가 없습니다."
        }
      }
    },
    {
      "id": "real7-v2-13",
      "number": 13,
      "domain": "secure",
      "tags": [
        "AWS Verified Access",
        "Zero Trust",
        "VPN-less Access"
      ],
      "question": {
        "en": "A company wants employees to access internal web applications in a VPC without a VPN. Each request must be evaluated against the user's identity from the corporate IdP and the security posture of the device.\nWhich solution will meet these requirements?",
        "ko": "회사는 직원이 VPN 없이 VPC의 내부 웹 애플리케이션에 접근하기를 원합니다. 요청마다 회사 IdP의 사용자 신원과 기기 보안 상태를 기준으로 평가해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Expose the applications through a public ALB with Amazon Cognito authentication.",
          "ko": "Amazon Cognito 인증을 쓰는 퍼블릭 ALB로 애플리케이션을 노출한다."
        },
        {
          "k": "B",
          "en": "Deploy AWS Client VPN with certificate-based authentication.",
          "ko": "인증서 기반 인증으로 AWS Client VPN을 배포한다."
        },
        {
          "k": "C",
          "en": "Restrict the applications with a security group that allows the office IP range.",
          "ko": "사무실 IP 범위를 허용하는 보안 그룹으로 애플리케이션을 제한한다."
        },
        {
          "k": "D",
          "en": "Use AWS Verified Access with identity and device trust providers.",
          "ko": "신원·기기 신뢰 공급자를 쓰는 AWS Verified Access를 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**AWS Verified Access** provides VPN-less access to internal applications and evaluates every request against policies that use **identity** and **device posture** from trust providers.",
        "ko": "**AWS Verified Access**는 VPN 없이 내부 애플리케이션 접근을 제공하고, 신뢰 공급자의 **신원**과 **기기 상태**를 쓰는 정책으로 요청마다 평가합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Cognito checks identity but not device posture, and the applications become public.",
          "ko": "Cognito는 신원만 확인할 뿐 기기 상태는 보지 않고, 애플리케이션이 공개됩니다."
        },
        "B": {
          "en": "This is still a VPN, which the company wants to avoid.",
          "ko": "여전히 VPN이라 회사가 피하려는 방식입니다."
        },
        "C": {
          "en": "IP allow lists check location, not identity or device posture.",
          "ko": "IP 허용 목록은 위치만 확인할 뿐 신원이나 기기 상태는 보지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-14",
      "number": 14,
      "domain": "performance",
      "tags": [
        "Amazon Lex",
        "Conversational Interface",
        "Chatbot"
      ],
      "question": {
        "en": "A bank wants a chatbot on its website and phone line that understands customer intents such as \"check my balance\" and \"report a lost card,\" calls Lambda functions to complete them, and supports both text and voice.\nWhich solution will meet these requirements?",
        "ko": "은행은 웹사이트와 전화 회선에 \"잔액 확인\", \"분실 카드 신고\" 같은 고객 의도를 이해하고, Lambda 함수를 호출해 처리하며, 텍스트와 음성을 모두 지원하는 챗봇을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Amazon Polly to convert the responses to speech.",
          "ko": "Amazon Polly로 응답을 음성으로 바꾼다."
        },
        {
          "k": "B",
          "en": "Use Amazon Lex with intents fulfilled by Lambda functions.",
          "ko": "Lambda 함수로 처리되는 의도를 갖춘 Amazon Lex를 쓴다."
        },
        {
          "k": "C",
          "en": "Use Amazon Comprehend to detect the intent of each message.",
          "ko": "Amazon Comprehend로 메시지마다 의도를 탐지한다."
        },
        {
          "k": "D",
          "en": "Use Amazon Kendra to answer customer questions from documents.",
          "ko": "Amazon Kendra로 문서에서 고객 질문에 답한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Amazon Lex** builds conversational bots with **intents** and **slots**, supports text and voice, and calls **Lambda** functions to fulfill requests. It also integrates with Amazon Connect for phone lines.",
        "ko": "**Amazon Lex**는 **의도**와 **슬롯**으로 대화형 봇을 만들고, 텍스트와 음성을 지원하며, **Lambda** 함수를 호출해 요청을 처리합니다. 전화 회선용 Amazon Connect와도 통합됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Polly only converts text to speech; it does not understand intents.",
          "ko": "Polly는 텍스트를 음성으로 바꿀 뿐 의도를 이해하지 않습니다."
        },
        "C": {
          "en": "Comprehend analyzes text but does not manage conversations or fulfillment.",
          "ko": "Comprehend는 텍스트를 분석할 뿐 대화나 처리를 관리하지 않습니다."
        },
        "D": {
          "en": "Kendra searches documents; it does not run actions like reporting a lost card.",
          "ko": "Kendra는 문서를 검색할 뿐 분실 카드 신고 같은 작업을 실행하지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-15",
      "number": 15,
      "domain": "cost",
      "tags": [
        "Amazon EBS",
        "io1 to gp3",
        "Overprovisioned Storage"
      ],
      "question": {
        "en": "A database runs on a 1 TB io1 volume provisioned with 3,000 IOPS. Monitoring shows peaks of 2,500 IOPS and 120 MB/s. The database does not need io1's durability or Multi-Attach.\nWhich change will reduce costs the MOST without hurting performance?",
        "ko": "데이터베이스가 3,000 IOPS로 프로비저닝된 1TB io1 볼륨에서 실행됩니다. 모니터링 결과 피크는 2,500 IOPS와 120MB/s입니다. 데이터베이스는 io1의 내구성이나 Multi-Attach가 필요 없습니다.\n성능을 해치지 않으면서 비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change the volume to io2 with 3,000 IOPS.",
          "ko": "볼륨을 3,000 IOPS의 io2로 바꾼다."
        },
        {
          "k": "B",
          "en": "Change the volume to st1 with the same size.",
          "ko": "볼륨을 같은 크기의 st1로 바꾼다."
        },
        {
          "k": "C",
          "en": "Change the volume to gp3 at baseline.",
          "ko": "볼륨을 기본 성능의 gp3로 바꾼다."
        },
        {
          "k": "D",
          "en": "Change the volume to gp2 with the same size.",
          "ko": "볼륨을 같은 크기의 gp2로 바꾼다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**gp3** includes a baseline of **3,000 IOPS and 125 MB/s** at no extra charge and costs much less per GB than io1, which covers the observed peaks.",
        "ko": "**gp3**는 추가 요금 없이 **3,000 IOPS와 125MB/s** 기본 성능을 포함하고 GB당 io1보다 훨씬 싸서, 관측된 피크를 감당합니다."
      },
      "why_wrong": {
        "A": {
          "en": "io2 is still a Provisioned IOPS volume with a higher price than gp3.",
          "ko": "io2도 여전히 gp3보다 비싼 프로비저닝 IOPS 볼륨입니다."
        },
        "B": {
          "en": "st1 is an HDD for sequential throughput and cannot deliver 2,500 random IOPS for a database.",
          "ko": "st1은 순차 처리량용 HDD라 데이터베이스의 무작위 2,500 IOPS를 낼 수 없습니다."
        },
        "D": {
          "en": "gp2 at 1 TB gives 3,000 IOPS but costs more per GB than gp3.",
          "ko": "1TB gp2는 3,000 IOPS를 주지만 GB당 gp3보다 비쌉니다."
        }
      }
    },
    {
      "id": "real7-v2-16",
      "number": 16,
      "domain": "secure",
      "tags": [
        "Route 53 Resolver Query Logging",
        "DNS Visibility",
        "Incident Investigation"
      ],
      "question": {
        "en": "During an investigation, the security team needs to know which domain names EC2 instances in several VPCs looked up over the past month, including queries for internal private hosted zones. The data must be collected centrally from now on.\nWhich solution will meet these requirements?",
        "ko": "조사 중 보안팀은 지난 한 달간 여러 VPC의 EC2 인스턴스가 내부 프라이빗 호스팅 영역 쿼리를 포함해 어떤 도메인 이름을 조회했는지 알아야 합니다. 앞으로 데이터를 중앙에서 수집해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure Route 53 Resolver query logging for all VPCs to a central S3 bucket.",
          "ko": "모든 VPC에 대해 중앙 S3 버킷으로 Route 53 Resolver 쿼리 로깅을 구성한다."
        },
        {
          "k": "B",
          "en": "Enable VPC Flow Logs for every VPC, and send them to a central S3 bucket.",
          "ko": "모든 VPC에 VPC 흐름 로그를 켜고, 중앙 S3 버킷으로 보낸다."
        },
        {
          "k": "C",
          "en": "Enable query logging on the company's public hosted zones.",
          "ko": "회사의 퍼블릭 호스팅 영역에 쿼리 로깅을 켠다."
        },
        {
          "k": "D",
          "en": "Enable CloudTrail data events for Route 53 in every account.",
          "ko": "모든 계정에서 Route 53에 대한 CloudTrail 데이터 이벤트를 켠다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Resolver query logging** records DNS queries made from VPCs, including private hosted zone lookups, and can send them to CloudWatch Logs, S3, or Firehose. It can be shared across VPCs and accounts.",
        "ko": "**Resolver 쿼리 로깅**은 프라이빗 호스팅 영역 조회를 포함해 VPC에서 나온 DNS 쿼리를 기록하고, CloudWatch Logs, S3, Firehose로 보낼 수 있습니다. VPC와 계정 간에 공유할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Flow logs record IP traffic, not domain names that were queried.",
          "ko": "흐름 로그는 IP 트래픽을 기록할 뿐 조회한 도메인 이름은 기록하지 않습니다."
        },
        "C": {
          "en": "Public zone logging records queries from internet resolvers, not VPC lookups or private zones.",
          "ko": "퍼블릭 영역 로깅은 인터넷 리졸버의 쿼리를 기록할 뿐 VPC 조회나 프라이빗 영역은 기록하지 않습니다."
        },
        "D": {
          "en": "CloudTrail records Route 53 API calls, not DNS queries.",
          "ko": "CloudTrail은 Route 53 API 호출을 기록할 뿐 DNS 쿼리는 기록하지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-17",
      "number": 17,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Amazon EFS",
        "Encryption at Rest",
        "Encryption in Transit"
      ],
      "question": {
        "en": "An existing Amazon EFS file system was created without encryption. A new policy requires encryption at rest and encryption in transit for all client connections. The data must be preserved.\nWhich combination of actions will meet these requirements? (Choose two.)",
        "ko": "기존 Amazon EFS 파일 시스템은 암호화 없이 생성되었습니다. 새 정책은 저장 데이터 암호화와 모든 클라이언트 연결의 전송 중 암호화를 요구합니다. 데이터는 보존되어야 합니다.\n이 요구 사항을 충족하는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable encryption at rest on the existing file system in the console.",
          "ko": "콘솔에서 기존 파일 시스템의 저장 데이터 암호화를 켠다."
        },
        {
          "k": "B",
          "en": "Create a new encrypted file system, and copy the data with AWS DataSync.",
          "ko": "암호화된 새 파일 시스템을 만들고, AWS DataSync로 데이터를 복사한다."
        },
        {
          "k": "C",
          "en": "Mount with TLS, and require aws:SecureTransport in the file system policy.",
          "ko": "TLS로 마운트하고, 파일 시스템 정책에서 aws:SecureTransport를 요구한다."
        },
        {
          "k": "D",
          "en": "Encrypt the EBS root volumes of all client instances with KMS.",
          "ko": "모든 클라이언트 인스턴스의 EBS 루트 볼륨을 KMS로 암호화한다."
        },
        {
          "k": "E",
          "en": "Allow only NFS port 2049 in the mount target security group.",
          "ko": "탑재 대상 보안 그룹에서 NFS 포트 2049만 허용한다."
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": {
        "en": "EFS encryption at rest can be set only when a file system is created, so the data must move to a **new encrypted file system**. **TLS** through the mount helper, enforced by **aws:SecureTransport** in the file system policy, covers data in transit.",
        "ko": "EFS 저장 데이터 암호화는 파일 시스템을 만들 때만 설정할 수 있어, 데이터를 **암호화된 새 파일 시스템**으로 옮겨야 합니다. 탑재 도우미를 통한 **TLS**를 파일 시스템 정책의 **aws:SecureTransport**로 강제하면 전송 중 데이터를 보호합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Encryption at rest cannot be enabled on an existing EFS file system.",
          "ko": "기존 EFS 파일 시스템에는 저장 데이터 암호화를 켤 수 없습니다."
        },
        "D": {
          "en": "Client volumes are separate from the EFS file system.",
          "ko": "클라이언트 볼륨은 EFS 파일 시스템과 별개입니다."
        },
        "E": {
          "en": "Port 2049 is the NFS port; it does not add encryption.",
          "ko": "2049 포트는 NFS 포트일 뿐 암호화를 더하지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-18",
      "number": 18,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "EC2 Spot",
        "Capacity Rebalancing",
        "Instance Diversification"
      ],
      "question": {
        "en": "A stateless web tier runs mostly on Spot Instances in an Auto Scaling group that uses a single instance type. Spot interruptions often remove many instances at once, and capacity is slow to recover.\nWhich combination of changes will improve availability? (Choose two.)",
        "ko": "상태 비저장 웹 계층이 단일 인스턴스 유형을 쓰는 Auto Scaling 그룹에서 주로 스팟 인스턴스로 실행됩니다. 스팟 중단 때 인스턴스 여러 대가 한꺼번에 사라지는 일이 잦고, 용량 회복이 느립니다.\n가용성을 개선하는 변경 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Use several instance types with a price-capacity-optimized allocation strategy.",
          "ko": "price-capacity-optimized 할당 전략으로 인스턴스 유형 여러 개를 쓴다."
        },
        {
          "k": "B",
          "en": "Use the lowest-price allocation strategy with a single Spot pool.",
          "ko": "스팟 풀 하나로 lowest-price 할당 전략을 쓴다."
        },
        {
          "k": "C",
          "en": "Increase the health check grace period to 10 minutes.",
          "ko": "상태 확인 유예 기간을 10분으로 늘린다."
        },
        {
          "k": "D",
          "en": "Move the group to a single AZ with the most Spot capacity.",
          "ko": "스팟 용량이 가장 많은 단일 AZ로 그룹을 옮긴다."
        },
        {
          "k": "E",
          "en": "Turn on Capacity Rebalancing for the group.",
          "ko": "그룹에 Capacity Rebalancing을 켠다."
        }
      ],
      "answer": [
        "A",
        "E"
      ],
      "explanation": {
        "en": "Diversifying across **many instance types** with **price-capacity-optimized** allocation lowers the chance of mass interruption, and **Capacity Rebalancing** launches replacements when a rebalance recommendation arrives, before the interruption.",
        "ko": "**여러 인스턴스 유형**과 **price-capacity-optimized** 할당으로 분산하면 대량 중단 가능성이 줄고, **Capacity Rebalancing**은 재조정 권고가 오면 중단 전에 대체 인스턴스를 띄웁니다."
      },
      "why_wrong": {
        "B": {
          "en": "One pool is the reason many instances are interrupted at once.",
          "ko": "풀 하나가 바로 인스턴스 여러 대가 한꺼번에 중단되는 이유입니다."
        },
        "C": {
          "en": "The grace period delays health checks but does not reduce interruptions.",
          "ko": "유예 기간은 상태 확인을 늦출 뿐 중단을 줄이지 않습니다."
        },
        "D": {
          "en": "A single AZ reduces both Spot pools and fault tolerance.",
          "ko": "단일 AZ는 스팟 풀과 내결함성을 모두 줄입니다."
        }
      }
    },
    {
      "id": "real7-v2-19",
      "number": 19,
      "domain": "resilient",
      "tags": [
        "AWS Backup",
        "Restore Testing",
        "Recovery Validation"
      ],
      "question": {
        "en": "An auditor asks the company to prove that its RDS database and EBS volume backups can actually be restored and to report how long restores take. The company wants this checked regularly without writing scripts.\nWhich solution will meet these requirements?",
        "ko": "감사인은 회사에 RDS 데이터베이스와 EBS 볼륨 백업이 실제로 복원되는지 증명하고 복원에 걸리는 시간을 보고하라고 요구합니다. 회사는 스크립트 작성 없이 이를 정기적으로 확인하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable AWS Backup Vault Lock in compliance mode.",
          "ko": "규정 준수 모드로 AWS Backup Vault Lock을 켠다."
        },
        {
          "k": "B",
          "en": "Create an AWS Backup Audit Manager report on backup job success.",
          "ko": "백업 작업 성공에 대한 AWS Backup Audit Manager 보고서를 만든다."
        },
        {
          "k": "C",
          "en": "Copy every backup to a second Region.",
          "ko": "모든 백업을 두 번째 리전으로 복사한다."
        },
        {
          "k": "D",
          "en": "Create an AWS Backup restore testing plan.",
          "ko": "AWS Backup 복원 테스트 계획을 만든다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**AWS Backup restore testing** periodically restores selected recovery points, records whether the restore succeeded and how long it took, and then deletes the restored resources.",
        "ko": "**AWS Backup 복원 테스트**는 선택한 복구 지점을 주기적으로 복원하고, 복원 성공 여부와 걸린 시간을 기록한 뒤 복원된 리소스를 삭제합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Vault Lock prevents deletion of backups; it does not test restores.",
          "ko": "Vault Lock은 백업 삭제를 막을 뿐 복원을 테스트하지 않습니다."
        },
        "B": {
          "en": "Successful backup jobs do not prove that a restore works or how long it takes.",
          "ko": "백업 작업 성공은 복원이 되는지나 얼마나 걸리는지를 증명하지 않습니다."
        },
        "C": {
          "en": "Copies add protection but do not test restores.",
          "ko": "사본은 보호를 늘릴 뿐 복원을 테스트하지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-20",
      "number": 20,
      "domain": "performance",
      "tags": [
        "Amazon SageMaker",
        "Asynchronous Inference",
        "Large Payloads"
      ],
      "question": {
        "en": "A medical imaging model takes up to 10 minutes per request and processes input files of about 500 MB. Requests arrive sporadically, and the company wants to scale to zero instances when the queue is empty.\nWhich SageMaker inference option will meet these requirements?",
        "ko": "의료 영상 모델은 요청마다 최대 10분이 걸리고 약 500MB의 입력 파일을 처리합니다. 요청은 드문드문 들어오며, 회사는 대기열이 비면 인스턴스를 0대로 줄이려 합니다.\n어떤 SageMaker 추론 옵션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Asynchronous inference",
          "ko": "비동기 추론"
        },
        {
          "k": "B",
          "en": "Real-time inference with auto scaling",
          "ko": "자동 확장을 쓰는 실시간 추론"
        },
        {
          "k": "C",
          "en": "Serverless inference with max concurrency",
          "ko": "최대 동시성을 설정한 서버리스 추론"
        },
        {
          "k": "D",
          "en": "Batch transform",
          "ko": "배치 변환"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**SageMaker asynchronous inference** queues requests, supports payloads up to 1 GB and processing up to 1 hour, and can **scale to zero** when there are no requests.",
        "ko": "**SageMaker 비동기 추론**은 요청을 대기열에 넣고, 최대 1GB 페이로드와 최대 1시간 처리를 지원하며, 요청이 없으면 **0대로 축소**할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Real-time endpoints have small payload and short timeout limits and keep instances running.",
          "ko": "실시간 엔드포인트는 페이로드와 제한 시간이 짧고, 인스턴스가 계속 실행됩니다."
        },
        "C": {
          "en": "Serverless inference has small payload limits and a short maximum duration.",
          "ko": "서버리스 추론은 페이로드 한도가 작고 최대 실행 시간이 짧습니다."
        },
        "D": {
          "en": "Batch transform processes whole datasets as jobs, not individual requests as they arrive.",
          "ko": "배치 변환은 데이터 세트 전체를 작업으로 처리할 뿐, 들어오는 요청을 하나씩 처리하지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-21",
      "number": 21,
      "domain": "cost",
      "tags": [
        "Amazon Route 53",
        "Alias Records",
        "Query Charges"
      ],
      "question": {
        "en": "A busy website receives billions of DNS queries each month for www.example.com, and the record is a CNAME that points to an Application Load Balancer. The company wants to reduce Route 53 query charges.\nWhich solution will meet these requirements?",
        "ko": "트래픽이 많은 웹사이트가 www.example.com에 대해 매월 수십억 건의 DNS 쿼리를 받으며, 이 레코드는 Application Load Balancer를 가리키는 CNAME입니다. 회사는 Route 53 쿼리 요금을 줄이려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Lower the TTL of the CNAME record to 10 seconds for faster updates.",
          "ko": "더 빠른 갱신을 위해 CNAME 레코드의 TTL을 10초로 낮춘다."
        },
        {
          "k": "B",
          "en": "Replace the CNAME with a Route 53 alias A record that points to the ALB.",
          "ko": "CNAME을 ALB를 가리키는 Route 53 별칭 A 레코드로 바꾼다."
        },
        {
          "k": "C",
          "en": "Add a Route 53 health check to the CNAME record.",
          "ko": "CNAME 레코드에 Route 53 상태 확인을 추가한다."
        },
        {
          "k": "D",
          "en": "Change the record to a weighted record with one value.",
          "ko": "레코드를 값이 하나인 가중치 기반 레코드로 바꾼다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Route 53 does not charge for queries to **alias records** that point to AWS resources such as an ALB. An alias A record also returns the ALB's IP addresses directly.",
        "ko": "Route 53은 ALB 같은 AWS 리소스를 가리키는 **별칭 레코드** 쿼리에 요금을 받지 않습니다. 별칭 A 레코드는 ALB의 IP 주소도 바로 돌려줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "A lower TTL makes resolvers query more often, which increases charges.",
          "ko": "TTL을 낮추면 리졸버가 더 자주 쿼리해 요금이 늘어납니다."
        },
        "C": {
          "en": "Health checks add charges and do not lower query prices.",
          "ko": "상태 확인은 요금을 더할 뿐 쿼리 가격을 낮추지 않습니다."
        },
        "D": {
          "en": "Routing policy does not change query charges for a non-alias record.",
          "ko": "라우팅 정책은 별칭이 아닌 레코드의 쿼리 요금을 바꾸지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-22",
      "number": 22,
      "domain": "secure",
      "tags": [
        "AWS Organizations",
        "SCP",
        "aws:RequestTag"
      ],
      "question": {
        "en": "The finance team requires that every new EC2 instance and EBS volume in the organization has a CostCenter tag at the moment it is created. Resources created without the tag must be blocked, in all accounts.\nWhich solution will meet these requirements?",
        "ko": "재무팀은 조직의 모든 새 EC2 인스턴스와 EBS 볼륨이 생성 시점에 CostCenter 태그를 갖기를 요구합니다. 태그 없이 생성되는 리소스는 모든 계정에서 차단되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an AWS Config rule that finds untagged resources and tags them.",
          "ko": "태그 없는 리소스를 찾아 태그를 붙이는 AWS Config 규칙을 만든다."
        },
        {
          "k": "B",
          "en": "Create a tag policy that defines CostCenter as a required tag key.",
          "ko": "CostCenter를 필수 태그 키로 정의하는 태그 정책을 만든다."
        },
        {
          "k": "C",
          "en": "Use an SCP that denies creation when aws:RequestTag/CostCenter is null.",
          "ko": "aws:RequestTag/CostCenter가 null이면 생성을 거부하는 SCP를 쓴다."
        },
        {
          "k": "D",
          "en": "Activate CostCenter as a cost allocation tag in the Billing console for all accounts.",
          "ko": "모든 계정의 결제 콘솔에서 CostCenter를 비용 할당 태그로 활성화한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **SCP** that denies ec2:RunInstances and ec2:CreateVolume when **aws:RequestTag/CostCenter** is **Null** blocks creation without the tag in every account.",
        "ko": "**aws:RequestTag/CostCenter**가 **Null**이면 ec2:RunInstances와 ec2:CreateVolume을 거부하는 **SCP**는 모든 계정에서 태그 없는 생성을 막습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Config acts after the resource is created and cannot block creation.",
          "ko": "Config는 리소스가 생성된 뒤에 동작해 생성을 막지 못합니다."
        },
        "B": {
          "en": "Tag policies standardize values, but they do not require that a tag exists.",
          "ko": "태그 정책은 값을 표준화할 뿐 태그가 반드시 있어야 하게 하지는 않습니다."
        },
        "D": {
          "en": "Activating a cost allocation tag only shows it in billing reports.",
          "ko": "비용 할당 태그를 켜면 결제 보고서에 보일 뿐입니다."
        }
      }
    },
    {
      "id": "real7-v2-23",
      "number": 23,
      "domain": "performance",
      "tags": [
        "Amazon API Gateway",
        "Payload Limits",
        "Direct Upload to S3"
      ],
      "question": {
        "en": "Users upload video files of up to 2 GB through an API Gateway REST API that proxies to a Lambda function, which writes them to S3. Large uploads fail because of payload and timeout limits.\nWhich solution will meet these requirements?",
        "ko": "사용자가 Lambda 함수로 프록시하는 API Gateway REST API를 통해 최대 2GB 동영상 파일을 올리고, 함수가 이를 S3에 씁니다. 큰 업로드는 페이로드와 제한 시간 한도 때문에 실패합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the Lambda function's memory and timeout to the maximum.",
          "ko": "Lambda 함수의 메모리와 제한 시간을 최대로 늘린다."
        },
        {
          "k": "B",
          "en": "Enable payload compression on the REST API.",
          "ko": "REST API에서 페이로드 압축을 켠다."
        },
        {
          "k": "C",
          "en": "Change the REST API to an HTTP API.",
          "ko": "REST API를 HTTP API로 바꾼다."
        },
        {
          "k": "D",
          "en": "Have the API return a presigned URL, and upload directly to S3.",
          "ko": "API가 미리 서명된 URL을 돌려주고, S3로 직접 업로드한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "API Gateway has a **10 MB payload** limit. Returning an **S3 presigned URL** (with multipart upload for large files) lets clients upload directly to S3 without passing data through API Gateway or Lambda.",
        "ko": "API Gateway에는 **10MB 페이로드** 한도가 있습니다. **S3 미리 서명된 URL**(큰 파일은 멀티파트 업로드)을 돌려주면 클라이언트가 API Gateway나 Lambda를 거치지 않고 S3로 직접 올립니다."
      },
      "why_wrong": {
        "A": {
          "en": "The API Gateway payload limit still applies before Lambda runs.",
          "ko": "Lambda가 실행되기 전에 API Gateway 페이로드 한도가 여전히 적용됩니다."
        },
        "B": {
          "en": "Videos are already compressed and stay far above 10 MB.",
          "ko": "동영상은 이미 압축되어 있어 여전히 10MB를 훨씬 넘습니다."
        },
        "C": {
          "en": "HTTP APIs also have a 10 MB payload limit.",
          "ko": "HTTP API도 10MB 페이로드 한도가 있습니다."
        }
      }
    },
    {
      "id": "real7-v2-24",
      "number": 24,
      "domain": "secure",
      "tags": [
        "AWS CloudTrail Lake",
        "SQL Queries",
        "Audit Investigation"
      ],
      "question": {
        "en": "Auditors often ask questions such as \"Who deleted a security group in any account in the last 9 months?\" Today, engineers download CloudTrail logs from S3 and search them manually. The company wants to answer with SQL queries without building a data pipeline.\nWhich solution will meet these requirements?",
        "ko": "감사인은 \"지난 9개월 동안 어느 계정에서든 보안 그룹을 삭제한 사용자는 누구인가?\" 같은 질문을 자주 합니다. 지금은 엔지니어가 S3에서 CloudTrail 로그를 내려받아 수동으로 검색합니다. 회사는 데이터 파이프라인을 만들지 않고 SQL 쿼리로 답하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an organization event data store in AWS CloudTrail Lake.",
          "ko": "AWS CloudTrail Lake에 조직 이벤트 데이터 저장소를 만든다."
        },
        {
          "k": "B",
          "en": "Use the CloudTrail Event history page in each account.",
          "ko": "계정마다 CloudTrail 이벤트 기록 페이지를 쓴다."
        },
        {
          "k": "C",
          "en": "Send CloudTrail logs to CloudWatch Logs, and create metric filters.",
          "ko": "CloudTrail 로그를 CloudWatch Logs로 보내고, 지표 필터를 만든다."
        },
        {
          "k": "D",
          "en": "Enable AWS Config advanced queries for all accounts.",
          "ko": "모든 계정에 AWS Config 고급 쿼리를 켠다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**CloudTrail Lake** stores events from all accounts in an **event data store** for years and supports **SQL queries** directly, with no pipeline to build.",
        "ko": "**CloudTrail Lake**는 모든 계정의 이벤트를 **이벤트 데이터 저장소**에 수년간 저장하고, 만들 파이프라인 없이 **SQL 쿼리**를 바로 지원합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Event history covers only 90 days in one account and Region.",
          "ko": "이벤트 기록은 한 계정·리전의 90일만 다룹니다."
        },
        "C": {
          "en": "Metric filters count matches but do not answer ad hoc SQL questions.",
          "ko": "지표 필터는 일치 건수를 셀 뿐 즉석 SQL 질문에 답하지 않습니다."
        },
        "D": {
          "en": "Config queries show current resource configurations, not who made API calls.",
          "ko": "Config 쿼리는 현재 리소스 구성을 보여 줄 뿐 누가 API를 호출했는지는 보여 주지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-25",
      "number": 25,
      "domain": "cost",
      "tags": [
        "Aurora Serverless v2",
        "Auto-Pause",
        "Idle Databases"
      ],
      "question": {
        "en": "A company has 30 small development Aurora PostgreSQL databases that sit idle for most of the day and all night. Each runs on a provisioned db.r6g.large instance. Developers accept a short delay when they reconnect after idle time.\nWhich solution will reduce costs the MOST?",
        "ko": "회사에는 하루 대부분과 밤새 놀고 있는 작은 개발용 Aurora PostgreSQL 데이터베이스가 30개 있습니다. 각각 프로비저닝된 db.r6g.large 인스턴스에서 실행됩니다. 개발자는 유휴 시간 뒤 다시 연결할 때 잠깐 지연되는 것을 받아들입니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Purchase Reserved Instances for the 30 instances.",
          "ko": "인스턴스 30대에 대해 예약 인스턴스를 구매한다."
        },
        {
          "k": "B",
          "en": "Change the instances to db.t4g.medium.",
          "ko": "인스턴스를 db.t4g.medium으로 바꾼다."
        },
        {
          "k": "C",
          "en": "Combine all 30 databases on one large provisioned instance.",
          "ko": "데이터베이스 30개를 큰 프로비저닝 인스턴스 하나로 합친다."
        },
        {
          "k": "D",
          "en": "Move to Aurora Serverless v2 with a minimum of 0 ACUs.",
          "ko": "최소 0 ACU의 Aurora Serverless v2로 옮긴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Aurora Serverless v2** scales capacity with demand, and with a **minimum of 0 ACUs** it **automatically pauses** when idle, so idle hours incur only storage charges.",
        "ko": "**Aurora Serverless v2**는 수요에 맞춰 용량을 조정하고, **최소 0 ACU**로 설정하면 유휴 시 **자동 일시 중지**되어 유휴 시간에는 스토리지 요금만 냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Reservations discount instances that still run idle 24 hours a day.",
          "ko": "예약은 하루 24시간 놀고 있는 인스턴스를 할인할 뿐입니다."
        },
        "B": {
          "en": "Smaller instances cost less but still bill every idle hour.",
          "ko": "작은 인스턴스는 싸지만 여전히 유휴 시간마다 과금됩니다."
        },
        "C": {
          "en": "One shared instance mixes teams' environments and still runs all night.",
          "ko": "공유 인스턴스 하나는 팀 환경을 섞고, 여전히 밤새 실행됩니다."
        }
      }
    },
    {
      "id": "real7-v2-26",
      "number": 26,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "AWS Lambda",
        "Amazon Kinesis Data Streams",
        "Poison Records"
      ],
      "question": {
        "en": "A Lambda function consumes a Kinesis data stream. A single malformed record causes the function to fail, and the shard is blocked for days while Lambda retries the same batch. Other records must keep flowing, and failed records must be kept for analysis.\nWhich combination of settings will meet these requirements? (Choose two.)",
        "ko": "Lambda 함수가 Kinesis 데이터 스트림을 소비합니다. 잘못된 레코드 하나 때문에 함수가 실패하고, Lambda가 같은 배치를 재시도하는 동안 샤드가 며칠간 막힙니다. 다른 레코드는 계속 흘러야 하고, 실패한 레코드는 분석을 위해 보관해야 합니다.\n이 요구 사항을 충족하는 설정 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the stream's retention period to 365 days.",
          "ko": "스트림의 보존 기간을 365일로 늘린다."
        },
        {
          "k": "B",
          "en": "Enable bisect batch on error, and limit retry attempts.",
          "ko": "오류 시 배치 분할을 켜고, 재시도 횟수를 제한한다."
        },
        {
          "k": "C",
          "en": "Add an on-failure destination for discarded records.",
          "ko": "버려진 레코드용 실패 시 대상을 추가한다."
        },
        {
          "k": "D",
          "en": "Increase the number of shards in the stream to spread the records.",
          "ko": "레코드를 분산하도록 스트림의 샤드 수를 늘린다."
        },
        {
          "k": "E",
          "en": "Increase the batch size to 10,000 records.",
          "ko": "배치 크기를 레코드 10,000개로 늘린다."
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": {
        "en": "**Bisect batch on function error** splits failing batches to isolate the bad record, and **maximum retry attempts** stop endless retries. An **on-failure destination** receives details of discarded records for later analysis.",
        "ko": "**함수 오류 시 배치 분할**은 실패한 배치를 나눠 잘못된 레코드를 골라내고, **최대 재시도 횟수**는 끝없는 재시도를 멈춥니다. **실패 시 대상**은 버려진 레코드 정보를 받아 나중에 분석할 수 있게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Longer retention keeps the shard blocked for even longer.",
          "ko": "보존 기간을 늘리면 샤드가 더 오래 막혀 있을 뿐입니다."
        },
        "D": {
          "en": "The bad record still blocks its shard, no matter how many shards exist.",
          "ko": "샤드가 몇 개든 잘못된 레코드는 여전히 자기 샤드를 막습니다."
        },
        "E": {
          "en": "Larger batches make each failure affect more records.",
          "ko": "배치를 키우면 실패마다 영향받는 레코드가 늘어납니다."
        }
      }
    },
    {
      "id": "real7-v2-27",
      "number": 27,
      "domain": "cost",
      "tags": [
        "Amazon Redshift",
        "Pause and Resume",
        "Development Cluster"
      ],
      "question": {
        "en": "A provisioned Redshift RA3 cluster is used by developers only on weekdays from 09:00 to 19:00. Today it runs 24/7. The company wants to cut costs without losing data or changing the cluster configuration.\nWhich solution will meet these requirements?",
        "ko": "프로비저닝된 Redshift RA3 클러스터를 개발자가 평일 오전 9시부터 오후 7시까지만 씁니다. 지금은 24시간 7일 실행됩니다. 회사는 데이터를 잃거나 클러스터 구성을 바꾸지 않고 비용을 줄이려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Schedule pause and resume actions for the cluster.",
          "ko": "클러스터에 일시 중지·재개 작업을 예약한다."
        },
        {
          "k": "B",
          "en": "Purchase reserved nodes for the cluster.",
          "ko": "클러스터에 대해 예약 노드를 구매한다."
        },
        {
          "k": "C",
          "en": "Take a snapshot every evening, delete the cluster, and restore it every morning.",
          "ko": "매일 저녁 스냅샷을 만들고 클러스터를 삭제한 뒤, 매일 아침 복원한다."
        },
        {
          "k": "D",
          "en": "Turn on concurrency scaling for the cluster's dashboard queue.",
          "ko": "클러스터의 대시보드 대기열에 동시성 확장을 켠다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Redshift **pause and resume** can be scheduled. While paused, compute is not billed and only storage is charged, and the data and configuration stay intact.",
        "ko": "Redshift **일시 중지·재개**는 예약할 수 있습니다. 일시 중지된 동안 컴퓨팅은 과금되지 않고 스토리지만 과금되며, 데이터와 구성은 그대로 유지됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Reserved nodes assume 24/7 use, but the cluster is needed only about 30% of the time.",
          "ko": "예약 노드는 24시간 사용을 전제하지만, 클러스터는 약 30%의 시간만 필요합니다."
        },
        "C": {
          "en": "Restoring every day is slow and more work than pause and resume.",
          "ko": "매일 복원은 느리고 일시 중지·재개보다 작업이 많습니다."
        },
        "D": {
          "en": "Concurrency scaling adds capacity and cost; it does not stop idle billing.",
          "ko": "동시성 확장은 용량과 비용을 더할 뿐 유휴 과금을 멈추지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-28",
      "number": 28,
      "domain": "performance",
      "tags": [
        "EC2 Auto Scaling",
        "Request Count per Target",
        "Scaling Metric"
      ],
      "question": {
        "en": "A web tier behind an ALB is I/O bound. Response times rise sharply above about 1,000 requests per minute per instance, but CPU utilization stays below 30%, so the CPU-based target tracking policy never scales out.\nWhich solution will improve performance?",
        "ko": "ALB 뒤 웹 계층은 I/O 위주입니다. 인스턴스당 분당 약 1,000건을 넘으면 응답 시간이 크게 오르지만, CPU 사용률은 30% 아래라 CPU 기반 목표 추적 정책은 확장하지 않습니다.\n성능을 개선하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Lower the CPU target value of the policy to 20%.",
          "ko": "정책의 CPU 목표 값을 20%로 낮춘다."
        },
        {
          "k": "B",
          "en": "Track ALBRequestCountPerTarget with a target of about 800.",
          "ko": "목표값 약 800으로 ALBRequestCountPerTarget을 추적한다."
        },
        {
          "k": "C",
          "en": "Change the instances to a compute optimized family such as c7g.",
          "ko": "인스턴스를 c7g 같은 컴퓨팅 최적화 패밀리로 바꾼다."
        },
        {
          "k": "D",
          "en": "Enable cross-zone load balancing on the ALB to spread the requests.",
          "ko": "요청을 분산하도록 ALB에서 교차 영역 로드 밸런싱을 켠다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "The bottleneck is requests per instance, not CPU. Target tracking on **ALBRequestCountPerTarget** keeps each instance below the load at which response times degrade.",
        "ko": "병목은 CPU가 아니라 인스턴스당 요청 수입니다. **ALBRequestCountPerTarget**에 대한 목표 추적은 인스턴스마다 응답 시간이 나빠지는 부하 아래로 유지합니다."
      },
      "why_wrong": {
        "A": {
          "en": "CPU does not track the I/O bottleneck, so a lower target would scale at the wrong times.",
          "ko": "CPU는 I/O 병목을 반영하지 않아, 목표를 낮추면 엉뚱한 때 확장됩니다."
        },
        "C": {
          "en": "More CPU power does not help an I/O-bound workload.",
          "ko": "CPU 성능을 늘려도 I/O 위주 워크로드에는 도움이 되지 않습니다."
        },
        "D": {
          "en": "Cross-zone balancing is already on for ALBs and does not add capacity.",
          "ko": "ALB는 교차 영역 분산이 이미 켜져 있고, 용량을 늘리지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-29",
      "number": 29,
      "domain": "secure",
      "tags": [
        "IAM Policy Variables",
        "Amazon S3",
        "Per-User Folders"
      ],
      "question": {
        "en": "A company stores files for 3,000 employees in one S3 bucket under the prefix home/<username>/. Each IAM Identity Center user must be able to access only their own prefix. The company does not want a separate policy for each user.\nWhich solution will meet these requirements?",
        "ko": "회사는 직원 3,000명의 파일을 한 S3 버킷의 home/<사용자이름>/ 접두사 아래에 저장합니다. IAM Identity Center 사용자마다 자기 접두사에만 접근할 수 있어야 합니다. 회사는 사용자마다 별도 정책을 두고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an S3 access point with its own policy for each employee.",
          "ko": "직원마다 자체 정책이 있는 S3 액세스 포인트를 만든다."
        },
        {
          "k": "B",
          "en": "Create 3,000 buckets, one for each employee, with bucket policies.",
          "ko": "직원마다 하나씩 버킷 정책이 있는 버킷 3,000개를 만든다."
        },
        {
          "k": "C",
          "en": "Use one policy with a user name policy variable in the resource ARN.",
          "ko": "리소스 ARN에 사용자 이름 정책 변수를 쓰는 정책 하나를 쓴다."
        },
        {
          "k": "D",
          "en": "Encrypt each prefix with a different KMS key for each user.",
          "ko": "사용자마다 다른 KMS 키로 접두사를 암호화한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**IAM policy variables** such as **${aws:username}** (or a principal tag from Identity Center) are replaced at evaluation time, so one policy limits every user to home/<their name>/.",
        "ko": "**${aws:username}**(또는 Identity Center의 주체 태그) 같은 **IAM 정책 변수**는 평가할 때 대체되므로, 정책 하나로 모든 사용자를 home/<자기 이름>/으로 제한합니다."
      },
      "why_wrong": {
        "A": {
          "en": "3,000 access points and policies are exactly the per-user setup the company wants to avoid.",
          "ko": "액세스 포인트와 정책 3,000개는 회사가 피하려는 사용자별 설정 그 자체입니다."
        },
        "B": {
          "en": "3,000 buckets exceed the default limit and still need per-user policies.",
          "ko": "버킷 3,000개는 기본 한도를 넘고, 여전히 사용자별 정책이 필요합니다."
        },
        "D": {
          "en": "3,000 keys and key policies are per-user setup, and access still depends on S3 permissions.",
          "ko": "키와 키 정책 3,000개는 사용자별 설정이고, 접근은 여전히 S3 권한에 달려 있습니다."
        }
      }
    },
    {
      "id": "real7-v2-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "Amazon S3",
        "Strong Consistency",
        "Read-After-Write"
      ],
      "question": {
        "en": "A pipeline writes a new version of a manifest file to S3 and immediately runs a job that reads the same file. Engineers added a 60-second sleep between the steps because \"S3 is eventually consistent,\" and the delay now slows every run.\nWhat should a solutions architect recommend?",
        "ko": "파이프라인이 S3에 매니페스트 파일의 새 버전을 쓰고 바로 그 파일을 읽는 작업을 실행합니다. 엔지니어들이 \"S3는 최종 일관성\"이라며 단계 사이에 60초 대기를 넣었고, 그 지연이 이제 매 실행을 느리게 합니다.\n솔루션스 아키텍트는 무엇을 권장해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Versioning so that the job can read the newest version.",
          "ko": "작업이 최신 버전을 읽도록 S3 버전 관리를 켠다."
        },
        {
          "k": "B",
          "en": "Store the manifest in DynamoDB with strongly consistent reads.",
          "ko": "강력한 일관성 읽기를 쓰는 DynamoDB에 매니페스트를 저장한다."
        },
        {
          "k": "C",
          "en": "Write the manifest to a new key each time instead of overwriting it.",
          "ko": "덮어쓰지 않고 매번 새 키에 매니페스트를 쓴다."
        },
        {
          "k": "D",
          "en": "Remove the sleep, because S3 provides strong read-after-write consistency.",
          "ko": "S3는 강력한 쓰기 후 읽기 일관성을 제공하므로 대기를 제거한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Amazon S3 provides **strong read-after-write consistency** for all PUT and DELETE operations, so a read after a successful write always returns the latest version. The sleep is unnecessary.",
        "ko": "Amazon S3는 모든 PUT과 DELETE 작업에 **강력한 쓰기 후 읽기 일관성**을 제공하므로, 쓰기가 성공한 뒤의 읽기는 항상 최신 버전을 반환합니다. 대기는 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Versioning keeps old versions; it is not needed to read the newest one.",
          "ko": "버전 관리는 이전 버전을 보관할 뿐 최신 버전을 읽는 데 필요하지 않습니다."
        },
        "B": {
          "en": "Moving to DynamoDB adds work to solve a problem that does not exist.",
          "ko": "DynamoDB로 옮기는 것은 존재하지 않는 문제를 풀려고 작업을 늘리는 것입니다."
        },
        "C": {
          "en": "New keys are not needed, because overwrites are also strongly consistent.",
          "ko": "덮어쓰기도 강력한 일관성이 있어 새 키는 필요 없습니다."
        }
      }
    },
    {
      "id": "real7-v2-31",
      "number": 31,
      "domain": "secure",
      "tags": [
        "AWS Lambda",
        "Code Signing",
        "AWS Signer"
      ],
      "question": {
        "en": "A bank requires that only Lambda code packages approved by its deployment pipeline can be deployed to production functions. Developers who have lambda:UpdateFunctionCode permission must not be able to deploy unapproved code.\nWhich solution will meet these requirements?",
        "ko": "은행은 배포 파이프라인이 승인한 Lambda 코드 패키지만 운영 함수에 배포될 수 있기를 요구합니다. lambda:UpdateFunctionCode 권한이 있는 개발자도 승인되지 않은 코드를 배포할 수 없어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Sign with AWS Signer, and enforce a code signing configuration.",
          "ko": "AWS Signer로 서명하고, 코드 서명 구성을 강제한다."
        },
        {
          "k": "B",
          "en": "Store the code packages in an S3 bucket with Object Lock.",
          "ko": "Object Lock이 있는 S3 버킷에 코드 패키지를 저장한다."
        },
        {
          "k": "C",
          "en": "Enable Lambda function versioning and aliases for production.",
          "ko": "운영용으로 Lambda 함수 버전 관리와 별칭을 켠다."
        },
        {
          "k": "D",
          "en": "Scan the packages with Amazon Inspector before deployment.",
          "ko": "배포 전에 Amazon Inspector로 패키지를 스캔한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "With **Lambda code signing**, the pipeline signs packages with an **AWS Signer** profile, and a **code signing configuration** set to Enforce makes Lambda reject any package that is not signed by an allowed profile.",
        "ko": "**Lambda 코드 서명**을 쓰면 파이프라인이 **AWS Signer** 프로필로 패키지에 서명하고, Enforce로 설정한 **코드 서명 구성**이 허용된 프로필로 서명되지 않은 패키지를 Lambda가 거부하게 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Object Lock protects stored packages but does not stop deployment of other code.",
          "ko": "Object Lock은 저장된 패키지를 보호할 뿐 다른 코드의 배포를 막지 않습니다."
        },
        "C": {
          "en": "Versions and aliases track deployments but do not verify who approved the code.",
          "ko": "버전과 별칭은 배포를 추적할 뿐 누가 코드를 승인했는지 검증하지 않습니다."
        },
        "D": {
          "en": "Inspector finds vulnerabilities but does not block unapproved code.",
          "ko": "Inspector는 취약성을 찾을 뿐 승인되지 않은 코드를 막지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-32",
      "number": 32,
      "domain": "resilient",
      "tags": [
        "Amazon CloudWatch Synthetics",
        "Canaries",
        "Proactive Monitoring"
      ],
      "question": {
        "en": "A company learns about failures in its checkout flow only after customers complain. It wants to detect broken flows within minutes, even at night when there is almost no real traffic, by running the key user steps continuously.\nWhich solution will meet these requirements?",
        "ko": "회사는 결제 흐름 장애를 고객 불만이 들어와서야 압니다. 실제 트래픽이 거의 없는 밤에도 핵심 사용자 단계를 계속 실행해, 깨진 흐름을 몇 분 안에 탐지하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create CloudWatch alarms on the ALB HTTPCode_Target_5XX metric.",
          "ko": "ALB HTTPCode_Target_5XX 지표에 CloudWatch 경보를 만든다."
        },
        {
          "k": "B",
          "en": "Enable CloudWatch RUM on the website.",
          "ko": "웹사이트에 CloudWatch RUM을 켠다."
        },
        {
          "k": "C",
          "en": "Create CloudWatch Synthetics canaries that run the checkout steps every 5 minutes.",
          "ko": "5분마다 결제 단계를 실행하는 CloudWatch Synthetics 카나리를 만든다."
        },
        {
          "k": "D",
          "en": "Use Route 53 health checks that request the home page every 30 seconds.",
          "ko": "30초마다 홈페이지를 요청하는 Route 53 상태 확인을 쓴다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**CloudWatch Synthetics canaries** are scripts that run user flows such as checkout on a schedule, so failures are detected even when there is no real traffic.",
        "ko": "**CloudWatch Synthetics 카나리**는 결제 같은 사용자 흐름을 일정에 따라 실행하는 스크립트라, 실제 트래픽이 없을 때도 장애를 탐지합니다."
      },
      "why_wrong": {
        "A": {
          "en": "With no real traffic at night, there are no errors to alert on.",
          "ko": "밤에 실제 트래픽이 없으면 경보를 울릴 오류도 없습니다."
        },
        "B": {
          "en": "RUM collects data from real users, so it sees nothing when there is no traffic.",
          "ko": "RUM은 실제 사용자 데이터를 모으므로 트래픽이 없으면 아무것도 보지 못합니다."
        },
        "D": {
          "en": "A home page check does not exercise the multi-step checkout flow.",
          "ko": "홈페이지 확인은 여러 단계의 결제 흐름을 실행하지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-33",
      "number": 33,
      "domain": "cost",
      "tags": [
        "AWS Glue",
        "Flex Execution",
        "Non-Urgent ETL"
      ],
      "question": {
        "en": "A company runs dozens of AWS Glue Spark ETL jobs for nightly reports. The jobs only need to finish by 08:00, and start times can vary. The company wants to cut Glue costs without rewriting the jobs.\nWhich solution will meet these requirements?",
        "ko": "회사는 야간 보고용 AWS Glue Spark ETL 작업 수십 개를 실행합니다. 작업은 오전 8시까지 끝나기만 하면 되고, 시작 시간은 달라져도 됩니다. 회사는 작업을 다시 작성하지 않고 Glue 비용을 줄이려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the number of workers so that the jobs finish faster.",
          "ko": "작업이 더 빨리 끝나도록 워커 수를 늘린다."
        },
        {
          "k": "B",
          "en": "Run the jobs with the Flex execution class.",
          "ko": "Flex 실행 클래스로 작업을 실행한다."
        },
        {
          "k": "C",
          "en": "Rewrite the jobs as Lambda functions.",
          "ko": "작업을 Lambda 함수로 다시 작성한다."
        },
        {
          "k": "D",
          "en": "Move the jobs to an always-on EMR cluster.",
          "ko": "작업을 상시 실행 EMR 클러스터로 옮긴다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "The Glue **Flex execution class** runs non-urgent jobs on spare capacity at a lower price. Start and run times can vary, which suits jobs with a flexible deadline.",
        "ko": "Glue **Flex 실행 클래스**는 급하지 않은 작업을 여유 용량에서 더 낮은 가격으로 실행합니다. 시작과 실행 시간이 달라질 수 있어 마감이 유연한 작업에 맞습니다."
      },
      "why_wrong": {
        "A": {
          "en": "More workers usually cost the same or more in DPU-hours.",
          "ko": "워커를 늘리면 보통 DPU 시간 비용이 같거나 더 듭니다."
        },
        "C": {
          "en": "Rewriting is not allowed, and Lambda has time and memory limits for large ETL.",
          "ko": "재작성은 허용되지 않고, Lambda는 대규모 ETL에 시간과 메모리 한도가 있습니다."
        },
        "D": {
          "en": "An always-on cluster pays for idle time during the day.",
          "ko": "상시 실행 클러스터는 낮 동안의 유휴 시간에도 비용을 냅니다."
        }
      }
    },
    {
      "id": "real7-v2-34",
      "number": 34,
      "domain": "secure",
      "tags": [
        "AWS Secrets Manager",
        "Alternating Users Rotation",
        "Zero Downtime"
      ],
      "question": {
        "en": "Each time Secrets Manager rotates a database password, the application briefly sees authentication failures, because some connections still use the old password while the change takes effect. The company wants rotation without these failures.\nWhich solution will meet these requirements?",
        "ko": "Secrets Manager가 데이터베이스 암호를 교체할 때마다, 변경이 적용되는 동안 일부 연결이 아직 이전 암호를 써서 애플리케이션에 잠깐씩 인증 실패가 생깁니다. 회사는 이런 실패 없이 교체하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Turn off rotation, and change the password manually during maintenance windows.",
          "ko": "교체를 끄고, 유지 관리 기간에 암호를 수동으로 바꾼다."
        },
        {
          "k": "B",
          "en": "Rotate the password every hour so that the failure window is shorter.",
          "ko": "실패 시간이 짧아지도록 매시간 암호를 교체한다."
        },
        {
          "k": "C",
          "en": "Cache the password in the application for 24 hours.",
          "ko": "애플리케이션에서 암호를 24시간 캐시한다."
        },
        {
          "k": "D",
          "en": "Use the alternating users rotation strategy for the secret.",
          "ko": "보안 암호에 교대 사용자 교체 전략을 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "The **alternating users** strategy keeps two database users and updates the one that is not current, so the current credentials keep working while the other user's password changes.",
        "ko": "**교대 사용자** 전략은 데이터베이스 사용자 두 명을 두고 현재가 아닌 쪽을 갱신하므로, 다른 사용자의 암호가 바뀌는 동안에도 현재 자격 증명은 계속 동작합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Manual changes remove automatic rotation and still cause failures.",
          "ko": "수동 변경은 자동 교체를 없애고, 여전히 실패를 일으킵니다."
        },
        "B": {
          "en": "More frequent rotation causes more failures.",
          "ko": "더 자주 교체하면 실패도 더 많아집니다."
        },
        "C": {
          "en": "A longer cache keeps using an old password after rotation, which makes failures worse.",
          "ko": "캐시를 길게 하면 교체 후에도 이전 암호를 써서 실패가 더 심해집니다."
        }
      }
    },
    {
      "id": "real7-v2-35",
      "number": 35,
      "domain": "performance",
      "tags": [
        "Amazon Redshift",
        "Materialized Views",
        "Dashboard Queries"
      ],
      "question": {
        "en": "A Redshift dashboard repeatedly runs the same expensive aggregation that joins three large tables. The results only need to reflect data from the last hour, but each run takes 40 seconds.\nWhich solution will improve dashboard performance the MOST?",
        "ko": "Redshift 대시보드가 큰 테이블 세 개를 조인하는 같은 고비용 집계를 반복 실행합니다. 결과는 최근 1시간 데이터만 반영하면 되지만, 실행마다 40초가 걸립니다.\n대시보드 성능을 가장 많이 개선하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an auto-refreshed materialized view for the aggregation.",
          "ko": "집계에 대해 자동 새로 고침되는 구체화된 뷰를 만든다."
        },
        {
          "k": "B",
          "en": "Turn on concurrency scaling for the cluster.",
          "ko": "클러스터에 동시성 확장을 켠다."
        },
        {
          "k": "C",
          "en": "Add more nodes to the cluster.",
          "ko": "클러스터에 노드를 더 추가한다."
        },
        {
          "k": "D",
          "en": "Unload the tables to S3, and query them with Redshift Spectrum.",
          "ko": "테이블을 S3로 내보내고, Redshift Spectrum으로 쿼리한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **materialized view** stores the precomputed result of the join and aggregation. Dashboard queries read it quickly, and **auto refresh** keeps it current.",
        "ko": "**구체화된 뷰**는 조인과 집계의 미리 계산된 결과를 저장합니다. 대시보드 쿼리는 이를 빠르게 읽고, **자동 새로 고침**으로 최신 상태를 유지합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Concurrency scaling helps with many queued queries, not with the cost of each query.",
          "ko": "동시성 확장은 대기 중인 쿼리가 많을 때 도움이 될 뿐 쿼리마다의 비용은 줄이지 않습니다."
        },
        "C": {
          "en": "More nodes speed up each run somewhat but still recompute the same result every time.",
          "ko": "노드를 늘리면 실행마다 조금 빨라지지만 매번 같은 결과를 다시 계산합니다."
        },
        "D": {
          "en": "Spectrum queries on S3 are usually slower than local tables for this pattern.",
          "ko": "이런 패턴에서는 S3에 대한 Spectrum 쿼리가 보통 로컬 테이블보다 느립니다."
        }
      }
    },
    {
      "id": "real7-v2-36",
      "number": 36,
      "domain": "performance",
      "tags": [
        "Amazon DynamoDB",
        "Query vs Scan",
        "Key Design"
      ],
      "question": {
        "en": "An application reads a customer's orders from a 2 TB DynamoDB table by running a Scan with a FilterExpression on customer_id. The request is slow and consumes large amounts of read capacity. The table's partition key is order_id.\nWhich solution will improve performance the MOST?",
        "ko": "애플리케이션이 2TB DynamoDB 테이블에서 customer_id에 FilterExpression을 건 Scan으로 고객의 주문을 읽습니다. 요청이 느리고 읽기 용량을 많이 씁니다. 테이블의 파티션 키는 order_id입니다.\n성능을 가장 많이 개선하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run a parallel Scan with more segments and the same filter.",
          "ko": "같은 필터로 세그먼트를 더 많이 쓰는 병렬 Scan을 실행한다."
        },
        {
          "k": "B",
          "en": "Add a DAX cluster in front of the table.",
          "ko": "테이블 앞에 DAX 클러스터를 추가한다."
        },
        {
          "k": "C",
          "en": "Create a GSI with customer_id as the partition key, and use Query.",
          "ko": "customer_id를 파티션 키로 하는 GSI를 만들고, Query를 쓴다."
        },
        {
          "k": "D",
          "en": "Switch the table to on-demand capacity mode.",
          "ko": "테이블을 온디맨드 용량 모드로 바꾼다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **Scan** reads the whole table and filters afterward. A **global secondary index** keyed on **customer_id** lets the application use **Query** to read only that customer's items.",
        "ko": "**Scan**은 테이블 전체를 읽은 뒤에 거릅니다. **customer_id**를 키로 하는 **글로벌 보조 인덱스**를 쓰면 애플리케이션이 **Query**로 그 고객의 항목만 읽을 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A parallel scan finishes sooner but still reads all 2 TB and uses even more capacity at once.",
          "ko": "병렬 스캔은 더 빨리 끝나지만 여전히 2TB 전체를 읽고, 한 번에 더 많은 용량을 씁니다."
        },
        "B": {
          "en": "DAX caches items, but scans of a 2 TB table still read everything.",
          "ko": "DAX는 항목을 캐시하지만, 2TB 테이블 스캔은 여전히 모두 읽습니다."
        },
        "D": {
          "en": "Capacity mode changes billing, not the amount of data a Scan reads.",
          "ko": "용량 모드는 과금 방식을 바꿀 뿐 Scan이 읽는 데이터 양은 바꾸지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-37",
      "number": 37,
      "domain": "resilient",
      "tags": [
        "Amazon SQS FIFO",
        "Message Deduplication",
        "Duplicate Prevention"
      ],
      "question": {
        "en": "A payment service sometimes retries SendMessage after a network timeout even though the first send succeeded, so consumers process the same payment twice. The company wants duplicates within a 5-minute window to be removed automatically by the queue.\nWhich solution will meet these requirements?",
        "ko": "결제 서비스는 첫 전송이 성공했는데도 네트워크 시간 초과 뒤 SendMessage를 재시도하는 경우가 있어, 소비자가 같은 결제를 두 번 처리합니다. 회사는 5분 창 안의 중복을 대기열이 자동으로 제거하기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the visibility timeout of the standard queue.",
          "ko": "표준 대기열의 표시 제한 시간을 늘린다."
        },
        {
          "k": "B",
          "en": "Use a FIFO queue with a deduplication ID.",
          "ko": "중복 제거 ID를 쓰는 FIFO 대기열을 쓴다."
        },
        {
          "k": "C",
          "en": "Enable long polling on the standard queue with a 20-second wait.",
          "ko": "20초 대기로 표준 대기열에서 롱 폴링을 켠다."
        },
        {
          "k": "D",
          "en": "Add a dead-letter queue with a maxReceiveCount of 1.",
          "ko": "maxReceiveCount가 1인 배달 못한 편지 대기열을 추가한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**SQS FIFO queues** discard messages that have the same **deduplication ID** (or the same content, with content-based deduplication) within the **5-minute** deduplication interval.",
        "ko": "**SQS FIFO 대기열**은 **5분** 중복 제거 간격 안에 같은 **중복 제거 ID**(또는 콘텐츠 기반 중복 제거 시 같은 내용)를 가진 메시지를 버립니다."
      },
      "why_wrong": {
        "A": {
          "en": "Visibility timeout controls redelivery of one message, not duplicate sends.",
          "ko": "표시 제한 시간은 한 메시지의 재전달을 정할 뿐 중복 전송과는 무관합니다."
        },
        "C": {
          "en": "Long polling reduces empty responses and does not remove duplicates.",
          "ko": "롱 폴링은 빈 응답을 줄일 뿐 중복을 제거하지 않습니다."
        },
        "D": {
          "en": "A DLQ handles failed messages; the duplicate is a separate, successful message.",
          "ko": "DLQ는 실패한 메시지를 다룰 뿐이고, 중복은 별개의 성공한 메시지입니다."
        }
      }
    },
    {
      "id": "real7-v2-38",
      "number": 38,
      "domain": "secure",
      "tags": [
        "S3 Object Lock",
        "Legal Hold",
        "Litigation"
      ],
      "question": {
        "en": "Because of a lawsuit, a company must ensure that specific S3 objects cannot be deleted or overwritten until the case ends, but it does not know how long that will be. Other objects in the bucket must not be affected. Object Lock is already enabled on the bucket.\nWhich solution will meet these requirements?",
        "ko": "소송 때문에 회사는 특정 S3 객체가 사건이 끝날 때까지 삭제되거나 덮어써지지 않게 해야 하지만, 그 기간이 얼마나 될지 모릅니다. 버킷의 다른 객체는 영향을 받으면 안 됩니다. 버킷에는 Object Lock이 이미 켜져 있습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Set a default retention period of 10 years on the bucket.",
          "ko": "버킷에 기본 보존 기간 10년을 설정한다."
        },
        {
          "k": "B",
          "en": "Apply compliance mode retention of 10 years to the objects.",
          "ko": "객체에 10년 규정 준수 모드 보존을 적용한다."
        },
        {
          "k": "C",
          "en": "Place a legal hold on the specific objects.",
          "ko": "특정 객체에 법적 보존을 건다."
        },
        {
          "k": "D",
          "en": "Deny s3:DeleteObject for all principals in the bucket policy.",
          "ko": "버킷 정책에서 모든 주체의 s3:DeleteObject를 거부한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **Object Lock legal hold** protects an object version with **no expiration date** until it is removed, and it can be applied to specific objects only.",
        "ko": "**Object Lock 법적 보존**은 해제될 때까지 **만료일 없이** 객체 버전을 보호하며, 특정 객체에만 적용할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Default retention affects every new object in the bucket, and the period is fixed.",
          "ko": "기본 보존은 버킷의 모든 새 객체에 영향을 주고, 기간이 고정됩니다."
        },
        "B": {
          "en": "Compliance mode cannot be shortened, so the objects stay locked long after the case ends.",
          "ko": "규정 준수 모드는 줄일 수 없어 사건이 끝난 뒤에도 객체가 오래 잠겨 있습니다."
        },
        "D": {
          "en": "This affects every object and can be changed by anyone who can edit the bucket policy.",
          "ko": "모든 객체에 영향을 주고, 버킷 정책을 수정할 수 있는 누구나 바꿀 수 있습니다."
        }
      }
    },
    {
      "id": "real7-v2-39",
      "number": 39,
      "domain": "cost",
      "tags": [
        "Amazon DynamoDB",
        "On-Demand Capacity",
        "Sporadic Traffic"
      ],
      "question": {
        "en": "A DynamoDB table for an internal tool is provisioned with 1,000 WCUs and 1,000 RCUs, but traffic is near zero most of the day, with unpredictable short bursts a few times a week. Auto scaling reacts too slowly to the bursts.\nWhich solution will reduce costs while handling the bursts?",
        "ko": "내부 도구용 DynamoDB 테이블이 1,000 WCU와 1,000 RCU로 프로비저닝되어 있지만, 트래픽은 하루 대부분 거의 0이고 일주일에 몇 번 예측할 수 없는 짧은 급증이 있습니다. 자동 확장은 급증에 너무 늦게 반응합니다.\n급증을 처리하면서 비용을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Purchase reserved capacity for 1,000 WCUs and 1,000 RCUs.",
          "ko": "1,000 WCU와 1,000 RCU에 대한 예약 용량을 구매한다."
        },
        {
          "k": "B",
          "en": "Lower the provisioned capacity to 10 WCUs and 10 RCUs.",
          "ko": "프로비저닝된 용량을 10 WCU와 10 RCU로 낮춘다."
        },
        {
          "k": "C",
          "en": "Change the table class to Standard-IA.",
          "ko": "테이블 클래스를 Standard-IA로 바꾼다."
        },
        {
          "k": "D",
          "en": "Switch the table to on-demand capacity mode.",
          "ko": "테이블을 온디맨드 용량 모드로 바꾼다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**On-demand capacity mode** charges per request and scales instantly, so a mostly idle table with unpredictable bursts pays only for the requests it serves.",
        "ko": "**온디맨드 용량 모드**는 요청마다 과금되고 즉시 확장되므로, 대부분 놀다가 예측 불가한 급증이 있는 테이블은 처리한 요청 비용만 냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Reserved capacity commits to paying for capacity that is idle most of the time.",
          "ko": "예약 용량은 대부분 놀고 있는 용량에 비용을 약정하는 것입니다."
        },
        "B": {
          "en": "Bursts would be throttled because auto scaling reacts too slowly.",
          "ko": "자동 확장이 늦게 반응해 급증이 제한됩니다."
        },
        "C": {
          "en": "Standard-IA lowers storage prices, but the cost here is idle provisioned capacity.",
          "ko": "Standard-IA는 스토리지 가격을 낮출 뿐, 여기서의 비용은 유휴 프로비저닝 용량입니다."
        }
      }
    },
    {
      "id": "real7-v2-40",
      "number": 40,
      "domain": "secure",
      "tags": [
        "Application Load Balancer",
        "TLS Security Policy",
        "Encryption in Transit"
      ],
      "question": {
        "en": "A compliance audit found that an Application Load Balancer's public HTTPS endpoint still accepts TLS 1.0 and 1.1. The company must allow only TLS 1.2 or later with strong ciphers, without changing the backend instances.\nWhich solution will meet these requirements?",
        "ko": "규정 준수 감사에서 Application Load Balancer의 공개 HTTPS 엔드포인트가 아직 TLS 1.0과 1.1을 받는다는 사실이 나왔습니다. 회사는 백엔드 인스턴스를 바꾸지 않고 강력한 암호만 쓰는 TLS 1.2 이상만 허용해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a TLS 1.2+ security policy on the HTTPS listener.",
          "ko": "HTTPS 리스너에 TLS 1.2 이상 보안 정책을 쓴다."
        },
        {
          "k": "B",
          "en": "Replace the ACM certificate with a certificate that uses a 4096-bit key.",
          "ko": "ACM 인증서를 4096비트 키를 쓰는 인증서로 바꾼다."
        },
        {
          "k": "C",
          "en": "Add an AWS WAF rule that blocks requests with old TLS versions.",
          "ko": "이전 TLS 버전의 요청을 차단하는 AWS WAF 규칙을 추가한다."
        },
        {
          "k": "D",
          "en": "Configure the backend web servers to reject TLS 1.0 and 1.1.",
          "ko": "백엔드 웹 서버가 TLS 1.0과 1.1을 거부하도록 구성한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "The ALB terminates TLS, so the **listener security policy** decides which protocols and ciphers clients can use. A TLS 1.2+ policy removes TLS 1.0 and 1.1.",
        "ko": "ALB가 TLS를 종료하므로, 클라이언트가 쓸 수 있는 프로토콜과 암호는 **리스너 보안 정책**이 정합니다. TLS 1.2 이상 정책은 TLS 1.0과 1.1을 없앱니다."
      },
      "why_wrong": {
        "B": {
          "en": "The key size does not control which TLS protocol versions are accepted.",
          "ko": "키 크기는 어떤 TLS 프로토콜 버전을 받을지 정하지 않습니다."
        },
        "C": {
          "en": "The TLS handshake happens before WAF inspects requests.",
          "ko": "TLS 핸드셰이크는 WAF가 요청을 검사하기 전에 일어납니다."
        },
        "D": {
          "en": "Clients connect to the ALB, not to the backends, and the backends must not change.",
          "ko": "클라이언트는 백엔드가 아니라 ALB에 연결하고, 백엔드는 바꾸면 안 됩니다."
        }
      }
    },
    {
      "id": "real7-v2-41",
      "number": 41,
      "domain": "cost",
      "tags": [
        "Amazon EMR",
        "Transient Clusters",
        "Batch Jobs"
      ],
      "question": {
        "en": "A long-running EMR cluster processes one 3-hour Spark batch job every night and is idle for the other 21 hours. Input and output data are stored in Amazon S3.\nWhich solution will reduce costs the MOST?",
        "ko": "상시 실행 EMR 클러스터가 매일 밤 3시간짜리 Spark 배치 작업 하나를 처리하고, 나머지 21시간은 놉니다. 입력과 출력 데이터는 Amazon S3에 저장됩니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Purchase Reserved Instances for the cluster nodes.",
          "ko": "클러스터 노드에 대해 예약 인스턴스를 구매한다."
        },
        {
          "k": "B",
          "en": "Use a transient cluster per run, with Spot task nodes.",
          "ko": "실행마다 스팟 작업 노드를 쓰는 임시 클러스터를 쓴다."
        },
        {
          "k": "C",
          "en": "Enable EMR managed scaling on the long-running cluster to shrink it when idle.",
          "ko": "유휴 시 줄어들도록 상시 실행 클러스터에 EMR 관리형 확장을 켠다."
        },
        {
          "k": "D",
          "en": "Store the data in HDFS instead of S3.",
          "ko": "데이터를 S3 대신 HDFS에 저장한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Because the data is in S3, a **transient cluster** can start for each run and **terminate automatically** after the job. **Spot** task nodes reduce the cost of the 3 hours further.",
        "ko": "데이터가 S3에 있으므로, 실행마다 **임시 클러스터**를 띄우고 작업 후 **자동 종료**할 수 있습니다. **스팟** 작업 노드는 3시간의 비용을 더 줄입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Reservations discount nodes that are idle 21 hours a day.",
          "ko": "예약은 하루 21시간 놀고 있는 노드를 할인할 뿐입니다."
        },
        "C": {
          "en": "Managed scaling shrinks the cluster, but core nodes and the primary node still run all day.",
          "ko": "관리형 확장은 클러스터를 줄이지만, 코어 노드와 기본 노드는 여전히 하루 종일 실행됩니다."
        },
        "D": {
          "en": "HDFS requires the cluster to stay up to keep the data.",
          "ko": "HDFS는 데이터를 유지하려면 클러스터가 계속 켜져 있어야 합니다."
        }
      }
    },
    {
      "id": "real7-v2-42",
      "number": 42,
      "domain": "performance",
      "tags": [
        "Amazon ElastiCache for Memcached",
        "Multithreaded Cache",
        "Simple Caching"
      ],
      "question": {
        "en": "A web application needs a simple object cache for rendered page fragments. Losing data when a node fails is acceptable, and there is no need for persistence, replication, or complex data types. The cache must use multiple CPU cores per node.\nWhich solution will meet these requirements?",
        "ko": "웹 애플리케이션에 렌더링된 페이지 조각용 단순 객체 캐시가 필요합니다. 노드 장애 때 데이터가 사라져도 되고, 영속성, 복제, 복잡한 데이터 유형은 필요 없습니다. 캐시는 노드마다 여러 CPU 코어를 써야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "ElastiCache for Redis OSS with cluster mode and Multi-AZ",
          "ko": "클러스터 모드와 다중 AZ를 쓰는 ElastiCache for Redis OSS"
        },
        {
          "k": "B",
          "en": "Amazon DynamoDB Accelerator (DAX)",
          "ko": "Amazon DynamoDB Accelerator(DAX)"
        },
        {
          "k": "C",
          "en": "Amazon MemoryDB",
          "ko": "Amazon MemoryDB"
        },
        {
          "k": "D",
          "en": "ElastiCache for Memcached",
          "ko": "ElastiCache for Memcached"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Memcached** is a simple, **multithreaded** key-value cache that uses multiple cores per node. It has no persistence or replication, which this use case does not need.",
        "ko": "**Memcached**는 노드마다 여러 코어를 쓰는 단순한 **멀티스레드** 키-값 캐시입니다. 영속성이나 복제는 없는데, 이 사용 사례에는 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Redis adds replication and data types that are not needed, at a higher cost.",
          "ko": "Redis는 필요 없는 복제와 데이터 유형을 더하고 비용이 더 듭니다."
        },
        "B": {
          "en": "DAX caches only DynamoDB data.",
          "ko": "DAX는 DynamoDB 데이터만 캐시합니다."
        },
        "C": {
          "en": "MemoryDB is a durable primary database, which is more than a simple cache needs.",
          "ko": "MemoryDB는 내구성 있는 주 데이터베이스라 단순 캐시에는 과합니다."
        }
      }
    },
    {
      "id": "real7-v2-43",
      "number": 43,
      "domain": "resilient",
      "tags": [
        "S3 Batch Replication",
        "Existing Objects",
        "Replication Backfill"
      ],
      "question": {
        "en": "A company just configured S3 Cross-Region Replication on a bucket that already holds 200 million objects. Only new objects are being replicated, but DR requirements say that all existing objects must also be in the destination Region.\nWhich solution will meet these requirements with the LEAST effort?",
        "ko": "회사는 이미 객체 2억 개가 있는 버킷에 S3 교차 리전 복제를 막 구성했습니다. 새 객체만 복제되고 있지만, DR 요구 사항상 기존 객체도 모두 대상 리전에 있어야 합니다.\n가장 적은 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run S3 Batch Replication for the existing objects.",
          "ko": "기존 객체에 대해 S3 Batch Replication을 실행한다."
        },
        {
          "k": "B",
          "en": "Copy every object onto itself with a script to trigger replication.",
          "ko": "복제를 일으키도록 스크립트로 모든 객체를 자기 자신에게 복사한다."
        },
        {
          "k": "C",
          "en": "Enable S3 Replication Time Control on the rule.",
          "ko": "규칙에 S3 Replication Time Control을 켠다."
        },
        {
          "k": "D",
          "en": "Run aws s3 sync between the buckets from an EC2 instance.",
          "ko": "EC2 인스턴스에서 버킷 간 aws s3 sync를 실행한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**S3 Batch Replication** replicates objects that existed before the replication rule was added (and objects that failed before), as a managed Batch Operations job.",
        "ko": "**S3 Batch Replication**은 복제 규칙을 추가하기 전에 있던 객체(그리고 이전에 실패한 객체)를 관리형 Batch Operations 작업으로 복제합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Copying 200 million objects with a script is slow, costly, and changes metadata.",
          "ko": "스크립트로 객체 2억 개를 복사하면 느리고 비싸며 메타데이터가 바뀝니다."
        },
        "C": {
          "en": "RTC adds an SLA for new objects but does not replicate existing ones.",
          "ko": "RTC는 새 객체에 SLA를 더할 뿐 기존 객체를 복제하지 않습니다."
        },
        "D": {
          "en": "A sync on one instance takes a long time for 200 million objects and must be managed.",
          "ko": "인스턴스 하나의 sync는 객체 2억 개에 오래 걸리고 관리해야 합니다."
        }
      }
    },
    {
      "id": "real7-v2-44",
      "number": 44,
      "domain": "resilient",
      "tags": [
        "Amazon API Gateway",
        "Throttling",
        "Backend Protection"
      ],
      "question": {
        "en": "A public API on API Gateway calls a legacy backend that fails above 500 requests per second. A recent traffic spike to 2,000 requests per second brought the backend down. The company wants to protect the backend while serving as many requests as it can handle.\nWhich solution will meet these requirements?",
        "ko": "API Gateway의 공개 API가 초당 500개 요청을 넘으면 죽는 레거시 백엔드를 호출합니다. 최근 초당 2,000개 요청까지 오른 트래픽 급증이 백엔드를 다운시켰습니다. 회사는 백엔드가 감당할 수 있는 만큼 요청을 처리하면서 백엔드를 보호하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add an AWS WAF rate-based rule of 500 requests per 5 minutes per IP.",
          "ko": "IP당 5분에 500건인 AWS WAF 속도 기반 규칙을 추가한다."
        },
        {
          "k": "B",
          "en": "Increase the backend instance size to handle 2,000 requests per second.",
          "ko": "초당 2,000건을 처리하도록 백엔드 인스턴스 크기를 늘린다."
        },
        {
          "k": "C",
          "en": "Set API Gateway stage throttling to 500 requests per second with a burst limit.",
          "ko": "버스트 한도와 함께 API Gateway 스테이지 제한을 초당 500건으로 설정한다."
        },
        {
          "k": "D",
          "en": "Enable API caching with a TTL of 0 seconds.",
          "ko": "TTL 0초로 API 캐싱을 켠다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**API Gateway throttling** limits the steady-state rate and burst for a stage or method. Requests above the limit receive 429 responses instead of reaching the backend.",
        "ko": "**API Gateway 제한**은 스테이지나 메서드의 정상 속도와 버스트를 제한합니다. 한도를 넘는 요청은 백엔드에 닿지 않고 429 응답을 받습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A per-IP rule does not cap the total rate when many clients send traffic.",
          "ko": "IP당 규칙은 여러 클라이언트가 보낼 때 전체 속도를 제한하지 않습니다."
        },
        "B": {
          "en": "A legacy backend may not scale, and spikes can still exceed any fixed size.",
          "ko": "레거시 백엔드는 확장되지 않을 수 있고, 급증은 여전히 고정 크기를 넘을 수 있습니다."
        },
        "D": {
          "en": "A TTL of 0 means nothing is cached, so every request still reaches the backend.",
          "ko": "TTL 0은 아무것도 캐시하지 않아 모든 요청이 여전히 백엔드에 닿습니다."
        }
      }
    },
    {
      "id": "real7-v2-45",
      "number": 45,
      "domain": "secure",
      "tags": [
        "IAM Roles Anywhere",
        "On-Premises Workloads",
        "Temporary Credentials"
      ],
      "question": {
        "en": "On-premises servers upload backups to S3 by using long-term IAM user access keys stored in configuration files. The company already runs a private certificate authority that issues certificates to these servers. It wants to remove the long-term keys.\nWhich solution will meet these requirements?",
        "ko": "온프레미스 서버가 구성 파일에 저장된 장기 IAM 사용자 액세스 키로 S3에 백업을 올립니다. 회사는 이미 이 서버들에 인증서를 발급하는 사설 인증 기관을 운영합니다. 회사는 장기 키를 없애려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Rotate the IAM user access keys every 30 days with a script.",
          "ko": "스크립트로 30일마다 IAM 사용자 액세스 키를 교체한다."
        },
        {
          "k": "B",
          "en": "Use IAM Roles Anywhere with the private CA as a trust anchor.",
          "ko": "사설 CA를 신뢰 앵커로 하는 IAM Roles Anywhere를 쓴다."
        },
        {
          "k": "C",
          "en": "Store the access keys in AWS Secrets Manager, and retrieve them at runtime.",
          "ko": "액세스 키를 AWS Secrets Manager에 저장하고, 실행 시 가져온다."
        },
        {
          "k": "D",
          "en": "Upload the backups through an S3 File Gateway with anonymous access.",
          "ko": "익명 접근을 쓰는 S3 파일 게이트웨이를 통해 백업을 올린다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**IAM Roles Anywhere** lets workloads outside AWS use X.509 certificates from a trusted CA (the **trust anchor**) to obtain **temporary credentials** for an IAM role, so no long-term keys are needed.",
        "ko": "**IAM Roles Anywhere**는 AWS 밖의 워크로드가 신뢰하는 CA(**신뢰 앵커**)의 X.509 인증서로 IAM 역할의 **임시 자격 증명**을 받게 해, 장기 키가 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "The keys are still long-term credentials, just changed more often.",
          "ko": "키는 더 자주 바뀔 뿐 여전히 장기 자격 증명입니다."
        },
        "C": {
          "en": "The servers still need credentials to read the secret, so long-term keys remain.",
          "ko": "서버가 보안 암호를 읽으려면 여전히 자격 증명이 필요해 장기 키가 남습니다."
        },
        "D": {
          "en": "Anonymous access is insecure, and File Gateway is a larger change for simple uploads.",
          "ko": "익명 접근은 안전하지 않고, 파일 게이트웨이는 단순 업로드에 비해 큰 변경입니다."
        }
      }
    },
    {
      "id": "real7-v2-46",
      "number": 46,
      "domain": "secure",
      "tags": [
        "Gateway Load Balancer",
        "Third-Party Firewalls",
        "Traffic Inspection"
      ],
      "question": {
        "en": "A company must send all internet traffic entering its VPC through a fleet of third-party virtual firewall appliances before it reaches the applications. The appliance fleet must scale and survive the failure of individual appliances.\nWhich solution will meet these requirements?",
        "ko": "회사는 VPC로 들어오는 모든 인터넷 트래픽이 애플리케이션에 닿기 전에 서드파티 가상 방화벽 어플라이언스 집합을 거치게 해야 합니다. 어플라이언스 집합은 확장되어야 하고, 개별 어플라이언스 장애를 견뎌야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Put the appliances behind a Network Load Balancer, and point the internet gateway at it.",
          "ko": "어플라이언스를 Network Load Balancer 뒤에 두고, 인터넷 게이트웨이가 그것을 가리키게 한다."
        },
        {
          "k": "B",
          "en": "Replace the appliances with security groups and network ACLs.",
          "ko": "어플라이언스를 보안 그룹과 네트워크 ACL로 바꾼다."
        },
        {
          "k": "C",
          "en": "Run one large appliance instance, and route all traffic to its ENI.",
          "ko": "큰 어플라이언스 인스턴스 하나를 두고, 모든 트래픽을 그 ENI로 라우팅한다."
        },
        {
          "k": "D",
          "en": "Use a Gateway Load Balancer with endpoints in the route tables.",
          "ko": "라우팅 테이블에 엔드포인트를 둔 Gateway Load Balancer를 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **Gateway Load Balancer** distributes traffic across a fleet of virtual appliances with health checks, and **GWLB endpoints** in route tables send traffic transparently through the fleet.",
        "ko": "**Gateway Load Balancer**는 상태 확인을 하며 가상 어플라이언스 집합에 트래픽을 분산하고, 라우팅 테이블의 **GWLB 엔드포인트**가 트래픽을 투명하게 그 집합으로 보냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "An NLB is not an inline routing target for an internet gateway and changes the destination.",
          "ko": "NLB는 인터넷 게이트웨이의 인라인 라우팅 대상이 아니고, 목적지가 바뀝니다."
        },
        "B": {
          "en": "The company must use the third-party firewalls, which do deeper inspection.",
          "ko": "회사는 더 깊이 검사하는 서드파티 방화벽을 써야 합니다."
        },
        "C": {
          "en": "A single appliance does not scale and is a single point of failure.",
          "ko": "어플라이언스 하나는 확장되지 않고 단일 장애 지점입니다."
        }
      }
    },
    {
      "id": "real7-v2-47",
      "number": 47,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon EBS",
        "gp3 Throughput",
        "Instance EBS Bandwidth"
      ],
      "question": {
        "en": "A data processing job on an m5.large instance reads a 2 TB gp3 volume and is capped at about 125 MB/s. The job needs about 500 MB/s.\nWhich combination of changes will meet this requirement? (Choose two.)",
        "ko": "m5.large 인스턴스의 데이터 처리 작업이 2TB gp3 볼륨을 읽는데 약 125MB/s에서 막힙니다. 작업에는 약 500MB/s가 필요합니다.\n이 요구 사항을 충족하는 변경 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Raise the gp3 volume throughput to 500 MB/s.",
          "ko": "gp3 볼륨 처리량을 500MB/s로 올린다."
        },
        {
          "k": "B",
          "en": "Increase the size of the gp3 volume to 4 TB.",
          "ko": "gp3 볼륨 크기를 4TB로 늘린다."
        },
        {
          "k": "C",
          "en": "Use an instance type with enough EBS bandwidth.",
          "ko": "EBS 대역폭이 충분한 인스턴스 유형을 쓴다."
        },
        {
          "k": "D",
          "en": "Change the volume to st1.",
          "ko": "볼륨을 st1로 바꾼다."
        },
        {
          "k": "E",
          "en": "Enable EBS fast snapshot restore on the volume.",
          "ko": "볼륨에 EBS 빠른 스냅샷 복원을 켠다."
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "gp3 throughput is provisioned separately from size, with a **125 MB/s baseline**, so it must be raised. The **instance's EBS bandwidth** must also support 500 MB/s, which m5.large cannot sustain.",
        "ko": "gp3 처리량은 크기와 별개로 프로비저닝되며 **기본 125MB/s**라 올려야 합니다. **인스턴스의 EBS 대역폭**도 500MB/s를 지원해야 하는데, m5.large는 이를 지속하지 못합니다."
      },
      "why_wrong": {
        "B": {
          "en": "gp3 throughput does not increase with volume size.",
          "ko": "gp3 처리량은 볼륨 크기에 따라 늘지 않습니다."
        },
        "D": {
          "en": "st1 throughput depends on size and burst credits, and the instance bandwidth limit remains.",
          "ko": "st1 처리량은 크기와 버스트 크레딧에 달려 있고, 인스턴스 대역폭 한도는 남습니다."
        },
        "E": {
          "en": "Fast snapshot restore helps volumes restored from snapshots, not steady throughput.",
          "ko": "빠른 스냅샷 복원은 스냅샷에서 복원한 볼륨에 도움이 될 뿐 지속 처리량과는 무관합니다."
        }
      }
    },
    {
      "id": "real7-v2-48",
      "number": 48,
      "domain": "resilient",
      "tags": [
        "Amazon DynamoDB",
        "Transactions",
        "Data Consistency"
      ],
      "question": {
        "en": "When an order is placed, an application must decrease stock in one DynamoDB table and create an order item in another table. Sometimes one write succeeds and the other fails, leaving the data inconsistent. Both writes must succeed or fail together.\nWhich solution will meet these requirements?",
        "ko": "주문이 들어오면 애플리케이션은 한 DynamoDB 테이블에서 재고를 줄이고 다른 테이블에 주문 항목을 만들어야 합니다. 가끔 한쪽 쓰기만 성공하고 다른 쪽이 실패해 데이터가 어긋납니다. 두 쓰기는 함께 성공하거나 함께 실패해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use BatchWriteItem to write both items in one call.",
          "ko": "BatchWriteItem으로 두 항목을 한 번에 쓴다."
        },
        {
          "k": "B",
          "en": "Enable DynamoDB Streams, and fix failed writes in a Lambda function.",
          "ko": "DynamoDB Streams를 켜고, Lambda 함수에서 실패한 쓰기를 고친다."
        },
        {
          "k": "C",
          "en": "Use TransactWriteItems with a condition that stock is greater than zero.",
          "ko": "재고가 0보다 크다는 조건으로 TransactWriteItems를 쓴다."
        },
        {
          "k": "D",
          "en": "Use strongly consistent reads before each write.",
          "ko": "쓰기마다 그 전에 강력한 일관성 읽기를 쓴다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**TransactWriteItems** applies writes across multiple tables **atomically**: all succeed or none do. A **condition expression** can also prevent selling stock that is not available.",
        "ko": "**TransactWriteItems**는 여러 테이블에 걸친 쓰기를 **원자적으로** 적용해 모두 성공하거나 모두 실패합니다. **조건식**으로 없는 재고를 파는 것도 막을 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "BatchWriteItem is not atomic; individual items can fail.",
          "ko": "BatchWriteItem은 원자적이지 않아 항목마다 실패할 수 있습니다."
        },
        "B": {
          "en": "Repairing afterward leaves a window of inconsistent data and needs custom logic.",
          "ko": "나중에 고치면 데이터가 어긋난 시간이 생기고 직접 로직이 필요합니다."
        },
        "D": {
          "en": "Consistent reads do not make two writes atomic.",
          "ko": "일관성 읽기가 두 쓰기를 원자적으로 만들지는 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-49",
      "number": 49,
      "domain": "cost",
      "tags": [
        "S3 Lifecycle",
        "Transition Request Charges",
        "Small Objects"
      ],
      "question": {
        "en": "A bucket holds 2 billion objects with an average size of 16 KB. A new lifecycle rule would move all objects to S3 Glacier Flexible Retrieval after 30 days. A cost review warns that the rule could increase costs.\nWhich change will make the lifecycle policy cost-effective?",
        "ko": "버킷에 평균 16KB인 객체가 20억 개 있습니다. 새 수명 주기 규칙이 30일 후 모든 객체를 S3 Glacier Flexible Retrieval로 옮기려 합니다. 비용 검토에서 이 규칙이 오히려 비용을 늘릴 수 있다는 경고가 나왔습니다.\n수명 주기 정책을 비용 효율적으로 만드는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add an object size filter so that only objects larger than 128 KB transition.",
          "ko": "128KB보다 큰 객체만 전환되도록 객체 크기 필터를 추가한다."
        },
        {
          "k": "B",
          "en": "Transition the objects to S3 Standard-IA first, and to Glacier after 60 days.",
          "ko": "객체를 먼저 S3 Standard-IA로 옮기고, 60일 후 Glacier로 옮긴다."
        },
        {
          "k": "C",
          "en": "Transition the objects to Glacier Deep Archive instead.",
          "ko": "대신 객체를 Glacier Deep Archive로 옮긴다."
        },
        {
          "k": "D",
          "en": "Enable S3 Intelligent-Tiering for every object in the bucket.",
          "ko": "버킷의 모든 객체에 S3 Intelligent-Tiering을 켠다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Each transition has a **per-request charge**, and Glacier adds **per-object overhead** (about 40 KB of metadata). For billions of tiny objects, these costs exceed the savings, so a **size filter** should skip small objects.",
        "ko": "전환마다 **요청당 요금**이 있고, Glacier는 **객체당 오버헤드**(약 40KB의 메타데이터)를 더합니다. 작은 객체 수십억 개에는 이 비용이 절감액을 넘으므로, **크기 필터**로 작은 객체는 건너뛰어야 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Two transitions per object double the request charges, and Standard-IA bills at least 128 KB per object.",
          "ko": "객체마다 전환이 두 번이라 요청 요금이 두 배가 되고, Standard-IA는 객체당 최소 128KB로 과금합니다."
        },
        "C": {
          "en": "Deep Archive has the same per-object overhead and transition charges.",
          "ko": "Deep Archive도 객체당 오버헤드와 전환 요금이 같습니다."
        },
        "D": {
          "en": "Objects smaller than 128 KB are not tiered, and transitioning billions still has a charge.",
          "ko": "128KB보다 작은 객체는 계층이 바뀌지 않고, 수십억 개를 전환하는 데도 요금이 듭니다."
        }
      }
    },
    {
      "id": "real7-v2-50",
      "number": 50,
      "domain": "secure",
      "tags": [
        "Amazon VPC Lattice",
        "Service-to-Service Auth",
        "Auth Policies"
      ],
      "question": {
        "en": "Microservices owned by many teams run on EC2, ECS, and Lambda across several VPCs and accounts. The company wants service-to-service connectivity without peering or transit gateways, and IAM-based authorization for each service call.\nWhich solution will meet these requirements?",
        "ko": "여러 팀의 마이크로서비스가 여러 VPC와 계정의 EC2, ECS, Lambda에서 실행됩니다. 회사는 피어링이나 전송 게이트웨이 없이 서비스 간 연결을 원하며, 서비스 호출마다 IAM 기반 권한 부여를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create VPC peering connections between all VPCs, and use security groups.",
          "ko": "모든 VPC 사이에 VPC 피어링 연결을 만들고, 보안 그룹을 쓴다."
        },
        {
          "k": "B",
          "en": "Use Amazon VPC Lattice with a service network and auth policies.",
          "ko": "서비스 네트워크와 인증 정책이 있는 Amazon VPC Lattice를 쓴다."
        },
        {
          "k": "C",
          "en": "Expose each service through a public ALB with AWS WAF.",
          "ko": "AWS WAF가 있는 퍼블릭 ALB로 서비스마다 노출한다."
        },
        {
          "k": "D",
          "en": "Publish each service as an API Gateway API with API keys.",
          "ko": "서비스마다 API 키가 있는 API Gateway API로 게시한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**VPC Lattice** connects services across VPCs and accounts through a **service network** without peering, and **auth policies** use IAM (SigV4) to authorize each request.",
        "ko": "**VPC Lattice**는 피어링 없이 **서비스 네트워크**로 VPC와 계정에 걸쳐 서비스를 연결하고, **인증 정책**이 IAM(SigV4)으로 요청마다 권한을 부여합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Peering is excluded, and security groups do not provide per-call IAM authorization.",
          "ko": "피어링은 제외되었고, 보안 그룹은 호출마다 IAM 권한 부여를 하지 않습니다."
        },
        "C": {
          "en": "Public endpoints expose internal services, and WAF does not do IAM authorization.",
          "ko": "퍼블릭 엔드포인트는 내부 서비스를 노출하고, WAF는 IAM 권한 부여를 하지 않습니다."
        },
        "D": {
          "en": "API keys identify callers but are not an authorization mechanism.",
          "ko": "API 키는 호출자를 식별할 뿐 권한 부여 수단이 아닙니다."
        }
      }
    },
    {
      "id": "real7-v2-51",
      "number": 51,
      "domain": "performance",
      "tags": [
        "AWS IoT Core",
        "Rules Engine",
        "Device Telemetry"
      ],
      "question": {
        "en": "Millions of connected devices send small MQTT messages. Temperature values must go to a time-series store, alarm readings above a threshold must trigger a Lambda function, and raw messages must be archived in S3, with no servers to manage.\nWhich solution will meet these requirements?",
        "ko": "연결된 기기 수백만 대가 작은 MQTT 메시지를 보냅니다. 온도 값은 시계열 저장소로, 임계값을 넘는 경보 값은 Lambda 함수 호출로, 원본 메시지는 S3 보관으로 가야 하며, 관리할 서버가 없어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run an MQTT broker cluster on EC2, and write consumers for each destination.",
          "ko": "EC2에서 MQTT 브로커 클러스터를 실행하고, 대상마다 소비자를 작성한다."
        },
        {
          "k": "B",
          "en": "Have the devices write directly to Amazon Kinesis Data Streams.",
          "ko": "기기가 Amazon Kinesis Data Streams에 직접 쓰게 한다."
        },
        {
          "k": "C",
          "en": "Send the messages to Amazon SQS, and process them with one Lambda function.",
          "ko": "메시지를 Amazon SQS로 보내고, Lambda 함수 하나로 처리한다."
        },
        {
          "k": "D",
          "en": "Connect the devices to AWS IoT Core, and route messages with IoT rules.",
          "ko": "기기를 AWS IoT Core에 연결하고, IoT 규칙으로 메시지를 라우팅한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**AWS IoT Core** is a managed MQTT broker that scales to millions of devices. The **rules engine** uses SQL to filter messages and route them to Timestream, Lambda, S3, and other targets.",
        "ko": "**AWS IoT Core**는 수백만 대의 기기로 확장되는 관리형 MQTT 브로커입니다. **규칙 엔진**은 SQL로 메시지를 걸러 Timestream, Lambda, S3 등으로 라우팅합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A self-managed broker is a server fleet to manage.",
          "ko": "자체 관리형 브로커는 관리해야 할 서버 집합입니다."
        },
        "B": {
          "en": "Kinesis does not speak MQTT, and devices would need AWS credentials and custom routing.",
          "ko": "Kinesis는 MQTT를 쓰지 않고, 기기에 AWS 자격 증명과 직접 라우팅이 필요합니다."
        },
        "C": {
          "en": "SQS does not support MQTT, and one function would need custom routing for every destination.",
          "ko": "SQS는 MQTT를 지원하지 않고, 함수 하나가 대상마다 직접 라우팅을 해야 합니다."
        }
      }
    },
    {
      "id": "real7-v2-52",
      "number": 52,
      "domain": "cost",
      "tags": [
        "AWS Data Exports",
        "Cost and Usage Report",
        "Amazon Athena"
      ],
      "question": {
        "en": "A FinOps team wants to build custom cost reports with SQL, using hourly, line-item billing data for all accounts, including resource IDs and tags. The data must be refreshed automatically.\nWhich solution will meet these requirements?",
        "ko": "FinOps팀은 리소스 ID와 태그를 포함한 모든 계정의 시간별 항목 단위 결제 데이터로 SQL 기반 사용자 지정 비용 보고서를 만들려 합니다. 데이터는 자동으로 새로 고쳐져야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Query a CUR 2.0 export from AWS Data Exports with Athena.",
          "ko": "AWS Data Exports의 CUR 2.0 내보내기를 Athena로 쿼리한다."
        },
        {
          "k": "B",
          "en": "Download monthly invoices as PDFs from the Billing console.",
          "ko": "결제 콘솔에서 월간 청구서를 PDF로 내려받는다."
        },
        {
          "k": "C",
          "en": "Use the Cost Explorer API to pull daily totals for each service.",
          "ko": "Cost Explorer API로 서비스마다 일별 합계를 가져온다."
        },
        {
          "k": "D",
          "en": "Create AWS Budgets reports for each account.",
          "ko": "계정마다 AWS Budgets 보고서를 만든다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**AWS Data Exports** delivers the **Cost and Usage Report (CUR 2.0)** with hourly, line-item data, including resource IDs and tags, to S3 on a schedule, where **Athena** can query it with SQL.",
        "ko": "**AWS Data Exports**는 리소스 ID와 태그를 포함한 시간별 항목 단위 데이터인 **비용 및 사용 보고서(CUR 2.0)**를 정기적으로 S3에 전달하고, **Athena**가 이를 SQL로 쿼리합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Invoices are summaries, not line-item data that can be queried with SQL.",
          "ko": "청구서는 요약일 뿐 SQL로 쿼리할 항목 단위 데이터가 아닙니다."
        },
        "C": {
          "en": "Cost Explorer returns aggregated data, not full line items with resource IDs.",
          "ko": "Cost Explorer는 집계된 데이터를 돌려줄 뿐 리소스 ID가 있는 전체 항목은 아닙니다."
        },
        "D": {
          "en": "Budgets track thresholds and do not provide line-item data.",
          "ko": "Budgets는 임계값을 추적할 뿐 항목 단위 데이터를 제공하지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-53",
      "number": 53,
      "domain": "performance",
      "tags": [
        "Amazon Redshift",
        "Data Sharing",
        "Workload Isolation"
      ],
      "question": {
        "en": "A central Redshift cluster loads company data. On the same cluster, heavy queries from the marketing team slow down the finance team's reports. Both teams need access to the same live data without copying it.\nWhich solution will meet these requirements?",
        "ko": "중앙 Redshift 클러스터가 회사 데이터를 적재합니다. 같은 클러스터에서 마케팅팀의 무거운 쿼리가 재무팀 보고서를 느리게 합니다. 두 팀 모두 데이터를 복사하지 않고 같은 최신 데이터에 접근해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Unload the data to S3 every night, and give marketing Athena access.",
          "ko": "매일 밤 데이터를 S3로 내보내고, 마케팅에 Athena 접근을 준다."
        },
        {
          "k": "B",
          "en": "Create a second cluster for marketing, and copy the data with nightly ETL.",
          "ko": "마케팅용 두 번째 클러스터를 만들고, 야간 ETL로 데이터를 복사한다."
        },
        {
          "k": "C",
          "en": "Use data sharing with a marketing consumer workgroup.",
          "ko": "마케팅 소비자 작업 그룹과 데이터 공유를 쓴다."
        },
        {
          "k": "D",
          "en": "Add more nodes to the central cluster.",
          "ko": "중앙 클러스터에 노드를 더 추가한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Redshift data sharing** gives a separate consumer cluster or Serverless workgroup live, read-only access to the producer's data **without copying it**, so marketing's queries use their own compute.",
        "ko": "**Redshift 데이터 공유**는 별도의 소비자 클러스터나 Serverless 작업 그룹에 생산자 데이터에 대한 실시간 읽기 전용 접근을 **복사 없이** 주므로, 마케팅 쿼리는 자체 컴퓨팅을 씁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Nightly unloads are copies and are not live.",
          "ko": "야간 내보내기는 복사본이고 최신이 아닙니다."
        },
        "B": {
          "en": "Nightly ETL copies data and is not live.",
          "ko": "야간 ETL은 데이터를 복사하고 최신이 아닙니다."
        },
        "D": {
          "en": "More nodes help, but both teams still compete on the same compute.",
          "ko": "노드를 늘리면 도움은 되지만, 두 팀은 여전히 같은 컴퓨팅을 두고 경쟁합니다."
        }
      }
    },
    {
      "id": "real7-v2-54",
      "number": 54,
      "domain": "resilient",
      "tags": [
        "Elastic Load Balancing",
        "Health Check Design",
        "Application Health"
      ],
      "question": {
        "en": "An ALB health check uses TCP on port 80. When the application's worker threads hang, the instance still accepts TCP connections, so the ALB keeps sending traffic to it and users see timeouts.\nWhich solution will meet these requirements?",
        "ko": "ALB 상태 확인이 80번 포트 TCP를 씁니다. 애플리케이션 워커 스레드가 멈춰도 인스턴스는 여전히 TCP 연결을 받아서, ALB가 계속 그곳으로 트래픽을 보내고 사용자는 시간 초과를 겪습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Lower the TCP health check interval to 5 seconds and the threshold to 2.",
          "ko": "TCP 상태 확인 간격을 5초, 임계값을 2로 낮춘다."
        },
        {
          "k": "B",
          "en": "Use an HTTP health check on a /health path that verifies the application.",
          "ko": "애플리케이션을 검증하는 /health 경로에 HTTP 상태 확인을 쓴다."
        },
        {
          "k": "C",
          "en": "Change the Auto Scaling group's health check type to EC2.",
          "ko": "Auto Scaling 그룹의 상태 확인 유형을 EC2로 바꾼다."
        },
        {
          "k": "D",
          "en": "Enable cross-zone load balancing.",
          "ko": "교차 영역 로드 밸런싱을 켠다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "An **HTTP health check** on a path that the application serves only when it is working (and that checks key dependencies) detects hung workers, so the ALB stops routing to the instance.",
        "ko": "애플리케이션이 정상일 때만 응답하는(그리고 주요 의존성을 확인하는) 경로에 대한 **HTTP 상태 확인**은 멈춘 워커를 탐지해, ALB가 그 인스턴스로 라우팅하지 않게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Faster TCP checks still succeed while the application is hung.",
          "ko": "더 빠른 TCP 확인도 애플리케이션이 멈춘 동안 여전히 성공합니다."
        },
        "C": {
          "en": "EC2 status checks see only the instance, not the application.",
          "ko": "EC2 상태 확인은 인스턴스만 볼 뿐 애플리케이션은 보지 않습니다."
        },
        "D": {
          "en": "Cross-zone balancing does not detect unhealthy applications.",
          "ko": "교차 영역 분산은 비정상 애플리케이션을 탐지하지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-55",
      "number": 55,
      "domain": "secure",
      "tags": [
        "EC2 Image Builder",
        "Hardened AMIs",
        "Automated Patching"
      ],
      "question": {
        "en": "A company requires that every new EC2 instance starts from an AMI that includes the latest OS patches, CIS hardening, and security agents, and that is tested before it is shared with accounts. A new AMI must be produced every month without manual steps.\nWhich solution will meet these requirements?",
        "ko": "회사는 모든 새 EC2 인스턴스가 최신 OS 패치, CIS 강화, 보안 에이전트를 포함하고 계정에 공유되기 전에 테스트된 AMI에서 시작하기를 요구합니다. 수동 단계 없이 매월 새 AMI를 만들어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Patch each running instance monthly with Systems Manager Patch Manager.",
          "ko": "Systems Manager Patch Manager로 실행 중인 인스턴스마다 매월 패치한다."
        },
        {
          "k": "B",
          "en": "Use a user data script that installs patches and agents at every launch.",
          "ko": "시작할 때마다 패치와 에이전트를 설치하는 사용자 데이터 스크립트를 쓴다."
        },
        {
          "k": "C",
          "en": "Have an engineer build and test the AMI manually each month.",
          "ko": "엔지니어가 매월 AMI를 수동으로 만들고 테스트한다."
        },
        {
          "k": "D",
          "en": "Use an EC2 Image Builder pipeline with components, tests, and distribution.",
          "ko": "구성 요소, 테스트, 배포를 갖춘 EC2 Image Builder 파이프라인을 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "An **EC2 Image Builder** pipeline builds AMIs on a schedule with patching and hardening **components**, runs **tests**, and **distributes** the approved AMI to accounts and Regions.",
        "ko": "**EC2 Image Builder** 파이프라인은 패치와 강화 **구성 요소**로 일정에 따라 AMI를 만들고, **테스트**를 실행하며, 승인된 AMI를 계정과 리전에 **배포**합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Patching running instances does not produce a tested AMI for new launches.",
          "ko": "실행 중인 인스턴스 패치로는 새 시작용 테스트된 AMI가 만들어지지 않습니다."
        },
        "B": {
          "en": "Launch-time scripts slow every launch and are not tested in advance.",
          "ko": "시작 시 스크립트는 매번 시작을 느리게 하고, 미리 테스트되지 않습니다."
        },
        "C": {
          "en": "Manual steps are not allowed.",
          "ko": "수동 단계는 허용되지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-56",
      "number": 56,
      "domain": "resilient",
      "tags": [
        "AWS Lambda",
        "VPC Configuration",
        "Multi-AZ Subnets"
      ],
      "question": {
        "en": "A VPC-connected Lambda function is configured with only one private subnet. During an AZ outage, the function failed even though the RDS Multi-AZ database failed over successfully. The function also needs to reach an external API on the internet.\nWhich solution will improve resilience?",
        "ko": "VPC에 연결된 Lambda 함수가 프라이빗 서브넷 하나로만 구성되어 있습니다. AZ 장애 때 RDS 다중 AZ 데이터베이스는 장애 조치에 성공했지만 함수는 실패했습니다. 함수는 인터넷의 외부 API에도 닿아야 합니다.\n복원력을 개선하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use private subnets in two or more AZs, each routed to a NAT gateway in its own AZ.",
          "ko": "둘 이상의 AZ에 프라이빗 서브넷을 쓰고, 각각 자기 AZ의 NAT 게이트웨이로 라우팅한다."
        },
        {
          "k": "B",
          "en": "Attach the function to public subnets in two AZs so that it gets public IP addresses.",
          "ko": "퍼블릭 IP 주소를 받도록 함수를 두 AZ의 퍼블릭 서브넷에 연결한다."
        },
        {
          "k": "C",
          "en": "Keep the single subnet, and increase the function's reserved concurrency.",
          "ko": "서브넷 하나를 유지하고, 함수의 예약된 동시성을 늘린다."
        },
        {
          "k": "D",
          "en": "Remove the function from the VPC, and make the database publicly accessible.",
          "ko": "함수를 VPC에서 빼고, 데이터베이스를 퍼블릭으로 공개한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Lambda places ENIs in the configured subnets, so **subnets in multiple AZs** let it run when one AZ fails. A **NAT gateway in each AZ** avoids depending on a single AZ for internet access.",
        "ko": "Lambda는 구성된 서브넷에 ENI를 두므로, **여러 AZ의 서브넷**이 있으면 한 AZ가 장애 나도 실행됩니다. **AZ마다 NAT 게이트웨이**를 두면 인터넷 접근이 단일 AZ에 의존하지 않습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Lambda functions in a VPC do not get public IPs, even in public subnets, so internet access breaks.",
          "ko": "VPC의 Lambda 함수는 퍼블릭 서브넷에서도 퍼블릭 IP를 받지 않아 인터넷 접근이 끊깁니다."
        },
        "C": {
          "en": "Concurrency does not help when the only subnet's AZ is down.",
          "ko": "유일한 서브넷의 AZ가 다운되면 동시성은 도움이 되지 않습니다."
        },
        "D": {
          "en": "Exposing the database to the internet is a serious security risk.",
          "ko": "데이터베이스를 인터넷에 노출하는 것은 심각한 보안 위험입니다."
        }
      }
    },
    {
      "id": "real7-v2-57",
      "number": 57,
      "domain": "resilient",
      "tags": [
        "AWS Health",
        "Amazon EventBridge",
        "Scheduled Maintenance"
      ],
      "question": {
        "en": "AWS sometimes schedules EC2 instance retirements because of degraded hardware. The operations team often misses the notification emails, and instances stop unexpectedly. The company wants affected instances to be stopped and started automatically ahead of the scheduled date.\nWhich solution will meet these requirements?",
        "ko": "AWS는 하드웨어 성능 저하 때문에 가끔 EC2 인스턴스 폐기를 예약합니다. 운영팀은 알림 메일을 자주 놓치고, 인스턴스가 예기치 않게 중지됩니다. 회사는 영향받는 인스턴스가 예정일 전에 자동으로 중지·시작되기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a CloudWatch alarm on StatusCheckFailed_System with the recover action.",
          "ko": "StatusCheckFailed_System에 recover 작업이 있는 CloudWatch 경보를 만든다."
        },
        {
          "k": "B",
          "en": "Run a daily script that calls DescribeInstanceStatus and emails the team.",
          "ko": "DescribeInstanceStatus를 호출해 팀에 메일을 보내는 일일 스크립트를 실행한다."
        },
        {
          "k": "C",
          "en": "Run stop/start automation from AWS Health events via EventBridge.",
          "ko": "EventBridge로 AWS Health 이벤트에서 중지·시작 자동화를 실행한다."
        },
        {
          "k": "D",
          "en": "Enable termination protection on all instances.",
          "ko": "모든 인스턴스에 종료 방지를 켠다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS Health** sends scheduled change events, such as instance retirement, to **EventBridge**. A rule can run a Systems Manager Automation that stops and starts the instance, which moves it to healthy hardware.",
        "ko": "**AWS Health**는 인스턴스 폐기 같은 예약 변경 이벤트를 **EventBridge**로 보냅니다. 규칙이 인스턴스를 중지·시작하는 Systems Manager Automation을 실행하면 인스턴스가 정상 하드웨어로 옮겨집니다."
      },
      "why_wrong": {
        "A": {
          "en": "The recover action responds after a system check fails, not before a scheduled retirement.",
          "ko": "recover 작업은 시스템 확인이 실패한 뒤에 대응할 뿐 예정된 폐기 전에 하지 않습니다."
        },
        "B": {
          "en": "An email still needs a person to act, so it is not automatic.",
          "ko": "메일은 여전히 사람이 조치해야 해서 자동이 아닙니다."
        },
        "D": {
          "en": "Termination protection does not prevent retirement or the instance from stopping.",
          "ko": "종료 방지는 폐기나 인스턴스 중지를 막지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-58",
      "number": 58,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "kms:ViaService",
        "Key Usage Restriction"
      ],
      "question": {
        "en": "A customer managed KMS key encrypts data in Amazon S3. The security team wants the key to be usable only when S3 requests it on behalf of a principal, not when a principal calls KMS directly, such as with the AWS CLI.\nWhich solution will meet these requirements?",
        "ko": "고객 관리형 KMS 키가 Amazon S3의 데이터를 암호화합니다. 보안팀은 주체가 AWS CLI처럼 KMS를 직접 호출할 때가 아니라, S3가 주체를 대신해 요청할 때만 키를 쓸 수 있기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a kms:ViaService condition for S3 to the key policy.",
          "ko": "키 정책에 S3에 대한 kms:ViaService 조건을 추가한다."
        },
        {
          "k": "B",
          "en": "Enable automatic rotation for the key.",
          "ko": "키에 자동 교체를 켠다."
        },
        {
          "k": "C",
          "en": "Create a grant for the S3 service principal.",
          "ko": "S3 서비스 주체에 대한 권한 부여를 만든다."
        },
        {
          "k": "D",
          "en": "Add an aws:SourceIp condition for the office network in the key policy.",
          "ko": "키 정책에 사무실 네트워크에 대한 aws:SourceIp 조건을 추가한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "The **kms:ViaService** condition key allows key use only when the request comes through a specified AWS service, such as s3.<Region>.amazonaws.com, which blocks direct KMS calls.",
        "ko": "**kms:ViaService** 조건 키는 s3.<리전>.amazonaws.com 같은 지정된 AWS 서비스를 거친 요청에만 키 사용을 허용해, KMS 직접 호출을 막습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Rotation changes key material, not who can use the key or how.",
          "ko": "교체는 키 자료를 바꿀 뿐 누가 어떻게 키를 쓸지는 바꾸지 않습니다."
        },
        "C": {
          "en": "S3 uses the caller's permissions; a grant does not stop direct calls.",
          "ko": "S3는 호출자의 권한을 쓰며, 권한 부여는 직접 호출을 막지 않습니다."
        },
        "D": {
          "en": "An IP condition still allows direct KMS calls from the office network.",
          "ko": "IP 조건은 사무실 네트워크에서의 KMS 직접 호출을 여전히 허용합니다."
        }
      }
    },
    {
      "id": "real7-v2-59",
      "number": 59,
      "domain": "cost",
      "tags": [
        "AWS Cost Categories",
        "Chargeback",
        "Business Units"
      ],
      "question": {
        "en": "A company has 150 accounts and inconsistent tags. The finance team wants monthly cost reports grouped by business unit, using rules based on accounts, tags, and services, and the groups must appear in Cost Explorer and the Cost and Usage Report.\nWhich solution will meet these requirements with the LEAST effort?",
        "ko": "회사에는 계정 150개와 일관성 없는 태그가 있습니다. 재무팀은 계정, 태그, 서비스 기반 규칙으로 사업부별로 묶은 월간 비용 보고서를 원하며, 이 그룹은 Cost Explorer와 비용 및 사용 보고서에 나타나야 합니다.\n가장 적은 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Retag every resource in all 150 accounts with a BusinessUnit tag.",
          "ko": "150개 계정의 모든 리소스에 BusinessUnit 태그를 다시 붙인다."
        },
        {
          "k": "B",
          "en": "Map costs to business units with AWS Cost Categories.",
          "ko": "AWS Cost Categories로 비용을 사업부에 매핑한다."
        },
        {
          "k": "C",
          "en": "Create a separate AWS Budget for each business unit.",
          "ko": "사업부마다 별도의 AWS Budget을 만든다."
        },
        {
          "k": "D",
          "en": "Export billing data to a spreadsheet, and group it manually.",
          "ko": "결제 데이터를 스프레드시트로 내보내고, 수동으로 묶는다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**AWS Cost Categories** group costs with rules based on accounts, tags, services, and more. The categories appear in **Cost Explorer**, **Budgets**, and the **CUR**.",
        "ko": "**AWS Cost Categories**는 계정, 태그, 서비스 등 규칙으로 비용을 묶습니다. 이 범주는 **Cost Explorer**, **Budgets**, **CUR**에 나타납니다."
      },
      "why_wrong": {
        "A": {
          "en": "Retagging 150 accounts is a large effort and does not cover untaggable costs.",
          "ko": "150개 계정을 다시 태그하는 것은 큰 작업이고, 태그할 수 없는 비용은 다루지 못합니다."
        },
        "C": {
          "en": "Budgets track spending limits; they do not define cost groups for reports.",
          "ko": "Budgets는 지출 한도를 추적할 뿐 보고서용 비용 그룹을 정의하지 않습니다."
        },
        "D": {
          "en": "Manual grouping is error-prone and repeated every month.",
          "ko": "수동 그룹화는 실수가 잦고 매월 반복해야 합니다."
        }
      }
    },
    {
      "id": "real7-v2-60",
      "number": 60,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon Transcribe",
        "Amazon Translate",
        "Multilingual Support"
      ],
      "question": {
        "en": "A global support center wants recorded Spanish and Japanese customer calls to be converted automatically into English text that English-speaking agents can review. The company has no ML expertise.\nWhich combination of services will meet these requirements? (Choose two.)",
        "ko": "글로벌 지원 센터는 녹음된 스페인어·일본어 고객 통화를 자동으로 영어 텍스트로 바꿔 영어권 상담원이 검토하게 하려 합니다. 회사에는 ML 전문성이 없습니다.\n이 요구 사항을 충족하는 서비스 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Polly to read the recordings",
          "ko": "녹음을 읽을 Amazon Polly"
        },
        {
          "k": "B",
          "en": "Amazon Transcribe to convert the recordings to text in the original language",
          "ko": "녹음을 원래 언어의 텍스트로 바꿀 Amazon Transcribe"
        },
        {
          "k": "C",
          "en": "Amazon Comprehend to detect the language of the recordings",
          "ko": "녹음의 언어를 탐지할 Amazon Comprehend"
        },
        {
          "k": "D",
          "en": "Amazon Lex to understand the callers' intents",
          "ko": "발신자의 의도를 이해할 Amazon Lex"
        },
        {
          "k": "E",
          "en": "Amazon Translate to translate the text into English",
          "ko": "텍스트를 영어로 번역할 Amazon Translate"
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "**Amazon Transcribe** converts speech to text in the source language, and **Amazon Translate** translates that text into English. Both are managed services that need no ML expertise.",
        "ko": "**Amazon Transcribe**는 음성을 원래 언어의 텍스트로 바꾸고, **Amazon Translate**는 그 텍스트를 영어로 번역합니다. 둘 다 ML 전문성이 필요 없는 관리형 서비스입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Polly converts text to speech, the opposite direction.",
          "ko": "Polly는 텍스트를 음성으로 바꾸므로 방향이 반대입니다."
        },
        "C": {
          "en": "Comprehend works on text, not audio, and detecting the language does not translate it.",
          "ko": "Comprehend는 오디오가 아니라 텍스트에 동작하고, 언어 탐지는 번역이 아닙니다."
        },
        "D": {
          "en": "Lex builds live conversational bots and does not translate recorded calls.",
          "ko": "Lex는 실시간 대화형 봇을 만들 뿐 녹음된 통화를 번역하지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-61",
      "number": 61,
      "domain": "performance",
      "tags": [
        "Amazon ECS",
        "GPU Workloads",
        "Launch Type"
      ],
      "question": {
        "en": "A team wants to run GPU-accelerated inference containers on Amazon ECS. It first tried AWS Fargate, but the tasks could not be given GPUs. The team still wants ECS to manage scaling of the underlying capacity.\nWhich solution will meet these requirements?",
        "ko": "팀은 Amazon ECS에서 GPU 가속 추론 컨테이너를 실행하려고 먼저 AWS Fargate를 시도했지만, 작업에 GPU를 줄 수 없었습니다. 팀은 여전히 ECS가 기반 용량의 확장을 관리하기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the Fargate task size to the maximum vCPU and memory.",
          "ko": "Fargate 작업 크기를 최대 vCPU와 메모리로 늘린다."
        },
        {
          "k": "B",
          "en": "Use Fargate Spot with a larger task size for the inference tasks.",
          "ko": "추론 작업에 더 큰 작업 크기의 Fargate Spot을 쓴다."
        },
        {
          "k": "C",
          "en": "Run the containers on AWS Lambda with container images.",
          "ko": "컨테이너 이미지로 AWS Lambda에서 컨테이너를 실행한다."
        },
        {
          "k": "D",
          "en": "Use the EC2 launch type with a GPU capacity provider.",
          "ko": "GPU 용량 공급자와 함께 EC2 시작 유형을 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Fargate does not support GPUs. The **EC2 launch type** with **GPU instances** (such as g5) and an **Auto Scaling group capacity provider** with managed scaling lets ECS assign GPUs to tasks and scale capacity.",
        "ko": "Fargate는 GPU를 지원하지 않습니다. **GPU 인스턴스**(g5 등)를 쓰는 **EC2 시작 유형**과 관리형 확장을 켠 **Auto Scaling 그룹 용량 공급자**를 쓰면 ECS가 작업에 GPU를 할당하고 용량을 확장합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Larger Fargate tasks still have no GPU.",
          "ko": "Fargate 작업을 키워도 여전히 GPU가 없습니다."
        },
        "B": {
          "en": "Fargate Spot has the same lack of GPU support.",
          "ko": "Fargate Spot도 똑같이 GPU를 지원하지 않습니다."
        },
        "C": {
          "en": "Lambda does not provide GPUs.",
          "ko": "Lambda는 GPU를 제공하지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-62",
      "number": 62,
      "domain": "secure",
      "tags": [
        "Amazon Verified Permissions",
        "Fine-Grained Authorization",
        "Cedar"
      ],
      "question": {
        "en": "A SaaS application has complex in-app authorization rules, such as \"Managers can approve expenses under $5,000 in their own department.\" The rules are hard-coded across many services and are hard to audit. The company wants to manage the rules centrally as policies.\nWhich solution will meet these requirements?",
        "ko": "SaaS 애플리케이션에는 \"관리자는 자기 부서의 5,000달러 미만 경비를 승인할 수 있다\" 같은 복잡한 앱 내 권한 규칙이 있습니다. 규칙은 여러 서비스에 하드코딩되어 있어 감사하기 어렵습니다. 회사는 규칙을 정책으로 중앙에서 관리하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an IAM role for every combination of department and approval limit.",
          "ko": "부서와 승인 한도 조합마다 IAM 역할을 만든다."
        },
        {
          "k": "B",
          "en": "Store the rules in a DynamoDB table, and read them in each service.",
          "ko": "규칙을 DynamoDB 테이블에 저장하고, 서비스마다 읽는다."
        },
        {
          "k": "C",
          "en": "Use Amazon Verified Permissions with Cedar policies for the rules.",
          "ko": "규칙에 Cedar 정책을 쓰는 Amazon Verified Permissions를 쓴다."
        },
        {
          "k": "D",
          "en": "Use Amazon Cognito groups to represent each rule.",
          "ko": "Amazon Cognito 그룹으로 규칙마다 표현한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Amazon Verified Permissions** stores fine-grained application authorization rules as **Cedar** policies and evaluates them centrally, so services ask \"is this allowed?\" instead of hard-coding rules.",
        "ko": "**Amazon Verified Permissions**는 세분화된 애플리케이션 권한 규칙을 **Cedar** 정책으로 저장하고 중앙에서 평가하므로, 서비스는 규칙을 하드코딩하지 않고 \"허용되는가?\"만 묻습니다."
      },
      "why_wrong": {
        "A": {
          "en": "IAM controls access to AWS resources, not business rules inside an application, and roles would multiply.",
          "ko": "IAM은 AWS 리소스 접근을 통제할 뿐 애플리케이션 안의 비즈니스 규칙은 아니며, 역할이 끝없이 늘어납니다."
        },
        "B": {
          "en": "Each service still needs its own evaluation logic, which is custom and hard to audit.",
          "ko": "서비스마다 여전히 평가 로직이 필요하며, 이는 직접 만든 것이라 감사하기 어렵습니다."
        },
        "D": {
          "en": "Groups cannot express conditions such as amount limits or department matching.",
          "ko": "그룹으로는 금액 한도나 부서 일치 같은 조건을 표현할 수 없습니다."
        }
      }
    },
    {
      "id": "real7-v2-63",
      "number": 63,
      "domain": "secure",
      "tags": [
        "IAM Access Analyzer",
        "Policy Generation",
        "Least Privilege"
      ],
      "question": {
        "en": "During development, an application role was given AdministratorAccess. Before going to production, the team wants a least-privilege policy based on the actions the role actually used over the last 90 days, with minimal manual work.\nWhich solution will meet these requirements?",
        "ko": "개발 중 애플리케이션 역할에 AdministratorAccess를 줬습니다. 운영에 들어가기 전, 팀은 최소한의 수작업으로 지난 90일간 역할이 실제로 쓴 작업에 기반한 최소 권한 정책을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use IAM Access Analyzer to generate a policy from the role's CloudTrail activity.",
          "ko": "IAM Access Analyzer로 역할의 CloudTrail 활동에서 정책을 생성한다."
        },
        {
          "k": "B",
          "en": "Replace AdministratorAccess with PowerUserAccess.",
          "ko": "AdministratorAccess를 PowerUserAccess로 바꾼다."
        },
        {
          "k": "C",
          "en": "Review the role's last accessed information, and write the policy by hand.",
          "ko": "역할의 마지막 액세스 정보를 검토하고, 정책을 직접 작성한다."
        },
        {
          "k": "D",
          "en": "Attach a permissions boundary of ReadOnlyAccess to the role.",
          "ko": "역할에 ReadOnlyAccess 권한 경계를 연결한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**IAM Access Analyzer policy generation** reviews the role's **CloudTrail** activity and generates a policy that includes only the actions and services the role actually used.",
        "ko": "**IAM Access Analyzer 정책 생성**은 역할의 **CloudTrail** 활동을 검토해, 역할이 실제로 쓴 작업과 서비스만 포함한 정책을 생성합니다."
      },
      "why_wrong": {
        "B": {
          "en": "PowerUserAccess is still very broad and not least privilege.",
          "ko": "PowerUserAccess도 여전히 매우 넓어 최소 권한이 아닙니다."
        },
        "C": {
          "en": "Last accessed data shows services, not every action, and writing by hand is manual work.",
          "ko": "마지막 액세스 데이터는 서비스만 보여 줄 뿐 모든 작업은 아니고, 직접 작성은 수작업입니다."
        },
        "D": {
          "en": "A read-only boundary would break any write actions the application needs.",
          "ko": "읽기 전용 경계는 애플리케이션에 필요한 쓰기 작업을 깨뜨립니다."
        }
      }
    },
    {
      "id": "real7-v2-64",
      "number": 64,
      "domain": "resilient",
      "tags": [
        "Amazon Aurora",
        "Failover Priority",
        "Replica Tiers"
      ],
      "question": {
        "en": "An Aurora cluster has one large replica that should take over as the writer and two small replicas used for reporting. During a test failover, Aurora promoted a small reporting replica, and performance dropped.\nWhich solution will meet these requirements?",
        "ko": "Aurora 클러스터에 쓰기 인스턴스를 넘겨받을 큰 복제본 하나와 보고용 작은 복제본 두 개가 있습니다. 장애 조치 테스트에서 Aurora가 작은 보고용 복제본을 승격해 성능이 떨어졌습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Make all three replicas the same size as the writer.",
          "ko": "복제본 세 개를 모두 쓰기 인스턴스와 같은 크기로 만든다."
        },
        {
          "k": "B",
          "en": "Give the large replica the highest failover tier.",
          "ko": "큰 복제본에 가장 높은 장애 조치 계층을 준다."
        },
        {
          "k": "C",
          "en": "Put the large replica behind a custom endpoint for writes.",
          "ko": "쓰기용으로 큰 복제본을 사용자 지정 엔드포인트 뒤에 둔다."
        },
        {
          "k": "D",
          "en": "Enable Aurora Global Database for the cluster.",
          "ko": "클러스터에 Aurora Global Database를 켠다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Aurora promotes the replica with the highest **failover priority tier** (tier 0 is highest). Setting the large replica to **tier 0** and the reporting replicas to a lower tier such as 15 makes the large one the failover target.",
        "ko": "Aurora는 **장애 조치 우선순위 계층**이 가장 높은 복제본(0 계층이 최고)을 승격합니다. 큰 복제본을 **0 계층**, 보고용 복제본을 15 같은 낮은 계층으로 두면 큰 복제본이 장애 조치 대상이 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Sizing all replicas up works but adds cost the company does not need.",
          "ko": "모든 복제본을 키우면 동작하지만 회사에 필요 없는 비용이 듭니다."
        },
        "C": {
          "en": "Endpoints route reads; they do not decide which replica is promoted.",
          "ko": "엔드포인트는 읽기를 라우팅할 뿐 어느 복제본이 승격될지 정하지 않습니다."
        },
        "D": {
          "en": "Global Database adds cross-Region replicas; it does not set in-cluster failover order.",
          "ko": "Global Database는 리전 간 복제본을 더할 뿐 클러스터 안의 장애 조치 순서는 정하지 않습니다."
        }
      }
    },
    {
      "id": "real7-v2-65",
      "number": 65,
      "domain": "cost",
      "tags": [
        "Amazon WorkSpaces",
        "AutoStop Running Mode",
        "Part-Time Users"
      ],
      "question": {
        "en": "A company provides Amazon WorkSpaces to 500 contractors who use them about 40 hours per month. The WorkSpaces use AlwaysOn running mode with monthly billing.\nWhich change will reduce costs the MOST?",
        "ko": "회사는 계약직 직원 500명에게 Amazon WorkSpaces를 제공하며, 이들은 한 달에 약 40시간 씁니다. WorkSpaces는 월 단위 과금의 AlwaysOn 실행 모드를 씁니다.\n비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change the WorkSpaces to a larger bundle with more CPUs.",
          "ko": "WorkSpaces를 CPU가 더 많은 큰 번들로 바꾼다."
        },
        {
          "k": "B",
          "en": "Keep AlwaysOn mode, and reduce the root volume size.",
          "ko": "AlwaysOn 모드를 유지하고, 루트 볼륨 크기를 줄인다."
        },
        {
          "k": "C",
          "en": "Replace the WorkSpaces with EC2 instances that run 24/7.",
          "ko": "WorkSpaces를 24시간 실행되는 EC2 인스턴스로 바꾼다."
        },
        {
          "k": "D",
          "en": "Switch the WorkSpaces to AutoStop running mode with hourly billing.",
          "ko": "WorkSpaces를 시간 단위 과금의 AutoStop 실행 모드로 바꾼다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**AutoStop** WorkSpaces are billed **hourly** plus a small monthly fee and stop after a period of inactivity, which costs much less than AlwaysOn monthly billing for about 40 hours of use per month.",
        "ko": "**AutoStop** WorkSpaces는 **시간 단위** 요금과 소액의 월 요금으로 과금되고 비활성 시간이 지나면 중지되므로, 월 약 40시간 사용에는 AlwaysOn 월 과금보다 훨씬 쌉니다."
      },
      "why_wrong": {
        "A": {
          "en": "A larger bundle costs more.",
          "ko": "번들을 키우면 비용이 늘어납니다."
        },
        "B": {
          "en": "Monthly AlwaysOn billing still applies regardless of usage.",
          "ko": "월 단위 AlwaysOn 과금은 사용량과 관계없이 그대로입니다."
        },
        "C": {
          "en": "Instances running 24/7 cost more and need desktop management.",
          "ko": "24시간 실행되는 인스턴스는 더 비싸고 데스크톱 관리가 필요합니다."
        }
      }
    }
  ]
});

// 실전 시험 세트로도 등록 (문항 순서 그대로)
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "real7",
  title: "실전 모의고사 18",
  note: "실전 난이도 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
