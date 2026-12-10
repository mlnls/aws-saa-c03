/* 약점 보완 1
 * 실전 모의고사 1~10회 응시 기록(2026-12-09 기준) 오답률이 높았던 주제를 중심으로 새로 만든 실전형 세트.
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 8
 *
 * 파일 이름이 exam*.js 가 아니므로 scripts/build-mock-exams.js 의 원본 풀에 섞이지 않는다
 * (기존 실전 모의고사 배치와 응시 기록이 그대로 유지됨). index.html 에서 mock-exams.js 다음에 로드한다.
 */
window.SAA_EXAMS = window.SAA_EXAMS || [];
window.SAA_EXAMS.push({
  "id": "weak1",
  "title": "약점 보완 1",
  "note": "오답률 높은 주제 · 65문항",
  "questions": [
    {
      "id": "weak1-1",
      "number": 1,
      "domain": "resilient",
      "tags": [
        "Amazon SQS",
        "Dead-Letter Queue",
        "Decoupling"
      ],
      "question": {
        "en": "An order service sends messages to an Amazon SQS standard queue. A few malformed messages fail processing repeatedly and keep returning to the queue, wasting consumer capacity. The team wants to isolate these messages for later analysis without losing them.\nWhat should a solutions architect do?",
        "ko": "주문 서비스가 Amazon SQS 표준 대기열로 메시지를 보냅니다. 형식이 잘못된 일부 메시지가 반복적으로 처리에 실패하며 대기열로 돌아와 소비자 용량을 낭비합니다. 팀은 이 메시지를 잃지 않고 나중에 분석할 수 있도록 격리하고 싶어 합니다.\n무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Switch to a FIFO queue.",
          "ko": "FIFO 대기열로 전환합니다."
        },
        {
          "k": "B",
          "en": "Configure a dead-letter queue with a redrive policy and an appropriate maxReceiveCount.",
          "ko": "적절한 maxReceiveCount를 가진 리드라이브 정책으로 배달 못한 편지 대기열(DLQ)을 구성합니다."
        },
        {
          "k": "C",
          "en": "Increase the visibility timeout to 12 hours.",
          "ko": "가시성 제한 시간을 12시간으로 늘립니다."
        },
        {
          "k": "D",
          "en": "Reduce the message retention period to 1 minute.",
          "ko": "메시지 보존 기간을 1분으로 줄입니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **DLQ** receives messages after they exceed **maxReceiveCount**, removing poison messages from the main queue while keeping them for inspection and redrive.",
        "ko": "**DLQ**는 **maxReceiveCount**를 넘긴 메시지를 받아 주 대기열에서 문제 메시지를 빼내고, 분석과 재처리를 위해 보관합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Ordering does not fix poison messages, and FIFO can block the group.",
          "ko": "순서 보장은 문제 메시지를 해결하지 못하며 FIFO는 그룹 전체를 막을 수 있습니다."
        },
        "C": {
          "en": "Only delays retries; the messages still never succeed.",
          "ko": "재시도를 늦출 뿐 메시지는 여전히 실패합니다."
        },
        "D": {
          "en": "Deletes the messages, losing them.",
          "ko": "메시지가 삭제되어 손실됩니다."
        }
      }
    },
    {
      "id": "weak1-2",
      "number": 2,
      "domain": "performance",
      "tags": [
        "Read Replica",
        "Amazon RDS for MySQL",
        "Read Scaling",
        "Reporting"
      ],
      "question": {
        "en": "An Amazon RDS for MySQL Single-AZ DB instance serves an OLTP application. Long-running reporting queries from the BI team run during business hours and slow down the OLTP workload. The reports can tolerate data that is a few seconds old.\nWhich solution improves OLTP performance with the LEAST change?",
        "ko": "Amazon RDS for MySQL 단일 AZ DB 인스턴스가 OLTP 애플리케이션을 처리합니다. BI팀의 오래 걸리는 보고서 쿼리가 업무 시간에 실행되어 OLTP 작업이 느려집니다. 보고서는 몇 초 정도 지난 데이터를 써도 괜찮습니다.\n변경을 최소화하면서 OLTP 성능을 개선하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Convert the DB instance to a Multi-AZ DB instance deployment and send BI queries to the standby.",
          "ko": "DB 인스턴스를 다중 AZ DB 인스턴스 배포로 전환하고 BI 쿼리를 대기 인스턴스로 보냅니다."
        },
        {
          "k": "B",
          "en": "Create a read replica and point the BI tool to the read replica endpoint.",
          "ko": "읽기 전용 복제본을 만들고 BI 도구가 복제본 엔드포인트를 사용하도록 합니다."
        },
        {
          "k": "C",
          "en": "Increase the allocated storage to raise baseline IOPS.",
          "ko": "할당된 스토리지를 늘려 기준 IOPS를 높입니다."
        },
        {
          "k": "D",
          "en": "Schedule the reports to run on the primary instance with a lower priority.",
          "ko": "보고서를 기본 인스턴스에서 낮은 우선순위로 실행하도록 예약합니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **read replica** offloads reads with slight async lag — ideal for reporting that tolerates seconds of staleness.",
        "ko": "**읽기 전용 복제본**은 비동기 복제로 몇 초 정도 지연될 수 있지만, 읽기 부하를 기본 인스턴스에서 떼어낼 수 있습니다. 보고서처럼 약간의 지연이 허용되는 쿼리에 적합합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A Multi-AZ DB instance standby is for HA and serves no reads (readable standbys are a Multi-AZ DB cluster feature).",
          "ko": "다중 AZ DB 인스턴스 배포의 대기 인스턴스는 고가용성용이며 읽기 트래픽을 받지 않습니다. (읽기 가능한 대기는 다중 AZ DB 클러스터 방식입니다.)"
        },
        "C": {
          "en": "Doesn't remove the query contention.",
          "ko": "근본 원인인 쿼리 경합을 해결하지 못합니다."
        },
        "D": {
          "en": "No such priority control; same resources are still used.",
          "ko": "MySQL에 쿼리 우선순위 기능이 없고, 여전히 같은 인스턴스 자원을 씁니다."
        }
      }
    },
    {
      "id": "weak1-3",
      "number": 3,
      "domain": "secure",
      "tags": [
        "AWS WAF",
        "Application Load Balancer",
        "DDoS",
        "Security"
      ],
      "question": {
        "en": "An e-commerce site runs behind an Application Load Balancer (ALB). Attackers send thousands of requests per minute to the /login path from a changing set of IP addresses. Each attacking IP sends far more requests than a normal user. The company wants to block offending IP addresses automatically and unblock them when the traffic stops.\nWhich solution meets these requirements?",
        "ko": "전자상거래 사이트가 Application Load Balancer(ALB) 뒤에서 실행됩니다. 공격자가 계속 바뀌는 IP 주소 집합에서 /login 경로로 분당 수천 건의 요청을 보냅니다. 공격 IP 하나가 보내는 요청 수는 일반 사용자보다 훨씬 많습니다. 회사는 문제 IP를 자동으로 차단하고 트래픽이 멈추면 자동으로 해제하기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add an inbound rule to the ALB security group that limits the number of connections per source IP.",
          "ko": "ALB 보안 그룹에 소스 IP당 연결 수를 제한하는 인바운드 규칙을 추가합니다."
        },
        {
          "k": "B",
          "en": "Add deny rules for the attacking IP addresses to the network ACL of the ALB subnets.",
          "ko": "ALB 서브넷의 네트워크 ACL에 공격 IP 주소에 대한 거부 규칙을 추가합니다."
        },
        {
          "k": "C",
          "en": "Rely on AWS Shield Standard, which automatically blocks application-layer floods on the ALB.",
          "ko": "ALB의 애플리케이션 계층 플러드를 자동으로 차단하는 AWS Shield Standard에 의존합니다."
        },
        {
          "k": "D",
          "en": "Associate an AWS WAF web ACL with the ALB that contains a rate-based rule scoped down to the /login path.",
          "ko": "/login 경로로 범위를 좁힌 속도 기반 규칙(rate-based rule)이 포함된 AWS WAF 웹 ACL을 ALB에 연결합니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A WAF **rate-based rule** counts requests per IP, blocks IPs that exceed the limit, and automatically unblocks them when their rate drops. It can be scoped to a URI path.",
        "ko": "WAF **속도 기반 규칙**은 IP별 요청 수를 집계하여 임계값을 넘는 IP를 자동으로 차단하고, 요청률이 떨어지면 자동으로 해제합니다. 특정 URI 경로로 범위를 좁힐 수도 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Security groups only have allow rules and no rate limiting.",
          "ko": "보안 그룹에는 허용 규칙만 있고 속도 제한 기능이 없습니다."
        },
        "B": {
          "en": "NACLs are manual, have rule limits, and cannot track changing IPs.",
          "ko": "NACL은 수동으로 관리해야 하고 규칙 개수 제한이 있어 계속 바뀌는 IP를 따라갈 수 없습니다."
        },
        "C": {
          "en": "Shield Standard covers L3/L4 attacks and does not rate-limit L7 HTTP floods per IP.",
          "ko": "Shield Standard는 L3/L4 공격을 방어하며 L7 HTTP 플러드를 IP별로 차단하지 않습니다."
        }
      }
    },
    {
      "id": "weak1-4",
      "number": 4,
      "domain": "cost",
      "tags": [
        "Amazon Aurora Serverless v2",
        "Variable Workload",
        "Cost Optimization"
      ],
      "question": {
        "en": "A development team uses a relational database that is idle most of the day but sees unpredictable bursts during test runs. The team wants MySQL compatibility and to stop paying for a large instance that is mostly idle.\nWhich solution is MOST cost-effective?",
        "ko": "개발팀이 사용하는 관계형 데이터베이스는 하루 대부분 유휴 상태지만 테스트 실행 중에 예측할 수 없는 부하가 몰립니다. 팀은 MySQL 호환성을 원하며 대부분 유휴인 대형 인스턴스 비용을 그만 내고 싶어 합니다.\n가장 비용 효율적인 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Aurora Serverless v2 with a low minimum ACU",
          "ko": "최소 ACU를 낮게 설정한 Amazon Aurora Serverless v2"
        },
        {
          "k": "B",
          "en": "Amazon RDS for MySQL on a db.r6g.4xlarge Reserved Instance",
          "ko": "db.r6g.4xlarge 예약 인스턴스의 Amazon RDS for MySQL"
        },
        {
          "k": "C",
          "en": "Amazon Redshift",
          "ko": "Amazon Redshift"
        },
        {
          "k": "D",
          "en": "MySQL on an EC2 Dedicated Host",
          "ko": "EC2 전용 호스트의 MySQL"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Aurora Serverless v2** scales capacity in fine-grained ACUs with demand (and can scale down to a very low minimum, even zero with auto-pause), so you pay for what bursts actually use.",
        "ko": "**Aurora Serverless v2**는 수요에 따라 ACU 단위로 세밀하게 용량을 조정하며(자동 일시 중지로 0까지 축소 가능), 실제로 사용한 만큼만 비용을 냅니다."
      },
      "why_wrong": {
        "B": {
          "en": "Pays for peak capacity all the time.",
          "ko": "항상 최대 용량 비용을 냅니다."
        },
        "C": {
          "en": "A data warehouse, not an OLTP MySQL database.",
          "ko": "데이터 웨어하우스이며 OLTP MySQL이 아닙니다."
        },
        "D": {
          "en": "Most expensive and self-managed.",
          "ko": "가장 비싸고 직접 관리해야 합니다."
        }
      }
    },
    {
      "id": "weak1-5",
      "number": 5,
      "domain": "secure",
      "tags": [
        "Cross-Account IAM Role",
        "Amazon S3",
        "Least Privilege",
        "Security"
      ],
      "question": {
        "en": "A media company lets several external vendors, each with their own AWS account, download objects from one prefix of an S3 bucket. The company wants to stop sharing long-term access keys and grant the least privilege required.\nWhich solution meets these requirements?",
        "ko": "미디어 회사는 각자 AWS 계정을 가진 여러 외부 공급업체가 S3 버킷의 특정 접두사에서 객체를 다운로드하게 합니다. 회사는 장기 액세스 키 공유를 중단하고 최소 권한만 부여하고자 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Grant the vendor accounts s3:* on the bucket in the bucket policy.",
          "ko": "버킷 정책에서 공급업체 계정에 버킷에 대한 s3:*를 부여합니다."
        },
        {
          "k": "B",
          "en": "Create an IAM role in the company account that trusts the vendor accounts and allows only s3:GetObject on the prefix. Vendors assume the role.",
          "ko": "회사 계정에 공급업체 계정을 신뢰하고 해당 접두사의 s3:GetObject만 허용하는 IAM 역할을 만듭니다. 공급업체는 이 역할을 수임합니다."
        },
        {
          "k": "C",
          "en": "Make the prefix public and restrict access with an aws:Referer condition.",
          "ko": "해당 접두사를 공개하고 aws:Referer 조건으로 접근을 제한합니다."
        },
        {
          "k": "D",
          "en": "Create an IAM user per vendor in the company account and email the access keys.",
          "ko": "회사 계정에 공급업체별 IAM 사용자를 만들고 액세스 키를 이메일로 보냅니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **cross-account IAM role** gives vendors **temporary credentials** via STS, and the role policy limits them to one prefix and action. An ExternalId condition can be added as well.",
        "ko": "**교차 계정 IAM 역할**을 쓰면 공급업체는 STS로 **임시 자격 증명**을 받고, 역할 정책으로 접두사·작업을 최소 범위로 제한할 수 있습니다. 필요하면 ExternalId 조건도 추가할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "s3:* allows delete/overwrite, violating least privilege.",
          "ko": "s3:*는 삭제·덮어쓰기까지 허용하므로 최소 권한 원칙을 위반합니다."
        },
        "C": {
          "en": "Referer is easily spoofed; public access is not least privilege.",
          "ko": "Referer 헤더는 쉽게 위조되며 공개 접근은 최소 권한이 아닙니다."
        },
        "D": {
          "en": "Still shares long-term keys.",
          "ko": "여전히 장기 액세스 키를 공유하는 방식입니다."
        }
      }
    },
    {
      "id": "weak1-6",
      "number": 6,
      "domain": "secure",
      "tags": [
        "VPC Endpoint",
        "AWS PrivateLink",
        "Amazon SQS",
        "Private Subnet"
      ],
      "question": {
        "en": "EC2 instances in private subnets with no internet access must send messages to Amazon SQS. Security policy forbids any traffic from these subnets to the internet, including through a NAT gateway.\nWhich solution meets these requirements?",
        "ko": "인터넷 접근이 없는 프라이빗 서브넷의 EC2 인스턴스가 Amazon SQS로 메시지를 보내야 합니다. 보안 정책상 NAT 게이트웨이를 포함해 이 서브넷에서 인터넷으로 나가는 트래픽은 금지됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Peer the VPC with an SQS-managed VPC.",
          "ko": "VPC를 SQS 관리형 VPC와 피어링합니다."
        },
        {
          "k": "B",
          "en": "Create a gateway VPC endpoint for SQS.",
          "ko": "SQS용 게이트웨이 VPC 엔드포인트를 만듭니다."
        },
        {
          "k": "C",
          "en": "Create an interface VPC endpoint (AWS PrivateLink) for SQS in the private subnets and enable private DNS.",
          "ko": "프라이빗 서브넷에 SQS용 인터페이스 VPC 엔드포인트(AWS PrivateLink)를 만들고 프라이빗 DNS를 켭니다."
        },
        {
          "k": "D",
          "en": "Attach an egress-only internet gateway.",
          "ko": "송신 전용 인터넷 게이트웨이를 연결합니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Most services (including SQS) are reached privately with an **interface endpoint (PrivateLink)**. Gateway endpoints exist only for **S3 and DynamoDB**.",
        "ko": "SQS를 포함한 대부분의 서비스는 **인터페이스 엔드포인트(PrivateLink)**로 비공개 접근합니다. 게이트웨이 엔드포인트는 **S3와 DynamoDB 전용**입니다."
      },
      "why_wrong": {
        "A": {
          "en": "There is no customer-peerable SQS VPC.",
          "ko": "피어링할 수 있는 SQS VPC는 없습니다."
        },
        "B": {
          "en": "Gateway endpoints support only S3 and DynamoDB.",
          "ko": "게이트웨이 엔드포인트는 S3와 DynamoDB만 지원합니다."
        },
        "D": {
          "en": "It is internet egress (IPv6), which is forbidden.",
          "ko": "IPv6 인터넷 송신이므로 금지 대상입니다."
        }
      }
    },
    {
      "id": "weak1-7",
      "number": 7,
      "domain": "resilient",
      "tags": [
        "Amazon DynamoDB",
        "Point-in-Time Recovery",
        "Backup",
        "Choose two"
      ],
      "question": {
        "en": "A game stores player data in Amazon DynamoDB. The company must be able to restore the table to any second within the last 35 days after an accidental bad write. The analytics team also wants a full copy of the table in Amazon S3 each week without writing code or consuming table read capacity.\nWhich TWO actions meet these requirements? (Choose two.)",
        "ko": "게임이 플레이어 데이터를 Amazon DynamoDB에 저장합니다. 회사는 잘못된 쓰기가 발생했을 때 최근 35일 중 원하는 초 시점으로 테이블을 복원할 수 있어야 합니다. 분석팀은 코드를 작성하지 않고 테이블 읽기 용량도 소비하지 않으면서 매주 테이블 전체 사본을 Amazon S3에 받고 싶어 합니다.\n이 요구 사항을 충족하는 두 가지 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Convert the table to a global table in a second Region.",
          "ko": "테이블을 두 번째 리전의 글로벌 테이블로 전환합니다."
        },
        {
          "k": "B",
          "en": "Enable point-in-time recovery (PITR) on the table.",
          "ko": "테이블에 특정 시점 복구(PITR)를 활성화합니다."
        },
        {
          "k": "C",
          "en": "Use the DynamoDB export to Amazon S3 feature on a weekly schedule.",
          "ko": "DynamoDB의 Amazon S3 내보내기 기능을 매주 실행합니다."
        },
        {
          "k": "D",
          "en": "Create an on-demand backup once a day.",
          "ko": "하루에 한 번 온디맨드 백업을 생성합니다."
        },
        {
          "k": "E",
          "en": "Enable DynamoDB Streams and write a Lambda function that copies every change to S3.",
          "ko": "DynamoDB Streams를 켜고 모든 변경 사항을 S3로 복사하는 Lambda 함수를 작성합니다."
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": {
        "en": "**PITR** restores to any second within 35 days. **Export to S3** reads from PITR data, so it consumes no table capacity and needs no code.",
        "ko": "**PITR**은 최근 35일 중 원하는 초 시점으로 복원할 수 있게 합니다. **S3 내보내기**는 PITR 데이터를 사용하므로 테이블 읽기 용량을 쓰지 않으며 코드도 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Bad writes replicate too; it is not a backup.",
          "ko": "잘못된 쓰기도 그대로 복제되므로 백업이 아닙니다."
        },
        "D": {
          "en": "Only daily restore points, not any second.",
          "ko": "하루 단위 복원만 가능하고 초 단위 시점 복원이 되지 않습니다."
        },
        "E": {
          "en": "Requires writing code.",
          "ko": "코드를 작성해야 하므로 요구 사항에 맞지 않습니다."
        }
      }
    },
    {
      "id": "weak1-8",
      "number": 8,
      "domain": "performance",
      "tags": [
        "Amazon EBS",
        "io2 Block Express",
        "IOPS",
        "Database"
      ],
      "question": {
        "en": "A self-managed database on EC2 requires 100,000 sustained IOPS with sub-millisecond latency on a single volume and 99.999% durability.\nWhich EBS volume type should be used?",
        "ko": "EC2의 자체 관리형 데이터베이스는 단일 볼륨에서 1밀리초 미만 지연으로 지속적인 100,000 IOPS와 99.999% 내구성이 필요합니다.\n어떤 EBS 볼륨 유형을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "st1",
          "ko": "st1"
        },
        {
          "k": "B",
          "en": "gp3",
          "ko": "gp3"
        },
        {
          "k": "C",
          "en": "sc1",
          "ko": "sc1"
        },
        {
          "k": "D",
          "en": "io2 Block Express",
          "ko": "io2 Block Express"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**io2 Block Express** delivers up to 256,000 IOPS per volume with sub-millisecond latency and 99.999% durability. gp3 tops out at 16,000 IOPS (80,000 on the newest volumes), still short of 100,000.",
        "ko": "**io2 Block Express**는 볼륨당 최대 256,000 IOPS, 1밀리초 미만 지연, 99.999% 내구성을 제공합니다. gp3는 최대 16,000 IOPS(최신 볼륨도 80,000)라 100,000에 못 미칩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Throughput-optimized HDD; low IOPS.",
          "ko": "처리량 최적화 HDD로 IOPS가 낮습니다."
        },
        "B": {
          "en": "IOPS ceiling is below 100,000.",
          "ko": "IOPS 상한이 100,000보다 낮습니다."
        },
        "C": {
          "en": "Cold HDD; lowest performance.",
          "ko": "콜드 HDD로 성능이 가장 낮습니다."
        }
      }
    },
    {
      "id": "weak1-9",
      "number": 9,
      "domain": "performance",
      "tags": [
        "Amazon S3",
        "Multipart Upload",
        "S3 Transfer Acceleration",
        "Global Users"
      ],
      "question": {
        "en": "Users around the world upload video files of 2–10 GB to a single S3 bucket in us-east-1. Uploads from Asia are slow and often fail partway through.\nWhich combination improves upload speed and reliability?",
        "ko": "전 세계 사용자가 us-east-1의 단일 S3 버킷에 2~10GB의 동영상 파일을 업로드합니다. 아시아에서의 업로드가 느리고 중간에 실패하는 경우가 많습니다.\n업로드 속도와 안정성을 높이는 조합은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Cross-Region Replication to an Asian Region.",
          "ko": "아시아 리전으로 S3 교차 리전 복제를 켭니다."
        },
        {
          "k": "B",
          "en": "Upload with a single PUT request.",
          "ko": "단일 PUT 요청으로 업로드합니다."
        },
        {
          "k": "C",
          "en": "Use a larger EC2 instance as an upload proxy.",
          "ko": "더 큰 EC2 인스턴스를 업로드 프록시로 사용합니다."
        },
        {
          "k": "D",
          "en": "Use S3 Transfer Acceleration and multipart upload.",
          "ko": "S3 Transfer Acceleration과 멀티파트 업로드를 사용합니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Transfer Acceleration** routes uploads through the nearest edge location over the AWS backbone; **multipart upload** sends parts in parallel and retries only failed parts.",
        "ko": "**Transfer Acceleration**은 가장 가까운 엣지 로케이션을 거쳐 AWS 백본으로 업로드를 보내고, **멀티파트 업로드**는 파트를 병렬 전송하며 실패한 파트만 다시 보냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Replication happens after upload; it doesn't speed the upload.",
          "ko": "복제는 업로드 후에 일어나므로 업로드를 빠르게 하지 않습니다."
        },
        "B": {
          "en": "A single PUT is limited to 5 GB and restarts from zero on failure.",
          "ko": "단일 PUT은 5GB까지만 되고 실패하면 처음부터 다시 보내야 합니다."
        },
        "C": {
          "en": "Adds a hop and does not fix internet distance.",
          "ko": "경로만 하나 늘고 인터넷 거리 문제는 그대로입니다."
        }
      }
    },
    {
      "id": "weak1-10",
      "number": 10,
      "domain": "cost",
      "tags": [
        "EC2 Spot",
        "Batch Processing",
        "Cost Optimization",
        "Checkpointing"
      ],
      "question": {
        "en": "A company runs nightly image-processing jobs that take 6 hours on 50 EC2 instances. Jobs checkpoint progress to S3 every few minutes and can resume on any instance. The deadline is flexible.\nWhich purchasing option is MOST cost-effective?",
        "ko": "회사는 EC2 인스턴스 50대에서 6시간이 걸리는 야간 이미지 처리 작업을 실행합니다. 작업은 몇 분마다 진행 상황을 S3에 체크포인트하며 어떤 인스턴스에서든 재개할 수 있습니다. 마감 시간은 유연합니다.\n가장 비용 효율적인 구매 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "3-year All Upfront Reserved Instances",
          "ko": "3년 전체 선결제 예약 인스턴스"
        },
        {
          "k": "B",
          "en": "Spot Instances across multiple instance types and AZs",
          "ko": "여러 인스턴스 유형과 AZ에 걸친 스팟 인스턴스"
        },
        {
          "k": "C",
          "en": "On-Demand Instances",
          "ko": "온디맨드 인스턴스"
        },
        {
          "k": "D",
          "en": "Dedicated Hosts",
          "ko": "전용 호스트"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Interruptible, checkpointed, flexible-deadline work is the ideal **Spot** use case (up to ~90% off). Diversifying instance types and AZs reduces interruptions.",
        "ko": "중단 가능하고 체크포인트가 있으며 마감이 유연한 작업은 **스팟**의 이상적인 사용 사례입니다(최대 약 90% 할인). 인스턴스 유형과 AZ를 다양화하면 중단이 줄어듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Pays 24/7 for 6 hours of nightly use.",
          "ko": "하루 6시간 사용에 24시간 비용을 냅니다."
        },
        "C": {
          "en": "Full price.",
          "ko": "정가입니다."
        },
        "D": {
          "en": "Most expensive option, for licensing/compliance needs.",
          "ko": "라이선스·규정용으로 가장 비쌉니다."
        }
      }
    },
    {
      "id": "weak1-11",
      "number": 11,
      "domain": "cost",
      "tags": [
        "AWS DataSync",
        "Migration",
        "Data Transfer",
        "NFS"
      ],
      "question": {
        "en": "A company must move 40 TB from an on-premises NFS server to Amazon S3 within 10 days, and then keep S3 in sync with weekly changes until the cutover in 2 months. The data center has a 1 Gbps internet connection that is mostly unused.\nWhich solution is the MOST cost-effective and operationally efficient?",
        "ko": "회사는 온프레미스 NFS 서버의 40TB를 10일 안에 Amazon S3로 옮겨야 하고, 2개월 후 전환할 때까지 매주 변경 사항을 S3와 동기화해야 합니다. 데이터 센터에는 대부분 사용하지 않는 1Gbps 인터넷 연결이 있습니다.\n가장 비용 효율적이고 운영 효율적인 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Deploy an AWS DataSync agent on premises and run a DataSync task, then schedule the task weekly for incremental transfers.",
          "ko": "온프레미스에 AWS DataSync 에이전트를 배포하고 DataSync 작업을 실행한 뒤, 증분 전송을 위해 작업을 매주 예약합니다."
        },
        {
          "k": "B",
          "en": "Order AWS Snowball Edge devices for the initial copy and for each weekly change.",
          "ko": "초기 복사와 매주 변경분마다 AWS Snowball Edge 디바이스를 주문합니다."
        },
        {
          "k": "C",
          "en": "Write scripts that use the AWS CLI s3 cp command with S3 Transfer Acceleration.",
          "ko": "S3 Transfer Acceleration과 AWS CLI s3 cp 명령을 사용하는 스크립트를 작성합니다."
        },
        {
          "k": "D",
          "en": "Order a new 10 Gbps AWS Direct Connect connection.",
          "ko": "새 10Gbps AWS Direct Connect 연결을 주문합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "1 Gbps ≈ 10 TB/day, so 40 TB takes ~4–5 days. **DataSync** handles NFS → S3 with verification and **scheduled incremental syncs**.",
        "ko": "1Gbps는 하루에 약 10TB를 보낼 수 있으므로 40TB는 약 4~5일이면 충분합니다. **DataSync**는 NFS에서 S3로 전송하며 무결성 검증과 **증분 동기화 예약**까지 기본 제공해 운영 부담이 가장 적습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Weekly shipping is slow and wasteful; Snowball is for insufficient bandwidth.",
          "ko": "매주 디바이스를 배송받는 것은 느리고 비효율적입니다. Snowball은 네트워크가 부족할 때 쓰는 선택지입니다."
        },
        "C": {
          "en": "DIY retries/verification/incrementals, plus acceleration fees.",
          "ko": "재시도, 검증, 증분 처리를 직접 구현해야 하고 Transfer Acceleration은 추가 비용이 듭니다."
        },
        "D": {
          "en": "Weeks to provision and costly; the existing link suffices.",
          "ko": "Direct Connect는 개통에 몇 주가 걸리고 비용도 크며, 기존 회선으로 충분합니다."
        }
      }
    },
    {
      "id": "weak1-12",
      "number": 12,
      "domain": "resilient",
      "tags": [
        "Amazon EBS",
        "EBS Snapshot Lock",
        "Compliance",
        "Backup"
      ],
      "question": {
        "en": "A company creates daily Amazon EBS snapshots for compliance. Regulators require that each snapshot be retained for 1 year and that no user, including administrators and the root user, be able to delete it before then.\nWhich solution meets these requirements with the LEAST operational effort?",
        "ko": "회사는 규정 준수를 위해 매일 Amazon EBS 스냅샷을 생성합니다. 규제 기관은 각 스냅샷을 1년간 보존하고, 관리자와 루트 사용자를 포함해 어떤 사용자도 그 전에 삭제할 수 없어야 한다고 요구합니다.\n운영 노력이 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Copy each snapshot to an S3 bucket with versioning enabled.",
          "ko": "각 스냅샷을 버전 관리가 켜진 S3 버킷에 복사합니다."
        },
        {
          "k": "B",
          "en": "Lock the snapshots with EBS snapshot lock in compliance mode with a 1-year duration.",
          "ko": "EBS 스냅샷 잠금을 규정 준수 모드로 1년 기간 설정하여 스냅샷을 잠급니다."
        },
        {
          "k": "C",
          "en": "Tag the snapshots with Retention=1y and create an AWS Config rule that alerts on deletion.",
          "ko": "스냅샷에 Retention=1y 태그를 붙이고 삭제 시 알림을 보내는 AWS Config 규칙을 만듭니다."
        },
        {
          "k": "D",
          "en": "Attach an IAM policy that denies ec2:DeleteSnapshot to all users.",
          "ko": "모든 사용자에게 ec2:DeleteSnapshot을 거부하는 IAM 정책을 연결합니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**EBS snapshot lock in compliance mode** prevents anyone, including root, from deleting the snapshot or shortening the lock until it expires — native WORM.",
        "ko": "**EBS 스냅샷 잠금(규정 준수 모드)**은 기간이 끝날 때까지 루트 사용자를 포함한 누구도 스냅샷을 삭제하거나 잠금을 단축할 수 없게 합니다. WORM 요구 사항을 기본 기능으로 충족합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Snapshots cannot be copied to your own bucket, and versioning alone does not prevent deletion.",
          "ko": "EBS 스냅샷은 사용자 S3 버킷으로 직접 복사되지 않으며, 버전 관리만으로는 삭제를 막지 못합니다."
        },
        "C": {
          "en": "Detective only.",
          "ko": "탐지만 할 뿐 삭제를 막지 못합니다."
        },
        "D": {
          "en": "Admins can change it, and it does not bind root.",
          "ko": "관리자가 정책을 수정할 수 있고 루트 사용자에게는 적용되지 않습니다."
        }
      }
    },
    {
      "id": "weak1-13",
      "number": 13,
      "domain": "resilient",
      "tags": [
        "Amazon EC2 Auto Scaling",
        "Application Load Balancer",
        "Health Check",
        "Multi-AZ",
        "Choose two"
      ],
      "question": {
        "en": "A web tier runs in an Auto Scaling group behind an ALB in a single Availability Zone. Recently, instances whose application crashed kept receiving traffic, and an AZ outage took the site down.\nWhich TWO changes improve availability? (Choose two.)",
        "ko": "웹 계층이 단일 가용 영역에서 ALB 뒤 Auto Scaling 그룹으로 실행됩니다. 최근 애플리케이션이 멈춘 인스턴스가 계속 트래픽을 받았고, AZ 장애로 사이트가 중단되었습니다.\n가용성을 높이는 변경 두 가지는 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a cluster placement group.",
          "ko": "클러스터 배치 그룹을 사용합니다."
        },
        {
          "k": "B",
          "en": "Set the Auto Scaling group health check type to ELB so that instances failing the ALB health check are replaced.",
          "ko": "ALB 상태 확인에 실패한 인스턴스가 교체되도록 Auto Scaling 그룹 상태 확인 유형을 ELB로 설정합니다."
        },
        {
          "k": "C",
          "en": "Increase the instance size.",
          "ko": "인스턴스 크기를 늘립니다."
        },
        {
          "k": "D",
          "en": "Add subnets in at least two more Availability Zones to the Auto Scaling group and the ALB.",
          "ko": "Auto Scaling 그룹과 ALB에 최소 두 개의 다른 가용 영역 서브넷을 추가합니다."
        },
        {
          "k": "E",
          "en": "Disable cross-zone load balancing.",
          "ko": "교차 영역 로드 밸런싱을 끕니다."
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": {
        "en": "**ELB health checks** let the ASG replace instances whose app is unhealthy (EC2 status checks only see the VM). **Multiple AZs** remove the single-AZ failure point.",
        "ko": "**ELB 상태 확인**을 쓰면 앱이 비정상인 인스턴스도 ASG가 교체합니다(EC2 상태 확인은 VM만 봅니다). **여러 AZ**로 단일 AZ 장애 지점을 없앱니다."
      },
      "why_wrong": {
        "A": {
          "en": "Packs instances into one AZ — less resilient.",
          "ko": "한 AZ에 몰아 넣어 복원력이 떨어집니다."
        },
        "C": {
          "en": "Bigger instances still crash and still sit in one AZ.",
          "ko": "큰 인스턴스도 멈출 수 있고 여전히 한 AZ에 있습니다."
        },
        "E": {
          "en": "Does not address either problem.",
          "ko": "두 문제 어느 것도 해결하지 않습니다."
        }
      }
    },
    {
      "id": "weak1-14",
      "number": 14,
      "domain": "secure",
      "tags": [
        "Amazon ECS",
        "IAM Role",
        "Least Privilege",
        "Containers"
      ],
      "question": {
        "en": "Several Amazon ECS services run on the same cluster of EC2 container instances. Only the billing service must be able to write to a specific Amazon S3 bucket; the other services must not.\nWhat is the MOST secure way to grant this access?",
        "ko": "여러 Amazon ECS 서비스가 같은 EC2 컨테이너 인스턴스 클러스터에서 실행됩니다. 결제 서비스만 특정 Amazon S3 버킷에 쓸 수 있어야 하고 다른 서비스는 쓸 수 없어야 합니다.\n이 접근 권한을 부여하는 가장 안전한 방법은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an IAM role with the S3 permissions and specify it as the task role in the billing service task definition.",
          "ko": "S3 권한이 있는 IAM 역할을 만들고 결제 서비스 작업 정의의 작업 역할(task role)로 지정합니다."
        },
        {
          "k": "B",
          "en": "Specify the S3 permissions in the task execution role of every task definition.",
          "ko": "모든 작업 정의의 작업 실행 역할(task execution role)에 S3 권한을 지정합니다."
        },
        {
          "k": "C",
          "en": "Store an IAM user's access keys as environment variables in the billing task definition.",
          "ko": "결제 작업 정의의 환경 변수에 IAM 사용자의 액세스 키를 저장합니다."
        },
        {
          "k": "D",
          "en": "Add the S3 permissions to the EC2 container instance IAM role.",
          "ko": "EC2 컨테이너 인스턴스 IAM 역할에 S3 권한을 추가합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "An **ECS task role** provides credentials only to that task's containers, separating permissions per service for least privilege.",
        "ko": "**ECS 작업 역할(task role)**은 해당 작업의 컨테이너에만 자격 증명을 제공합니다. 서비스별로 권한을 분리할 수 있어 최소 권한을 지킬 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "The execution role is for the ECS agent (image pull, logs), and granting all tasks violates the requirement.",
          "ko": "작업 실행 역할은 ECS 에이전트가 이미지를 가져오고 로그를 보내는 데 쓰는 역할이며, 모든 작업에 권한을 주는 것도 요구 사항에 어긋납니다."
        },
        "C": {
          "en": "Plaintext long-term keys are insecure.",
          "ko": "장기 액세스 키를 평문으로 저장하는 방식이라 안전하지 않습니다."
        },
        "D": {
          "en": "The instance role is shared by every container on the host.",
          "ko": "인스턴스 역할은 그 인스턴스의 모든 컨테이너가 공유하므로 다른 서비스도 S3에 쓸 수 있게 됩니다."
        }
      }
    },
    {
      "id": "weak1-15",
      "number": 15,
      "domain": "secure",
      "tags": [
        "Amazon Macie",
        "Amazon S3",
        "PII",
        "Compliance"
      ],
      "question": {
        "en": "A company stores millions of objects in dozens of Amazon S3 buckets. Auditors want a continuously updated report of which buckets contain personally identifiable information (PII), such as passport numbers and credit card numbers, with the least development effort.\nWhich AWS service should the company use?",
        "ko": "회사는 수십 개의 Amazon S3 버킷에 수백만 개의 객체를 저장합니다. 감사인은 여권 번호나 신용카드 번호 같은 개인 식별 정보(PII)가 어떤 버킷에 있는지 지속적으로 갱신되는 보고서를 원하며, 개발 노력은 최소화해야 합니다.\n회사는 어떤 AWS 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Inspector",
          "ko": "Amazon Inspector"
        },
        {
          "k": "B",
          "en": "Amazon GuardDuty S3 Protection",
          "ko": "Amazon GuardDuty S3 Protection"
        },
        {
          "k": "C",
          "en": "Amazon Macie automated sensitive data discovery",
          "ko": "Amazon Macie 자동 민감 데이터 검색"
        },
        {
          "k": "D",
          "en": "Amazon Detective",
          "ko": "Amazon Detective"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Macie** discovers **sensitive data (PII) inside S3 objects** using ML and pattern matching. Automated sensitive data discovery continuously samples all buckets and reports findings.",
        "ko": "**Macie**는 머신 러닝과 패턴 매칭으로 S3 객체 안의 **민감 데이터(PII)를 찾아내는** 서비스입니다. 자동 민감 데이터 검색을 켜면 버킷 전체를 지속적으로 샘플링해 결과를 보고합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Inspector scans EC2, ECR images, and Lambda for vulnerabilities.",
          "ko": "Inspector는 EC2·ECR 이미지·Lambda의 취약점을 스캔합니다."
        },
        "B": {
          "en": "GuardDuty detects threats in S3 API activity, not object contents.",
          "ko": "GuardDuty는 S3 API 호출의 위협(비정상 접근)을 탐지할 뿐 객체 내용을 검사하지 않습니다."
        },
        "D": {
          "en": "Detective investigates and visualizes security findings.",
          "ko": "Detective는 보안 이벤트의 원인을 조사·시각화하는 도구입니다."
        }
      }
    },
    {
      "id": "weak1-16",
      "number": 16,
      "domain": "performance",
      "tags": [
        "Amazon RDS Proxy",
        "AWS Lambda",
        "Connection Pooling",
        "Serverless"
      ],
      "question": {
        "en": "A serverless application uses AWS Lambda functions that connect to an Amazon RDS for PostgreSQL database. During traffic spikes, thousands of concurrent Lambda invocations open new connections, and the database returns \"too many connections\" errors.\nWhich solution resolves this with the LEAST code change?",
        "ko": "서버리스 애플리케이션이 Amazon RDS for PostgreSQL 데이터베이스에 연결하는 AWS Lambda 함수를 사용합니다. 트래픽이 급증하면 수천 개의 동시 Lambda 호출이 새 연결을 열고, 데이터베이스가 \"too many connections\" 오류를 반환합니다.\n코드 변경을 최소화하면서 이를 해결하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an Amazon RDS Proxy for the database and change the Lambda connection string to the proxy endpoint.",
          "ko": "데이터베이스용 Amazon RDS Proxy를 만들고 Lambda 연결 문자열을 프록시 엔드포인트로 변경합니다."
        },
        {
          "k": "B",
          "en": "Increase the DB instance size so that max_connections is higher.",
          "ko": "max_connections가 더 커지도록 DB 인스턴스 크기를 늘립니다."
        },
        {
          "k": "C",
          "en": "Set reserved concurrency for the functions to 1.",
          "ko": "함수의 예약된 동시성을 1로 설정합니다."
        },
        {
          "k": "D",
          "en": "Add a read replica and spread connections across it.",
          "ko": "읽기 전용 복제본을 추가하고 연결을 분산합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**RDS Proxy** pools and **multiplexes** many Lambda connections onto few DB connections; only the endpoint changes.",
        "ko": "**RDS Proxy**는 연결 풀을 유지하면서 수많은 Lambda 연결을 소수의 DB 연결로 **다중화**합니다. 코드 변경은 연결 엔드포인트를 바꾸는 것뿐입니다."
      },
      "why_wrong": {
        "B": {
          "en": "Raises the ceiling at higher cost but does not solve connection storms.",
          "ko": "한도가 조금 올라갈 뿐 급증하는 연결 수를 근본적으로 해결하지 못하고 비용만 늘어납니다."
        },
        "C": {
          "en": "Throttles throughput drastically.",
          "ko": "처리량이 극단적으로 떨어집니다."
        },
        "D": {
          "en": "Doesn't reduce writer connections or the storm.",
          "ko": "쓰기 연결은 줄지 않고 연결 폭증 문제도 그대로입니다."
        }
      }
    },
    {
      "id": "weak1-17",
      "number": 17,
      "domain": "resilient",
      "tags": [
        "Amazon EFS",
        "Shared File System",
        "Multi-AZ",
        "Linux"
      ],
      "question": {
        "en": "Linux web servers in an Auto Scaling group across three AZs must read and write the same set of user-uploaded files. The storage must grow automatically and remain available if one AZ fails.\nWhich storage should be used?",
        "ko": "세 AZ에 걸친 Auto Scaling 그룹의 Linux 웹 서버들이 사용자가 업로드한 같은 파일들을 읽고 써야 합니다. 스토리지는 자동으로 커져야 하고 AZ 하나가 장애가 나도 사용 가능해야 합니다.\n어떤 스토리지를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "An EBS io2 volume with Multi-Attach",
          "ko": "Multi-Attach를 사용하는 EBS io2 볼륨"
        },
        {
          "k": "B",
          "en": "Instance store volumes synchronized with rsync",
          "ko": "rsync로 동기화하는 인스턴스 스토어 볼륨"
        },
        {
          "k": "C",
          "en": "Amazon EFS Standard (Regional) file system mounted on all instances",
          "ko": "모든 인스턴스에 탑재한 Amazon EFS Standard(리전) 파일 시스템"
        },
        {
          "k": "D",
          "en": "Amazon FSx for Windows File Server",
          "ko": "Amazon FSx for Windows File Server"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**EFS (Regional)** stores data across multiple AZs, scales automatically, and can be mounted concurrently by Linux instances in every AZ.",
        "ko": "**EFS(리전)**는 여러 AZ에 데이터를 저장하고 자동으로 확장되며, 모든 AZ의 Linux 인스턴스가 동시에 탑재할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Multi-Attach works only within one AZ and needs a cluster-aware file system.",
          "ko": "Multi-Attach는 단일 AZ 안에서만 되고 클러스터 인식 파일 시스템이 필요합니다."
        },
        "B": {
          "en": "Ephemeral and complex to keep consistent.",
          "ko": "휘발성이며 일관성 유지가 복잡합니다."
        },
        "D": {
          "en": "SMB for Windows workloads.",
          "ko": "Windows용 SMB입니다."
        }
      }
    },
    {
      "id": "weak1-18",
      "number": 18,
      "domain": "cost",
      "tags": [
        "Amazon DynamoDB",
        "Provisioned Capacity",
        "Auto Scaling",
        "Cost Optimization"
      ],
      "question": {
        "en": "A DynamoDB table in on-demand mode has steady, predictable traffic 24/7 that varies by only about 10% during the day. The finance team wants to lower the table's cost.\nWhich change is MOST cost-effective?",
        "ko": "온디맨드 모드의 DynamoDB 테이블에 하루 종일 변동 폭이 10% 정도인 꾸준하고 예측 가능한 트래픽이 있습니다. 재무팀은 테이블 비용을 낮추고 싶어 합니다.\n가장 비용 효율적인 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a global secondary index.",
          "ko": "글로벌 보조 인덱스를 추가합니다."
        },
        {
          "k": "B",
          "en": "Enable DynamoDB Streams.",
          "ko": "DynamoDB Streams를 켭니다."
        },
        {
          "k": "C",
          "en": "Switch to provisioned capacity mode with auto scaling (and consider reserved capacity).",
          "ko": "자동 조정이 있는 프로비저닝 용량 모드로 전환합니다(예약 용량도 고려)."
        },
        {
          "k": "D",
          "en": "Convert the table to a global table.",
          "ko": "테이블을 글로벌 테이블로 전환합니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "On-demand is best for unpredictable traffic. For **steady, predictable** load, **provisioned capacity** with auto scaling (plus reserved capacity) costs significantly less.",
        "ko": "온디맨드는 예측할 수 없는 트래픽에 적합합니다. **꾸준하고 예측 가능한** 부하에는 자동 조정을 쓰는 **프로비저닝 용량**(그리고 예약 용량)이 훨씬 저렴합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds cost.",
          "ko": "비용이 늘어납니다."
        },
        "B": {
          "en": "Adds cost and does not change capacity pricing.",
          "ko": "비용이 늘고 용량 요금은 그대로입니다."
        },
        "D": {
          "en": "Doubles write cost.",
          "ko": "쓰기 비용이 두 배가 됩니다."
        }
      }
    },
    {
      "id": "weak1-19",
      "number": 19,
      "domain": "performance",
      "tags": [
        "Amazon FSx for Lustre",
        "HPC",
        "Amazon S3",
        "High Throughput"
      ],
      "question": {
        "en": "A genomics lab stores 20 TB of input data in Amazon S3. A compute cluster of 200 EC2 instances must process it with sub-millisecond latency and hundreds of GB/s of aggregate throughput. Results must be written back to S3.\nWhich storage solution should be used?",
        "ko": "유전체 연구소는 20TB의 입력 데이터를 Amazon S3에 저장합니다. EC2 인스턴스 200대로 구성된 컴퓨팅 클러스터가 1밀리초 미만의 지연 시간과 초당 수백 GB의 총 처리량으로 이를 처리해야 합니다. 결과는 다시 S3에 기록해야 합니다.\n어떤 스토리지 솔루션을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Mount the S3 bucket on each instance with Mountpoint for Amazon S3",
          "ko": "각 인스턴스에서 Mountpoint for Amazon S3로 S3 버킷을 탑재"
        },
        {
          "k": "B",
          "en": "Amazon FSx for Lustre linked to the S3 bucket with a data repository association",
          "ko": "데이터 리포지토리 연결로 S3 버킷과 연결한 Amazon FSx for Lustre"
        },
        {
          "k": "C",
          "en": "Amazon EFS with Elastic throughput",
          "ko": "Elastic 처리량을 사용하는 Amazon EFS"
        },
        {
          "k": "D",
          "en": "Amazon FSx for Windows File Server",
          "ko": "Amazon FSx for Windows File Server"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**FSx for Lustre** is the HPC parallel file system with **sub-ms latency and hundreds of GB/s**, and **links to S3** to import inputs and export results.",
        "ko": "**FSx for Lustre**는 HPC용 병렬 파일 시스템으로, **1밀리초 미만 지연과 수백 GB/s 처리량**을 제공합니다. **S3와 연결**하면 S3 데이터를 파일처럼 읽고 결과를 다시 S3로 내보낼 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Object storage underneath; no sub-ms latency.",
          "ko": "객체 스토리지 위에서 동작하므로 1밀리초 미만 지연을 제공하지 못합니다."
        },
        "C": {
          "en": "EFS is general NFS; latency/throughput fall short for HPC.",
          "ko": "EFS는 범용 NFS라 지연 시간과 처리량이 HPC 요구 사항에 못 미칩니다."
        },
        "D": {
          "en": "For Windows SMB workloads.",
          "ko": "Windows SMB 워크로드용입니다."
        }
      }
    },
    {
      "id": "weak1-20",
      "number": 20,
      "domain": "secure",
      "tags": [
        "AWS Organizations",
        "SCP",
        "AWS CloudTrail",
        "Governance"
      ],
      "question": {
        "en": "A company uses AWS Organizations. The security team must guarantee that no one in any member account, including users with AdministratorAccess and the account root user, can stop or delete the organization's AWS CloudTrail trails.\nWhich solution meets this requirement?",
        "ko": "회사는 AWS Organizations를 사용합니다. 보안팀은 AdministratorAccess를 가진 사용자와 계정 루트 사용자를 포함해 어떤 멤버 계정의 누구도 조직의 AWS CloudTrail 추적을 중지하거나 삭제할 수 없도록 보장해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an AWS Config rule that detects stopped trails and sends an Amazon SNS notification.",
          "ko": "중지된 추적을 탐지하여 Amazon SNS 알림을 보내는 AWS Config 규칙을 만듭니다."
        },
        {
          "k": "B",
          "en": "Add an explicit deny statement to the AdministratorAccess managed policy.",
          "ko": "AdministratorAccess 관리형 정책에 명시적 거부 문을 추가합니다."
        },
        {
          "k": "C",
          "en": "Attach an SCP to the root OU that denies cloudtrail:StopLogging and cloudtrail:DeleteTrail.",
          "ko": "루트 OU에 cloudtrail:StopLogging과 cloudtrail:DeleteTrail을 거부하는 SCP를 연결합니다."
        },
        {
          "k": "D",
          "en": "Attach an IAM permissions boundary to every administrator in each member account.",
          "ko": "각 멤버 계정의 모든 관리자에게 IAM 권한 경계를 연결합니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**SCPs apply to every principal in member accounts, including the root user.** A deny SCP on the root OU cannot be bypassed by account administrators.",
        "ko": "**SCP는 멤버 계정의 루트 사용자까지** 포함한 모든 주체에 적용되는 가드레일입니다. 거부 SCP를 루트 OU에 붙이면 계정 관리자가 해제할 수 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Detective only; it does not prevent the action.",
          "ko": "탐지만 하고 사후에 알릴 뿐 중지를 막지 못합니다."
        },
        "B": {
          "en": "AWS managed policies cannot be edited.",
          "ko": "AWS 관리형 정책은 수정할 수 없습니다."
        },
        "D": {
          "en": "Boundaries do not apply to the root user, and admins can remove them.",
          "ko": "권한 경계는 루트 사용자에게 적용되지 않으며, 관리자가 스스로 제거할 수 있습니다."
        }
      }
    },
    {
      "id": "weak1-21",
      "number": 21,
      "domain": "secure",
      "tags": [
        "Amazon RDS",
        "Encryption",
        "KMS",
        "Snapshot"
      ],
      "question": {
        "en": "A company runs an unencrypted Amazon RDS for PostgreSQL Multi-AZ DB instance. A new compliance rule requires that the database and all of its future snapshots be encrypted at rest with an AWS KMS key.\nWhich solution meets this requirement?",
        "ko": "회사는 암호화되지 않은 Amazon RDS for PostgreSQL 다중 AZ DB 인스턴스를 운영합니다. 새 규정에 따라 데이터베이스와 앞으로 생성되는 모든 스냅샷이 AWS KMS 키로 저장 시 암호화되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Take a snapshot of the DB instance, copy the snapshot with encryption enabled using a KMS key, and restore a new DB instance from the encrypted copy. Point the application to the new instance.",
          "ko": "DB 인스턴스의 스냅샷을 만들고, KMS 키로 암호화를 켜서 스냅샷을 복사한 뒤, 암호화된 복사본으로 새 DB 인스턴스를 복원합니다. 애플리케이션이 새 인스턴스를 사용하도록 변경합니다."
        },
        {
          "k": "B",
          "en": "Turn on Amazon EBS encryption by default in the Region and reboot the DB instance.",
          "ko": "해당 리전에서 Amazon EBS 기본 암호화를 켜고 DB 인스턴스를 재부팅합니다."
        },
        {
          "k": "C",
          "en": "Modify the DB instance and turn on encryption at rest. Apply the change immediately.",
          "ko": "DB 인스턴스를 수정하여 저장 시 암호화를 켜고 즉시 적용합니다."
        },
        {
          "k": "D",
          "en": "Create an encrypted read replica of the DB instance, then promote the read replica.",
          "ko": "DB 인스턴스의 암호화된 읽기 전용 복제본을 만든 다음 복제본을 승격합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Encryption cannot be enabled on an existing RDS instance. **Snapshot → copy with encryption → restore** is the standard path, and later snapshots are encrypted automatically.",
        "ko": "기존 RDS 인스턴스의 암호화는 수정으로 켤 수 없습니다. **스냅샷 → 암호화하며 복사 → 복원**하는 것이 표준 방법이며, 이후 만들어지는 스냅샷도 자동으로 암호화됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "EBS default encryption does not apply to RDS storage and never encrypts existing volumes.",
          "ko": "EBS 기본 암호화는 RDS 스토리지에 적용되지 않으며 기존 볼륨도 암호화하지 않습니다."
        },
        "C": {
          "en": "RDS does not allow turning on encryption at rest after creation.",
          "ko": "RDS는 생성 후에 저장 시 암호화를 켜는 옵션을 제공하지 않습니다."
        },
        "D": {
          "en": "You cannot create an encrypted read replica from an unencrypted instance.",
          "ko": "암호화되지 않은 인스턴스에서 암호화된 읽기 전용 복제본을 만들 수 없습니다."
        }
      }
    },
    {
      "id": "weak1-22",
      "number": 22,
      "domain": "resilient",
      "tags": [
        "Amazon Route 53 Resolver",
        "Hybrid DNS",
        "Private DNS",
        "Direct Connect"
      ],
      "question": {
        "en": "A company has an AWS Direct Connect connection between its data center and a VPC. Applications in the VPC use records in a Route 53 private hosted zone (app.internal.example.com). Servers in the data center must now resolve those same private records by using the on-premises DNS servers.\nWhich solution meets this requirement?",
        "ko": "회사는 데이터 센터와 VPC 사이에 AWS Direct Connect 연결이 있습니다. VPC의 애플리케이션은 Route 53 프라이빗 호스팅 영역(app.internal.example.com)의 레코드를 사용합니다. 이제 데이터 센터의 서버도 온프레미스 DNS 서버를 통해 같은 프라이빗 레코드를 조회할 수 있어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Copy the records into a Route 53 public hosted zone.",
          "ko": "레코드를 Route 53 퍼블릭 호스팅 영역으로 복사합니다."
        },
        {
          "k": "B",
          "en": "Create a Route 53 Resolver outbound endpoint and a forwarding rule for app.internal.example.com.",
          "ko": "Route 53 Resolver 아웃바운드 엔드포인트와 app.internal.example.com에 대한 전달 규칙을 만듭니다."
        },
        {
          "k": "C",
          "en": "Associate the private hosted zone with the on-premises network.",
          "ko": "프라이빗 호스팅 영역을 온프레미스 네트워크와 연결합니다."
        },
        {
          "k": "D",
          "en": "Create a Route 53 Resolver inbound endpoint in the VPC and configure the on-premises DNS servers to conditionally forward app.internal.example.com to the endpoint IP addresses.",
          "ko": "VPC에 Route 53 Resolver 인바운드 엔드포인트를 만들고, 온프레미스 DNS 서버가 app.internal.example.com 쿼리를 엔드포인트 IP 주소로 조건부 전달하도록 구성합니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Remember the direction: **on-prem → VPC queries use an inbound endpoint**; **VPC → on-prem uses an outbound endpoint**. Conditional forwarding to the inbound endpoint resolves private hosted zone records.",
        "ko": "방향을 기억하세요. **온프레미스 → VPC 조회는 인바운드 엔드포인트**, **VPC → 온프레미스 조회는 아웃바운드 엔드포인트**입니다. 온프레미스 DNS가 인바운드 엔드포인트로 조건부 전달하면 프라이빗 호스팅 영역 레코드를 조회할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Exposes internal records publicly.",
          "ko": "내부 레코드를 인터넷에 공개하게 되어 보안상 부적절합니다."
        },
        "B": {
          "en": "Outbound forwards VPC queries to on-prem — the opposite direction.",
          "ko": "아웃바운드는 VPC에서 시작된 쿼리를 온프레미스로 보내는 방향입니다."
        },
        "C": {
          "en": "Private hosted zones can only be associated with VPCs.",
          "ko": "프라이빗 호스팅 영역은 VPC에만 연결할 수 있습니다."
        }
      }
    },
    {
      "id": "weak1-23",
      "number": 23,
      "domain": "cost",
      "tags": [
        "AWS Budgets",
        "Cost Allocation Tags",
        "Cost Management",
        "Choose two"
      ],
      "question": {
        "en": "A company with many teams in one AWS account wants to see monthly costs per team and get an email when any team's forecasted spend exceeds its monthly limit.\nWhich TWO actions meet these requirements? (Choose two.)",
        "ko": "한 AWS 계정에 여러 팀이 있는 회사는 팀별 월 비용을 보고, 어떤 팀이든 예상 지출이 월 한도를 넘으면 이메일을 받고 싶어 합니다.\n이 요구 사항을 충족하는 두 가지 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a CloudWatch alarm on the CPUUtilization metric.",
          "ko": "CPUUtilization 지표에 CloudWatch 경보를 만듭니다."
        },
        {
          "k": "B",
          "en": "Tag resources with a Team tag and activate it as a cost allocation tag.",
          "ko": "리소스에 Team 태그를 붙이고 비용 할당 태그로 활성화합니다."
        },
        {
          "k": "C",
          "en": "Enable AWS Trusted Advisor.",
          "ko": "AWS Trusted Advisor를 활성화합니다."
        },
        {
          "k": "D",
          "en": "Create AWS Budgets filtered by the Team tag with forecasted-spend email alerts.",
          "ko": "Team 태그로 필터링한 AWS Budgets를 만들고 예상 지출 이메일 알림을 설정합니다."
        },
        {
          "k": "E",
          "en": "Enable AWS Config in all Regions.",
          "ko": "모든 리전에서 AWS Config를 활성화합니다."
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": {
        "en": "**Cost allocation tags** split costs by team in billing reports and Cost Explorer; **AWS Budgets** can filter by that tag and alert on **forecasted** spend.",
        "ko": "**비용 할당 태그**로 청구 보고서와 Cost Explorer에서 팀별 비용을 나누고, **AWS Budgets**는 그 태그로 필터링해 **예상** 지출에 알림을 보냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Performance metric, not cost.",
          "ko": "성능 지표이며 비용이 아닙니다."
        },
        "C": {
          "en": "Gives best-practice checks, not per-team budgets.",
          "ko": "모범 사례 점검이며 팀별 예산이 아닙니다."
        },
        "E": {
          "en": "Configuration tracking, not costs.",
          "ko": "구성 추적이며 비용과 무관합니다."
        }
      }
    },
    {
      "id": "weak1-24",
      "number": 24,
      "domain": "resilient",
      "tags": [
        "Amazon S3",
        "Cross-Region Replication",
        "S3 Replication Time Control",
        "Disaster Recovery"
      ],
      "question": {
        "en": "A company's compliance policy requires that 99.99% of new objects written to an S3 bucket in eu-central-1 be copied to a bucket in eu-west-1 within 15 minutes, with metrics to prove it.\nWhich solution meets this requirement?",
        "ko": "회사의 규정 준수 정책에 따르면 eu-central-1의 S3 버킷에 쓰인 새 객체의 99.99%가 15분 안에 eu-west-1의 버킷으로 복사되어야 하며, 이를 증명할 지표가 있어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run a nightly AWS DataSync task between the buckets.",
          "ko": "버킷 간에 매일 밤 AWS DataSync 작업을 실행합니다."
        },
        {
          "k": "B",
          "en": "Configure S3 Cross-Region Replication with S3 Replication Time Control (RTC).",
          "ko": "S3 Replication Time Control(RTC)을 사용하는 S3 교차 리전 복제를 구성합니다."
        },
        {
          "k": "C",
          "en": "Use S3 Batch Operations every hour.",
          "ko": "매시간 S3 배치 작업을 사용합니다."
        },
        {
          "k": "D",
          "en": "Enable S3 Transfer Acceleration on both buckets.",
          "ko": "두 버킷에 S3 Transfer Acceleration을 켭니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**S3 RTC** is backed by an SLA to replicate **99.99% of objects within 15 minutes** and publishes replication metrics and events.",
        "ko": "**S3 RTC**는 **객체의 99.99%를 15분 이내**에 복제한다는 SLA를 제공하며, 복제 지표와 이벤트를 게시합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Nightly is far beyond 15 minutes.",
          "ko": "매일 밤 실행은 15분을 훨씬 넘깁니다."
        },
        "C": {
          "en": "Hourly misses the 15-minute target.",
          "ko": "매시간 실행은 15분 목표를 못 맞춥니다."
        },
        "D": {
          "en": "Speeds client uploads; does not replicate.",
          "ko": "클라이언트 업로드 가속이며 복제가 아닙니다."
        }
      }
    },
    {
      "id": "weak1-25",
      "number": 25,
      "domain": "secure",
      "tags": [
        "AWS STS",
        "Federation",
        "LDAP",
        "AWS Management Console"
      ],
      "question": {
        "en": "A company authenticates employees against an on-premises LDAP directory that does not support SAML 2.0. Employees must sign in to the AWS Management Console with their existing LDAP credentials. The company does not want to create IAM users.\nWhich solution meets these requirements?",
        "ko": "회사는 SAML 2.0을 지원하지 않는 온프레미스 LDAP 디렉터리로 직원을 인증합니다. 직원은 기존 LDAP 자격 증명으로 AWS Management Console에 로그인해야 합니다. 회사는 IAM 사용자를 만들고 싶어 하지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Write a nightly script that creates an IAM user for every LDAP user and syncs passwords.",
          "ko": "LDAP 사용자마다 IAM 사용자를 만들고 암호를 동기화하는 야간 스크립트를 작성합니다."
        },
        {
          "k": "B",
          "en": "Configure IAM Identity Center with the LDAP directory as a SAML identity provider.",
          "ko": "LDAP 디렉터리를 SAML 자격 증명 공급자로 하여 IAM Identity Center를 구성합니다."
        },
        {
          "k": "C",
          "en": "Develop a custom identity broker that authenticates users against LDAP, calls AWS STS to get temporary credentials, and generates a console sign-in URL.",
          "ko": "LDAP으로 사용자를 인증하고 AWS STS를 호출해 임시 자격 증명을 받은 뒤 콘솔 로그인 URL을 생성하는 사용자 지정 자격 증명 브로커를 개발합니다."
        },
        {
          "k": "D",
          "en": "Create an Amazon Cognito user pool and import the LDAP users into it.",
          "ko": "Amazon Cognito 사용자 풀을 만들고 LDAP 사용자를 가져옵니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "If the IdP cannot speak SAML, a **custom identity broker** authenticates with LDAP, calls **STS (AssumeRole/GetFederationToken)**, and builds a console sign-in URL through the federation endpoint.",
        "ko": "IdP가 SAML을 지원하지 않으면 **사용자 지정 자격 증명 브로커**가 LDAP 인증 후 **STS(AssumeRole/GetFederationToken)**로 임시 자격 증명을 받고, 페더레이션 엔드포인트로 콘솔 로그인 URL을 만듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Violates the no-IAM-users requirement.",
          "ko": "IAM 사용자를 만들지 말라는 요구 사항을 위반합니다."
        },
        "B": {
          "en": "The LDAP directory does not support SAML, so it cannot be a SAML IdP.",
          "ko": "이 LDAP 디렉터리는 SAML을 지원하지 않으므로 SAML IdP로 등록할 수 없습니다."
        },
        "D": {
          "en": "Cognito is for application users, not AWS console sign-in.",
          "ko": "Cognito는 애플리케이션 사용자를 위한 서비스이며 AWS 콘솔 로그인을 제공하지 않습니다."
        }
      }
    },
    {
      "id": "weak1-26",
      "number": 26,
      "domain": "performance",
      "tags": [
        "Amazon API Gateway",
        "Caching",
        "Latency"
      ],
      "question": {
        "en": "A REST API on Amazon API Gateway returns product catalog data from a Lambda function that queries a database. The data changes only every few hours, yet each request invokes Lambda, and the backend is overloaded at peak.\nWhich solution reduces backend load and latency with the LEAST effort?",
        "ko": "Amazon API Gateway의 REST API가 데이터베이스를 조회하는 Lambda 함수에서 상품 카탈로그 데이터를 반환합니다. 데이터는 몇 시간마다만 바뀌지만 요청마다 Lambda가 호출되어 피크 시간에 백엔드가 과부하됩니다.\n최소한의 노력으로 백엔드 부하와 지연을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the Lambda memory size.",
          "ko": "Lambda 메모리 크기를 늘립니다."
        },
        {
          "k": "B",
          "en": "Move the API to an Application Load Balancer.",
          "ko": "API를 Application Load Balancer로 옮깁니다."
        },
        {
          "k": "C",
          "en": "Add usage plans with lower quotas.",
          "ko": "할당량이 낮은 사용량 계획을 추가합니다."
        },
        {
          "k": "D",
          "en": "Enable API Gateway caching on the stage with an appropriate TTL.",
          "ko": "적절한 TTL로 API Gateway 스테이지 캐싱을 켭니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**API Gateway stage caching** returns cached responses for the TTL, so repeated requests never reach Lambda or the database.",
        "ko": "**API Gateway 스테이지 캐싱**은 TTL 동안 캐시된 응답을 반환하므로 반복 요청이 Lambda나 데이터베이스에 도달하지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Each request still hits the database.",
          "ko": "요청마다 여전히 데이터베이스를 호출합니다."
        },
        "B": {
          "en": "Loses API Gateway features and still hits the backend.",
          "ko": "API Gateway 기능을 잃고 백엔드 부하도 그대로입니다."
        },
        "C": {
          "en": "Rejects users instead of serving them faster.",
          "ko": "더 빨리 응답하는 대신 사용자를 거절합니다."
        }
      }
    },
    {
      "id": "weak1-27",
      "number": 27,
      "domain": "performance",
      "tags": [
        "Amazon ECS",
        "Microservices",
        "Application Load Balancer",
        "Migration"
      ],
      "question": {
        "en": "A company is breaking a monolithic web application into microservices for orders, users, and catalog. It wants to keep most of the existing code, package each part as a container, scale each part independently, and route requests by URL path (/orders, /users, /catalog).\nWhich solution meets these requirements?",
        "ko": "회사는 모놀리식 웹 애플리케이션을 주문, 사용자, 카탈로그 마이크로서비스로 나누고 있습니다. 기존 코드를 대부분 유지하면서 각 부분을 컨테이너로 패키징하고, 독립적으로 확장하며, URL 경로(/orders, /users, /catalog)에 따라 요청을 라우팅하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Rewrite each component as an AWS Lambda function.",
          "ko": "각 구성 요소를 AWS Lambda 함수로 다시 작성합니다."
        },
        {
          "k": "B",
          "en": "Run all containers on one EC2 instance behind a Network Load Balancer.",
          "ko": "모든 컨테이너를 Network Load Balancer 뒤의 EC2 인스턴스 한 대에서 실행합니다."
        },
        {
          "k": "C",
          "en": "Run each container as a separate Amazon ECS service and use an Application Load Balancer with path-based routing rules to separate target groups.",
          "ko": "각 컨테이너를 별도의 Amazon ECS 서비스로 실행하고, 경로 기반 라우팅 규칙으로 서로 다른 대상 그룹에 연결한 Application Load Balancer를 사용합니다."
        },
        {
          "k": "D",
          "en": "Deploy the monolith to a larger EC2 instance in an Auto Scaling group.",
          "ko": "모놀리스를 Auto Scaling 그룹의 더 큰 EC2 인스턴스에 배포합니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Separate **ECS services** scale independently; **ALB path-based routing** sends each path to its target group. Code is just containerized.",
        "ko": "서비스마다 **ECS 서비스**를 따로 두면 독립적으로 확장할 수 있고, **ALB 경로 기반 라우팅**으로 URL별로 대상 그룹에 보낼 수 있습니다. 기존 코드는 컨테이너로 감싸기만 하면 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Requires rewriting most code.",
          "ko": "기존 코드를 대부분 다시 작성해야 합니다."
        },
        "B": {
          "en": "NLB is L4 (no path routing), and one instance can't scale parts independently.",
          "ko": "NLB는 L4라서 경로 기반 라우팅을 할 수 없고, 인스턴스 한 대는 독립 확장이 불가능합니다."
        },
        "D": {
          "en": "Still a monolith.",
          "ko": "여전히 모놀리스라서 부분별로 확장할 수 없습니다."
        }
      }
    },
    {
      "id": "weak1-28",
      "number": 28,
      "domain": "cost",
      "tags": [
        "Compute Savings Plans",
        "AWS Fargate",
        "AWS Lambda",
        "Cost Optimization"
      ],
      "question": {
        "en": "A company has steady, predictable compute usage of about $20/hour that is split among EC2 instances of several families in two Regions, Amazon ECS tasks on AWS Fargate, and AWS Lambda. The company plans to move more EC2 workloads to Fargate next year.\nWhich purchasing option provides the largest discount while keeping this flexibility?",
        "ko": "회사는 여러 인스턴스 패밀리의 EC2 인스턴스(2개 리전), AWS Fargate의 Amazon ECS 작업, AWS Lambda에 걸쳐 시간당 약 20달러의 꾸준하고 예측 가능한 컴퓨팅 사용량이 있습니다. 회사는 내년에 EC2 워크로드를 Fargate로 더 옮길 계획입니다.\n이 유연성을 유지하면서 가장 큰 할인을 제공하는 구매 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Spot Instances for all workloads",
          "ko": "모든 워크로드에 스팟 인스턴스"
        },
        {
          "k": "B",
          "en": "A Compute Savings Plan",
          "ko": "Compute Savings Plan"
        },
        {
          "k": "C",
          "en": "Standard Reserved Instances in each Region",
          "ko": "각 리전의 Standard 예약 인스턴스"
        },
        {
          "k": "D",
          "en": "EC2 Instance Savings Plans for each instance family",
          "ko": "인스턴스 패밀리별 EC2 Instance Savings Plans"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Compute Savings Plans** apply automatically across **EC2 (any family/Region), Fargate, and Lambda**, so the discount follows workloads from EC2 to Fargate.",
        "ko": "**Compute Savings Plans**는 인스턴스 패밀리·크기·리전·OS에 관계없이 **EC2, Fargate, Lambda**에 모두 자동으로 적용됩니다. 워크로드가 EC2에서 Fargate로 옮겨가도 할인이 유지됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Interruptible, unsuitable for steady load, and not for Lambda.",
          "ko": "언제든 중단될 수 있어 꾸준한 워크로드 전체에 쓰기 부적절하고, Lambda에는 적용되지 않습니다."
        },
        "C": {
          "en": "EC2 only; lost when moving to Fargate.",
          "ko": "EC2에만 적용되며 Fargate로 옮기면 할인을 잃습니다."
        },
        "D": {
          "en": "Locked to one family in one Region; no Fargate/Lambda.",
          "ko": "한 리전의 특정 인스턴스 패밀리에만 적용되며 Fargate와 Lambda에는 적용되지 않습니다."
        }
      }
    },
    {
      "id": "weak1-29",
      "number": 29,
      "domain": "secure",
      "tags": [
        "Amazon EBS",
        "Encryption",
        "KMS",
        "Compliance"
      ],
      "question": {
        "en": "A company must ensure that every new Amazon EBS volume and snapshot created in a Region is encrypted with a specific customer managed KMS key, without relying on developers to remember to set encryption.\nWhich solution meets this requirement?",
        "ko": "회사는 한 리전에서 새로 생성되는 모든 Amazon EBS 볼륨과 스냅샷이 특정 고객 관리형 KMS 키로 암호화되도록 해야 하며, 개발자가 암호화 설정을 기억하는 데 의존해서는 안 됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an AWS Config rule that reports unencrypted volumes.",
          "ko": "암호화되지 않은 볼륨을 보고하는 AWS Config 규칙을 만듭니다."
        },
        {
          "k": "B",
          "en": "Enable S3 default encryption on the snapshot bucket.",
          "ko": "스냅샷 버킷에 S3 기본 암호화를 켭니다."
        },
        {
          "k": "C",
          "en": "Turn on EBS encryption by default for the Region and set the default KMS key to the customer managed key.",
          "ko": "리전에 EBS 기본 암호화를 켜고 기본 KMS 키를 해당 고객 관리형 키로 설정합니다."
        },
        {
          "k": "D",
          "en": "Use instance store volumes instead of EBS.",
          "ko": "EBS 대신 인스턴스 스토어 볼륨을 사용합니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**EBS encryption by default** is a per-Region account setting; every new volume and snapshot is encrypted with the chosen default key automatically.",
        "ko": "**EBS 기본 암호화**는 리전 단위 계정 설정입니다. 켜면 새 볼륨과 스냅샷이 지정한 기본 키로 자동 암호화됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Detects but does not enforce.",
          "ko": "탐지만 하고 강제하지 않습니다."
        },
        "B": {
          "en": "EBS snapshots are not stored in your S3 buckets.",
          "ko": "EBS 스냅샷은 사용자 S3 버킷에 저장되지 않습니다."
        },
        "D": {
          "en": "Ephemeral storage; does not meet durability needs.",
          "ko": "휘발성 스토리지라 내구성 요구에 맞지 않습니다."
        }
      }
    },
    {
      "id": "weak1-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "Amazon ElastiCache for Redis",
        "Distributed Sessions",
        "Auto Scaling",
        "Application Load Balancer"
      ],
      "question": {
        "en": "A web application runs on EC2 instances in an Auto Scaling group behind an Application Load Balancer. Instances are frequently terminated during scale-in, and users are logged out when that happens. The company can change the application code.\nWhat should a solutions architect do to keep users signed in?",
        "ko": "웹 애플리케이션이 Application Load Balancer 뒤 Auto Scaling 그룹의 EC2 인스턴스에서 실행됩니다. 축소(scale-in) 시 인스턴스가 자주 종료되고, 그때마다 사용자가 로그아웃됩니다. 회사는 애플리케이션 코드를 변경할 수 있습니다.\n사용자의 로그인 상태를 유지하려면 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store session data on an instance store volume.",
          "ko": "세션 데이터를 인스턴스 스토어 볼륨에 저장합니다."
        },
        {
          "k": "B",
          "en": "Disable scale-in on the Auto Scaling group.",
          "ko": "Auto Scaling 그룹에서 축소를 비활성화합니다."
        },
        {
          "k": "C",
          "en": "Enable sticky sessions on the ALB target group.",
          "ko": "ALB 대상 그룹에서 고정 세션(sticky sessions)을 켭니다."
        },
        {
          "k": "D",
          "en": "Store session data in an Amazon ElastiCache (Redis OSS) cluster with Multi-AZ, and have every instance read sessions from it.",
          "ko": "다중 AZ로 구성한 Amazon ElastiCache(Redis OSS) 클러스터에 세션 데이터를 저장하고 모든 인스턴스가 그곳에서 세션을 읽도록 합니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Moving sessions to an **external cache (ElastiCache Redis)** makes instances stateless, so any instance can serve any user.",
        "ko": "세션을 **외부 분산 캐시(ElastiCache Redis)**로 옮기면 인스턴스가 상태를 갖지 않게(stateless) 됩니다. 어느 인스턴스가 종료되어도 다른 인스턴스가 같은 세션을 읽을 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Instance store is ephemeral.",
          "ko": "인스턴스 스토어는 인스턴스가 종료되면 데이터가 사라집니다."
        },
        "B": {
          "en": "Wastes cost and doesn't handle failures.",
          "ko": "비용이 낭비되고 장애로 인한 종료는 여전히 막을 수 없습니다."
        },
        "C": {
          "en": "Sticky sessions are lost when that instance terminates.",
          "ko": "고정 세션은 해당 인스턴스가 종료되면 세션도 함께 사라집니다."
        }
      }
    },
    {
      "id": "weak1-31",
      "number": 31,
      "domain": "secure",
      "tags": [
        "KMS",
        "Amazon S3",
        "Cross-Account Access",
        "Encryption",
        "Choose two"
      ],
      "question": {
        "en": "Account A stores reports in an Amazon S3 bucket encrypted with SSE-KMS using a customer managed key in Account A. Company policy requires customer managed keys. An IAM role in Account B already has an identity policy that allows s3:GetObject on the bucket and kms:Decrypt on the key, but requests fail with AccessDenied.\nWhich TWO actions must be taken in Account A? (Choose two.)",
        "ko": "계정 A는 계정 A의 고객 관리형 키를 사용하는 SSE-KMS로 암호화된 Amazon S3 버킷에 보고서를 저장합니다. 회사 정책상 고객 관리형 키를 써야 합니다. 계정 B의 IAM 역할에는 이미 버킷에 대한 s3:GetObject와 키에 대한 kms:Decrypt를 허용하는 자격 증명 정책이 있지만, 요청이 AccessDenied로 실패합니다.\n계정 A에서 반드시 해야 하는 두 가지 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Turn on S3 Transfer Acceleration for the bucket.",
          "ko": "버킷에 S3 Transfer Acceleration을 켭니다."
        },
        {
          "k": "B",
          "en": "Update the KMS key policy to allow the Account B role to use kms:Decrypt.",
          "ko": "KMS 키 정책을 수정하여 계정 B 역할이 kms:Decrypt를 사용할 수 있게 허용합니다."
        },
        {
          "k": "C",
          "en": "Add a bucket policy that allows the Account B role to call s3:GetObject.",
          "ko": "계정 B 역할의 s3:GetObject 호출을 허용하는 버킷 정책을 추가합니다."
        },
        {
          "k": "D",
          "en": "Create a new KMS key in Account B and re-encrypt the objects with it.",
          "ko": "계정 B에 새 KMS 키를 만들어 객체를 다시 암호화합니다."
        },
        {
          "k": "E",
          "en": "Change the bucket default encryption to SSE-S3.",
          "ko": "버킷 기본 암호화를 SSE-S3로 변경합니다."
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": {
        "en": "Cross-account access needs **both sides** to allow. Account B's IAM policy already exists, so Account A must allow the role in both the **bucket policy** and the **KMS key policy**.",
        "ko": "교차 계정 접근은 **양쪽 모두 허용**해야 합니다. 계정 B의 IAM 정책은 이미 있으므로, 리소스를 가진 계정 A에서 **버킷 정책**과 **KMS 키 정책** 두 곳 모두에 계정 B 역할을 허용해야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Affects transfer speed, not permissions.",
          "ko": "전송 속도와 관련된 기능이며 권한 문제와 무관합니다."
        },
        "D": {
          "en": "Still denied without the bucket owner's policies, and the re-encryption is unnecessary.",
          "ko": "버킷 소유 계정의 정책을 고치지 않으면 여전히 거부되며, 불필요한 재암호화 작업입니다."
        },
        "E": {
          "en": "Violates the customer managed key requirement.",
          "ko": "고객 관리형 키를 써야 한다는 정책을 위반합니다."
        }
      }
    },
    {
      "id": "weak1-32",
      "number": 32,
      "domain": "resilient",
      "tags": [
        "Amazon Route 53",
        "Failover Routing",
        "Health Check",
        "Disaster Recovery"
      ],
      "question": {
        "en": "A company runs its website on EC2 instances behind an ALB in us-east-1. If the primary site becomes unhealthy, users must automatically see a static maintenance page hosted in an S3 bucket in us-west-2.\nWhich solution meets this requirement?",
        "ko": "회사는 us-east-1의 ALB 뒤 EC2 인스턴스에서 웹사이트를 운영합니다. 기본 사이트가 비정상 상태가 되면 사용자에게 us-west-2의 S3 버킷에 호스팅된 정적 점검 페이지가 자동으로 표시되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Route 53 failover routing: a primary alias record to the ALB with health evaluation, and a secondary alias record to the S3 website endpoint.",
          "ko": "Route 53 장애 조치 라우팅을 사용합니다. 상태 평가가 켜진 ALB 대상 기본 별칭 레코드와 S3 웹사이트 엔드포인트 대상 보조 별칭 레코드를 만듭니다."
        },
        {
          "k": "B",
          "en": "Use Route 53 weighted routing with 50/50 weights.",
          "ko": "50/50 가중치의 Route 53 가중치 기반 라우팅을 사용합니다."
        },
        {
          "k": "C",
          "en": "Configure the ALB to redirect to S3 when targets are unhealthy.",
          "ko": "대상이 비정상일 때 S3로 리디렉션하도록 ALB를 구성합니다."
        },
        {
          "k": "D",
          "en": "Use Route 53 geolocation routing for the United States.",
          "ko": "미국에 대한 Route 53 지리적 위치 라우팅을 사용합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Failover routing** sends traffic to the primary while its health check passes and to the secondary (S3 static site) when it fails.",
        "ko": "**장애 조치 라우팅**은 상태 확인이 통과하면 기본으로, 실패하면 보조(S3 정적 사이트)로 트래픽을 보냅니다."
      },
      "why_wrong": {
        "B": {
          "en": "Sends half of users to the maintenance page all the time.",
          "ko": "평상시에도 절반의 사용자를 점검 페이지로 보냅니다."
        },
        "C": {
          "en": "If the Region or ALB fails, it cannot redirect.",
          "ko": "리전이나 ALB 자체가 장애면 리디렉션할 수 없습니다."
        },
        "D": {
          "en": "Routes by location, not health.",
          "ko": "상태가 아니라 위치 기준으로 라우팅합니다."
        }
      }
    },
    {
      "id": "weak1-33",
      "number": 33,
      "domain": "cost",
      "tags": [
        "Amazon EC2 Auto Scaling",
        "Scheduled Scaling",
        "Cost Optimization"
      ],
      "question": {
        "en": "An internal reporting application on EC2 is used only from 8 AM to 6 PM on weekdays. Load during those hours is predictable. Outside those hours the instances sit idle.\nWhich solution reduces cost with the LEAST effort?",
        "ko": "EC2의 사내 보고 애플리케이션은 평일 오전 8시~오후 6시에만 사용됩니다. 해당 시간의 부하는 예측 가능하며, 그 외 시간에는 인스턴스가 유휴 상태입니다.\n최소 노력으로 비용을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Auto Scaling scheduled actions to scale to zero outside business hours and back up before 8 AM.",
          "ko": "Auto Scaling 예약 작업으로 업무 시간 외에는 0으로 축소하고 오전 8시 전에 다시 확장합니다."
        },
        {
          "k": "B",
          "en": "Switch to Dedicated Instances.",
          "ko": "전용 인스턴스로 전환합니다."
        },
        {
          "k": "C",
          "en": "Use larger instances so fewer are needed.",
          "ko": "더 큰 인스턴스를 써서 대수를 줄입니다."
        },
        {
          "k": "D",
          "en": "Purchase Reserved Instances for the instances.",
          "ko": "인스턴스용 예약 인스턴스를 구매합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Running ~50 of 168 hours a week with **scheduled scaling** cuts compute cost by about 70% with a simple schedule.",
        "ko": "**예약 조정**으로 주 168시간 중 약 50시간만 실행하면 간단한 일정 설정만으로 컴퓨팅 비용을 약 70% 줄일 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "More expensive.",
          "ko": "더 비쌉니다."
        },
        "C": {
          "en": "Still idle all night.",
          "ko": "여전히 밤새 유휴 상태입니다."
        },
        "D": {
          "en": "RIs bill for every hour, used or not.",
          "ko": "예약 인스턴스는 사용 여부와 관계없이 매시간 청구됩니다."
        }
      }
    },
    {
      "id": "weak1-34",
      "number": 34,
      "domain": "performance",
      "tags": [
        "Amazon Aurora",
        "Aurora Auto Scaling",
        "Read Replica",
        "Read Scaling"
      ],
      "question": {
        "en": "An Amazon Aurora MySQL cluster has one writer and one Aurora Replica. Read traffic triples every weekday from 9 AM to 6 PM, overloading the replica, and is light the rest of the time.\nWhich solution handles the read load MOST cost-effectively?",
        "ko": "Amazon Aurora MySQL 클러스터에 쓰기 인스턴스 1개와 Aurora 복제본 1개가 있습니다. 평일 오전 9시~오후 6시에는 읽기 트래픽이 3배로 늘어 복제본이 과부하되고, 나머지 시간에는 적습니다.\n읽기 부하를 가장 비용 효율적으로 처리하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a cross-Region Aurora Replica.",
          "ko": "교차 리전 Aurora 복제본을 만듭니다."
        },
        {
          "k": "B",
          "en": "Permanently add four more Aurora Replicas.",
          "ko": "Aurora 복제본 4개를 영구적으로 추가합니다."
        },
        {
          "k": "C",
          "en": "Configure Aurora Auto Scaling for replicas with a target CPU utilization policy, and send reads to the reader endpoint.",
          "ko": "목표 CPU 사용률 정책으로 복제본 Aurora Auto Scaling을 구성하고, 읽기를 리더 엔드포인트로 보냅니다."
        },
        {
          "k": "D",
          "en": "Scale the writer instance up during business hours.",
          "ko": "업무 시간에 쓰기 인스턴스를 확장합니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Aurora Auto Scaling** adds and removes Aurora Replicas based on load; the **reader endpoint** load-balances connections across them, so you pay for extra replicas only when needed.",
        "ko": "**Aurora Auto Scaling**은 부하에 따라 복제본을 추가·제거하고, **리더 엔드포인트**가 연결을 분산하므로 필요할 때만 추가 복제본 비용을 냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds latency and cost without addressing in-Region load.",
          "ko": "리전 내 부하는 해결하지 못하고 지연과 비용만 늘어납니다."
        },
        "B": {
          "en": "Pays for idle replicas most of the day.",
          "ko": "대부분의 시간에 유휴 복제본 비용을 냅니다."
        },
        "D": {
          "en": "Reads go to the replica; the writer is not the bottleneck.",
          "ko": "읽기는 복제본으로 가므로 쓰기 인스턴스는 병목이 아닙니다."
        }
      }
    },
    {
      "id": "weak1-35",
      "number": 35,
      "domain": "resilient",
      "tags": [
        "NAT Gateway",
        "VPC",
        "High Availability",
        "Private Subnet"
      ],
      "question": {
        "en": "Private subnets in three Availability Zones send all outbound internet traffic through a single NAT gateway in AZ-a. During an AZ-a outage, instances in AZ-b and AZ-c lost internet access.\nHow should a solutions architect redesign the network to prevent this?",
        "ko": "가용 영역 3개의 프라이빗 서브넷이 모든 아웃바운드 인터넷 트래픽을 AZ-a의 NAT 게이트웨이 하나로 보냅니다. AZ-a 장애 중에 AZ-b와 AZ-c의 인스턴스도 인터넷에 접근하지 못했습니다.\n이를 방지하려면 네트워크를 어떻게 다시 설계해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a NAT gateway in a public subnet in each Availability Zone, and give each AZ's private subnets a route table that points to the NAT gateway in the same AZ.",
          "ko": "각 가용 영역의 퍼블릭 서브넷에 NAT 게이트웨이를 만들고, 각 AZ의 프라이빗 서브넷이 같은 AZ의 NAT 게이트웨이를 가리키는 라우팅 테이블을 쓰도록 합니다."
        },
        {
          "k": "B",
          "en": "Replace the NAT gateway with a VPC gateway endpoint.",
          "ko": "NAT 게이트웨이를 VPC 게이트웨이 엔드포인트로 교체합니다."
        },
        {
          "k": "C",
          "en": "Add a second NAT gateway in AZ-a and add both to the same route table.",
          "ko": "AZ-a에 NAT 게이트웨이를 하나 더 추가하고 둘 다 같은 라우팅 테이블에 넣습니다."
        },
        {
          "k": "D",
          "en": "Attach an internet gateway route to the private subnets.",
          "ko": "프라이빗 서브넷에 인터넷 게이트웨이 경로를 추가합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A NAT gateway is **redundant only within its AZ**. For AZ independence, use **one NAT gateway per AZ** with per-AZ route tables.",
        "ko": "NAT 게이트웨이는 **하나의 AZ 안에서만 이중화**됩니다. AZ 장애에 대비하려면 **AZ마다 NAT 게이트웨이**를 두고, 라우팅 테이블도 AZ별로 나눠야 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Gateway endpoints are only for S3/DynamoDB, not general internet.",
          "ko": "게이트웨이 엔드포인트는 S3와 DynamoDB 전용이며 일반 인터넷 접근을 제공하지 않습니다."
        },
        "C": {
          "en": "Same AZ fails together; a route table cannot hold two targets for one destination.",
          "ko": "같은 AZ에 두면 AZ 장애 시 함께 사라지고, 라우팅 테이블 하나에 같은 목적지로 두 대상을 둘 수도 없습니다."
        },
        "D": {
          "en": "Makes the subnets public, and instances without public IPs still cannot egress.",
          "ko": "프라이빗 서브넷이 퍼블릭 서브넷이 되며, 공인 IP가 없는 인스턴스는 여전히 나갈 수 없습니다."
        }
      }
    },
    {
      "id": "weak1-36",
      "number": 36,
      "domain": "secure",
      "tags": [
        "AWS Shield Advanced",
        "DDoS",
        "Amazon Route 53",
        "Amazon CloudFront"
      ],
      "question": {
        "en": "A company's public website on CloudFront and Route 53 was hit by a large DDoS attack, and the company paid for the scaling it caused. The company wants 24/7 access to AWS DDoS response experts and protection against scaling charges from future attacks.\nWhich solution meets these requirements?",
        "ko": "CloudFront와 Route 53 기반의 회사 공개 웹사이트가 대규모 DDoS 공격을 받아 회사가 그로 인한 확장 비용을 지불했습니다. 회사는 AWS DDoS 대응 전문가의 24시간 지원과 향후 공격으로 인한 확장 비용 보호를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Shield Advanced",
          "ko": "AWS Shield Advanced"
        },
        {
          "k": "B",
          "en": "AWS WAF with rate-based rules",
          "ko": "속도 기반 규칙을 사용하는 AWS WAF"
        },
        {
          "k": "C",
          "en": "Amazon GuardDuty",
          "ko": "Amazon GuardDuty"
        },
        {
          "k": "D",
          "en": "AWS Shield Standard",
          "ko": "AWS Shield Standard"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Shield Advanced** adds the **Shield Response Team (SRT)**, advanced detection, and **DDoS cost protection** for scaling charges on protected resources.",
        "ko": "**Shield Advanced**는 **Shield 대응팀(SRT)** 지원, 고급 탐지, 보호 리소스의 확장 비용에 대한 **DDoS 비용 보호**를 제공합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Helps with L7 floods but provides neither experts nor cost protection.",
          "ko": "L7 플러드에는 도움이 되지만 전문가 지원·비용 보호가 없습니다."
        },
        "C": {
          "en": "Threat detection, not DDoS mitigation.",
          "ko": "위협 탐지 서비스이며 DDoS 완화가 아닙니다."
        },
        "D": {
          "en": "Automatic and free, but no response team or cost protection.",
          "ko": "무료 자동 보호지만 대응팀과 비용 보호가 없습니다."
        }
      }
    },
    {
      "id": "weak1-37",
      "number": 37,
      "domain": "performance",
      "tags": [
        "DynamoDB Accelerator",
        "Amazon DynamoDB",
        "Caching",
        "Low Latency"
      ],
      "question": {
        "en": "A retail application reads product details from Amazon DynamoDB. During flash sales, read traffic for a small set of hot items spikes and the application needs microsecond read latency. The team wants minimal application changes.\nWhich solution meets these requirements?",
        "ko": "소매 애플리케이션이 Amazon DynamoDB에서 상품 정보를 읽습니다. 반짝 세일 중에는 소수의 인기 상품에 대한 읽기 트래픽이 급증하며 마이크로초 단위의 읽기 지연이 필요합니다. 팀은 애플리케이션 변경을 최소화하고 싶어 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a DynamoDB Accelerator (DAX) cluster and use the DAX client.",
          "ko": "DynamoDB Accelerator(DAX) 클러스터를 추가하고 DAX 클라이언트를 사용합니다."
        },
        {
          "k": "B",
          "en": "Switch the table to on-demand capacity mode.",
          "ko": "테이블을 온디맨드 용량 모드로 전환합니다."
        },
        {
          "k": "C",
          "en": "Put Amazon CloudFront in front of DynamoDB.",
          "ko": "DynamoDB 앞에 Amazon CloudFront를 둡니다."
        },
        {
          "k": "D",
          "en": "Add a DynamoDB global secondary index.",
          "ko": "DynamoDB 글로벌 보조 인덱스를 추가합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**DAX** is an in-memory, API-compatible cache for DynamoDB that delivers **microsecond** reads with only a client swap.",
        "ko": "**DAX**는 DynamoDB와 API가 호환되는 인메모리 캐시로, 클라이언트만 바꾸면 **마이크로초** 단위 읽기를 제공합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Handles throughput scaling but reads stay in milliseconds.",
          "ko": "처리량 확장에는 도움이 되지만 읽기는 여전히 밀리초입니다."
        },
        "C": {
          "en": "CloudFront cannot front the DynamoDB API like this.",
          "ko": "CloudFront는 이런 식으로 DynamoDB API 앞에 둘 수 없습니다."
        },
        "D": {
          "en": "An index changes query patterns, not latency.",
          "ko": "인덱스는 쿼리 패턴을 바꿀 뿐 지연을 줄이지 않습니다."
        }
      }
    },
    {
      "id": "weak1-38",
      "number": 38,
      "domain": "secure",
      "tags": [
        "AWS Certificate Manager",
        "Amazon CloudFront",
        "TLS",
        "HTTPS"
      ],
      "question": {
        "en": "A company wants to serve its website at https://www.example.com through an Amazon CloudFront distribution whose origin is an ALB in eu-west-1. The company wants free, automatically renewing certificates.\nWhere must the certificate for the CloudFront distribution be requested?",
        "ko": "회사는 eu-west-1의 ALB를 원본으로 하는 Amazon CloudFront 배포를 통해 https://www.example.com 웹사이트를 제공하려 합니다. 무료이며 자동 갱신되는 인증서를 원합니다.\nCloudFront 배포용 인증서는 어디에서 요청해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "In AWS IAM as a server certificate in eu-west-1",
          "ko": "eu-west-1의 IAM 서버 인증서"
        },
        {
          "k": "B",
          "en": "In AWS Certificate Manager (ACM) in eu-west-1",
          "ko": "eu-west-1의 AWS Certificate Manager(ACM)"
        },
        {
          "k": "C",
          "en": "In ACM in us-east-1 (N. Virginia)",
          "ko": "us-east-1(버지니아 북부)의 ACM"
        },
        {
          "k": "D",
          "en": "From a third-party CA, uploaded to the ALB",
          "ko": "타사 CA에서 받아 ALB에 업로드"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "CloudFront only uses ACM certificates from **us-east-1**. (The ALB itself would use an ACM certificate in its own Region, eu-west-1.) ACM public certificates are free and renew automatically.",
        "ko": "CloudFront는 **us-east-1**의 ACM 인증서만 사용합니다. ALB 자체에는 ALB가 있는 리전(eu-west-1)의 ACM 인증서를 씁니다. ACM 공인 인증서는 무료이며 자동 갱신됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "IAM certificates are not free ACM certificates and do not auto-renew.",
          "ko": "IAM 인증서는 자동 갱신되지 않습니다."
        },
        "B": {
          "en": "CloudFront cannot use certificates from eu-west-1.",
          "ko": "CloudFront는 eu-west-1의 인증서를 쓸 수 없습니다."
        },
        "D": {
          "en": "Not free or auto-renewing, and it covers the ALB, not CloudFront.",
          "ko": "무료·자동 갱신이 아니고 CloudFront용도 아닙니다."
        }
      }
    },
    {
      "id": "weak1-39",
      "number": 39,
      "domain": "cost",
      "tags": [
        "AWS Lambda",
        "Amazon EventBridge",
        "Cost Optimization",
        "Scheduled Workload"
      ],
      "question": {
        "en": "A company runs a Java job on an always-on m5.large EC2 instance. The job runs every 15 minutes, takes about 20 seconds, and needs 1 GB of memory. The instance is idle otherwise.\nWhich solution is the MOST cost-effective?",
        "ko": "회사는 항상 켜져 있는 m5.large EC2 인스턴스에서 Java 작업을 실행합니다. 작업은 15분마다 실행되고 약 20초가 걸리며 1GB 메모리가 필요합니다. 그 외 시간에는 인스턴스가 유휴 상태입니다.\n가장 비용 효율적인 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Purchase a 3-year Reserved Instance for the m5.large instance.",
          "ko": "m5.large 인스턴스에 대해 3년 예약 인스턴스를 구매합니다."
        },
        {
          "k": "B",
          "en": "Move the job to an Amazon ECS cluster on EC2 with one always-on instance.",
          "ko": "항상 켜진 인스턴스 1대로 구성한 EC2 기반 Amazon ECS 클러스터로 작업을 옮깁니다."
        },
        {
          "k": "C",
          "en": "Switch the instance to a larger size so the job finishes faster.",
          "ko": "작업이 더 빨리 끝나도록 인스턴스를 더 큰 크기로 바꿉니다."
        },
        {
          "k": "D",
          "en": "Move the job to an AWS Lambda function invoked by an Amazon EventBridge Scheduler schedule.",
          "ko": "작업을 Amazon EventBridge Scheduler 일정으로 호출되는 AWS Lambda 함수로 옮깁니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Short periodic jobs** under 15 minutes fit **Lambda + EventBridge Scheduler**: you pay only ~32 minutes of compute a day, with no idle cost.",
        "ko": "15분 제한 안에 끝나는 **짧고 주기적인 작업**이라면 **Lambda + EventBridge Scheduler**가 가장 쌉니다. 실행 시간(하루 약 32분)만큼만 비용을 내고 유휴 비용이 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Still pays for a >99% idle instance.",
          "ko": "할인을 받아도 하루 99% 이상 유휴 상태인 인스턴스 비용을 계속 냅니다."
        },
        "B": {
          "en": "Still an always-on instance.",
          "ko": "역시 항상 켜진 인스턴스 비용이 듭니다."
        },
        "C": {
          "en": "Costs more.",
          "ko": "비용이 더 늘어납니다."
        }
      }
    },
    {
      "id": "weak1-40",
      "number": 40,
      "domain": "secure",
      "tags": [
        "Amazon CloudFront",
        "Origin Access Control",
        "Amazon S3",
        "Security"
      ],
      "question": {
        "en": "A company serves a static website from an S3 bucket through Amazon CloudFront. Users can currently bypass CloudFront by requesting the S3 URLs directly. The company wants all access to go through CloudFront only.\nWhat should a solutions architect do?",
        "ko": "회사는 Amazon CloudFront를 통해 S3 버킷의 정적 웹사이트를 제공합니다. 현재 사용자가 S3 URL로 직접 요청하여 CloudFront를 우회할 수 있습니다. 회사는 모든 접근이 CloudFront를 통해서만 이루어지기를 원합니다.\n솔루션스 아키텍트는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure origin access control (OAC) on the distribution, update the bucket policy to allow only the CloudFront service principal for that distribution, and block public access on the bucket.",
          "ko": "배포에 원본 액세스 제어(OAC)를 구성하고, 해당 배포의 CloudFront 서비스 주체만 허용하도록 버킷 정책을 수정한 뒤, 버킷의 퍼블릭 액세스를 차단합니다."
        },
        {
          "k": "B",
          "en": "Enable S3 Transfer Acceleration on the bucket.",
          "ko": "버킷에 S3 Transfer Acceleration을 켭니다."
        },
        {
          "k": "C",
          "en": "Use CloudFront signed URLs for every object.",
          "ko": "모든 객체에 CloudFront 서명된 URL을 사용합니다."
        },
        {
          "k": "D",
          "en": "Add a bucket policy condition on the aws:Referer header.",
          "ko": "버킷 정책에 aws:Referer 헤더 조건을 추가합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**OAC** lets CloudFront sign requests to S3; the bucket policy allows only that distribution, so direct S3 access is denied.",
        "ko": "**OAC(원본 액세스 제어)**를 쓰면 CloudFront가 S3에 서명된 요청을 보냅니다. 버킷 정책이 그 배포만 허용하므로 S3에 직접 접근하면 거부됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Speeds uploads; unrelated to access control.",
          "ko": "업로드 속도 기능이며 접근 제어와 무관합니다."
        },
        "C": {
          "en": "Signed URLs restrict viewers, not direct S3 access.",
          "ko": "서명된 URL은 시청자를 제한할 뿐 S3 직접 접근을 막지 않습니다."
        },
        "D": {
          "en": "Referer headers are trivially spoofed.",
          "ko": "Referer 헤더는 쉽게 위조됩니다."
        }
      }
    },
    {
      "id": "weak1-41",
      "number": 41,
      "domain": "resilient",
      "tags": [
        "Amazon DynamoDB",
        "Global Tables",
        "Multi-Region",
        "Active-Active"
      ],
      "question": {
        "en": "A global gaming company needs players in North America and Europe to write profile updates with single-digit-millisecond latency to a database in their own Region. If one Region fails, players must be served from the other Region with their latest data.\nWhich solution meets these requirements?",
        "ko": "글로벌 게임 회사는 북미와 유럽의 플레이어가 각자 리전의 데이터베이스에 한 자릿수 밀리초 지연으로 프로필 업데이트를 쓸 수 있어야 합니다. 한 리전이 장애가 나면 다른 리전에서 최신 데이터로 서비스해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon ElastiCache Global Datastore as the primary database",
          "ko": "Amazon ElastiCache Global Datastore를 기본 데이터베이스로 사용"
        },
        {
          "k": "B",
          "en": "Amazon RDS for MySQL with a cross-Region read replica",
          "ko": "교차 리전 읽기 전용 복제본이 있는 Amazon RDS for MySQL"
        },
        {
          "k": "C",
          "en": "A single DynamoDB table in us-east-1 with DAX in Europe",
          "ko": "us-east-1의 단일 DynamoDB 테이블과 유럽의 DAX"
        },
        {
          "k": "D",
          "en": "Amazon DynamoDB global tables in both Regions",
          "ko": "두 리전의 Amazon DynamoDB 글로벌 테이블"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**DynamoDB global tables** are **multi-active**: each Region accepts local writes with low latency and replicates to the others, typically within a second.",
        "ko": "**DynamoDB 글로벌 테이블**은 **다중 활성(multi-active)** 방식이라 각 리전이 낮은 지연으로 로컬 쓰기를 받고, 보통 1초 안에 다른 리전으로 복제합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A cache with only one primary Region for writes; not a durable primary database.",
          "ko": "쓰기는 한 리전만 가능한 캐시이며 내구성 있는 기본 DB가 아닙니다."
        },
        "B": {
          "en": "Read replicas cannot accept writes in the second Region.",
          "ko": "읽기 전용 복제본은 두 번째 리전에서 쓰기를 받지 못합니다."
        },
        "C": {
          "en": "European writes still go to us-east-1; DAX is a read cache.",
          "ko": "유럽의 쓰기는 여전히 us-east-1로 가며 DAX는 읽기 캐시입니다."
        }
      }
    },
    {
      "id": "weak1-42",
      "number": 42,
      "domain": "performance",
      "tags": [
        "Amazon Athena",
        "Amazon S3",
        "Apache Parquet",
        "Partitioning"
      ],
      "question": {
        "en": "Analysts query 50 TB of CSV log files in S3 with Amazon Athena. Most queries filter on date and read only 4 of 60 columns. Queries are slow and expensive.\nWhich actions improve query performance and reduce cost the MOST?",
        "ko": "분석가들이 Amazon Athena로 S3의 50TB CSV 로그 파일을 조회합니다. 대부분의 쿼리는 날짜로 필터링하고 60개 열 중 4개만 읽습니다. 쿼리가 느리고 비쌉니다.\n쿼리 성능을 높이고 비용을 가장 크게 줄이는 방법은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move the data to S3 Standard-IA.",
          "ko": "데이터를 S3 Standard-IA로 옮깁니다."
        },
        {
          "k": "B",
          "en": "Convert the data to compressed Apache Parquet and partition it by date.",
          "ko": "데이터를 압축된 Apache Parquet로 변환하고 날짜별로 파티션합니다."
        },
        {
          "k": "C",
          "en": "Enable S3 Transfer Acceleration on the bucket.",
          "ko": "버킷에 S3 Transfer Acceleration을 켭니다."
        },
        {
          "k": "D",
          "en": "Split the data into more small CSV files.",
          "ko": "데이터를 더 많은 작은 CSV 파일로 나눕니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Athena charges per byte scanned. **Columnar Parquet** reads only needed columns, and **date partitions** skip irrelevant data, cutting both time and cost dramatically.",
        "ko": "Athena는 스캔한 바이트 수만큼 과금합니다. **열 기반 Parquet**은 필요한 열만 읽고, **날짜 파티션**은 관련 없는 데이터를 건너뛰므로 시간과 비용이 크게 줄어듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds retrieval fees and does not reduce scanning.",
          "ko": "조회 비용이 추가되고 스캔량은 그대로입니다."
        },
        "C": {
          "en": "Irrelevant to Athena queries.",
          "ko": "Athena 쿼리와 무관합니다."
        },
        "D": {
          "en": "Many small files make Athena slower.",
          "ko": "작은 파일이 많으면 Athena가 더 느려집니다."
        }
      }
    },
    {
      "id": "weak1-43",
      "number": 43,
      "domain": "performance",
      "tags": [
        "Amazon ElastiCache for Redis",
        "Leaderboard",
        "Sorted Sets",
        "Real-Time"
      ],
      "question": {
        "en": "A mobile game must display a real-time global leaderboard of the top 100 players out of millions, updated on every score change with sub-millisecond reads.\nWhich solution is MOST appropriate?",
        "ko": "모바일 게임은 수백만 명 중 상위 100명의 실시간 글로벌 순위표를 표시해야 하며, 점수가 바뀔 때마다 갱신되고 읽기는 1밀리초 미만이어야 합니다.\n가장 적절한 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the scores in S3 and query with Athena.",
          "ko": "점수를 S3에 저장하고 Athena로 조회합니다."
        },
        {
          "k": "B",
          "en": "Scan a DynamoDB table on every request.",
          "ko": "요청마다 DynamoDB 테이블을 스캔합니다."
        },
        {
          "k": "C",
          "en": "Use Amazon ElastiCache (Redis OSS) sorted sets.",
          "ko": "Amazon ElastiCache(Redis OSS) 정렬 집합(sorted set)을 사용합니다."
        },
        {
          "k": "D",
          "en": "Run ORDER BY queries on an Amazon RDS table on every request.",
          "ko": "요청마다 Amazon RDS 테이블에 ORDER BY 쿼리를 실행합니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Redis **sorted sets** keep members ordered by score in memory; ZADD/ZREVRANGE give real-time rankings with sub-millisecond latency.",
        "ko": "Redis **정렬 집합**은 점수 순서로 멤버를 메모리에 유지하며, ZADD/ZREVRANGE로 1밀리초 미만의 실시간 순위를 제공합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Athena is for ad hoc analytics with seconds of latency.",
          "ko": "Athena는 초 단위 지연의 임시 분석용입니다."
        },
        "B": {
          "en": "Scans are slow and expensive.",
          "ko": "스캔은 느리고 비쌉니다."
        },
        "D": {
          "en": "Sorting millions of rows per request is too slow.",
          "ko": "요청마다 수백만 행 정렬은 너무 느립니다."
        }
      }
    },
    {
      "id": "weak1-44",
      "number": 44,
      "domain": "cost",
      "tags": [
        "Gateway VPC Endpoint",
        "Amazon S3",
        "NAT Gateway",
        "Cost Optimization"
      ],
      "question": {
        "en": "EC2 instances in private subnets transfer about 30 TB per month to and from Amazon S3 in the same Region through a NAT gateway. The NAT gateway data processing charges are high.\nWhich change reduces cost the MOST?",
        "ko": "프라이빗 서브넷의 EC2 인스턴스가 같은 리전의 Amazon S3와 NAT 게이트웨이를 통해 월 약 30TB를 주고받습니다. NAT 게이트웨이 데이터 처리 요금이 높습니다.\n비용을 가장 크게 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Transfer Acceleration.",
          "ko": "S3 Transfer Acceleration을 켭니다."
        },
        {
          "k": "B",
          "en": "Replace the NAT gateway with a NAT instance.",
          "ko": "NAT 게이트웨이를 NAT 인스턴스로 교체합니다."
        },
        {
          "k": "C",
          "en": "Move the instances to public subnets with Elastic IPs.",
          "ko": "인스턴스를 탄력적 IP가 있는 퍼블릭 서브넷으로 옮깁니다."
        },
        {
          "k": "D",
          "en": "Add an S3 gateway VPC endpoint and update the private route tables.",
          "ko": "S3 게이트웨이 VPC 엔드포인트를 추가하고 프라이빗 라우팅 테이블을 갱신합니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **gateway endpoint for S3 is free** and routes S3 traffic privately, bypassing the NAT gateway's per-GB processing charge.",
        "ko": "**S3 게이트웨이 엔드포인트는 무료**이며 S3 트래픽을 비공개로 라우팅하여 NAT 게이트웨이의 GB당 처리 요금을 피합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds cost; does not bypass NAT.",
          "ko": "비용이 늘고 NAT를 우회하지도 않습니다."
        },
        "B": {
          "en": "Adds management burden and is a bottleneck.",
          "ko": "관리 부담이 늘고 병목이 됩니다."
        },
        "C": {
          "en": "Weakens security; private subnets exist for a reason.",
          "ko": "보안이 약해집니다."
        }
      }
    },
    {
      "id": "weak1-45",
      "number": 45,
      "domain": "secure",
      "tags": [
        "AWS WAF",
        "Amazon API Gateway",
        "SQL Injection",
        "Security"
      ],
      "question": {
        "en": "A company exposes a Regional Amazon API Gateway REST API directly to partners. The security team must block SQL injection and cross-site scripting (XSS) requests before they reach the backend. The solution must have the LEAST operational overhead.\nWhat should a solutions architect do?",
        "ko": "회사는 Regional Amazon API Gateway REST API를 파트너에게 직접 공개하고 있습니다. 보안팀은 SQL 주입과 크로스 사이트 스크립팅(XSS) 요청이 백엔드에 도달하기 전에 차단해야 합니다. 운영 오버헤드가 가장 적어야 합니다.\n솔루션스 아키텍트는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Deploy AWS Network Firewall in the VPC that hosts the backend and add Suricata rules for SQL injection.",
          "ko": "백엔드가 있는 VPC에 AWS Network Firewall을 배포하고 SQL 주입용 Suricata 규칙을 추가합니다."
        },
        {
          "k": "B",
          "en": "Place an Amazon CloudFront distribution in front of the API, associate an AWS WAF web ACL with the distribution, and update all partners to use the new endpoint.",
          "ko": "API 앞에 Amazon CloudFront 배포를 두고 배포에 AWS WAF 웹 ACL을 연결한 뒤 모든 파트너가 새 엔드포인트를 쓰도록 변경합니다."
        },
        {
          "k": "C",
          "en": "Create an AWS WAF web ACL with the AWS managed SQL database and core rule sets, and associate it directly with the API Gateway stage.",
          "ko": "AWS 관리형 SQL 데이터베이스 규칙 세트와 핵심 규칙 세트를 포함한 AWS WAF 웹 ACL을 만들고 API Gateway 스테이지에 직접 연결합니다."
        },
        {
          "k": "D",
          "en": "Subscribe to AWS Shield Advanced and add the API Gateway API as a protected resource.",
          "ko": "AWS Shield Advanced를 구독하고 API Gateway API를 보호 리소스로 추가합니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS WAF associates directly with an API Gateway REST API stage.** AWS managed rule groups (SQLi, core rule set) block SQL injection and XSS without adding any extra components.",
        "ko": "**AWS WAF는 API Gateway REST API 스테이지에 직접 연결**할 수 있습니다. 관리형 규칙 세트(SQLi, Core rule set)로 SQL 주입과 XSS를 바로 차단할 수 있어 추가 구성 요소가 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "API Gateway is a managed endpoint outside the customer VPC, so Network Firewall in the VPC cannot inspect requests to the API.",
          "ko": "API Gateway는 고객 VPC 밖의 관리형 엔드포인트이므로 VPC의 Network Firewall은 API로 들어오는 요청을 검사하지 못합니다."
        },
        "B": {
          "en": "It works, but adds a CloudFront distribution and an endpoint change for partners. WAF can attach to API Gateway directly.",
          "ko": "동작은 하지만 CloudFront 배포 추가와 파트너 엔드포인트 변경이 필요해 운영 부담이 더 큽니다. WAF는 API Gateway에 바로 붙일 수 있습니다."
        },
        "D": {
          "en": "Shield protects against DDoS; it does not inspect L7 patterns such as SQL injection or XSS.",
          "ko": "Shield는 DDoS 방어 서비스이며 SQL 주입·XSS 같은 L7 공격 패턴을 검사하지 않습니다."
        }
      }
    },
    {
      "id": "weak1-46",
      "number": 46,
      "domain": "resilient",
      "tags": [
        "Amazon SNS",
        "Amazon SQS",
        "Fan-Out",
        "Decoupling"
      ],
      "question": {
        "en": "When an order is placed, three independent services (billing, shipping, analytics) must each process the event at their own pace. If one service is down for an hour, it must still receive every event when it recovers.\nWhich design meets these requirements?",
        "ko": "주문이 생성되면 세 독립 서비스(청구, 배송, 분석)가 각자 속도로 이벤트를 처리해야 합니다. 한 서비스가 1시간 동안 중단되어도 복구되면 모든 이벤트를 받아야 합니다.\n어떤 설계가 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Publish to an SNS topic with HTTP subscriptions to each service.",
          "ko": "각 서비스에 HTTP 구독을 둔 SNS 주제에 게시합니다."
        },
        {
          "k": "B",
          "en": "Have the order service call each service synchronously.",
          "ko": "주문 서비스가 각 서비스를 동기식으로 호출합니다."
        },
        {
          "k": "C",
          "en": "Publish to one SQS queue that all three services poll.",
          "ko": "세 서비스가 모두 폴링하는 하나의 SQS 대기열에 게시합니다."
        },
        {
          "k": "D",
          "en": "Publish to an Amazon SNS topic that fans out to three SQS queues, one per service.",
          "ko": "서비스별 SQS 대기열 3개로 팬아웃하는 Amazon SNS 주제에 게시합니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**SNS → SQS fan-out** gives each service its **own durable queue**, so a service that is down keeps its messages (up to 14 days) and processes them later.",
        "ko": "**SNS → SQS 팬아웃**은 서비스마다 **독립된 내구성 대기열**을 제공하므로, 중단된 서비스도 최대 14일간 메시지를 보관했다가 나중에 처리할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "HTTP retries are limited; a long outage loses events.",
          "ko": "HTTP 재시도에는 한계가 있어 긴 장애 시 이벤트가 손실됩니다."
        },
        "B": {
          "en": "Tightly coupled; a down service breaks ordering.",
          "ko": "강하게 결합되어 한 서비스 장애가 주문을 망칩니다."
        },
        "C": {
          "en": "Each message is consumed by only one service.",
          "ko": "각 메시지를 한 서비스만 소비하게 됩니다."
        }
      }
    },
    {
      "id": "weak1-47",
      "number": 47,
      "domain": "secure",
      "tags": [
        "Security Groups",
        "Three-Tier Architecture",
        "VPC",
        "Choose two"
      ],
      "question": {
        "en": "A three-tier application has an internet-facing ALB, application EC2 instances in private subnets, and an Amazon RDS for MySQL database. Each tier has its own security group. The application instances can scale and change IP addresses.\nWhich TWO security group rules follow least privilege? (Choose two.)",
        "ko": "3계층 애플리케이션은 인터넷용 ALB, 프라이빗 서브넷의 애플리케이션 EC2 인스턴스, Amazon RDS for MySQL 데이터베이스로 구성됩니다. 각 계층에는 자체 보안 그룹이 있습니다. 애플리케이션 인스턴스는 확장되며 IP 주소가 바뀔 수 있습니다.\n최소 권한을 따르는 보안 그룹 규칙 두 가지는 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "On the database security group, add a deny rule for the ALB security group.",
          "ko": "데이터베이스 보안 그룹에 ALB 보안 그룹 거부 규칙을 추가합니다."
        },
        {
          "k": "B",
          "en": "On the application security group, allow inbound traffic on all ports from 0.0.0.0/0.",
          "ko": "애플리케이션 보안 그룹에서 0.0.0.0/0의 모든 포트 인바운드를 허용합니다."
        },
        {
          "k": "C",
          "en": "On the database security group, allow inbound TCP 3306 from the application security group.",
          "ko": "데이터베이스 보안 그룹에서 애플리케이션 보안 그룹으로부터의 TCP 3306 인바운드를 허용합니다."
        },
        {
          "k": "D",
          "en": "On the application security group, allow inbound traffic on the app port from the ALB security group.",
          "ko": "애플리케이션 보안 그룹에서 ALB 보안 그룹으로부터의 앱 포트 인바운드를 허용합니다."
        },
        {
          "k": "E",
          "en": "On the database security group, allow inbound TCP 3306 from the VPC CIDR block.",
          "ko": "데이터베이스 보안 그룹에서 VPC CIDR 블록의 TCP 3306 인바운드를 허용합니다."
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": {
        "en": "**Referencing security groups** as sources lets each tier accept traffic only from the tier in front of it, even as instance IPs change.",
        "ko": "**보안 그룹을 소스로 참조**하면 IP가 바뀌어도 각 계층이 바로 앞 계층의 트래픽만 받을 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Security groups have no deny rules.",
          "ko": "보안 그룹에는 거부 규칙이 없습니다."
        },
        "B": {
          "en": "Opens the app tier to everyone.",
          "ko": "앱 계층을 모두에게 엽니다."
        },
        "E": {
          "en": "Allows every resource in the VPC, which is broader than needed.",
          "ko": "VPC의 모든 리소스를 허용하므로 필요 이상으로 넓습니다."
        }
      }
    },
    {
      "id": "weak1-48",
      "number": 48,
      "domain": "cost",
      "tags": [
        "Amazon CloudFront",
        "Data Transfer",
        "Cost Optimization",
        "Amazon S3"
      ],
      "question": {
        "en": "A company serves 200 TB per month of downloadable software directly from an S3 bucket to users worldwide. Data transfer out from S3 is the largest line on the bill.\nWhich solution reduces cost and improves download speed?",
        "ko": "회사는 S3 버킷에서 전 세계 사용자에게 다운로드용 소프트웨어를 월 200TB 직접 제공합니다. S3의 데이터 송신 비용이 청구서에서 가장 큰 항목입니다.\n비용을 줄이면서 다운로드 속도도 높이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Serve the files through an Amazon CloudFront distribution with the bucket as the origin.",
          "ko": "버킷을 원본으로 하는 Amazon CloudFront 배포를 통해 파일을 제공합니다."
        },
        {
          "k": "B",
          "en": "Enable S3 Transfer Acceleration.",
          "ko": "S3 Transfer Acceleration을 켭니다."
        },
        {
          "k": "C",
          "en": "Replicate the bucket to every Region.",
          "ko": "버킷을 모든 리전으로 복제합니다."
        },
        {
          "k": "D",
          "en": "Move the files to S3 Glacier Instant Retrieval.",
          "ko": "파일을 S3 Glacier Instant Retrieval로 옮깁니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Data transfer from S3 to **CloudFront is free**, and CloudFront's per-GB delivery rates (with volume tiers) are lower than S3 internet egress; caching at the edge also speeds downloads.",
        "ko": "S3에서 **CloudFront로의 전송은 무료**이고, CloudFront의 GB당 전송 요금(대량 할인 포함)이 S3 인터넷 송신보다 저렴합니다. 엣지 캐싱으로 다운로드 속도도 빨라집니다."
      },
      "why_wrong": {
        "B": {
          "en": "Adds a per-GB fee on top of transfer.",
          "ko": "전송 요금에 GB당 추가 요금이 붙습니다."
        },
        "C": {
          "en": "Pays replication and storage many times over.",
          "ko": "복제와 스토리지 비용을 여러 번 냅니다."
        },
        "D": {
          "en": "Adds retrieval fees; transfer out is unchanged.",
          "ko": "조회 비용이 추가되고 송신 비용은 그대로입니다."
        }
      }
    },
    {
      "id": "weak1-49",
      "number": 49,
      "domain": "resilient",
      "tags": [
        "Amazon ECS",
        "AWS Fargate",
        "Multi-AZ",
        "High Availability",
        "Application Load Balancer"
      ],
      "question": {
        "en": "A company wants to run a containerized web application across three Availability Zones in a VPC. The application must remain available if one Availability Zone fails, and the company wants to avoid managing servers or cluster capacity.\nWhich solution meets these requirements?",
        "ko": "회사는 컨테이너화된 웹 애플리케이션을 VPC의 가용 영역 3개에 걸쳐 실행하려 합니다. 가용 영역 하나가 장애를 겪어도 애플리케이션이 계속 동작해야 하며, 회사는 서버나 클러스터 용량을 관리하고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run the containers with the ECS RunTask API on a schedule from Amazon EventBridge.",
          "ko": "Amazon EventBridge 일정으로 ECS RunTask API를 호출해 컨테이너를 실행합니다."
        },
        {
          "k": "B",
          "en": "Create an Amazon ECS service on AWS Fargate with subnets in all three Availability Zones, a desired count of at least three tasks, and an Application Load Balancer.",
          "ko": "세 가용 영역의 서브넷을 모두 지정하고 원하는 작업 수를 3개 이상으로 한 AWS Fargate 기반 Amazon ECS 서비스를 만들고 Application Load Balancer를 연결합니다."
        },
        {
          "k": "C",
          "en": "Install Docker on three EC2 instances, one per Availability Zone, and register them with a Network Load Balancer.",
          "ko": "가용 영역마다 하나씩 EC2 인스턴스 3대에 Docker를 설치하고 Network Load Balancer에 등록합니다."
        },
        {
          "k": "D",
          "en": "Create an Amazon ECS service on EC2 instances in one Auto Scaling group in a single Availability Zone, with the binpack placement strategy.",
          "ko": "단일 가용 영역의 Auto Scaling 그룹에 있는 EC2 인스턴스에서 binpack 배치 전략으로 Amazon ECS 서비스를 만듭니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "An **ECS service** maintains the desired count and **spreads tasks across the AZ subnets**. **Fargate** removes server and capacity management.",
        "ko": "**ECS 서비스**는 원하는 작업 수를 유지하고, 여러 AZ의 서브넷을 지정하면 **작업을 AZ에 고르게 분산**합니다. **Fargate**를 쓰면 서버나 클러스터 용량을 관리할 필요가 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Standalone tasks are not kept running or load balanced.",
          "ko": "RunTask로 실행한 단독 작업은 서비스처럼 개수가 유지되거나 로드 밸런서에 연결되지 않습니다."
        },
        "C": {
          "en": "Requires server management and has no container self-healing.",
          "ko": "서버를 직접 관리해야 하고, 컨테이너 장애 복구도 자동으로 되지 않습니다."
        },
        "D": {
          "en": "Single AZ, and binpack concentrates tasks on as few instances as possible.",
          "ko": "단일 AZ라 AZ 장애를 견디지 못하고, binpack은 작업을 가능한 적은 인스턴스에 몰아넣는 전략입니다."
        }
      }
    },
    {
      "id": "weak1-50",
      "number": 50,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "S3 Block Public Access",
        "AWS Organizations",
        "Governance"
      ],
      "question": {
        "en": "A company wants to make sure that no S3 bucket or object in any account of its organization can ever be made public, even by account administrators.\nWhich solution meets this requirement with the LEAST operational effort?",
        "ko": "회사는 조직 내 어떤 계정에서도, 계정 관리자라 하더라도 S3 버킷이나 객체를 공개할 수 없도록 하고 싶습니다.\n운영 노력이 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Amazon Macie in every account.",
          "ko": "모든 계정에서 Amazon Macie를 활성화합니다."
        },
        {
          "k": "B",
          "en": "Enable default encryption with SSE-KMS on every bucket.",
          "ko": "모든 버킷에 SSE-KMS 기본 암호화를 켭니다."
        },
        {
          "k": "C",
          "en": "Turn on S3 Block Public Access at the account level in every account, and attach an SCP that denies s3:PutAccountPublicAccessBlock.",
          "ko": "모든 계정에서 계정 수준 S3 퍼블릭 액세스 차단을 켜고, s3:PutAccountPublicAccessBlock을 거부하는 SCP를 연결합니다."
        },
        {
          "k": "D",
          "en": "Run a Lambda function every hour that removes public ACLs from all buckets.",
          "ko": "매시간 모든 버킷에서 퍼블릭 ACL을 제거하는 Lambda 함수를 실행합니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Account-level Block Public Access** overrides any bucket policy or ACL that grants public access, and an **SCP** prevents administrators from turning it off.",
        "ko": "**계정 수준 퍼블릭 액세스 차단**은 공개 접근을 허용하는 모든 버킷 정책과 ACL보다 우선합니다. **SCP**로 해제 API를 거부하면 관리자도 끌 수 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Macie reports on data and public buckets but does not prevent it.",
          "ko": "Macie는 보고만 할 뿐 공개를 막지 못합니다."
        },
        "B": {
          "en": "Encryption does not stop public access.",
          "ko": "암호화는 공개 접근을 막지 않습니다."
        },
        "D": {
          "en": "Reactive, leaves windows of exposure, and ignores bucket policies.",
          "ko": "사후 조치라 노출 시간이 생기며 버킷 정책은 처리하지 못합니다."
        }
      }
    },
    {
      "id": "weak1-51",
      "number": 51,
      "domain": "performance",
      "tags": [
        "Amazon Kinesis Data Streams",
        "Data Retention",
        "Streaming"
      ],
      "question": {
        "en": "Producers write records to an Amazon Kinesis Data Streams stream that uses default settings. A batch consumer runs once every 48 hours and writes the records to Amazon S3. The team notices that a large portion of records never reaches S3. The consumer does not report errors or throttling.\nWhat is the MOST likely fix?",
        "ko": "생산자가 기본 설정을 사용하는 Amazon Kinesis Data Streams 스트림에 레코드를 씁니다. 배치 소비자가 48시간마다 한 번 실행되어 레코드를 Amazon S3에 씁니다. 팀은 상당수 레코드가 S3에 도달하지 않는다는 것을 발견했습니다. 소비자는 오류나 스로틀링을 보고하지 않습니다.\n가장 가능성 높은 해결책은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add more shards to the stream.",
          "ko": "스트림에 샤드를 더 추가합니다."
        },
        {
          "k": "B",
          "en": "Enable enhanced fan-out for the consumer.",
          "ko": "소비자에 향상된 팬아웃(enhanced fan-out)을 켭니다."
        },
        {
          "k": "C",
          "en": "Enable server-side encryption on the stream.",
          "ko": "스트림에 서버 측 암호화를 켭니다."
        },
        {
          "k": "D",
          "en": "Increase the stream's data retention period beyond 48 hours.",
          "ko": "스트림의 데이터 보존 기간을 48시간보다 길게 늘립니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "The **default retention is 24 hours**. Reading every 48 h means older records have expired. Retention can be extended up to 365 days.",
        "ko": "Kinesis Data Streams의 **기본 보존 기간은 24시간**입니다. 48시간마다 읽으면 그보다 오래된 레코드는 이미 만료되어 있습니다. 보존 기간은 최대 365일까지 늘릴 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds throughput, not retention.",
          "ko": "처리량이 늘어날 뿐 보존 기간은 그대로입니다."
        },
        "B": {
          "en": "Improves read throughput, not retention.",
          "ko": "읽기 처리량과 지연을 개선할 뿐 만료된 데이터를 되살리지 못합니다."
        },
        "C": {
          "en": "Unrelated to data loss.",
          "ko": "데이터 손실과 무관합니다."
        }
      }
    },
    {
      "id": "weak1-52",
      "number": 52,
      "domain": "cost",
      "tags": [
        "S3 Intelligent-Tiering",
        "Amazon S3",
        "Cost Optimization"
      ],
      "question": {
        "en": "A data platform exports 2–5 GB objects to Amazon S3 every day. Access patterns are unpredictable: some objects are read heavily for weeks, others are never read. All objects must be immediately accessible and are deleted after 90 days. The team does not want to analyze access patterns.\nWhich storage class is MOST cost-effective?",
        "ko": "데이터 플랫폼이 매일 2~5GB 객체를 Amazon S3로 내보냅니다. 접근 패턴은 예측할 수 없어서 어떤 객체는 몇 주 동안 자주 읽히고 어떤 객체는 전혀 읽히지 않습니다. 모든 객체는 즉시 조회 가능해야 하며 90일 후 삭제됩니다. 팀은 접근 패턴을 분석하고 싶지 않습니다.\n가장 비용 효율적인 스토리지 클래스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Standard with a lifecycle rule to Standard-IA after 30 days",
          "ko": "30일 후 Standard-IA로 옮기는 수명 주기 규칙을 둔 S3 Standard"
        },
        {
          "k": "B",
          "en": "S3 Intelligent-Tiering",
          "ko": "S3 Intelligent-Tiering"
        },
        {
          "k": "C",
          "en": "S3 Standard-IA",
          "ko": "S3 Standard-IA"
        },
        {
          "k": "D",
          "en": "S3 Glacier Flexible Retrieval",
          "ko": "S3 Glacier Flexible Retrieval"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Unpredictable access, no analysis** → **Intelligent-Tiering**: automatic per-object tiering with no retrieval fees; large objects make the monitoring fee negligible.",
        "ko": "**접근 패턴을 예측할 수 없고 분석도 하기 싫다**면 **Intelligent-Tiering**입니다. 객체별 접근 여부에 따라 계층을 자동으로 옮기고, 조회 비용도 없습니다. 128KB 이상인 큰 객체라 모니터링 비용의 비중도 작습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Moves hot objects too and adds retrieval fees.",
          "ko": "30일 후 자주 읽히는 객체까지 일괄로 IA로 옮기므로 조회 비용이 발생합니다."
        },
        "C": {
          "en": "Heavy-read objects rack up retrieval fees.",
          "ko": "자주 읽히는 객체는 조회 비용이 많이 쌓입니다."
        },
        "D": {
          "en": "Not immediately accessible.",
          "ko": "즉시 조회가 불가능합니다."
        }
      }
    },
    {
      "id": "weak1-53",
      "number": 53,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Multi-AZ",
        "High Availability"
      ],
      "question": {
        "en": "A production Amazon RDS for PostgreSQL database must fail over automatically within a couple of minutes if the primary instance or its Availability Zone fails, with no data loss for committed transactions. The application uses a single DB endpoint.\nWhich solution meets these requirements?",
        "ko": "운영 중인 Amazon RDS for PostgreSQL 데이터베이스는 기본 인스턴스나 해당 가용 영역에 장애가 나면 몇 분 안에 자동으로 장애 조치되어야 하며, 커밋된 트랜잭션은 손실되면 안 됩니다. 애플리케이션은 단일 DB 엔드포인트를 사용합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Take snapshots every 5 minutes.",
          "ko": "5분마다 스냅샷을 만듭니다."
        },
        {
          "k": "B",
          "en": "Enable Multi-AZ deployment for the DB instance.",
          "ko": "DB 인스턴스에 다중 AZ 배포를 활성화합니다."
        },
        {
          "k": "C",
          "en": "Create a read replica in another AZ and promote it manually.",
          "ko": "다른 AZ에 읽기 전용 복제본을 만들고 수동으로 승격합니다."
        },
        {
          "k": "D",
          "en": "Place the DB instance in a larger instance class.",
          "ko": "DB 인스턴스를 더 큰 인스턴스 클래스로 바꿉니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Multi-AZ** keeps a **synchronous** standby in another AZ and fails over automatically by updating the same DNS endpoint — no committed data is lost.",
        "ko": "**다중 AZ**는 다른 AZ에 **동기식** 대기 인스턴스를 두고, 같은 DNS 엔드포인트를 갱신해 자동으로 장애 조치합니다. 커밋된 데이터는 손실되지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Restore is slow and loses up to 5 minutes.",
          "ko": "복원이 느리고 최대 5분의 데이터를 잃습니다."
        },
        "C": {
          "en": "Asynchronous (possible data loss), manual, and a new endpoint.",
          "ko": "비동기(데이터 손실 가능), 수동이며 엔드포인트도 바뀝니다."
        },
        "D": {
          "en": "Does not add availability.",
          "ko": "가용성을 높이지 않습니다."
        }
      }
    },
    {
      "id": "weak1-54",
      "number": 54,
      "domain": "performance",
      "tags": [
        "Amazon CloudFront",
        "Caching",
        "Global Users",
        "Latency"
      ],
      "question": {
        "en": "A news website hosted on EC2 behind an ALB in one Region has users worldwide. Images, CSS, and JavaScript change rarely, but overseas users report slow page loads and the EC2 instances are heavily loaded.\nWhich solution improves performance the MOST?",
        "ko": "한 리전의 ALB 뒤 EC2에서 호스팅되는 뉴스 웹사이트에 전 세계 사용자가 있습니다. 이미지, CSS, JavaScript는 거의 바뀌지 않지만, 해외 사용자는 페이지 로딩이 느리다고 하고 EC2 인스턴스 부하도 높습니다.\n성능을 가장 크게 개선하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Transfer Acceleration.",
          "ko": "S3 Transfer Acceleration을 켭니다."
        },
        {
          "k": "B",
          "en": "Increase the EC2 instance size.",
          "ko": "EC2 인스턴스 크기를 늘립니다."
        },
        {
          "k": "C",
          "en": "Move the ALB to a different Region.",
          "ko": "ALB를 다른 리전으로 옮깁니다."
        },
        {
          "k": "D",
          "en": "Put an Amazon CloudFront distribution in front of the ALB and cache the static assets at edge locations.",
          "ko": "ALB 앞에 Amazon CloudFront 배포를 두고 엣지 로케이션에 정적 자산을 캐시합니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**CloudFront** caches static content at edge locations near users, cutting latency and offloading requests from the origin.",
        "ko": "**CloudFront**는 사용자 가까운 엣지 로케이션에 정적 콘텐츠를 캐시하여 지연을 줄이고 원본 부하를 덜어 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "For uploads to S3; the site is not on S3.",
          "ko": "S3 업로드용이며 사이트는 S3에 있지 않습니다."
        },
        "B": {
          "en": "Helps load somewhat, but not distance latency.",
          "ko": "부하에는 약간 도움이 되지만 거리로 인한 지연은 그대로입니다."
        },
        "C": {
          "en": "Just moves the latency problem to other users.",
          "ko": "지연 문제를 다른 사용자에게 옮길 뿐입니다."
        }
      }
    },
    {
      "id": "weak1-55",
      "number": 55,
      "domain": "resilient",
      "tags": [
        "Amazon Aurora",
        "Disaster Recovery",
        "RPO",
        "Multi-Region"
      ],
      "question": {
        "en": "A financial application uses Amazon Aurora MySQL in us-east-1. The company requires cross-Region disaster recovery with an RPO of about 1 second and an RTO of less than 1 minute.\nWhich solution meets these requirements?",
        "ko": "금융 애플리케이션이 us-east-1의 Amazon Aurora MySQL을 사용합니다. 회사는 RPO 약 1초, RTO 1분 미만인 리전 간 재해 복구를 요구합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add Aurora Replicas in two more Availability Zones of us-east-1.",
          "ko": "us-east-1의 다른 가용 영역 두 곳에 Aurora 복제본을 추가합니다."
        },
        {
          "k": "B",
          "en": "Convert the cluster to an Aurora global database with a secondary cluster in another Region, and use managed failover during a disaster.",
          "ko": "클러스터를 다른 리전에 보조 클러스터가 있는 Aurora 글로벌 데이터베이스로 전환하고, 재해 시 관리형 장애 조치를 사용합니다."
        },
        {
          "k": "C",
          "en": "Use AWS Backup to copy daily snapshots to a second Region.",
          "ko": "AWS Backup으로 매일 스냅샷을 두 번째 리전에 복사합니다."
        },
        {
          "k": "D",
          "en": "Export the database to Amazon S3 every hour and enable S3 Cross-Region Replication.",
          "ko": "매시간 데이터베이스를 Amazon S3로 내보내고 S3 교차 리전 복제를 켭니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Aurora Global Database** replicates at the storage layer with typically **sub-second lag**, and failover promotes the secondary Region in **under a minute**.",
        "ko": "**Aurora 글로벌 데이터베이스**는 스토리지 계층에서 보조 리전으로 복제하며 지연이 보통 **1초 미만**입니다. 장애 조치로 보조 리전을 **1분 이내**에 승격할 수 있어 RPO≈1초, RTO<1분을 만족합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Same Region; no regional DR.",
          "ko": "같은 리전 안의 복제이므로 리전 장애를 견디지 못합니다."
        },
        "C": {
          "en": "Daily backups mean up to 24 h RPO.",
          "ko": "일일 백업이므로 RPO가 최대 24시간입니다."
        },
        "D": {
          "en": "1 h RPO and slow restore.",
          "ko": "RPO가 1시간이고 복원에도 오래 걸립니다."
        }
      }
    },
    {
      "id": "weak1-56",
      "number": 56,
      "domain": "secure",
      "tags": [
        "AWS Secrets Manager",
        "Amazon RDS",
        "Rotation",
        "Security"
      ],
      "question": {
        "en": "An application on EC2 reads Amazon RDS for MySQL credentials from a configuration file. The security team requires that the database password be rotated automatically every 30 days without application downtime and that the password never be stored in code or files.\nWhich solution meets these requirements?",
        "ko": "EC2의 애플리케이션이 구성 파일에서 Amazon RDS for MySQL 자격 증명을 읽습니다. 보안팀은 데이터베이스 암호를 30일마다 애플리케이션 중단 없이 자동으로 교체하고, 암호를 코드나 파일에 절대 저장하지 않도록 요구합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the password as a String parameter in Systems Manager Parameter Store and update it manually every 30 days.",
          "ko": "Systems Manager Parameter Store에 String 파라미터로 암호를 저장하고 30일마다 수동으로 갱신합니다."
        },
        {
          "k": "B",
          "en": "Store the password in AWS Secrets Manager with automatic rotation enabled, and have the application retrieve the secret at runtime.",
          "ko": "자동 교체를 켠 AWS Secrets Manager에 암호를 저장하고, 애플리케이션이 실행 시 보안 암호를 가져오도록 합니다."
        },
        {
          "k": "C",
          "en": "Encrypt the configuration file with AWS KMS and redeploy it every 30 days.",
          "ko": "구성 파일을 AWS KMS로 암호화하고 30일마다 다시 배포합니다."
        },
        {
          "k": "D",
          "en": "Store the password in the EC2 user data and replace the instances every 30 days.",
          "ko": "EC2 사용자 데이터에 암호를 저장하고 30일마다 인스턴스를 교체합니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Secrets Manager** natively rotates RDS credentials on a schedule (managed rotation Lambda) and the app fetches the current value at runtime, so nothing is stored in files.",
        "ko": "**Secrets Manager**는 RDS 자격 증명을 일정에 따라 **자동 교체**하는 기능을 기본 제공하며, 애플리케이션은 실행 시 현재 값을 가져오므로 파일에 저장할 필요가 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Manual updates, and a plain String is not encrypted.",
          "ko": "수동 작업이며 String 타입은 암호화되지도 않습니다."
        },
        "C": {
          "en": "Still a file, and rotation is manual.",
          "ko": "여전히 파일에 저장되고 교체도 수동입니다."
        },
        "D": {
          "en": "User data is readable from the instance metadata and is not rotation.",
          "ko": "사용자 데이터는 메타데이터로 읽을 수 있고 교체 메커니즘도 아닙니다."
        }
      }
    },
    {
      "id": "weak1-57",
      "number": 57,
      "domain": "secure",
      "tags": [
        "AWS Organizations",
        "AWS IAM Identity Center",
        "Active Directory",
        "Multi-Account",
        "Choose two"
      ],
      "question": {
        "en": "A company is consolidating 40 standalone AWS accounts into a multi-account structure. Employees must use their existing on-premises Microsoft Active Directory credentials to access every account, and access must be managed centrally.\nWhich combination of steps meets these requirements? (Choose two.)",
        "ko": "회사는 독립 실행형 AWS 계정 40개를 다중 계정 구조로 통합하고 있습니다. 직원은 기존 온프레미스 Microsoft Active Directory 자격 증명으로 모든 계정에 접근해야 하며, 접근 관리는 중앙에서 이루어져야 합니다.\n이 요구 사항을 충족하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an Amazon Cognito identity pool in each account federated with AD.",
          "ko": "각 계정에 AD와 페더레이션된 Amazon Cognito 자격 증명 풀을 만듭니다."
        },
        {
          "k": "B",
          "en": "Enable IAM Identity Center and connect it to the on-premises AD through AD Connector, then assign permission sets to groups.",
          "ko": "IAM Identity Center를 활성화하고 AD Connector로 온프레미스 AD에 연결한 뒤 그룹에 권한 세트를 할당합니다."
        },
        {
          "k": "C",
          "en": "Attach service control policies (SCPs) that grant AD groups access to each account.",
          "ko": "AD 그룹에 각 계정 접근 권한을 부여하는 서비스 제어 정책(SCP)을 연결합니다."
        },
        {
          "k": "D",
          "en": "Create IAM users with the same user names as AD in each account.",
          "ko": "각 계정에 AD와 같은 사용자 이름으로 IAM 사용자를 만듭니다."
        },
        {
          "k": "E",
          "en": "Create an organization in AWS Organizations with all features enabled and invite the existing accounts.",
          "ko": "모든 기능이 활성화된 AWS Organizations 조직을 만들고 기존 계정을 초대합니다."
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "**Organizations** groups the accounts, and **IAM Identity Center with AD Connector** uses the existing AD as the identity source. Permission sets assigned to AD groups centralize access across all accounts.",
        "ko": "**Organizations**로 계정을 묶고, **IAM Identity Center + AD Connector**로 기존 AD를 그대로 자격 증명 원본으로 사용합니다. 권한 세트를 AD 그룹에 할당하면 모든 계정의 접근을 한곳에서 관리할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Cognito identity pools issue app credentials; they are not account access management.",
          "ko": "Cognito 자격 증명 풀은 앱에 임시 자격 증명을 주는 용도이며 계정 접근 관리 도구가 아닙니다."
        },
        "C": {
          "en": "SCPs only set maximum permissions; they never grant access.",
          "ko": "SCP는 권한의 상한선을 정할 뿐 권한을 부여하지 않습니다."
        },
        "D": {
          "en": "Per-account IAM users are not central and do not use AD credentials.",
          "ko": "계정마다 IAM 사용자를 관리해야 하므로 중앙 관리가 아니며, AD 자격 증명을 쓰지도 않습니다."
        }
      }
    },
    {
      "id": "weak1-58",
      "number": 58,
      "domain": "cost",
      "tags": [
        "Amazon Athena",
        "Amazon Redshift",
        "Ad Hoc Query",
        "Cost Optimization"
      ],
      "question": {
        "en": "A finance team runs a few ad hoc SQL queries per month against 5 TB of Parquet data in Amazon S3. The company currently keeps a provisioned Amazon Redshift cluster running 24/7 just for these queries.\nWhich solution is MOST cost-effective?",
        "ko": "재무팀은 Amazon S3의 5TB Parquet 데이터에 대해 월 몇 번 임시 SQL 쿼리를 실행합니다. 회사는 이 쿼리만을 위해 프로비저닝된 Amazon Redshift 클러스터를 24시간 운영하고 있습니다.\n가장 비용 효율적인 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Query the data in place with Amazon Athena and delete the cluster.",
          "ko": "Amazon Athena로 데이터를 그 자리에서 조회하고 클러스터를 삭제합니다."
        },
        {
          "k": "B",
          "en": "Buy Reserved Nodes for the Redshift cluster.",
          "ko": "Redshift 클러스터용 예약 노드를 구매합니다."
        },
        {
          "k": "C",
          "en": "Load the data into Amazon RDS for PostgreSQL.",
          "ko": "데이터를 Amazon RDS for PostgreSQL로 로드합니다."
        },
        {
          "k": "D",
          "en": "Run an Amazon EMR cluster continuously.",
          "ko": "Amazon EMR 클러스터를 계속 실행합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "For infrequent ad hoc queries on S3, **Athena** is serverless and charges only per TB scanned; nothing runs between queries.",
        "ko": "S3 데이터에 대한 드문 임시 쿼리에는 **Athena**가 적합합니다. 서버리스이며 스캔한 TB만큼만 과금되고, 쿼리가 없을 때는 비용이 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Still pays for an always-on cluster.",
          "ko": "여전히 상시 클러스터 비용을 냅니다."
        },
        "C": {
          "en": "Always-on DB and a load pipeline.",
          "ko": "상시 DB와 로드 파이프라인이 필요합니다."
        },
        "D": {
          "en": "Always-on cluster.",
          "ko": "상시 클러스터입니다."
        }
      }
    },
    {
      "id": "weak1-59",
      "number": 59,
      "domain": "resilient",
      "tags": [
        "Amazon FSx for Windows File Server",
        "SMB",
        "Active Directory",
        "Multi-AZ",
        "Migration"
      ],
      "question": {
        "en": "A company is migrating Windows file servers that serve SMB shares to hundreds of users. Access is controlled with NTFS permissions tied to the company's Active Directory. The new file system must be fully managed and survive the loss of an Availability Zone.\nWhich solution meets these requirements?",
        "ko": "회사는 수백 명의 사용자에게 SMB 공유를 제공하는 Windows 파일 서버를 마이그레이션하고 있습니다. 접근은 회사 Active Directory와 연결된 NTFS 권한으로 제어됩니다. 새 파일 시스템은 완전관리형이어야 하고 가용 영역 하나가 손실되어도 동작해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon FSx for Windows File Server Multi-AZ joined to Active Directory, with data migrated by AWS DataSync.",
          "ko": "Active Directory에 조인한 Amazon FSx for Windows File Server 다중 AZ 배포와 AWS DataSync를 이용한 데이터 마이그레이션"
        },
        {
          "k": "B",
          "en": "Amazon FSx for Lustre linked to an S3 bucket.",
          "ko": "S3 버킷에 연결된 Amazon FSx for Lustre"
        },
        {
          "k": "C",
          "en": "Amazon EFS with mount targets in two Availability Zones.",
          "ko": "두 가용 영역에 탑재 대상이 있는 Amazon EFS"
        },
        {
          "k": "D",
          "en": "Two EC2 Windows instances with EBS volumes and DFS Replication.",
          "ko": "EBS 볼륨과 DFS 복제를 사용하는 EC2 Windows 인스턴스 2대"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**SMB + NTFS ACLs + AD** means **FSx for Windows File Server**. **Multi-AZ** keeps a standby in another AZ with automatic failover; DataSync copies data with permissions.",
        "ko": "**SMB + NTFS ACL + AD 통합**이 필요하다면 **FSx for Windows File Server**입니다. **다중 AZ 배포**는 다른 AZ에 대기 파일 서버를 두고 자동 장애 조치를 합니다. 데이터 이전은 DataSync가 권한 정보까지 함께 복사합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Lustre is for HPC, not Windows SMB shares.",
          "ko": "Lustre는 HPC용 고성능 파일 시스템으로 Windows SMB 공유에 맞지 않습니다."
        },
        "C": {
          "en": "EFS is NFS for Linux; no SMB or NTFS ACLs.",
          "ko": "EFS는 Linux용 NFS 파일 시스템이며 SMB와 NTFS 권한을 지원하지 않습니다."
        },
        "D": {
          "en": "Self-managed, not fully managed.",
          "ko": "서버를 직접 운영해야 하므로 완전관리형이 아닙니다."
        }
      }
    },
    {
      "id": "weak1-60",
      "number": 60,
      "domain": "performance",
      "tags": [
        "AWS Global Accelerator",
        "UDP",
        "Static IP",
        "Multi-Region"
      ],
      "question": {
        "en": "A multiplayer game uses UDP and runs on Network Load Balancers in three Regions. Players need two static IP addresses to allowlist, traffic should enter the AWS network at the nearest edge location, and failover between Regions must happen in seconds.\nWhich service should be used?",
        "ko": "멀티플레이어 게임이 UDP를 사용하며 세 리전의 Network Load Balancer에서 실행됩니다. 플레이어는 허용 목록에 넣을 고정 IP 주소 2개가 필요하고, 트래픽은 가장 가까운 엣지에서 AWS 네트워크로 들어와야 하며, 리전 간 장애 조치는 몇 초 안에 이루어져야 합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "An Application Load Balancer in each Region",
          "ko": "각 리전의 Application Load Balancer"
        },
        {
          "k": "B",
          "en": "Route 53 latency-based routing",
          "ko": "Route 53 지연 시간 기반 라우팅"
        },
        {
          "k": "C",
          "en": "Amazon CloudFront",
          "ko": "Amazon CloudFront"
        },
        {
          "k": "D",
          "en": "AWS Global Accelerator",
          "ko": "AWS Global Accelerator"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Global Accelerator** provides **two static anycast IPs**, routes TCP/**UDP** over the AWS backbone from the nearest edge, and fails over between endpoints in seconds without DNS caching delays.",
        "ko": "**Global Accelerator**는 **고정 애니캐스트 IP 2개**를 제공하고, 가장 가까운 엣지에서 AWS 백본으로 TCP/**UDP**를 전달하며, DNS 캐시 지연 없이 몇 초 만에 장애 조치합니다."
      },
      "why_wrong": {
        "A": {
          "en": "ALB does not support UDP and has no static IPs.",
          "ko": "ALB는 UDP와 고정 IP를 지원하지 않습니다."
        },
        "B": {
          "en": "No static IPs, and failover depends on DNS TTL caching.",
          "ko": "고정 IP가 없고 장애 조치가 DNS TTL 캐시에 좌우됩니다."
        },
        "C": {
          "en": "CloudFront does not proxy arbitrary UDP traffic.",
          "ko": "CloudFront는 임의의 UDP 트래픽을 프록시하지 않습니다."
        }
      }
    },
    {
      "id": "weak1-61",
      "number": 61,
      "domain": "cost",
      "tags": [
        "Amazon S3",
        "S3 Lifecycle",
        "S3 Glacier Instant Retrieval",
        "S3 Glacier Deep Archive",
        "Cost Optimization"
      ],
      "question": {
        "en": "A hospital stores medical images (5 MB each) in Amazon S3. Images are accessed frequently for the first 90 days. After that, they are accessed about once per quarter, but must be returned in milliseconds when requested. After 3 years they are kept only for legal reasons and can take up to 48 hours to retrieve.\nWhich lifecycle configuration is the MOST cost-effective?",
        "ko": "병원은 의료 영상(각 5MB)을 Amazon S3에 저장합니다. 영상은 처음 90일 동안 자주 조회됩니다. 그 이후에는 분기에 한 번 정도 조회되지만, 요청 시 밀리초 단위로 반환되어야 합니다. 3년 후에는 법적 이유로만 보관하며 조회에 최대 48시간이 걸려도 됩니다.\n가장 비용 효율적인 수명 주기 구성은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Standard → S3 One Zone-IA after 90 days → S3 Glacier Deep Archive after 3 years.",
          "ko": "S3 Standard → 90일 후 S3 One Zone-IA → 3년 후 S3 Glacier Deep Archive"
        },
        {
          "k": "B",
          "en": "S3 Standard → S3 Glacier Flexible Retrieval after 90 days → S3 Glacier Deep Archive after 3 years.",
          "ko": "S3 Standard → 90일 후 S3 Glacier Flexible Retrieval → 3년 후 S3 Glacier Deep Archive"
        },
        {
          "k": "C",
          "en": "Keep all objects in S3 Standard and delete them after 3 years.",
          "ko": "모든 객체를 S3 Standard에 두고 3년 후 삭제"
        },
        {
          "k": "D",
          "en": "S3 Standard → S3 Glacier Instant Retrieval after 90 days → S3 Glacier Deep Archive after 3 years.",
          "ko": "S3 Standard → 90일 후 S3 Glacier Instant Retrieval → 3년 후 S3 Glacier Deep Archive"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Quarterly access with **millisecond retrieval** → **Glacier Instant Retrieval** (cheaper storage than Standard-IA). After 3 years with 48 h tolerance → **Deep Archive**.",
        "ko": "분기에 한 번 정도 조회하면서 **밀리초 단위로 즉시 조회**해야 한다면 **Glacier Instant Retrieval**이 가장 쌉니다(Standard-IA보다 저장 비용이 낮음). 3년 후 48시간 조회가 허용되면 **Deep Archive**를 씁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Single-AZ; medical records could be lost with an AZ.",
          "ko": "단일 AZ에 저장하므로 AZ가 손실되면 의료 기록도 잃을 수 있습니다."
        },
        "B": {
          "en": "Flexible Retrieval takes minutes to hours.",
          "ko": "Flexible Retrieval은 조회에 분~시간 단위가 걸려 밀리초 요구 사항을 만족하지 못합니다."
        },
        "C": {
          "en": "Violates legal retention and overpays for cold data.",
          "ko": "법적 보관 요구를 위반하고, 드물게 조회하는 데이터를 Standard에 두는 것은 비쌉니다."
        }
      }
    },
    {
      "id": "weak1-62",
      "number": 62,
      "domain": "secure",
      "tags": [
        "Amazon GuardDuty",
        "Threat Detection",
        "Security"
      ],
      "question": {
        "en": "A security team wants to be alerted when EC2 instances communicate with known cryptocurrency-mining or command-and-control IP addresses, and when IAM credentials are used from unusual locations. The team does not want to deploy agents or manage log pipelines.\nWhich service should be used?",
        "ko": "보안팀은 EC2 인스턴스가 알려진 암호화폐 채굴 또는 C&C IP 주소와 통신하거나, IAM 자격 증명이 비정상적인 위치에서 사용될 때 알림을 받고 싶어 합니다. 에이전트를 배포하거나 로그 파이프라인을 관리하고 싶지 않습니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon GuardDuty",
          "ko": "Amazon GuardDuty"
        },
        {
          "k": "B",
          "en": "Amazon Macie",
          "ko": "Amazon Macie"
        },
        {
          "k": "C",
          "en": "AWS Config",
          "ko": "AWS Config"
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
        "en": "**GuardDuty** analyzes VPC Flow Logs, DNS logs, and CloudTrail events internally with threat intelligence to flag crypto-mining, C2 traffic, and anomalous credential use — no agents needed.",
        "ko": "**GuardDuty**는 VPC 흐름 로그, DNS 로그, CloudTrail 이벤트를 위협 인텔리전스로 분석하여 채굴, C&C 통신, 비정상 자격 증명 사용을 탐지합니다. 에이전트가 필요 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Finds sensitive data in S3.",
          "ko": "S3의 민감 데이터를 찾습니다."
        },
        "C": {
          "en": "Tracks resource configuration compliance.",
          "ko": "리소스 구성 규정 준수를 추적합니다."
        },
        "D": {
          "en": "Scans for software vulnerabilities, not network threats.",
          "ko": "소프트웨어 취약점 스캐너이며 네트워크 위협 탐지가 아닙니다."
        }
      }
    },
    {
      "id": "weak1-63",
      "number": 63,
      "domain": "secure",
      "tags": [
        "Amazon Cognito",
        "Mobile",
        "Amazon S3",
        "Choose two"
      ],
      "question": {
        "en": "A mobile app needs users to sign up and sign in with email or social identity providers. After signing in, each user must upload photos directly to their own prefix in an S3 bucket by using temporary AWS credentials.\nWhich TWO components should be used? (Choose two.)",
        "ko": "모바일 앱은 사용자가 이메일 또는 소셜 자격 증명 공급자로 가입하고 로그인할 수 있어야 합니다. 로그인 후 각 사용자는 임시 AWS 자격 증명을 사용해 S3 버킷의 자기 접두사에 사진을 직접 업로드해야 합니다.\n어떤 두 구성 요소를 사용해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS IAM Identity Center",
          "ko": "AWS IAM Identity Center"
        },
        {
          "k": "B",
          "en": "S3 bucket with public write access",
          "ko": "퍼블릭 쓰기 접근이 허용된 S3 버킷"
        },
        {
          "k": "C",
          "en": "IAM users created for each app user",
          "ko": "앱 사용자마다 생성한 IAM 사용자"
        },
        {
          "k": "D",
          "en": "Amazon Cognito user pool for sign-up and sign-in",
          "ko": "가입과 로그인을 위한 Amazon Cognito 사용자 풀"
        },
        {
          "k": "E",
          "en": "Amazon Cognito identity pool that exchanges tokens for temporary IAM credentials scoped with a policy variable",
          "ko": "토큰을 정책 변수로 범위가 지정된 임시 IAM 자격 증명으로 교환하는 Amazon Cognito 자격 증명 풀"
        }
      ],
      "answer": [
        "D",
        "E"
      ],
      "explanation": {
        "en": "The **user pool** authenticates users (including social IdPs); the **identity pool** exchanges the token for **temporary credentials**, and a policy variable like cognito-identity.amazonaws.com:sub limits each user to their own prefix.",
        "ko": "**사용자 풀**은 사용자를 인증하고(소셜 IdP 포함), **자격 증명 풀**은 토큰을 **임시 자격 증명**으로 교환합니다. cognito-identity.amazonaws.com:sub 같은 정책 변수로 각 사용자를 자기 접두사로 제한할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "For workforce access to AWS accounts and apps, not app end users.",
          "ko": "직원용 AWS 계정·앱 접근 서비스이며 앱 최종 사용자용이 아닙니다."
        },
        "B": {
          "en": "Anyone could write to the bucket.",
          "ko": "누구나 버킷에 쓸 수 있게 됩니다."
        },
        "C": {
          "en": "Does not scale and uses long-term credentials.",
          "ko": "확장되지 않고 장기 자격 증명을 씁니다."
        }
      }
    },
    {
      "id": "weak1-64",
      "number": 64,
      "domain": "resilient",
      "tags": [
        "AWS Backup",
        "Cross-Region Backup",
        "AWS Organizations",
        "Compliance",
        "Choose three"
      ],
      "question": {
        "en": "A company has 30 accounts in AWS Organizations. It needs a centrally managed backup strategy for EC2, RDS, and EFS that (1) applies automatically to every account, (2) keeps a copy of each backup in a second Region, and (3) prevents anyone, including the root user, from deleting backups before the retention period ends.\nWhich combination of actions meets these requirements? (Choose three.)",
        "ko": "회사는 AWS Organizations에 계정 30개를 두고 있습니다. EC2, RDS, EFS에 대해 중앙에서 관리하는 백업 전략이 필요하며, (1) 모든 계정에 자동으로 적용되고, (2) 각 백업의 사본을 두 번째 리전에 보관하며, (3) 루트 사용자를 포함해 누구도 보존 기간 전에 백업을 삭제하지 못해야 합니다.\n이 요구 사항을 충족하는 작업 조합은 무엇입니까? (3개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure S3 Lifecycle rules to move backups to S3 Glacier Deep Archive.",
          "ko": "S3 수명 주기 규칙으로 백업을 S3 Glacier Deep Archive로 옮깁니다."
        },
        {
          "k": "B",
          "en": "Write a Lambda function in each account that creates snapshots daily.",
          "ko": "각 계정에 매일 스냅샷을 만드는 Lambda 함수를 작성합니다."
        },
        {
          "k": "C",
          "en": "Add a cross-Region copy rule to the backup plan.",
          "ko": "백업 계획에 리전 간 복사 규칙을 추가합니다."
        },
        {
          "k": "D",
          "en": "Enable AWS Backup Vault Lock in compliance mode on the backup vaults.",
          "ko": "백업 볼트에 규정 준수 모드의 AWS Backup Vault Lock을 활성화합니다."
        },
        {
          "k": "E",
          "en": "Use AWS Backup policies in AWS Organizations to deploy backup plans to all accounts.",
          "ko": "AWS Organizations의 AWS Backup 정책으로 모든 계정에 백업 계획을 배포합니다."
        },
        {
          "k": "F",
          "en": "Attach an IAM policy that denies backup:DeleteRecoveryPoint to the backup administrators.",
          "ko": "백업 관리자에게 backup:DeleteRecoveryPoint를 거부하는 IAM 정책을 연결합니다."
        }
      ],
      "answer": [
        "C",
        "D",
        "E"
      ],
      "explanation": {
        "en": "**Organizations backup policies** apply everywhere, a **cross-Region copy rule** keeps a second-Region copy, and **Vault Lock compliance mode** is WORM protection even against root.",
        "ko": "**Organizations 백업 정책**은 모든 계정에 자동으로 적용되고, **리전 간 복사 규칙**은 두 번째 리전에 사본을 남깁니다. **Vault Lock 규정 준수 모드**는 루트 사용자도 보존 기간 전에 삭제할 수 없게 하는 WORM 보호입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Backup recovery points are not managed by S3 Lifecycle.",
          "ko": "AWS Backup 복구 지점은 S3 수명 주기 규칙으로 관리되지 않습니다."
        },
        "B": {
          "en": "Not central; heavy per-account ops.",
          "ko": "중앙 관리가 아니며 계정마다 직접 운영해야 합니다."
        },
        "F": {
          "en": "Does not bind root, and admins can remove it.",
          "ko": "루트 사용자에게는 적용되지 않으며 관리자가 정책을 제거할 수 있습니다."
        }
      }
    },
    {
      "id": "weak1-65",
      "number": 65,
      "domain": "performance",
      "tags": [
        "Amazon EventBridge",
        "Amazon CloudWatch",
        "Monitoring",
        "Troubleshooting"
      ],
      "question": {
        "en": "An Amazon EventBridge rule should send matching events to an API destination, but the third-party API is not receiving any requests. A solutions architect must determine whether the rule is matching events and whether invocations to the target are failing.\nWhat should the solutions architect check FIRST?",
        "ko": "Amazon EventBridge 규칙이 일치하는 이벤트를 API 대상(API destination)으로 보내야 하는데, 타사 API가 요청을 하나도 받지 못하고 있습니다. 솔루션스 아키텍트는 규칙이 이벤트와 일치하는지, 대상 호출이 실패하는지 확인해야 합니다.\n가장 먼저 무엇을 확인해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS X-Ray traces for the third-party API.",
          "ko": "타사 API에 대한 AWS X-Ray 추적"
        },
        {
          "k": "B",
          "en": "AWS Trusted Advisor service limit checks.",
          "ko": "AWS Trusted Advisor 서비스 한도 검사"
        },
        {
          "k": "C",
          "en": "The rule's CloudWatch metrics in the AWS/Events namespace, such as MatchedEvents, Invocations, and FailedInvocations.",
          "ko": "AWS/Events 네임스페이스의 규칙 CloudWatch 지표(MatchedEvents, Invocations, FailedInvocations 등)"
        },
        {
          "k": "D",
          "en": "VPC Flow Logs for the default VPC.",
          "ko": "기본 VPC의 VPC 흐름 로그"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "EventBridge publishes **MatchedEvents / Invocations / FailedInvocations** per rule, which immediately separates 'not matching' from 'target failing'. A DLQ captures failed events.",
        "ko": "EventBridge는 규칙별로 **MatchedEvents / Invocations / FailedInvocations** 지표를 CloudWatch에 게시합니다. 이 지표를 보면 '이벤트가 일치하지 않는 문제'인지 '대상 호출이 실패하는 문제'인지 바로 구분할 수 있습니다. 실패한 이벤트는 DLQ로 받아 원인을 확인할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "You cannot trace a third-party API with your X-Ray.",
          "ko": "타사 API는 회사의 X-Ray로 추적할 수 없습니다."
        },
        "B": {
          "en": "Not relevant to diagnosis.",
          "ko": "한도 검사는 이 문제의 원인을 알려주지 않습니다."
        },
        "D": {
          "en": "API destinations don't traverse your VPC.",
          "ko": "API 대상 호출은 고객 VPC를 거치지 않습니다."
        }
      }
    }
  ]
});

/* 같은 문제를 실전 시험 세트 목록에도 노출한다 (mock-exams.js 다음에 로드되어야 함). */
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "weak1",
  title: "약점 보완 1",
  note: "오답률 높은 주제 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
