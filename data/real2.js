/* 실전 모의고사 13
 * 실제 SAA-C03 출제 범위·난이도 분포를 따라 새로 만든 실전형 세트 (오답 통계와 무관하게 전 범위를 고르게 출제).
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 *
 * 파일 이름이 exam*.js 가 아니므로 scripts/build-mock-exams.js 의 원본 풀에 섞이지 않는다
 * (기존 실전 모의고사 배치와 응시 기록이 그대로 유지됨). index.html 에서 mock-exams.js 다음에 로드한다.
 */
window.SAA_EXAMS = window.SAA_EXAMS || [];
window.SAA_EXAMS.push({
  "id": "real2",
  "title": "실전 모의고사 13",
  "note": "실전 난이도 · 65문항",
  "questions": [
    {
      "id": "real2-1",
      "number": 1,
      "domain": "performance",
      "tags": [
        "Amazon DynamoDB",
        "Partition Key Design",
        "Hot Partition"
      ],
      "question": {
        "en": "An IoT application writes sensor readings to a DynamoDB table with the partition key set to the reading date (for example, 2026-12-10). Write throttling occurs even though the table's total provisioned capacity is far above actual usage.\nWhat is the MOST likely cause and fix?",
        "ko": "IoT 애플리케이션이 파티션 키를 측정 날짜(예: 2026-12-10)로 둔 DynamoDB 테이블에 센서 측정값을 씁니다. 테이블 전체 프로비저닝 용량이 실제 사용량보다 훨씬 큰데도 쓰기 스로틀링이 생깁니다.\n가장 가능성 높은 원인과 해결책은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "The table needs more read capacity",
          "ko": "테이블에 읽기 용량이 더 필요하다"
        },
        {
          "k": "B",
          "en": "DynamoDB Streams should be disabled",
          "ko": "DynamoDB Streams를 꺼야 한다"
        },
        {
          "k": "C",
          "en": "All writes for a day go to one partition; use a high-cardinality key such as the device ID (optionally with a date sort key)",
          "ko": "하루의 모든 쓰기가 한 파티션에 몰린다. 디바이스 ID 같은 카디널리티가 높은 키를 쓰고, 필요하면 날짜를 정렬 키로 쓴다"
        },
        {
          "k": "D",
          "en": "The table should use strongly consistent reads",
          "ko": "테이블이 강력한 일관된 읽기를 써야 한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Using the date as the partition key creates a **hot partition**: every write today hits the same key. A **high-cardinality** key such as device ID spreads writes evenly across partitions.",
        "ko": "날짜를 파티션 키로 쓰면 오늘의 모든 쓰기가 같은 키로 가서 **핫 파티션**이 생깁니다. 디바이스 ID처럼 **카디널리티가 높은** 키를 쓰면 쓰기가 파티션에 고르게 퍼집니다."
      },
      "why_wrong": {
        "A": {
          "en": "The problem is write throttling.",
          "ko": "문제는 쓰기 스로틀링입니다."
        },
        "B": {
          "en": "Streams do not consume table write capacity.",
          "ko": "Streams는 테이블 쓰기 용량을 쓰지 않습니다."
        },
        "D": {
          "en": "Read consistency is unrelated to write throttling.",
          "ko": "읽기 일관성은 쓰기 스로틀링과 무관합니다."
        }
      }
    },
    {
      "id": "real2-2",
      "number": 2,
      "domain": "resilient",
      "tags": [
        "Amazon SQS",
        "Dead-Letter Queue",
        "Poison Message"
      ],
      "question": {
        "en": "A worker fleet consumes messages from an SQS queue. A few malformed messages cause the workers to fail every time, and those messages keep returning to the queue, wasting capacity and delaying other messages.\nWhat should a solutions architect do?",
        "ko": "워커 집합이 SQS 대기열에서 메시지를 소비합니다. 형식이 잘못된 몇몇 메시지 때문에 워커가 매번 실패하고, 그 메시지가 계속 대기열로 돌아와 용량을 낭비하고 다른 메시지를 지연시킵니다.\n솔루션스 아키텍트는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure a redrive policy with a dead-letter queue and a maxReceiveCount",
          "ko": "배달 못한 편지 대기열과 maxReceiveCount를 둔 재드라이브 정책을 구성한다"
        },
        {
          "k": "B",
          "en": "Reduce the message retention period to 1 minute",
          "ko": "메시지 보존 기간을 1분으로 줄인다"
        },
        {
          "k": "C",
          "en": "Switch to a FIFO queue",
          "ko": "FIFO 대기열로 바꾼다"
        },
        {
          "k": "D",
          "en": "Increase the visibility timeout",
          "ko": "가시성 제한 시간을 늘린다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **dead-letter queue** receives a message after it has been received **maxReceiveCount** times without being deleted, isolating poison messages for analysis.",
        "ko": "**배달 못한 편지 대기열(DLQ)**은 메시지가 삭제되지 않은 채 **maxReceiveCount**번 수신되면 그 메시지를 받아, 문제 메시지를 분석용으로 격리합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Would delete valid messages too.",
          "ko": "정상 메시지도 삭제됩니다."
        },
        "C": {
          "en": "A poison message in a FIFO group would block the whole group.",
          "ko": "FIFO 그룹에서 문제 메시지는 그룹 전체를 막습니다."
        },
        "D": {
          "en": "Delays retries but the message keeps failing forever.",
          "ko": "재시도를 늦출 뿐 메시지는 계속 실패합니다."
        }
      }
    },
    {
      "id": "real2-3",
      "number": 3,
      "domain": "cost",
      "tags": [
        "EC2 Auto Scaling",
        "Mixed Instances Policy",
        "Spot Instances"
      ],
      "question": {
        "en": "A stateless web tier in an Auto Scaling group runs between 4 and 40 On-Demand instances. The application tolerates the loss of individual instances, but at least 4 instances must always be available.\nWhich configuration is MOST cost-effective?",
        "ko": "Auto Scaling 그룹의 상태 비저장 웹 계층이 온디맨드 인스턴스 4~40대로 실행됩니다. 애플리케이션은 개별 인스턴스 손실을 견디지만, 최소 4대는 항상 있어야 합니다.\n가장 비용 효율적인 구성은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A mixed instances policy with an On-Demand base capacity of 4 (covered by Savings Plans) and Spot for capacity above the base, across multiple instance types",
          "ko": "온디맨드 기본 용량 4대(Savings Plans 적용)와 그 이상은 여러 인스턴스 유형의 스팟으로 채우는 혼합 인스턴스 정책"
        },
        {
          "k": "B",
          "en": "All On-Demand with a larger instance type",
          "ko": "더 큰 인스턴스 유형으로 전부 온디맨드"
        },
        {
          "k": "C",
          "en": "All Spot Instances",
          "ko": "모두 스팟 인스턴스"
        },
        {
          "k": "D",
          "en": "Dedicated Hosts for all instances",
          "ko": "모든 인스턴스를 전용 호스트로"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **mixed instances policy** guarantees the minimum with an **On-Demand base** (discounted by Savings Plans) and fills the variable part with cheap **Spot** across several instance types.",
        "ko": "**혼합 인스턴스 정책**은 **온디맨드 기본 용량**(Savings Plans로 할인)으로 최소 용량을 보장하고, 변동분은 여러 유형의 저렴한 **스팟**으로 채웁니다."
      },
      "why_wrong": {
        "B": {
          "en": "Most expensive approach.",
          "ko": "가장 비싼 방식입니다."
        },
        "C": {
          "en": "Spot interruptions could drop below the 4-instance minimum.",
          "ko": "스팟 중단으로 최소 4대 아래로 떨어질 수 있습니다."
        },
        "D": {
          "en": "Expensive and unnecessary.",
          "ko": "비싸고 불필요합니다."
        }
      }
    },
    {
      "id": "real2-4",
      "number": 4,
      "domain": "secure",
      "tags": [
        "Amazon ECS",
        "AWS Secrets Manager",
        "Task Definition"
      ],
      "question": {
        "en": "A containerized application on Amazon ECS with Fargate needs a third-party API key. The key must not appear in the container image, the source repository, or in plain text in the task definition.\nWhich solution meets these requirements?",
        "ko": "Fargate 기반 Amazon ECS의 컨테이너 애플리케이션에 외부 API 키가 필요합니다. 키는 컨테이너 이미지, 소스 저장소, 작업 정의 평문 어디에도 나타나면 안 됩니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Pass the key as a plain environment variable in the task definition",
          "ko": "작업 정의에 평문 환경 변수로 키를 전달한다"
        },
        {
          "k": "B",
          "en": "Store the key in a public S3 bucket with an obscure name",
          "ko": "이름을 알기 어려운 퍼블릭 S3 버킷에 키를 저장한다"
        },
        {
          "k": "C",
          "en": "Bake the key into the image during the build",
          "ko": "빌드할 때 이미지에 키를 넣는다"
        },
        {
          "k": "D",
          "en": "Store the key in Secrets Manager and reference its ARN in the secrets section of the container definition, with the task execution role allowed to read it",
          "ko": "키를 Secrets Manager에 저장하고 컨테이너 정의의 secrets 항목에서 ARN을 참조하며, 작업 실행 역할이 읽을 수 있게 한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "ECS can inject values from **Secrets Manager** or **Parameter Store** as environment variables at task start. The task definition holds only the ARN, and access is controlled by the **task execution role**.",
        "ko": "ECS는 작업 시작 시 **Secrets Manager**나 **Parameter Store** 값을 환경 변수로 주입할 수 있습니다. 작업 정의에는 ARN만 있고, 접근은 **작업 실행 역할**로 제어합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Plain text in the task definition is forbidden.",
          "ko": "작업 정의의 평문은 금지되어 있습니다."
        },
        "B": {
          "en": "Public buckets are not secret.",
          "ko": "퍼블릭 버킷은 비밀이 아닙니다."
        },
        "C": {
          "en": "Anyone with the image can extract the key.",
          "ko": "이미지를 가진 누구나 키를 꺼낼 수 있습니다."
        }
      }
    },
    {
      "id": "real2-5",
      "number": 5,
      "domain": "secure",
      "tags": [
        "AWS Firewall Manager",
        "AWS WAF",
        "Multi-Account"
      ],
      "question": {
        "en": "A company has 50 accounts in AWS Organizations, each with its own ALBs and CloudFront distributions. The security team must make sure the same baseline AWS WAF rules are applied to all current and future resources in every account automatically.\nWhich service should be used?",
        "ko": "회사는 AWS Organizations에 50개 계정이 있고 계정마다 ALB와 CloudFront 배포가 있습니다. 보안팀은 모든 계정의 현재와 앞으로 생길 리소스에 같은 기본 AWS WAF 규칙이 자동으로 적용되게 해야 합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Config conformance packs",
          "ko": "AWS Config 적합성 팩"
        },
        {
          "k": "B",
          "en": "AWS Shield Standard",
          "ko": "AWS Shield Standard"
        },
        {
          "k": "C",
          "en": "AWS CloudFormation StackSets run manually each week",
          "ko": "매주 수동으로 실행하는 AWS CloudFormation StackSets"
        },
        {
          "k": "D",
          "en": "AWS Firewall Manager with a WAF policy",
          "ko": "WAF 정책을 쓰는 AWS Firewall Manager"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Firewall Manager** centrally deploys **WAF**, Shield Advanced, security group and Network Firewall policies across an organization and applies them automatically to new matching resources.",
        "ko": "**Firewall Manager**는 **WAF**, Shield Advanced, 보안 그룹, Network Firewall 정책을 조직 전체에 중앙 배포하고, 조건에 맞는 새 리소스에도 자동 적용합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Evaluate compliance; they do not deploy WAF rules.",
          "ko": "규정 준수를 평가할 뿐 WAF 규칙을 배포하지 않습니다."
        },
        "B": {
          "en": "Basic DDoS protection without custom WAF rules.",
          "ko": "기본 DDoS 보호일 뿐 WAF 규칙과 무관합니다."
        },
        "C": {
          "en": "Manual and misses resources created between runs.",
          "ko": "수동이고 실행 사이에 생긴 리소스를 놓칩니다."
        }
      }
    },
    {
      "id": "real2-6",
      "number": 6,
      "domain": "resilient",
      "tags": [
        "Amazon S3",
        "Versioning",
        "Recovery"
      ],
      "question": {
        "en": "A batch job occasionally overwrites files in an S3 bucket with corrupted output. The team needs to be able to restore the previous good version of any object quickly, without maintaining a separate backup system.\nWhat should be enabled?",
        "ko": "배치 작업이 가끔 S3 버킷의 파일을 손상된 출력으로 덮어씁니다. 별도 백업 시스템 없이 어떤 객체든 이전의 정상 버전을 빠르게 복구할 수 있어야 합니다.\n무엇을 활성화해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Requester Pays",
          "ko": "S3 요청자 지불"
        },
        {
          "k": "B",
          "en": "S3 Versioning",
          "ko": "S3 버전 관리"
        },
        {
          "k": "C",
          "en": "S3 Inventory",
          "ko": "S3 인벤토리"
        },
        {
          "k": "D",
          "en": "S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "With **versioning**, an overwrite creates a new version and keeps the old one, which can be restored by copying it over the current version. A lifecycle rule can expire old noncurrent versions to control cost.",
        "ko": "**버전 관리**를 켜면 덮어쓸 때 새 버전이 생기고 이전 버전은 남아, 현재 버전 위에 복사해 복구할 수 있습니다. 비용은 수명 주기 규칙으로 이전 버전을 만료시켜 조절합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Changes who pays for requests.",
          "ko": "요청 비용을 누가 낼지만 바꿉니다."
        },
        "C": {
          "en": "Lists objects; does not keep old data.",
          "ko": "객체 목록만 만들 뿐 이전 데이터를 보관하지 않습니다."
        },
        "D": {
          "en": "Speeds up uploads only.",
          "ko": "업로드 속도만 높입니다."
        }
      }
    },
    {
      "id": "real2-7",
      "number": 7,
      "domain": "secure",
      "tags": [
        "AWS PrivateLink",
        "Service Provider",
        "Network Load Balancer"
      ],
      "question": {
        "en": "A SaaS company wants to offer its API, which runs behind a Network Load Balancer, to hundreds of customer VPCs. Customers must connect privately without VPC peering, without exposing their own networks, and even if their CIDR ranges overlap with the SaaS VPC.\nWhich solution meets these requirements?",
        "ko": "SaaS 회사는 Network Load Balancer 뒤에서 실행되는 API를 수백 개 고객 VPC에 제공하려 합니다. 고객은 VPC 피어링 없이 자기 네트워크를 노출하지 않고, CIDR이 SaaS VPC와 겹치더라도 비공개로 연결해야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Site-to-Site VPN to each customer",
          "ko": "고객마다 Site-to-Site VPN"
        },
        {
          "k": "B",
          "en": "A VPC endpoint service (AWS PrivateLink) backed by the NLB, with customers creating interface endpoints",
          "ko": "NLB 기반 VPC 엔드포인트 서비스(AWS PrivateLink)를 만들고 고객이 인터페이스 엔드포인트를 생성"
        },
        {
          "k": "C",
          "en": "VPC peering with each customer",
          "ko": "고객마다 VPC 피어링"
        },
        {
          "k": "D",
          "en": "A transit gateway shared with all customers",
          "ko": "모든 고객과 공유하는 Transit Gateway"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**PrivateLink** exposes a single service, not a network. Traffic flows one way from consumer endpoints to the NLB, and overlapping CIDRs do not matter.",
        "ko": "**PrivateLink**는 네트워크가 아니라 서비스 하나만 노출합니다. 트래픽은 소비자 엔드포인트에서 NLB로 한 방향으로만 흐르고, CIDR이 겹쳐도 문제없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Hundreds of VPNs are complex and still connect networks.",
          "ko": "VPN 수백 개는 복잡하고 여전히 네트워크를 연결합니다."
        },
        "C": {
          "en": "Peering does not work with overlapping CIDRs and exposes whole networks.",
          "ko": "피어링은 CIDR이 겹치면 안 되고 네트워크 전체가 노출됩니다."
        },
        "D": {
          "en": "Connects networks, requires non-overlapping routing and is complex to isolate.",
          "ko": "네트워크를 연결하는 방식이라 CIDR이 겹치면 안 되고 격리가 복잡합니다."
        }
      }
    },
    {
      "id": "real2-8",
      "number": 8,
      "domain": "performance",
      "tags": [
        "Amazon EC2",
        "Instance Types",
        "Memory-Optimized"
      ],
      "question": {
        "en": "A company is moving a self-managed in-memory analytics engine that needs 512 GiB of RAM and a moderate number of vCPUs to EC2. Performance is bound by memory size and memory bandwidth.\nWhich instance family is MOST appropriate?",
        "ko": "회사는 512GiB RAM과 적당한 수의 vCPU가 필요한 자체 관리형 인메모리 분석 엔진을 EC2로 옮깁니다. 성능은 메모리 크기와 메모리 대역폭에 좌우됩니다.\n가장 적절한 인스턴스 패밀리는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Storage optimized (I family)",
          "ko": "스토리지 최적화(I 패밀리)"
        },
        {
          "k": "B",
          "en": "Memory optimized (R or X family)",
          "ko": "메모리 최적화(R 또는 X 패밀리)"
        },
        {
          "k": "C",
          "en": "Compute optimized (C family)",
          "ko": "컴퓨팅 최적화(C 패밀리)"
        },
        {
          "k": "D",
          "en": "Burstable (T family)",
          "ko": "버스트 가능(T 패밀리)"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Memory-optimized** R and X instances provide a high memory-to-vCPU ratio for in-memory databases and analytics.",
        "ko": "**메모리 최적화** R과 X 인스턴스는 vCPU 대비 메모리 비율이 높아 인메모리 DB와 분석에 적합합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Optimized for high local disk I/O.",
          "ko": "로컬 디스크 I/O 위주입니다."
        },
        "C": {
          "en": "Optimized for CPU-heavy work with less memory per vCPU.",
          "ko": "CPU 위주 작업용이라 vCPU당 메모리가 적습니다."
        },
        "D": {
          "en": "For low, spiky CPU workloads.",
          "ko": "낮고 들쭉날쭉한 CPU 워크로드용입니다."
        }
      }
    },
    {
      "id": "real2-9",
      "number": 9,
      "domain": "cost",
      "tags": [
        "S3 One Zone-IA",
        "Reproducible Data"
      ],
      "question": {
        "en": "A media company stores thumbnails generated from original images kept in S3 Standard. Thumbnails are accessed a few times a month and can be regenerated from the originals if lost.\nWhich storage class is the MOST cost-effective for the thumbnails?",
        "ko": "미디어 회사는 S3 Standard에 보관한 원본 이미지로 만든 썸네일을 저장합니다. 썸네일은 한 달에 몇 번 접근되고, 잃어버려도 원본에서 다시 만들 수 있습니다.\n썸네일에 가장 비용 효율적인 스토리지 클래스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Standard-IA",
          "ko": "S3 Standard-IA"
        },
        {
          "k": "B",
          "en": "S3 Standard",
          "ko": "S3 Standard"
        },
        {
          "k": "C",
          "en": "S3 Glacier Deep Archive",
          "ko": "S3 Glacier Deep Archive"
        },
        {
          "k": "D",
          "en": "S3 One Zone-IA",
          "ko": "S3 One Zone-IA"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**One Zone-IA** costs about 20% less than Standard-IA. Its single-AZ storage risk is acceptable for **re-creatable** data that is accessed infrequently but needs millisecond access.",
        "ko": "**One Zone-IA**는 Standard-IA보다 약 20% 쌉니다. 단일 AZ 저장 위험이 있지만, 드물게 접근하되 밀리초 접근이 필요한 **다시 만들 수 있는** 데이터에는 괜찮습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Pays for multi-AZ resilience the data does not need.",
          "ko": "필요 없는 다중 AZ 복원력 비용을 냅니다."
        },
        "B": {
          "en": "More expensive for infrequently accessed data.",
          "ko": "드물게 접근하는 데이터에는 더 비쌉니다."
        },
        "C": {
          "en": "Retrieval takes hours; thumbnails need fast access.",
          "ko": "검색에 몇 시간이 걸리는데 썸네일은 빠른 접근이 필요합니다."
        }
      }
    },
    {
      "id": "real2-10",
      "number": 10,
      "domain": "resilient",
      "tags": [
        "Amazon CloudFront",
        "Origin Failover",
        "Origin Group"
      ],
      "question": {
        "en": "A company serves static assets through CloudFront from an S3 bucket in us-east-1, with a replica bucket in us-west-2. If the primary bucket returns 5xx errors or is unreachable, CloudFront should automatically fetch from the replica.\nWhich solution meets this requirement?",
        "ko": "회사는 us-east-1의 S3 버킷에서 CloudFront로 정적 자산을 제공하고, us-west-2에 복제 버킷이 있습니다. 기본 버킷이 5xx 오류를 반환하거나 접근할 수 없으면 CloudFront가 자동으로 복제 버킷에서 가져와야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create two distributions, one per bucket",
          "ko": "버킷마다 배포를 하나씩 만든다"
        },
        {
          "k": "B",
          "en": "Configure a CloudFront origin group with the primary and secondary buckets and failover status codes",
          "ko": "기본·보조 버킷과 장애 조치 상태 코드를 지정한 CloudFront 원본 그룹을 구성한다"
        },
        {
          "k": "C",
          "en": "Enable S3 Transfer Acceleration on both buckets",
          "ko": "두 버킷에 S3 Transfer Acceleration을 켠다"
        },
        {
          "k": "D",
          "en": "Use Route 53 failover routing for the bucket names",
          "ko": "버킷 이름에 Route 53 장애 조치 라우팅을 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A CloudFront **origin group** retries the request on the **secondary origin** when the primary returns configured status codes or times out.",
        "ko": "CloudFront **원본 그룹**은 기본 원본이 지정한 상태 코드를 반환하거나 시간 초과되면 **보조 원본**으로 요청을 다시 보냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Users would have to switch domains manually.",
          "ko": "사용자가 도메인을 직접 바꿔야 합니다."
        },
        "C": {
          "en": "Has nothing to do with failover.",
          "ko": "장애 조치와 무관합니다."
        },
        "D": {
          "en": "S3 origins are addressed by bucket endpoints, not Route 53 records you control in this way.",
          "ko": "S3 원본은 버킷 엔드포인트로 지정되어 이런 식으로 Route 53을 쓸 수 없습니다."
        }
      }
    },
    {
      "id": "real2-11",
      "number": 11,
      "domain": "performance",
      "tags": [
        "Amazon Aurora",
        "Reader Endpoint",
        "Read Scaling"
      ],
      "question": {
        "en": "An application on Amazon Aurora PostgreSQL has a read-to-write ratio of 20:1. The writer instance is overloaded by read queries. The team wants to spread reads across multiple instances automatically without managing a list of hostnames in the application.\nWhat should a solutions architect do?",
        "ko": "Amazon Aurora PostgreSQL 애플리케이션의 읽기:쓰기 비율이 20:1입니다. 라이터 인스턴스가 읽기 쿼리로 과부하 상태입니다. 애플리케이션에서 호스트 이름 목록을 관리하지 않고 읽기를 여러 인스턴스에 자동으로 분산하려 합니다.\n솔루션스 아키텍트는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Multi-AZ on the writer",
          "ko": "라이터에 다중 AZ를 켠다"
        },
        {
          "k": "B",
          "en": "Put an NLB in front of the replicas",
          "ko": "복제본 앞에 NLB를 둔다"
        },
        {
          "k": "C",
          "en": "Add Aurora Replicas and send all queries to the cluster endpoint",
          "ko": "Aurora 복제본을 추가하고 모든 쿼리를 클러스터 엔드포인트로 보낸다"
        },
        {
          "k": "D",
          "en": "Add Aurora Replicas and send read queries to the cluster reader endpoint",
          "ko": "Aurora 복제본을 추가하고 읽기 쿼리를 클러스터 리더 엔드포인트로 보낸다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "The **reader endpoint** load-balances connections across all Aurora Replicas, and Aurora Auto Scaling can add replicas as load grows.",
        "ko": "**리더 엔드포인트**는 모든 Aurora 복제본에 연결을 분산하며, Aurora Auto Scaling으로 부하에 따라 복제본을 늘릴 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Aurora storage is already multi-AZ; this does not add read capacity.",
          "ko": "Aurora 스토리지는 이미 다중 AZ이며 읽기 용량이 늘지 않습니다."
        },
        "B": {
          "en": "Unnecessary; the reader endpoint already balances connections.",
          "ko": "리더 엔드포인트가 이미 연결을 분산하므로 불필요합니다."
        },
        "C": {
          "en": "The cluster endpoint always points to the writer.",
          "ko": "클러스터 엔드포인트는 항상 라이터를 가리킵니다."
        }
      }
    },
    {
      "id": "real2-12",
      "number": 12,
      "domain": "secure",
      "tags": [
        "AWS Security Hub",
        "Security Posture",
        "Multi-Account"
      ],
      "question": {
        "en": "A security team uses GuardDuty, Inspector and Macie across 20 accounts. They want a single dashboard that aggregates findings from all these services and accounts, and automatically checks accounts against the CIS AWS Foundations Benchmark.\nWhich service should they use?",
        "ko": "보안팀은 20개 계정에서 GuardDuty, Inspector, Macie를 사용합니다. 이 서비스와 계정의 탐지 결과를 모은 하나의 대시보드가 필요하고, 계정을 CIS AWS Foundations Benchmark에 맞춰 자동 점검하려 합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Security Hub with a delegated administrator",
          "ko": "위임된 관리자를 둔 AWS Security Hub"
        },
        {
          "k": "B",
          "en": "Amazon CloudWatch dashboards",
          "ko": "Amazon CloudWatch 대시보드"
        },
        {
          "k": "C",
          "en": "AWS Trusted Advisor",
          "ko": "AWS Trusted Advisor"
        },
        {
          "k": "D",
          "en": "Amazon Detective",
          "ko": "Amazon Detective"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Security Hub** aggregates findings from GuardDuty, Inspector, Macie and others across accounts, and runs automated **security standards** checks such as CIS.",
        "ko": "**Security Hub**는 여러 계정의 GuardDuty, Inspector, Macie 등의 탐지 결과를 모으고, CIS 같은 **보안 표준** 점검을 자동으로 실행합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Would require custom integration for every service.",
          "ko": "서비스마다 직접 연동해야 합니다."
        },
        "C": {
          "en": "General best-practice checks, not a findings aggregator.",
          "ko": "일반 모범 사례 점검이지 탐지 결과 집계 도구가 아닙니다."
        },
        "D": {
          "en": "Used to investigate findings, not aggregate them or run benchmarks.",
          "ko": "탐지 결과 조사용이지 집계나 벤치마크 점검용이 아닙니다."
        }
      }
    },
    {
      "id": "real2-13",
      "number": 13,
      "domain": "performance",
      "tags": [
        "Amazon ElastiCache for Redis",
        "Leaderboard",
        "Sorted Sets"
      ],
      "question": {
        "en": "A mobile game needs a real-time leaderboard that ranks millions of players by score and returns the top 100 and any player's rank in milliseconds. Scores update thousands of times per second.\nWhich solution is MOST suitable?",
        "ko": "모바일 게임은 수백만 플레이어를 점수로 순위를 매기고, 상위 100명과 특정 플레이어 순위를 밀리초 안에 반환하는 실시간 리더보드가 필요합니다. 점수는 초당 수천 번 갱신됩니다.\n가장 적합한 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon RDS for MySQL with an ORDER BY query",
          "ko": "ORDER BY 쿼리를 쓰는 Amazon RDS for MySQL"
        },
        {
          "k": "B",
          "en": "Amazon ElastiCache for Redis using sorted sets",
          "ko": "정렬 집합(sorted set)을 쓰는 Amazon ElastiCache for Redis"
        },
        {
          "k": "C",
          "en": "Amazon S3 with Athena queries",
          "ko": "Athena로 쿼리하는 Amazon S3"
        },
        {
          "k": "D",
          "en": "Amazon ElastiCache for Memcached",
          "ko": "Amazon ElastiCache for Memcached"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Redis **sorted sets** keep members ordered by score in memory, so commands such as `ZADD`, `ZREVRANGE` and `ZREVRANK` return rankings in milliseconds.",
        "ko": "Redis **정렬 집합**은 멤버를 점수 순으로 메모리에 유지하므로 `ZADD`, `ZREVRANGE`, `ZREVRANK` 같은 명령이 밀리초 안에 순위를 반환합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Sorting millions of rows per request is too slow under heavy writes.",
          "ko": "쓰기가 많은 상황에서 요청마다 수백만 행을 정렬하면 너무 느립니다."
        },
        "C": {
          "en": "Batch analytics, not millisecond queries.",
          "ko": "배치 분석용이지 밀리초 쿼리용이 아닙니다."
        },
        "D": {
          "en": "Memcached has no sorted data structures.",
          "ko": "Memcached에는 정렬 자료 구조가 없습니다."
        }
      }
    },
    {
      "id": "real2-14",
      "number": 14,
      "domain": "cost",
      "tags": [
        "Amazon Athena",
        "Ad Hoc Queries",
        "Serverless Analytics"
      ],
      "question": {
        "en": "A small finance team runs a handful of ad hoc SQL queries each week on 2 TB of CSV files in S3. They currently keep a provisioned Amazon Redshift cluster running all month just for these queries.\nWhich solution is MOST cost-effective?",
        "ko": "작은 재무팀이 S3의 2TB CSV 파일에 매주 몇 개의 임시 SQL 쿼리를 실행합니다. 현재 이 쿼리만을 위해 프로비저닝된 Amazon Redshift 클러스터를 한 달 내내 켜 둡니다.\n가장 비용 효율적인 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Query the data in place with Amazon Athena and remove the Redshift cluster",
          "ko": "Amazon Athena로 데이터를 그 자리에서 쿼리하고 Redshift 클러스터를 없앤다"
        },
        {
          "k": "B",
          "en": "Resize the Redshift cluster to more nodes",
          "ko": "Redshift 클러스터 노드를 늘린다"
        },
        {
          "k": "C",
          "en": "Load the data into Amazon RDS",
          "ko": "데이터를 Amazon RDS에 적재한다"
        },
        {
          "k": "D",
          "en": "Run an EMR cluster 24/7",
          "ko": "EMR 클러스터를 상시 실행한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Athena** is serverless and charges per TB scanned, so a few weekly queries cost very little compared with an always-on cluster.",
        "ko": "**Athena**는 서버리스이고 스캔한 TB당 요금이므로, 매주 몇 번의 쿼리는 상시 클러스터보다 훨씬 쌉니다."
      },
      "why_wrong": {
        "B": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        },
        "C": {
          "en": "Still an always-on database.",
          "ko": "여전히 상시 실행 DB입니다."
        },
        "D": {
          "en": "Always-on cluster cost.",
          "ko": "상시 클러스터 비용이 듭니다."
        }
      }
    },
    {
      "id": "real2-15",
      "number": 15,
      "domain": "secure",
      "tags": [
        "IAM Role",
        "Instance Profile",
        "Access Keys"
      ],
      "question": {
        "en": "An application on EC2 instances uses IAM user access keys stored in a configuration file to write to Amazon S3. A security review flags the long-term keys as a risk.\nWhat is the MOST secure way to give the application access?",
        "ko": "EC2 인스턴스의 애플리케이션이 구성 파일에 저장된 IAM 사용자 액세스 키로 Amazon S3에 씁니다. 보안 검토에서 장기 키가 위험 요소로 지적되었습니다.\n애플리케이션에 접근 권한을 주는 가장 안전한 방법은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the access keys in an encrypted EBS volume",
          "ko": "액세스 키를 암호화된 EBS 볼륨에 저장한다"
        },
        {
          "k": "B",
          "en": "Store the access keys in the instance user data",
          "ko": "액세스 키를 인스턴스 사용자 데이터에 저장한다"
        },
        {
          "k": "C",
          "en": "Attach an IAM role with least-privilege S3 permissions through an instance profile and remove the keys",
          "ko": "인스턴스 프로필로 최소 권한 S3 권한의 IAM 역할을 연결하고 키를 제거한다"
        },
        {
          "k": "D",
          "en": "Rotate the access keys every 90 days",
          "ko": "90일마다 액세스 키를 교체한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **instance profile role** delivers **temporary credentials** through the instance metadata service and rotates them automatically; no keys are stored on the instance.",
        "ko": "**인스턴스 프로필 역할**은 인스턴스 메타데이터 서비스로 **임시 자격 증명**을 전달하고 자동으로 교체하므로, 인스턴스에 키를 저장하지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Still long-term keys, readable by anyone on the instance.",
          "ko": "여전히 장기 키이고 인스턴스의 누구나 읽을 수 있습니다."
        },
        "B": {
          "en": "User data is easily readable and not meant for secrets.",
          "ko": "사용자 데이터는 쉽게 읽을 수 있어 비밀 저장용이 아닙니다."
        },
        "D": {
          "en": "Keys are still long-term secrets on disk.",
          "ko": "키는 여전히 디스크에 있는 장기 비밀입니다."
        }
      }
    },
    {
      "id": "real2-16",
      "number": 16,
      "domain": "resilient",
      "tags": [
        "Amazon DynamoDB",
        "Point-in-Time Recovery",
        "Data Protection"
      ],
      "question": {
        "en": "A bug in a new release wrote incorrect values to thousands of items in an Amazon DynamoDB table. The team wants protection that allows restoring the table to any second in the last 35 days.\nWhich feature should be enabled?",
        "ko": "새 릴리스의 버그가 Amazon DynamoDB 테이블의 항목 수천 개에 잘못된 값을 썼습니다. 최근 35일 중 원하는 초 단위 시점으로 테이블을 복원할 수 있는 보호 기능이 필요합니다.\n어떤 기능을 활성화해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "DynamoDB global tables",
          "ko": "DynamoDB 글로벌 테이블"
        },
        {
          "k": "B",
          "en": "Time to Live (TTL)",
          "ko": "TTL(Time to Live)"
        },
        {
          "k": "C",
          "en": "DynamoDB Streams",
          "ko": "DynamoDB Streams"
        },
        {
          "k": "D",
          "en": "Point-in-time recovery (PITR)",
          "ko": "특정 시점 복구(PITR)"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**PITR** continuously backs up the table and lets you restore to any second in the past **35 days** into a new table.",
        "ko": "**PITR**은 테이블을 계속 백업해 지난 **35일** 중 원하는 초 단위 시점으로 새 테이블에 복원할 수 있게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Bad writes replicate to every Region.",
          "ko": "잘못된 쓰기가 모든 리전에 복제됩니다."
        },
        "B": {
          "en": "Deletes expired items.",
          "ko": "만료된 항목을 삭제합니다."
        },
        "C": {
          "en": "Captures changes for 24 hours; not a restore feature.",
          "ko": "24시간 동안 변경을 캡처할 뿐 복원 기능이 아닙니다."
        }
      }
    },
    {
      "id": "real2-17",
      "number": 17,
      "domain": "cost",
      "tags": [
        "Amazon DynamoDB",
        "Provisioned Capacity",
        "Reserved Capacity"
      ],
      "question": {
        "en": "A DynamoDB table using on-demand capacity serves a steady, predictable workload of about 5,000 reads and 1,000 writes per second around the clock. The bill for the table is higher than expected.\nWhich change will MOST reduce the cost?",
        "ko": "온디맨드 용량을 쓰는 DynamoDB 테이블이 24시간 내내 초당 약 5,000 읽기와 1,000 쓰기의 꾸준하고 예측 가능한 워크로드를 처리합니다. 테이블 요금이 예상보다 높습니다.\n비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a global secondary index",
          "ko": "글로벌 보조 인덱스를 추가한다"
        },
        {
          "k": "B",
          "en": "Switch the table class to Standard-IA",
          "ko": "테이블 클래스를 Standard-IA로 바꾼다"
        },
        {
          "k": "C",
          "en": "Enable DynamoDB Streams",
          "ko": "DynamoDB Streams를 켠다"
        },
        {
          "k": "D",
          "en": "Switch to provisioned capacity with auto scaling and purchase reserved capacity",
          "ko": "자동 조정이 있는 프로비저닝된 용량으로 바꾸고 예약 용량을 구매한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "For **steady, predictable** traffic, **provisioned capacity** is much cheaper per request than on-demand, and **reserved capacity** adds a further discount for a 1- or 3-year commitment.",
        "ko": "**꾸준하고 예측 가능한** 트래픽에는 **프로비저닝된 용량**이 온디맨드보다 요청당 훨씬 싸고, **예약 용량**은 1년이나 3년 약정으로 추가 할인을 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds write and storage cost.",
          "ko": "쓰기와 스토리지 비용이 늘어납니다."
        },
        "B": {
          "en": "Standard-IA lowers storage cost but raises throughput cost; this table is throughput-heavy.",
          "ko": "Standard-IA는 저장 비용은 낮추지만 처리량 비용을 높이며, 이 테이블은 처리량 위주입니다."
        },
        "C": {
          "en": "Adds features and cost.",
          "ko": "기능과 비용이 늘 뿐입니다."
        }
      }
    },
    {
      "id": "real2-18",
      "number": 18,
      "domain": "secure",
      "tags": [
        "VPC Flow Logs",
        "Troubleshooting",
        "Network Monitoring"
      ],
      "question": {
        "en": "After a security group change, an application can no longer reach a database. The network team needs to see whether traffic between the application subnet and the database ENI is being accepted or rejected, without installing anything on the instances.\nWhat should they use?",
        "ko": "보안 그룹을 바꾼 뒤 애플리케이션이 DB에 연결하지 못합니다. 네트워크팀은 인스턴스에 아무것도 설치하지 않고, 애플리케이션 서브넷과 DB ENI 사이 트래픽이 허용되는지 거부되는지 확인해야 합니다.\n무엇을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon CloudWatch agent",
          "ko": "Amazon CloudWatch 에이전트"
        },
        {
          "k": "B",
          "en": "VPC Flow Logs on the subnets or ENIs",
          "ko": "서브넷이나 ENI의 VPC 흐름 로그"
        },
        {
          "k": "C",
          "en": "AWS CloudTrail",
          "ko": "AWS CloudTrail"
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
        "en": "**VPC Flow Logs** record IP traffic metadata for ENIs, subnets or VPCs, including whether each flow was **ACCEPT** or **REJECT**, without any agent.",
        "ko": "**VPC 흐름 로그**는 에이전트 없이 ENI, 서브넷, VPC의 IP 트래픽 메타데이터를 기록하며, 각 흐름이 **ACCEPT**인지 **REJECT**인지도 포함합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Requires installation and collects OS metrics and logs.",
          "ko": "설치가 필요하고 OS 지표와 로그를 수집합니다."
        },
        "C": {
          "en": "Records API calls, not network packets.",
          "ko": "API 호출을 기록할 뿐 네트워크 트래픽은 기록하지 않습니다."
        },
        "D": {
          "en": "Traces application requests and requires instrumentation.",
          "ko": "애플리케이션 요청을 추적하며 계측이 필요합니다."
        }
      }
    },
    {
      "id": "real2-19",
      "number": 19,
      "domain": "resilient",
      "tags": [
        "Amazon Route 53",
        "Latency Routing",
        "Active-Active"
      ],
      "question": {
        "en": "A company runs identical copies of its web application in us-east-1 and eu-west-1 behind ALBs. Users should be sent to the Region that gives them the lowest latency, and if one Region becomes unhealthy, all users should go to the other Region automatically.\nWhich Route 53 configuration meets these requirements?",
        "ko": "회사는 us-east-1과 eu-west-1의 ALB 뒤에서 같은 웹 애플리케이션을 운영합니다. 사용자는 지연이 가장 낮은 리전으로 가야 하고, 한 리전이 비정상이 되면 모든 사용자가 자동으로 다른 리전으로 가야 합니다.\n이를 충족하는 Route 53 구성은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A simple record with both ALB DNS names",
          "ko": "두 ALB DNS 이름을 넣은 단순 레코드"
        },
        {
          "k": "B",
          "en": "Latency-based alias records for both ALBs with Evaluate Target Health enabled",
          "ko": "두 ALB에 대상 상태 평가를 켠 지연 시간 기반 별칭 레코드"
        },
        {
          "k": "C",
          "en": "Geolocation records without health checks",
          "ko": "상태 확인 없는 지리적 위치 레코드"
        },
        {
          "k": "D",
          "en": "Weighted records with equal weights and no health checks",
          "ko": "상태 확인 없이 가중치가 같은 가중치 레코드"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Latency-based routing** sends users to the Region with the lowest measured latency, and **Evaluate Target Health** removes an unhealthy Region's record from answers.",
        "ko": "**지연 시간 기반 라우팅**은 측정된 지연이 가장 낮은 리전으로 보내고, **대상 상태 평가**는 비정상 리전의 레코드를 응답에서 제외합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A simple record cannot hold two alias targets, and has no health awareness.",
          "ko": "단순 레코드는 별칭 대상 두 개를 둘 수 없고 상태도 모릅니다."
        },
        "C": {
          "en": "Location is not latency, and there is no failover.",
          "ko": "위치는 지연과 다르고 장애 조치도 없습니다."
        },
        "D": {
          "en": "Ignores latency and keeps sending users to a failed Region.",
          "ko": "지연을 무시하고 장애 리전으로도 계속 보냅니다."
        }
      }
    },
    {
      "id": "real2-20",
      "number": 20,
      "domain": "performance",
      "tags": [
        "Amazon Redshift",
        "Data Warehouse",
        "Complex Queries"
      ],
      "question": {
        "en": "A retail company wants to run complex SQL queries with many joins and aggregations over 30 TB of structured sales data from several sources. Business analysts use BI tools and need consistent, fast query performance throughout the day.\nWhich service is MOST appropriate?",
        "ko": "소매 회사는 여러 소스의 정형 판매 데이터 30TB에 대해 조인과 집계가 많은 복잡한 SQL 쿼리를 실행하려 합니다. 비즈니스 분석가는 BI 도구를 쓰며 하루 종일 일관되고 빠른 쿼리 성능이 필요합니다.\n가장 적절한 서비스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon DynamoDB",
          "ko": "Amazon DynamoDB"
        },
        {
          "k": "B",
          "en": "Amazon RDS for MySQL",
          "ko": "Amazon RDS for MySQL"
        },
        {
          "k": "C",
          "en": "Amazon Redshift",
          "ko": "Amazon Redshift"
        },
        {
          "k": "D",
          "en": "Amazon ElastiCache",
          "ko": "Amazon ElastiCache"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Redshift** is a columnar, massively parallel data warehouse designed for complex analytic SQL over terabytes to petabytes, and integrates with BI tools.",
        "ko": "**Redshift**는 컬럼형 대규모 병렬 처리 데이터 웨어하우스로, 테라바이트~페타바이트 데이터에 대한 복잡한 분석 SQL용이며 BI 도구와 연동됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Key-value store without joins.",
          "ko": "조인이 없는 키-값 저장소입니다."
        },
        "B": {
          "en": "An OLTP database that struggles with large analytic joins.",
          "ko": "OLTP DB라 대규모 분석 조인에 약합니다."
        },
        "D": {
          "en": "A cache, not an analytics engine.",
          "ko": "캐시이지 분석 엔진이 아닙니다."
        }
      }
    },
    {
      "id": "real2-21",
      "number": 21,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Amazon RDS",
        "Cross-Region Read Replica",
        "Disaster Recovery"
      ],
      "question": {
        "en": "A company runs Amazon RDS for PostgreSQL in eu-west-1. For disaster recovery, it needs an RPO of a few minutes and an RTO under 1 hour if the Region fails, and the application should reach the DR database through the same DNS name after failover.\nWhich actions should be taken? (Choose two.)",
        "ko": "회사는 eu-west-1에서 Amazon RDS for PostgreSQL을 운영합니다. 재해 복구를 위해 리전 장애 시 RPO는 몇 분, RTO는 1시간 미만이어야 하고, 장애 조치 후에도 애플리케이션은 같은 DNS 이름으로 DR DB에 접속해야 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the backup retention period to 35 days",
          "ko": "백업 보존 기간을 35일로 늘린다"
        },
        {
          "k": "B",
          "en": "Create a cross-Region read replica in another Region and promote it during a disaster",
          "ko": "다른 리전에 리전 간 읽기 전용 복제본을 만들고 재해 시 승격한다"
        },
        {
          "k": "C",
          "en": "Take daily snapshots",
          "ko": "매일 스냅샷을 만든다"
        },
        {
          "k": "D",
          "en": "Enable Multi-AZ",
          "ko": "다중 AZ를 켠다"
        },
        {
          "k": "E",
          "en": "Use a Route 53 private hosted zone CNAME that the team updates (or a failover record) to point to the promoted replica",
          "ko": "팀이 갱신하는(또는 장애 조치 레코드로) 승격된 복제본을 가리키는 Route 53 프라이빗 호스팅 영역 CNAME을 사용한다"
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "A **cross-Region read replica** replicates asynchronously with lag usually in seconds to minutes, and can be **promoted** to a standalone instance. A **Route 53 CNAME** that the app uses can be repointed so the connection name stays the same.",
        "ko": "**리전 간 읽기 전용 복제본**은 보통 몇 초~몇 분 지연으로 비동기 복제되며 독립 인스턴스로 **승격**할 수 있습니다. 앱이 쓰는 **Route 53 CNAME**을 다시 가리키게 하면 연결 이름이 그대로 유지됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Retention length does not reduce RPO or RTO across Regions.",
          "ko": "보존 기간은 리전 간 RPO나 RTO를 줄이지 않습니다."
        },
        "C": {
          "en": "RPO up to 24 hours.",
          "ko": "RPO가 최대 24시간입니다."
        },
        "D": {
          "en": "Protects within one Region only.",
          "ko": "한 리전 안에서만 보호합니다."
        }
      }
    },
    {
      "id": "real2-22",
      "number": 22,
      "domain": "secure",
      "tags": [
        "AWS Direct Connect",
        "Encryption in Transit",
        "Site-to-Site VPN"
      ],
      "question": {
        "en": "A company connects its data center to a VPC with a 10 Gbps AWS Direct Connect dedicated connection. A new regulation requires all traffic between the data center and AWS to be encrypted in transit. The company wants to keep Direct Connect's consistent network performance.\nWhich solution meets these requirements?",
        "ko": "회사는 10Gbps AWS Direct Connect 전용 연결로 데이터 센터와 VPC를 연결합니다. 새 규정은 데이터 센터와 AWS 간 모든 트래픽을 전송 중에 암호화하라고 요구합니다. Direct Connect의 일관된 네트워크 성능은 유지하려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Direct Connect already encrypts traffic by default",
          "ko": "Direct Connect는 기본적으로 트래픽을 암호화한다"
        },
        {
          "k": "B",
          "en": "Enable S3 default encryption",
          "ko": "S3 기본 암호화를 켠다"
        },
        {
          "k": "C",
          "en": "Replace Direct Connect with an internet VPN only",
          "ko": "Direct Connect를 인터넷 VPN으로만 대체한다"
        },
        {
          "k": "D",
          "en": "Enable MACsec on the Direct Connect connection, or run an IPsec Site-to-Site VPN over a Direct Connect public VIF or transit VIF",
          "ko": "Direct Connect 연결에 MACsec을 켜거나, Direct Connect 퍼블릭 VIF나 트랜짓 VIF 위로 IPsec Site-to-Site VPN을 실행한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Direct Connect traffic is **not encrypted by default**. **MACsec** (on supported dedicated connections) or an **IPsec VPN over DX** adds encryption while keeping the private, consistent path.",
        "ko": "Direct Connect 트래픽은 **기본적으로 암호화되지 않습니다**. 지원되는 전용 연결의 **MACsec**이나 **DX 위의 IPsec VPN**을 쓰면 일관된 전용 경로를 유지하면서 암호화를 더할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "False; DX is a private link but not encrypted.",
          "ko": "틀린 말입니다. DX는 전용 회선이지만 암호화되지는 않습니다."
        },
        "B": {
          "en": "Encryption at rest, not in transit.",
          "ko": "저장 데이터 암호화이지 전송 중 암호화가 아닙니다."
        },
        "C": {
          "en": "Loses the consistent performance of Direct Connect.",
          "ko": "Direct Connect의 일관된 성능을 잃습니다."
        }
      }
    },
    {
      "id": "real2-23",
      "number": 23,
      "domain": "performance",
      "tags": [
        "Amazon S3",
        "Request Rate",
        "Prefixes"
      ],
      "question": {
        "en": "An analytics pipeline writes and reads millions of small objects per hour in one S3 bucket. All objects are stored under a single prefix, and the application receives HTTP 503 Slow Down errors during peaks of about 20,000 GET requests per second.\nWhich change will improve throughput?",
        "ko": "분석 파이프라인이 S3 버킷 하나에 시간당 수백만 개의 작은 객체를 쓰고 읽습니다. 모든 객체가 하나의 접두사 아래 있고, 초당 약 20,000건 GET 피크 때 HTTP 503 Slow Down 오류가 납니다.\n처리량을 개선하는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Distribute objects across multiple prefixes so requests are spread out",
          "ko": "요청이 분산되도록 객체를 여러 접두사에 나눠 저장한다"
        },
        {
          "k": "B",
          "en": "Move the objects to S3 Glacier Instant Retrieval",
          "ko": "객체를 S3 Glacier Instant Retrieval로 옮긴다"
        },
        {
          "k": "C",
          "en": "Enable S3 Versioning",
          "ko": "S3 버전 관리를 켠다"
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
        "en": "S3 supports at least **5,500 GET/HEAD** and **3,500 PUT/POST/DELETE** requests per second **per prefix**. Spreading objects over several prefixes multiplies the available request rate.",
        "ko": "S3는 **접두사마다** 초당 최소 **GET/HEAD 5,500건**, **PUT/POST/DELETE 3,500건**을 지원합니다. 객체를 여러 접두사로 나누면 가능한 요청률이 그만큼 늘어납니다."
      },
      "why_wrong": {
        "B": {
          "en": "Adds retrieval cost without raising request limits.",
          "ko": "요청 한도는 그대로이고 검색 비용만 늘어납니다."
        },
        "C": {
          "en": "Versioning does not improve request rates.",
          "ko": "버전 관리는 요청률을 높이지 않습니다."
        },
        "D": {
          "en": "Helps long-distance transfers, not per-prefix request limits.",
          "ko": "먼 거리 전송에 도움이 될 뿐 접두사별 요청 한도와 무관합니다."
        }
      }
    },
    {
      "id": "real2-24",
      "number": 24,
      "domain": "resilient",
      "tags": [
        "AWS Direct Connect",
        "Redundancy",
        "Site-to-Site VPN"
      ],
      "question": {
        "en": "A company relies on a single 1 Gbps AWS Direct Connect connection for critical traffic to its VPCs. Management wants connectivity to continue if the Direct Connect connection fails, at the lowest additional cost; reduced bandwidth during an outage is acceptable.\nWhat should a solutions architect recommend?",
        "ko": "회사는 VPC로 가는 핵심 트래픽을 1Gbps AWS Direct Connect 연결 하나에 의존합니다. 경영진은 Direct Connect가 끊겨도 연결이 유지되기를 원하며, 추가 비용은 최소여야 합니다. 장애 중 대역폭이 줄어드는 것은 허용됩니다.\n솔루션스 아키텍트는 무엇을 권장해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "VPC peering",
          "ko": "VPC 피어링"
        },
        {
          "k": "B",
          "en": "A Site-to-Site VPN connection as a backup path",
          "ko": "백업 경로로 Site-to-Site VPN 연결"
        },
        {
          "k": "C",
          "en": "AWS Global Accelerator",
          "ko": "AWS Global Accelerator"
        },
        {
          "k": "D",
          "en": "A second Direct Connect connection at a different location",
          "ko": "다른 위치에 두 번째 Direct Connect 연결"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **Site-to-Site VPN** over the internet is a low-cost **backup** for Direct Connect. BGP prefers the DX path and fails over to the VPN when DX is down.",
        "ko": "인터넷을 쓰는 **Site-to-Site VPN**은 Direct Connect의 저렴한 **백업**입니다. BGP가 평소엔 DX 경로를 우선하고 DX가 끊기면 VPN으로 넘어갑니다."
      },
      "why_wrong": {
        "A": {
          "en": "Connects VPCs to each other, not to on-premises.",
          "ko": "VPC끼리 연결할 뿐 온프레미스와는 무관합니다."
        },
        "C": {
          "en": "For internet users reaching AWS endpoints, not hybrid connectivity.",
          "ko": "인터넷 사용자의 AWS 접속용이지 하이브리드 연결용이 아닙니다."
        },
        "D": {
          "en": "Gives the best resiliency but costs much more.",
          "ko": "복원력은 가장 좋지만 비용이 훨씬 큽니다."
        }
      }
    },
    {
      "id": "real2-25",
      "number": 25,
      "domain": "cost",
      "tags": [
        "AWS Graviton",
        "Price Performance",
        "Arm"
      ],
      "question": {
        "en": "A company runs a fleet of stateless Java microservices on x86 m5 instances. The services run on the JVM with no native x86 dependencies. The company wants better price performance with minimal effort.\nWhat should a solutions architect recommend?",
        "ko": "회사는 x86 m5 인스턴스에서 상태 비저장 Java 마이크로서비스를 운영합니다. 서비스는 JVM에서 돌고 x86 네이티브 의존성이 없습니다. 최소 노력으로 가격 대비 성능을 높이려 합니다.\n솔루션스 아키텍트는 무엇을 권장해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move to larger m5 instances",
          "ko": "더 큰 m5 인스턴스로 옮긴다"
        },
        {
          "k": "B",
          "en": "Move to AWS Graviton-based m7g instances",
          "ko": "AWS Graviton 기반 m7g 인스턴스로 옮긴다"
        },
        {
          "k": "C",
          "en": "Move to Dedicated Instances",
          "ko": "전용 인스턴스로 옮긴다"
        },
        {
          "k": "D",
          "en": "Move to GPU instances",
          "ko": "GPU 인스턴스로 옮긴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Graviton** (Arm) instances offer up to about 40% better price performance than comparable x86 instances, and JVM workloads usually run on them without code changes.",
        "ko": "**Graviton**(Arm) 인스턴스는 비슷한 x86 인스턴스보다 가격 대비 성능이 최대 약 40% 좋으며, JVM 워크로드는 보통 코드 변경 없이 실행됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "More cost, not better price performance.",
          "ko": "비용만 늘고 가격 대비 성능은 나아지지 않습니다."
        },
        "C": {
          "en": "Higher cost for isolation not required.",
          "ko": "필요 없는 격리에 비용을 더 냅니다."
        },
        "D": {
          "en": "Expensive and unneeded for these services.",
          "ko": "비싸고 이 서비스에는 필요 없습니다."
        }
      }
    },
    {
      "id": "real2-26",
      "number": 26,
      "domain": "secure",
      "tags": [
        "AWS CloudTrail",
        "Organization Trail",
        "Log Integrity"
      ],
      "question": {
        "en": "A company with 30 accounts in AWS Organizations must record all API activity in every account, store it centrally in a log archive account that member accounts cannot modify, and be able to prove that log files were not altered.\nWhich solution meets these requirements?",
        "ko": "AWS Organizations에 30개 계정이 있는 회사는 모든 계정의 API 활동을 기록하고, 멤버 계정이 수정할 수 없는 로그 아카이브 계정에 중앙 보관하며, 로그 파일이 변조되지 않았음을 증명해야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable AWS Config in all accounts",
          "ko": "모든 계정에서 AWS Config를 켠다"
        },
        {
          "k": "B",
          "en": "Enable CloudWatch detailed monitoring in all accounts",
          "ko": "모든 계정에서 CloudWatch 세부 모니터링을 켠다"
        },
        {
          "k": "C",
          "en": "Create an organization trail in the management account that delivers to an S3 bucket in the log archive account, with log file validation enabled",
          "ko": "관리 계정에서 로그 아카이브 계정의 S3 버킷으로 전달하는 조직 추적을 만들고 로그 파일 검증을 켠다"
        },
        {
          "k": "D",
          "en": "Create a trail in each account that writes to a bucket in the same account",
          "ko": "계정마다 같은 계정 버킷에 쓰는 추적을 만든다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **organization trail** applies to all member accounts automatically and members cannot disable it. **Log file validation** produces signed digest files that prove integrity.",
        "ko": "**조직 추적**은 모든 멤버 계정에 자동 적용되고 멤버가 끌 수 없습니다. **로그 파일 검증**은 서명된 다이제스트 파일을 만들어 무결성을 증명합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Records configuration changes, not all API activity.",
          "ko": "구성 변경만 기록하고 모든 API 활동은 아닙니다."
        },
        "B": {
          "en": "Metrics, not API activity.",
          "ko": "지표일 뿐 API 활동 기록이 아닙니다."
        },
        "D": {
          "en": "Member account admins could modify or delete their own trails and logs.",
          "ko": "멤버 계정 관리자가 자기 추적과 로그를 수정하거나 지울 수 있습니다."
        }
      }
    },
    {
      "id": "real2-27",
      "number": 27,
      "domain": "secure",
      "tags": [
        "IAM Access Analyzer",
        "External Access",
        "Resource Policy"
      ],
      "question": {
        "en": "A company wants to identify any S3 buckets, KMS keys, IAM roles or Lambda functions in its organization whose resource policies grant access to principals outside the organization, and to be alerted when a new such grant appears.\nWhich service meets this requirement?",
        "ko": "회사는 조직 내 S3 버킷, KMS 키, IAM 역할, Lambda 함수 중 리소스 정책이 조직 밖 보안 주체에 접근을 허용하는 것을 찾고, 그런 허용이 새로 생기면 알림을 받으려 합니다.\n이 요구 사항을 충족하는 서비스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Trusted Advisor",
          "ko": "AWS Trusted Advisor"
        },
        {
          "k": "B",
          "en": "Amazon Macie",
          "ko": "Amazon Macie"
        },
        {
          "k": "C",
          "en": "AWS CloudTrail Insights",
          "ko": "AWS CloudTrail Insights"
        },
        {
          "k": "D",
          "en": "IAM Access Analyzer with the organization as the zone of trust",
          "ko": "조직을 신뢰 영역으로 둔 IAM Access Analyzer"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**IAM Access Analyzer** uses automated reasoning on resource policies to find resources shared outside the **zone of trust** (account or organization) and generates findings for new ones.",
        "ko": "**IAM Access Analyzer**는 리소스 정책을 자동 추론으로 분석해 **신뢰 영역**(계정이나 조직) 밖으로 공유된 리소스를 찾고, 새로 생기면 탐지 결과를 만듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Limited checks, not policy analysis across these resource types.",
          "ko": "점검 범위가 제한적이고 이런 리소스의 정책을 분석하지 않습니다."
        },
        "B": {
          "en": "Finds sensitive data, not external access across resource types.",
          "ko": "민감 데이터를 찾을 뿐 여러 리소스의 외부 접근은 보지 않습니다."
        },
        "C": {
          "en": "Detects unusual API call volumes, not policy grants.",
          "ko": "비정상적인 API 호출량을 탐지할 뿐 정책 허용과 무관합니다."
        }
      }
    },
    {
      "id": "real2-28",
      "number": 28,
      "domain": "cost",
      "tags": [
        "S3 Glacier Instant Retrieval",
        "Quarterly Access"
      ],
      "question": {
        "en": "A company keeps 2 PB of medical scans that are accessed about once per quarter for audits. When requested, a scan must be returned in milliseconds. The company wants the lowest storage cost that meets this need.\nWhich storage class should be used?",
        "ko": "회사는 감사를 위해 분기에 한 번쯤 접근하는 의료 스캔 2PB를 보관합니다. 요청이 오면 스캔을 밀리초 안에 반환해야 합니다. 이를 만족하는 가장 낮은 스토리지 비용을 원합니다.\n어떤 스토리지 클래스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Standard-IA",
          "ko": "S3 Standard-IA"
        },
        {
          "k": "B",
          "en": "S3 Glacier Flexible Retrieval",
          "ko": "S3 Glacier Flexible Retrieval"
        },
        {
          "k": "C",
          "en": "S3 Glacier Instant Retrieval",
          "ko": "S3 Glacier Instant Retrieval"
        },
        {
          "k": "D",
          "en": "S3 Glacier Deep Archive",
          "ko": "S3 Glacier Deep Archive"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Glacier Instant Retrieval** is designed for data accessed about once a quarter with **millisecond retrieval**, and costs less to store than Standard-IA.",
        "ko": "**Glacier Instant Retrieval**은 분기에 한 번쯤 접근하면서 **밀리초 검색**이 필요한 데이터용이며, 저장 비용이 Standard-IA보다 쌉니다."
      },
      "why_wrong": {
        "A": {
          "en": "Millisecond access but higher storage cost than Instant Retrieval.",
          "ko": "밀리초 접근은 되지만 Instant Retrieval보다 저장 비용이 높습니다."
        },
        "B": {
          "en": "Retrieval takes minutes to hours.",
          "ko": "검색에 몇 분~몇 시간이 걸립니다."
        },
        "D": {
          "en": "Retrieval takes up to 12–48 hours.",
          "ko": "검색에 최대 12~48시간이 걸립니다."
        }
      }
    },
    {
      "id": "real2-29",
      "number": 29,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Global Application",
        "Low-Latency Reads",
        "Multi-Region"
      ],
      "question": {
        "en": "A social media application has users in North America, Europe and Asia. Profile pages are read far more often than they are updated, and users must see low latency both for page assets and for profile data reads in every geography.\nWhich actions will improve performance? (Choose two.)",
        "ko": "소셜 미디어 애플리케이션은 북미, 유럽, 아시아에 사용자가 있습니다. 프로필 페이지는 수정보다 조회가 훨씬 많고, 모든 지역에서 페이지 자산과 프로필 데이터 읽기 모두 지연이 낮아야 합니다.\n성능을 개선하는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a single Region with larger EC2 instances",
          "ko": "더 큰 EC2 인스턴스로 단일 리전을 쓴다"
        },
        {
          "k": "B",
          "en": "Serve static assets through Amazon CloudFront",
          "ko": "정적 자산을 Amazon CloudFront로 제공한다"
        },
        {
          "k": "C",
          "en": "Increase the size of the database in the primary Region",
          "ko": "기본 리전의 DB 크기를 키운다"
        },
        {
          "k": "D",
          "en": "Enable S3 Versioning on the asset bucket",
          "ko": "자산 버킷에 S3 버전 관리를 켠다"
        },
        {
          "k": "E",
          "en": "Store profile data in DynamoDB global tables with replicas in each geography",
          "ko": "지역마다 복제본을 둔 DynamoDB 글로벌 테이블에 프로필 데이터를 저장한다"
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "**CloudFront** brings static content to edge locations near users, and **global tables** put a local read/write replica of the data in each Region.",
        "ko": "**CloudFront**는 정적 콘텐츠를 사용자 근처 엣지로 가져오고, **글로벌 테이블**은 리전마다 로컬 읽기·쓰기 복제본을 둡니다."
      },
      "why_wrong": {
        "A": {
          "en": "Users far from the Region still see high latency.",
          "ko": "리전에서 먼 사용자는 여전히 지연이 큽니다."
        },
        "C": {
          "en": "Network distance remains the bottleneck.",
          "ko": "네트워크 거리 병목은 그대로입니다."
        },
        "D": {
          "en": "Unrelated to latency.",
          "ko": "지연과 무관합니다."
        }
      }
    },
    {
      "id": "real2-30",
      "number": 30,
      "domain": "cost",
      "tags": [
        "Amazon EBS",
        "Unattached Volumes",
        "Snapshots"
      ],
      "question": {
        "en": "A cost review shows hundreds of EBS volumes in the available (unattached) state and thousands of old manual snapshots that no one uses, many left over from terminated instances.\nWhich actions will reduce costs with the LEAST ongoing effort?",
        "ko": "비용 검토에서 available(연결 안 됨) 상태의 EBS 볼륨 수백 개와 아무도 쓰지 않는 오래된 수동 스냅샷 수천 개가 발견되었습니다. 대부분 종료된 인스턴스에서 남은 것입니다.\n지속적인 노력을 가장 적게 들이며 비용을 줄이는 작업은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Copy all snapshots to another Region",
          "ko": "모든 스냅샷을 다른 리전에 복사한다"
        },
        {
          "k": "B",
          "en": "Snapshot and delete unneeded volumes, set DeleteOnTermination for new instances, and manage snapshot retention with Amazon Data Lifecycle Manager",
          "ko": "필요 없는 볼륨은 스냅샷 후 삭제하고, 새 인스턴스에 DeleteOnTermination을 설정하며, Amazon Data Lifecycle Manager로 스냅샷 보존을 관리한다"
        },
        {
          "k": "C",
          "en": "Move the volumes to sc1",
          "ko": "볼륨을 sc1로 옮긴다"
        },
        {
          "k": "D",
          "en": "Encrypt all volumes",
          "ko": "모든 볼륨을 암호화한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Unattached volumes still incur charges. Deleting them, enabling **DeleteOnTermination**, and using **Data Lifecycle Manager** retention rules stops the waste from returning.",
        "ko": "연결되지 않은 볼륨도 요금이 나옵니다. 이를 삭제하고, **DeleteOnTermination**을 켜고, **Data Lifecycle Manager** 보존 규칙을 쓰면 낭비가 다시 생기지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Doubles snapshot costs.",
          "ko": "스냅샷 비용이 두 배가 됩니다."
        },
        "C": {
          "en": "Still pays for unused storage.",
          "ko": "쓰지 않는 스토리지 비용을 계속 냅니다."
        },
        "D": {
          "en": "No cost reduction.",
          "ko": "비용이 줄지 않습니다."
        }
      }
    },
    {
      "id": "real2-31",
      "number": 31,
      "domain": "resilient",
      "tags": [
        "Disaster Recovery",
        "Backup and Restore",
        "Lowest Cost"
      ],
      "question": {
        "en": "An internal reporting system can be unavailable for up to 24 hours and can lose up to 24 hours of data after a Regional disaster. Management wants the cheapest possible DR approach.\nWhich strategy should be used?",
        "ko": "내부 리포팅 시스템은 리전 재해 후 최대 24시간 중단되고 최대 24시간 데이터를 잃어도 됩니다. 경영진은 가능한 가장 저렴한 DR 방식을 원합니다.\n어떤 전략을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Pilot light",
          "ko": "파일럿 라이트"
        },
        {
          "k": "B",
          "en": "Backup and restore with daily backups copied to another Region",
          "ko": "매일 백업을 다른 리전에 복사하는 백업 및 복원"
        },
        {
          "k": "C",
          "en": "Multi-site active-active",
          "ko": "다중 사이트 액티브-액티브"
        },
        {
          "k": "D",
          "en": "Warm standby",
          "ko": "웜 스탠바이"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "With an RTO and RPO of 24 hours, **backup and restore** is enough and costs only backup storage in the second Region.",
        "ko": "RTO와 RPO가 24시간이면 **백업 및 복원**으로 충분하며, 두 번째 리전의 백업 스토리지 비용만 듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Keeps core components running; unnecessary for a 24-hour RTO.",
          "ko": "핵심 구성 요소를 계속 실행해 24시간 RTO에는 불필요합니다."
        },
        "C": {
          "en": "The most expensive approach.",
          "ko": "가장 비싼 방식입니다."
        },
        "D": {
          "en": "Runs infrastructure continuously; more than needed.",
          "ko": "인프라를 상시 실행해 필요 이상입니다."
        }
      }
    },
    {
      "id": "real2-32",
      "number": 32,
      "domain": "performance",
      "tags": [
        "Instance Store",
        "Temporary Data",
        "High IOPS"
      ],
      "question": {
        "en": "A video processing job on EC2 writes large temporary files to scratch space, needing millions of random IOPS at very low latency. The data can be lost if the instance stops because the source files remain in S3.\nWhich storage option gives the BEST performance?",
        "ko": "EC2의 동영상 처리 작업은 임시 작업 공간에 큰 임시 파일을 쓰며, 매우 낮은 지연의 수백만 랜덤 IOPS가 필요합니다. 원본 파일은 S3에 남아 있으므로 인스턴스가 중지되면 데이터가 사라져도 됩니다.\n가장 성능이 좋은 스토리지 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "EBS gp3 volume",
          "ko": "EBS gp3 볼륨"
        },
        {
          "k": "B",
          "en": "Amazon EFS",
          "ko": "Amazon EFS"
        },
        {
          "k": "C",
          "en": "EBS st1 volume",
          "ko": "EBS st1 볼륨"
        },
        {
          "k": "D",
          "en": "NVMe instance store on a storage optimized instance",
          "ko": "스토리지 최적화 인스턴스의 NVMe 인스턴스 스토어"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**NVMe instance store** is physically attached to the host and offers millions of IOPS with very low latency. It is ephemeral, which is acceptable for scratch data.",
        "ko": "**NVMe 인스턴스 스토어**는 호스트에 물리적으로 붙어 있어 매우 낮은 지연으로 수백만 IOPS를 냅니다. 임시 스토리지지만 작업 공간 데이터에는 문제가 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Max 16,000 IOPS per volume.",
          "ko": "볼륨당 최대 16,000 IOPS입니다."
        },
        "B": {
          "en": "Network file system with higher latency.",
          "ko": "지연이 더 큰 네트워크 파일 시스템입니다."
        },
        "C": {
          "en": "HDD for sequential throughput, poor random IOPS.",
          "ko": "순차 처리량용 HDD라 랜덤 IOPS가 낮습니다."
        }
      }
    },
    {
      "id": "real2-33",
      "number": 33,
      "domain": "resilient",
      "tags": [
        "Amazon MQ",
        "Message Broker",
        "Lift and Shift"
      ],
      "question": {
        "en": "A company is migrating an on-premises application that uses Apache ActiveMQ with JMS and AMQP. The team wants a managed broker with high availability and does not want to rewrite the messaging code.\nWhich service should be used?",
        "ko": "회사는 JMS와 AMQP로 Apache ActiveMQ를 쓰는 온프레미스 애플리케이션을 마이그레이션합니다. 메시징 코드를 다시 쓰지 않고 고가용성 관리형 브로커를 원합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon SNS",
          "ko": "Amazon SNS"
        },
        {
          "k": "B",
          "en": "Amazon SQS",
          "ko": "Amazon SQS"
        },
        {
          "k": "C",
          "en": "Amazon Kinesis Data Streams",
          "ko": "Amazon Kinesis Data Streams"
        },
        {
          "k": "D",
          "en": "Amazon MQ with an active/standby broker deployment across two AZs",
          "ko": "두 AZ에 걸친 액티브/스탠바이 브로커 배포의 Amazon MQ"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Amazon MQ** is a managed ActiveMQ/RabbitMQ service that supports standard protocols such as JMS and AMQP, and an **active/standby** deployment fails over across AZs.",
        "ko": "**Amazon MQ**는 JMS, AMQP 같은 표준 프로토콜을 지원하는 관리형 ActiveMQ/RabbitMQ 서비스이며, **액티브/스탠바이** 배포는 AZ 간 장애 조치를 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Pub/sub service with its own API, not JMS.",
          "ko": "자체 API의 발행/구독 서비스이지 JMS가 아닙니다."
        },
        "B": {
          "en": "Uses its own API; code changes required.",
          "ko": "자체 API를 쓰므로 코드 변경이 필요합니다."
        },
        "C": {
          "en": "Streaming service with a different API.",
          "ko": "API가 다른 스트리밍 서비스입니다."
        }
      }
    },
    {
      "id": "real2-34",
      "number": 34,
      "domain": "secure",
      "tags": [
        "Amazon API Gateway",
        "Private API",
        "Interface VPC Endpoint"
      ],
      "question": {
        "en": "An internal HR API built with Amazon API Gateway must be reachable only from applications in the company's VPCs and from on-premises over AWS Direct Connect. It must not be reachable from the internet.\nWhich solution meets these requirements?",
        "ko": "Amazon API Gateway로 만든 내부 인사 API는 회사 VPC의 애플리케이션과 AWS Direct Connect로 연결된 온프레미스에서만 접근할 수 있어야 하며, 인터넷에서는 접근할 수 없어야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A private REST API accessed through an interface VPC endpoint for execute-api, with a resource policy that allows only that endpoint",
          "ko": "execute-api용 인터페이스 VPC 엔드포인트로 접근하고, 해당 엔드포인트만 허용하는 리소스 정책을 둔 프라이빗 REST API"
        },
        {
          "k": "B",
          "en": "A regional API with Amazon Cognito authorization",
          "ko": "Amazon Cognito 권한 부여를 쓰는 리전 API"
        },
        {
          "k": "C",
          "en": "A regional API with an API key",
          "ko": "API 키를 쓰는 리전 API"
        },
        {
          "k": "D",
          "en": "An edge-optimized API with AWS WAF geo-blocking",
          "ko": "AWS WAF 지역 차단을 건 엣지 최적화 API"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **private API** is reachable only through an **interface VPC endpoint**, and on-premises clients reach that endpoint over Direct Connect. The **resource policy** restricts access to the endpoint.",
        "ko": "**프라이빗 API**는 **인터페이스 VPC 엔드포인트**로만 접근할 수 있고, 온프레미스는 Direct Connect로 그 엔드포인트에 닿습니다. **리소스 정책**으로 해당 엔드포인트만 허용합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Authenticated, but still reachable from the internet.",
          "ko": "인증은 되지만 인터넷에서 접근할 수 있습니다."
        },
        "C": {
          "en": "Still publicly reachable; API keys are not a security control.",
          "ko": "여전히 퍼블릭으로 접근 가능하고 API 키는 보안 수단이 아닙니다."
        },
        "D": {
          "en": "Still internet-facing.",
          "ko": "여전히 인터넷에 노출됩니다."
        }
      }
    },
    {
      "id": "real2-35",
      "number": 35,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Amazon S3",
        "Data Protection",
        "Accidental Deletion"
      ],
      "question": {
        "en": "A legal team stores contracts in an S3 bucket. They are worried that an administrator might accidentally delete or overwrite important contracts, and they want to be able to recover any previous version and add a second factor before versions can be permanently deleted.\nWhich actions should be taken? (Choose two.)",
        "ko": "법무팀은 계약서를 S3 버킷에 저장합니다. 관리자가 실수로 중요한 계약서를 지우거나 덮어쓸까 걱정하며, 이전 버전을 복구할 수 있고 버전을 영구 삭제하기 전에 2단계 인증을 추가하려 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration을 켠다"
        },
        {
          "k": "B",
          "en": "Enable MFA Delete on the bucket",
          "ko": "버킷에 MFA Delete를 켠다"
        },
        {
          "k": "C",
          "en": "Enable S3 Versioning",
          "ko": "S3 버전 관리를 켠다"
        },
        {
          "k": "D",
          "en": "Enable server access logging",
          "ko": "서버 액세스 로깅을 켠다"
        },
        {
          "k": "E",
          "en": "Move the bucket to S3 One Zone-IA",
          "ko": "버킷을 S3 One Zone-IA로 옮긴다"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": {
        "en": "**Versioning** keeps previous versions so overwrites and deletes can be undone. **MFA Delete** requires MFA to permanently delete a version or change the versioning state.",
        "ko": "**버전 관리**는 이전 버전을 보관해 덮어쓰기와 삭제를 되돌릴 수 있게 합니다. **MFA Delete**는 버전 영구 삭제나 버전 관리 상태 변경에 MFA를 요구합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Speeds up uploads only.",
          "ko": "업로드 속도만 높입니다."
        },
        "D": {
          "en": "Records requests; does not prevent or recover deletions.",
          "ko": "요청을 기록할 뿐 삭제를 막거나 복구하지 않습니다."
        },
        "E": {
          "en": "Lower durability against AZ loss; no protection from deletion.",
          "ko": "AZ 손실에 약해지고 삭제 보호도 없습니다."
        }
      }
    },
    {
      "id": "real2-36",
      "number": 36,
      "domain": "cost",
      "tags": [
        "Amazon CloudWatch Logs",
        "Log Retention",
        "Amazon S3"
      ],
      "question": {
        "en": "CloudWatch Logs costs keep growing because all log groups are set to Never expire. Logs older than 30 days are rarely queried but must be retained for 1 year for compliance.\nWhich solution is MOST cost-effective?",
        "ko": "모든 로그 그룹이 Never expire로 설정되어 CloudWatch Logs 비용이 계속 늘고 있습니다. 30일이 지난 로그는 거의 조회하지 않지만 규정상 1년간 보관해야 합니다.\n가장 비용 효율적인 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Keep the logs in CloudWatch Logs and set retention to 1 year",
          "ko": "로그를 CloudWatch Logs에 두고 보존 기간을 1년으로 설정한다"
        },
        {
          "k": "B",
          "en": "Set log group retention to 30 days and send logs to S3 (via subscription to Firehose or export tasks) with a lifecycle rule to Glacier and expiry after 1 year",
          "ko": "로그 그룹 보존을 30일로 설정하고, 구독 필터→Firehose나 내보내기 작업으로 S3에 보내 Glacier 전환과 1년 후 만료 수명 주기 규칙을 적용한다"
        },
        {
          "k": "C",
          "en": "Increase the CloudWatch Logs ingestion rate",
          "ko": "CloudWatch Logs 수집 속도를 높인다"
        },
        {
          "k": "D",
          "en": "Delete all logs older than 30 days",
          "ko": "30일이 지난 로그를 모두 삭제한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Keeping only recent logs in CloudWatch and moving the rest to **S3 with lifecycle rules** is far cheaper for long-term retention than CloudWatch Logs storage.",
        "ko": "최근 로그만 CloudWatch에 두고 나머지를 **수명 주기 규칙이 있는 S3**로 옮기면, 장기 보관 비용이 CloudWatch Logs보다 훨씬 쌉니다."
      },
      "why_wrong": {
        "A": {
          "en": "CloudWatch Logs storage is more expensive than S3 archive tiers.",
          "ko": "CloudWatch Logs 저장 비용이 S3 아카이브 계층보다 비쌉니다."
        },
        "C": {
          "en": "Not a cost-saving setting.",
          "ko": "비용 절감 설정이 아닙니다."
        },
        "D": {
          "en": "Breaks the 1-year retention requirement.",
          "ko": "1년 보관 요구를 어깁니다."
        }
      }
    },
    {
      "id": "real2-37",
      "number": 37,
      "domain": "performance",
      "tags": [
        "CloudFront Functions",
        "Edge Computing",
        "Header Manipulation"
      ],
      "question": {
        "en": "A website served through CloudFront must add security headers to every response and rewrite URLs for A/B testing. These lightweight operations must run with sub-millisecond latency at very high request rates.\nWhich solution is MOST suitable?",
        "ko": "CloudFront로 제공되는 웹사이트는 모든 응답에 보안 헤더를 추가하고 A/B 테스트용으로 URL을 재작성해야 합니다. 이 가벼운 작업은 매우 높은 요청률에서 밀리초 미만 지연으로 실행되어야 합니다.\n가장 적합한 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "CloudFront Functions on viewer request and viewer response events",
          "ko": "뷰어 요청·뷰어 응답 이벤트의 CloudFront Functions"
        },
        {
          "k": "B",
          "en": "A Lambda function behind API Gateway",
          "ko": "API Gateway 뒤의 Lambda 함수"
        },
        {
          "k": "C",
          "en": "Lambda@Edge on origin request events",
          "ko": "원본 요청 이벤트의 Lambda@Edge"
        },
        {
          "k": "D",
          "en": "Logic in the origin web servers",
          "ko": "원본 웹 서버의 로직"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**CloudFront Functions** run lightweight JavaScript at all edge locations with sub-millisecond startup and massive scale, ideal for header changes and URL rewrites.",
        "ko": "**CloudFront Functions**는 모든 엣지 로케이션에서 가벼운 JavaScript를 밀리초 미만 시작 시간과 대규모로 실행하며, 헤더 변경과 URL 재작성에 적합합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Adds a round trip outside the CDN.",
          "ko": "CDN 밖으로 왕복이 추가됩니다."
        },
        "C": {
          "en": "Lambda@Edge is heavier and slower to start; origin events miss cached responses.",
          "ko": "Lambda@Edge는 더 무겁고 시작이 느리며, 원본 이벤트는 캐시된 응답에는 실행되지 않습니다."
        },
        "D": {
          "en": "Runs far from users and bypasses edge caching benefits.",
          "ko": "사용자와 먼 곳에서 실행되고 엣지 캐싱 이점을 못 살립니다."
        }
      }
    },
    {
      "id": "real2-38",
      "number": 38,
      "domain": "secure",
      "tags": [
        "AWS Network Firewall",
        "Egress Filtering",
        "Domain Allow List"
      ],
      "question": {
        "en": "Instances in private subnets must be allowed to reach only a short list of approved internet domains (for example, a package repository and a partner API) through the NAT gateway. All other outbound internet traffic must be blocked and logged.\nWhich solution meets these requirements?",
        "ko": "프라이빗 서브넷의 인스턴스는 NAT 게이트웨이를 통해 승인된 몇 개의 인터넷 도메인(예: 패키지 저장소, 파트너 API)에만 접근해야 합니다. 그 밖의 아웃바운드 인터넷 트래픽은 모두 차단하고 기록해야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Security group outbound rules with domain names",
          "ko": "도메인 이름을 쓰는 보안 그룹 아웃바운드 규칙"
        },
        {
          "k": "B",
          "en": "AWS WAF on the NAT gateway",
          "ko": "NAT 게이트웨이에 AWS WAF"
        },
        {
          "k": "C",
          "en": "Deploy AWS Network Firewall in a firewall subnet with a stateful domain allow-list rule group, and route traffic through it",
          "ko": "방화벽 서브넷에 상태 저장 도메인 허용 목록 규칙 그룹을 둔 AWS Network Firewall을 배포하고 트래픽을 그쪽으로 라우팅한다"
        },
        {
          "k": "D",
          "en": "Network ACLs that allow the domains",
          "ko": "도메인을 허용하는 네트워크 ACL"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Network Firewall** supports stateful **domain list** rules (using SNI/Host headers) to allow or deny outbound traffic, and logs to S3, CloudWatch Logs or Firehose.",
        "ko": "**Network Firewall**은 상태 저장 **도메인 목록** 규칙(SNI/Host 헤더 기반)으로 아웃바운드 트래픽을 허용·거부하고, S3, CloudWatch Logs, Firehose로 기록합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Security groups accept only IPs, prefix lists or groups, not domain names.",
          "ko": "보안 그룹은 IP, 접두사 목록, 보안 그룹만 받고 도메인 이름은 안 됩니다."
        },
        "B": {
          "en": "WAF cannot be attached to a NAT gateway.",
          "ko": "WAF는 NAT 게이트웨이에 연결할 수 없습니다."
        },
        "D": {
          "en": "NACLs work with IP ranges only.",
          "ko": "NACL은 IP 범위만 다룹니다."
        }
      }
    },
    {
      "id": "real2-39",
      "number": 39,
      "domain": "resilient",
      "tags": [
        "Amazon FSx for Windows File Server",
        "Multi-AZ",
        "SMB"
      ],
      "question": {
        "en": "A company is moving a Windows-based line-of-business application to AWS. The application stores files on an SMB share integrated with Active Directory. The file share must remain available if an Availability Zone fails.\nWhich solution meets these requirements?",
        "ko": "회사는 Windows 기반 업무 애플리케이션을 AWS로 옮기고 있습니다. 애플리케이션은 Active Directory와 통합된 SMB 공유에 파일을 저장합니다. 가용 영역이 장애 나도 파일 공유는 사용 가능해야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon FSx for Windows File Server with a Multi-AZ deployment",
          "ko": "다중 AZ 배포의 Amazon FSx for Windows File Server"
        },
        {
          "k": "B",
          "en": "A Windows EC2 file server with an EBS volume",
          "ko": "EBS 볼륨을 단 Windows EC2 파일 서버"
        },
        {
          "k": "C",
          "en": "Amazon EFS with mount targets in two AZs",
          "ko": "두 AZ에 탑재 대상을 둔 Amazon EFS"
        },
        {
          "k": "D",
          "en": "Amazon S3 mounted as a network drive",
          "ko": "네트워크 드라이브로 마운트한 Amazon S3"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**FSx for Windows File Server** provides native SMB with AD integration, and **Multi-AZ** keeps a standby file server in another AZ with automatic failover.",
        "ko": "**FSx for Windows File Server**는 AD와 통합된 기본 SMB를 제공하고, **다중 AZ**는 다른 AZ에 대기 파일 서버를 두어 자동으로 장애 조치합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Single instance in one AZ.",
          "ko": "한 AZ의 단일 인스턴스입니다."
        },
        "C": {
          "en": "EFS is NFS for Linux and does not support SMB.",
          "ko": "EFS는 Linux용 NFS이며 SMB를 지원하지 않습니다."
        },
        "D": {
          "en": "S3 is object storage, not a native SMB share.",
          "ko": "S3는 객체 스토리지이지 기본 SMB 공유가 아닙니다."
        }
      }
    },
    {
      "id": "real2-40",
      "number": 40,
      "domain": "resilient",
      "tags": [
        "Amazon Aurora",
        "Aurora Replicas",
        "Automatic Failover"
      ],
      "question": {
        "en": "An Amazon Aurora MySQL cluster has a single writer instance and no replicas. If the writer fails, Aurora must recreate it, which takes up to 10 minutes. The company wants failover in under a minute.\nWhat should a solutions architect do?",
        "ko": "Amazon Aurora MySQL 클러스터에 라이터 인스턴스만 있고 복제본이 없습니다. 라이터가 장애 나면 Aurora가 다시 만들어야 해서 최대 10분이 걸립니다. 회사는 1분 안에 장애 조치되길 원합니다.\n솔루션스 아키텍트는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add an Aurora Replica in a different Availability Zone",
          "ko": "다른 가용 영역에 Aurora 복제본을 추가한다"
        },
        {
          "k": "B",
          "en": "Create a cross-Region read replica",
          "ko": "리전 간 읽기 전용 복제본을 만든다"
        },
        {
          "k": "C",
          "en": "Increase the writer instance size",
          "ko": "라이터 인스턴스 크기를 키운다"
        },
        {
          "k": "D",
          "en": "Enable backtracking",
          "ko": "역추적(backtracking)을 켠다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "With an **Aurora Replica**, Aurora automatically promotes it to writer on failure, typically in under a minute. Placing it in **another AZ** also protects against AZ loss.",
        "ko": "**Aurora 복제본**이 있으면 장애 시 Aurora가 자동으로 라이터로 승격하며 보통 1분 안에 끝납니다. **다른 AZ**에 두면 AZ 손실도 대비됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Cross-Region promotion is manual and slower.",
          "ko": "리전 간 승격은 수동이고 더 느립니다."
        },
        "C": {
          "en": "A bigger instance can still fail.",
          "ko": "큰 인스턴스도 장애가 날 수 있습니다."
        },
        "D": {
          "en": "Rewinds data after mistakes; it does not provide failover.",
          "ko": "실수 후 데이터를 되감을 뿐 장애 조치가 아닙니다."
        }
      }
    },
    {
      "id": "real2-41",
      "number": 41,
      "domain": "secure",
      "tags": [
        "Amazon Inspector",
        "Vulnerability Scanning",
        "Amazon ECR"
      ],
      "question": {
        "en": "A company wants to continuously scan its EC2 instances and container images in Amazon ECR for software vulnerabilities (CVEs) and unintended network exposure, and to rescan automatically when new CVEs are published.\nWhich service meets this requirement?",
        "ko": "회사는 EC2 인스턴스와 Amazon ECR 컨테이너 이미지를 소프트웨어 취약점(CVE)과 의도치 않은 네트워크 노출에 대해 지속적으로 스캔하고, 새 CVE가 공개되면 자동으로 다시 스캔하려 합니다.\n이 요구 사항을 충족하는 서비스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Macie",
          "ko": "Amazon Macie"
        },
        {
          "k": "B",
          "en": "AWS Shield",
          "ko": "AWS Shield"
        },
        {
          "k": "C",
          "en": "Amazon GuardDuty",
          "ko": "Amazon GuardDuty"
        },
        {
          "k": "D",
          "en": "Amazon Inspector",
          "ko": "Amazon Inspector"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Amazon Inspector** continuously scans EC2, ECR images and Lambda functions for CVEs and network reachability, and rescans when new vulnerabilities are published.",
        "ko": "**Amazon Inspector**는 EC2, ECR 이미지, Lambda 함수를 CVE와 네트워크 도달 가능성에 대해 지속적으로 스캔하고, 새 취약점이 공개되면 다시 스캔합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Sensitive data discovery in S3.",
          "ko": "S3 민감 데이터 검색 서비스입니다."
        },
        "B": {
          "en": "DDoS protection.",
          "ko": "DDoS 보호 서비스입니다."
        },
        "C": {
          "en": "Detects active threats from logs, not software vulnerabilities.",
          "ko": "로그에서 진행 중인 위협을 탐지할 뿐 소프트웨어 취약점은 보지 않습니다."
        }
      }
    },
    {
      "id": "real2-42",
      "number": 42,
      "domain": "performance",
      "tags": [
        "Amazon Data Firehose",
        "Near Real-Time",
        "Data Lake"
      ],
      "question": {
        "en": "A company wants to deliver application logs to an S3 data lake in near real time, convert them to Parquet on the way, and avoid managing any servers or consumer applications. A delay of a minute or two is acceptable.\nWhich service should be used?",
        "ko": "회사는 애플리케이션 로그를 거의 실시간으로 S3 데이터 레이크에 보내고, 도중에 Parquet로 변환하며, 서버나 소비자 애플리케이션을 관리하지 않으려 합니다. 1~2분 지연은 허용됩니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon SQS with a Lambda function writing each message to S3",
          "ko": "각 메시지를 S3에 쓰는 Lambda가 있는 Amazon SQS"
        },
        {
          "k": "B",
          "en": "AWS Glue crawlers running every minute",
          "ko": "1분마다 실행되는 AWS Glue 크롤러"
        },
        {
          "k": "C",
          "en": "Amazon Data Firehose with record format conversion to Parquet",
          "ko": "Parquet로 레코드 형식을 변환하는 Amazon Data Firehose"
        },
        {
          "k": "D",
          "en": "Amazon Kinesis Data Streams with a custom consumer on EC2",
          "ko": "EC2의 사용자 지정 소비자가 있는 Amazon Kinesis Data Streams"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Data Firehose** is fully managed: it buffers, optionally transforms, **converts to Parquet/ORC** using a Glue schema, and delivers to S3 within seconds to minutes.",
        "ko": "**Data Firehose**는 완전 관리형으로, 버퍼링하고 필요하면 변환하며 Glue 스키마로 **Parquet/ORC로 변환**해 몇 초~몇 분 안에 S3에 전달합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Writes many tiny objects and needs custom conversion code.",
          "ko": "작은 객체가 많이 생기고 변환 코드를 직접 짜야 합니다."
        },
        "B": {
          "en": "Crawlers catalog data; they do not ingest it.",
          "ko": "크롤러는 데이터를 카탈로그화할 뿐 수집하지 않습니다."
        },
        "D": {
          "en": "Requires building and running consumers.",
          "ko": "소비자를 직접 만들고 운영해야 합니다."
        }
      }
    },
    {
      "id": "real2-43",
      "number": 43,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Amazon SQS",
        "EC2 Auto Scaling",
        "Queue-Based Scaling"
      ],
      "question": {
        "en": "A video transcoding application runs on EC2 instances that poll an SQS queue. During business hours the queue backlog grows to thousands of messages, while at night instances sit idle. The company wants processing to keep up with demand and scale in when the queue is empty.\nWhich actions should be taken? (Choose two.)",
        "ko": "동영상 트랜스코딩 애플리케이션이 SQS 대기열을 폴링하는 EC2 인스턴스에서 실행됩니다. 업무 시간에는 대기열 적체가 수천 개로 늘고, 밤에는 인스턴스가 놉니다. 처리가 수요를 따라가고 대기열이 비면 축소되길 원합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Place the instances in an Auto Scaling group",
          "ko": "인스턴스를 Auto Scaling 그룹에 넣는다"
        },
        {
          "k": "B",
          "en": "Scale on the ALB request count",
          "ko": "ALB 요청 수로 조정한다"
        },
        {
          "k": "C",
          "en": "Scale on a custom backlog-per-instance metric (ApproximateNumberOfMessagesVisible divided by running instances) with target tracking",
          "ko": "인스턴스당 적체량(ApproximateNumberOfMessagesVisible ÷ 실행 중 인스턴스 수) 사용자 지정 지표로 목표 추적 조정을 한다"
        },
        {
          "k": "D",
          "en": "Use an SNS topic instead of SQS",
          "ko": "SQS 대신 SNS 주제를 쓴다"
        },
        {
          "k": "E",
          "en": "Increase the queue's message retention period",
          "ko": "대기열 메시지 보존 기간을 늘린다"
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "An **Auto Scaling group** can add and remove workers. Scaling on **backlog per instance** keeps queue latency steady as message volume changes, which is the AWS-recommended pattern for queue workers.",
        "ko": "**Auto Scaling 그룹**으로 워커를 늘리고 줄일 수 있습니다. **인스턴스당 적체량**으로 조정하면 메시지 양이 변해도 대기 시간이 일정하게 유지되며, AWS가 권장하는 대기열 워커 패턴입니다."
      },
      "why_wrong": {
        "B": {
          "en": "The workers poll a queue; there is no ALB traffic.",
          "ko": "워커는 대기열을 폴링하므로 ALB 트래픽이 없습니다."
        },
        "D": {
          "en": "SNS pushes and does not buffer work.",
          "ko": "SNS는 푸시할 뿐 작업을 버퍼링하지 않습니다."
        },
        "E": {
          "en": "Keeps messages longer but does not process them faster.",
          "ko": "메시지를 오래 둘 뿐 빨리 처리하지 않습니다."
        }
      }
    },
    {
      "id": "real2-44",
      "number": 44,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Cross-Account",
        "EBS Snapshot"
      ],
      "question": {
        "en": "A company encrypts EBS snapshots with a customer managed KMS key in its production account. The snapshots must be shared with a separate disaster recovery account so that volumes can be created there.\nWhat must be done in addition to sharing the snapshot?",
        "ko": "회사는 운영 계정에서 고객 관리형 KMS 키로 EBS 스냅샷을 암호화합니다. 이 스냅샷을 별도의 재해 복구 계정과 공유해 그곳에서 볼륨을 만들 수 있어야 합니다.\n스냅샷 공유 외에 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Re-encrypt the snapshot with the AWS managed key aws/ebs and share it",
          "ko": "스냅샷을 AWS 관리형 키 aws/ebs로 다시 암호화해 공유한다"
        },
        {
          "k": "B",
          "en": "Copy the key material into the DR account",
          "ko": "키 구성 요소를 DR 계정으로 복사한다"
        },
        {
          "k": "C",
          "en": "Update the KMS key policy to allow the DR account to use the key, and grant permissions to the DR account's users",
          "ko": "KMS 키 정책에서 DR 계정이 키를 쓰도록 허용하고, DR 계정 사용자에게 권한을 부여한다"
        },
        {
          "k": "D",
          "en": "Nothing; shared encrypted snapshots can always be used",
          "ko": "아무것도 필요 없다. 공유된 암호화 스냅샷은 항상 사용할 수 있다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "The receiving account must be allowed to use the **customer managed key** through the **key policy** (and IAM in that account). Snapshots encrypted with AWS managed keys cannot be shared at all.",
        "ko": "받는 계정이 **키 정책**(과 해당 계정의 IAM)으로 **고객 관리형 키**를 쓸 수 있어야 합니다. AWS 관리형 키로 암호화한 스냅샷은 아예 공유할 수 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Snapshots encrypted with AWS managed keys cannot be shared.",
          "ko": "AWS 관리형 키로 암호화한 스냅샷은 공유할 수 없습니다."
        },
        "B": {
          "en": "KMS key material cannot be exported.",
          "ko": "KMS 키 구성 요소는 내보낼 수 없습니다."
        },
        "D": {
          "en": "Without key access the DR account cannot decrypt the snapshot.",
          "ko": "키 접근 권한이 없으면 DR 계정은 스냅샷을 복호화하지 못합니다."
        }
      }
    },
    {
      "id": "real2-45",
      "number": 45,
      "domain": "cost",
      "tags": [
        "EC2 Scheduling",
        "Development Environment",
        "AWS Instance Scheduler"
      ],
      "question": {
        "en": "A company's development and test EC2 instances run 24/7, but developers use them only from 8 AM to 8 PM on weekdays. The instances use EBS root volumes and can be stopped safely.\nWhich solution reduces cost with the LEAST operational effort?",
        "ko": "회사의 개발·테스트 EC2 인스턴스는 연중무휴로 실행되지만, 개발자는 평일 오전 8시부터 오후 8시까지만 사용합니다. 인스턴스는 EBS 루트 볼륨을 쓰며 안전하게 중지할 수 있습니다.\n운영 노력을 가장 적게 들이며 비용을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Purchase Reserved Instances for the dev instances",
          "ko": "개발 인스턴스용 예약 인스턴스를 구매한다"
        },
        {
          "k": "B",
          "en": "Convert the instances to Spot Instances",
          "ko": "인스턴스를 스팟 인스턴스로 바꾼다"
        },
        {
          "k": "C",
          "en": "Use AWS Instance Scheduler (or EventBridge Scheduler with Systems Manager) to stop instances outside working hours based on tags",
          "ko": "AWS Instance Scheduler(또는 EventBridge Scheduler와 Systems Manager)로 태그 기준 업무 시간 외에 인스턴스를 중지한다"
        },
        {
          "k": "D",
          "en": "Ask developers to stop instances manually every evening",
          "ko": "개발자에게 매일 저녁 인스턴스를 수동으로 중지하라고 한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Running 60 of 168 hours a week cuts compute cost by about 64%. A **tag-based scheduler** does it automatically for every instance.",
        "ko": "주 168시간 중 60시간만 실행하면 컴퓨팅 비용이 약 64% 줄어듭니다. **태그 기반 스케줄러**가 모든 인스턴스에 자동으로 적용합니다."
      },
      "why_wrong": {
        "A": {
          "en": "RIs assume 24/7 use; stopping is cheaper here.",
          "ko": "RI는 상시 사용을 전제로 하며 여기서는 중지가 더 쌉니다."
        },
        "B": {
          "en": "Spot can interrupt developers' work, and instances still run nights and weekends.",
          "ko": "스팟은 개발 작업을 중단시킬 수 있고, 밤과 주말에도 계속 실행됩니다."
        },
        "D": {
          "en": "Manual and unreliable.",
          "ko": "수작업이고 신뢰할 수 없습니다."
        }
      }
    },
    {
      "id": "real2-46",
      "number": 46,
      "domain": "performance",
      "tags": [
        "Amazon EMR",
        "Apache Spark",
        "Big Data"
      ],
      "question": {
        "en": "A data engineering team runs existing Apache Spark and Hive jobs on an on-premises Hadoop cluster that processes 200 TB nightly. They want to move to AWS with minimal code changes and scale the cluster up for nightly jobs and down afterward.\nWhich service should they use?",
        "ko": "데이터 엔지니어링팀은 매일 밤 200TB를 처리하는 온프레미스 Hadoop 클러스터에서 기존 Apache Spark와 Hive 작업을 실행합니다. 코드 변경을 최소화해 AWS로 옮기고, 야간 작업 때는 클러스터를 키우고 끝나면 줄이려 합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon RDS",
          "ko": "Amazon RDS"
        },
        {
          "k": "B",
          "en": "Amazon Kinesis Data Streams",
          "ko": "Amazon Kinesis Data Streams"
        },
        {
          "k": "C",
          "en": "AWS Lambda",
          "ko": "AWS Lambda"
        },
        {
          "k": "D",
          "en": "Amazon EMR with data in Amazon S3",
          "ko": "Amazon S3에 데이터를 둔 Amazon EMR"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Amazon EMR** runs Spark, Hive and other Hadoop tools with little or no code change. Storing data in **S3 (EMRFS)** separates storage from compute so clusters can scale or terminate freely.",
        "ko": "**Amazon EMR**은 Spark, Hive 등 Hadoop 도구를 코드 변경 없이 또는 거의 없이 실행합니다. 데이터를 **S3(EMRFS)**에 두면 스토리지와 컴퓨팅이 분리되어 클러스터를 자유롭게 늘리거나 종료할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Relational database, not big data processing.",
          "ko": "관계형 DB이지 빅데이터 처리용이 아닙니다."
        },
        "B": {
          "en": "Streaming ingestion, not batch processing.",
          "ko": "스트리밍 수집용이지 배치 처리용이 아닙니다."
        },
        "C": {
          "en": "15-minute limit and no Spark/Hive runtime.",
          "ko": "15분 제한이 있고 Spark/Hive 런타임이 없습니다."
        }
      }
    },
    {
      "id": "real2-47",
      "number": 47,
      "domain": "performance",
      "tags": [
        "Amazon OpenSearch Service",
        "Full-Text Search"
      ],
      "question": {
        "en": "An online marketplace stores product listings in DynamoDB. Customers need fast full-text search with relevance ranking, fuzzy matching and faceted filters across millions of listings.\nWhich solution should be added?",
        "ko": "온라인 마켓플레이스는 상품 목록을 DynamoDB에 저장합니다. 고객은 수백만 개 목록에서 관련도 순위, 유사 일치, 패싯 필터가 있는 빠른 전문 검색이 필요합니다.\n어떤 솔루션을 추가해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon OpenSearch Service, kept in sync from DynamoDB Streams",
          "ko": "DynamoDB Streams로 동기화하는 Amazon OpenSearch Service"
        },
        {
          "k": "B",
          "en": "DynamoDB Scan with a contains() filter",
          "ko": "contains() 필터를 쓴 DynamoDB Scan"
        },
        {
          "k": "C",
          "en": "A DynamoDB global secondary index on the product name",
          "ko": "상품명에 대한 DynamoDB 글로벌 보조 인덱스"
        },
        {
          "k": "D",
          "en": "Amazon Athena queries on a DynamoDB export",
          "ko": "DynamoDB 내보내기에 대한 Amazon Athena 쿼리"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**OpenSearch** is built for full-text search with relevance scoring, fuzzy queries and aggregations. **DynamoDB Streams** (or zero-ETL integration) keeps the index in sync.",
        "ko": "**OpenSearch**는 관련도 점수, 유사 쿼리, 집계를 갖춘 전문 검색용입니다. **DynamoDB Streams**(또는 제로 ETL 통합)로 인덱스를 동기화합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Scans read the entire table; slow and expensive.",
          "ko": "Scan은 테이블 전체를 읽어 느리고 비쌉니다."
        },
        "C": {
          "en": "Supports exact key lookups, not full-text search.",
          "ko": "정확한 키 조회만 되고 전문 검색은 안 됩니다."
        },
        "D": {
          "en": "Slow batch queries, not interactive search.",
          "ko": "느린 배치 쿼리이지 대화형 검색이 아닙니다."
        }
      }
    },
    {
      "id": "real2-48",
      "number": 48,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "Presigned URL",
        "Temporary Access"
      ],
      "question": {
        "en": "A photo-printing service stores customer orders in a private S3 bucket. After payment, the customer should be able to download their high-resolution file for 24 hours through a link, without needing AWS credentials.\nWhich solution meets this requirement?",
        "ko": "사진 인화 서비스는 고객 주문을 비공개 S3 버킷에 저장합니다. 결제 후 고객은 AWS 자격 증명 없이 링크로 24시간 동안 고해상도 파일을 내려받을 수 있어야 합니다.\n이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an IAM user for each customer",
          "ko": "고객마다 IAM 사용자를 만든다"
        },
        {
          "k": "B",
          "en": "Make the object public for 24 hours and then private again",
          "ko": "객체를 24시간 공개한 뒤 다시 비공개로 바꾼다"
        },
        {
          "k": "C",
          "en": "Generate an S3 presigned URL for the object that expires in 24 hours",
          "ko": "24시간 후 만료되는 객체의 S3 미리 서명된 URL을 생성한다"
        },
        {
          "k": "D",
          "en": "Copy the file to a public bucket and delete it with a lifecycle rule",
          "ko": "파일을 퍼블릭 버킷에 복사하고 수명 주기 규칙으로 삭제한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **presigned URL** carries the signer's permission for one object and an **expiration time**, so the bucket stays private and no credentials are shared. Sign with credentials that remain valid for 24 hours, such as an IAM user or a long-session role.",
        "ko": "**미리 서명된 URL**은 객체 하나에 대한 서명자의 권한과 **만료 시간**을 담고 있어, 버킷은 비공개로 유지되고 자격 증명도 공유하지 않습니다. 24시간 동안 유효한 자격 증명(예: IAM 사용자나 세션이 긴 역할)으로 서명해야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not scale and is not meant for customers.",
          "ko": "확장되지 않고 고객용이 아닙니다."
        },
        "B": {
          "en": "Anyone can access it while public, and manual toggling is error-prone.",
          "ko": "공개된 동안 누구나 접근할 수 있고 수동 전환은 실수하기 쉽습니다."
        },
        "D": {
          "en": "Public exposure and lifecycle rules run only once per day.",
          "ko": "퍼블릭 노출이 생기고 수명 주기 규칙은 하루 한 번만 돌아갑니다."
        }
      }
    },
    {
      "id": "real2-49",
      "number": 49,
      "domain": "cost",
      "tags": [
        "Choose two",
        "CI/CD",
        "Build Fleet",
        "Cost Optimization"
      ],
      "question": {
        "en": "A company's CI pipeline runs builds on a fleet of 20 On-Demand EC2 instances that run 24/7, but builds happen only during working hours and each build can be retried if interrupted.\nWhich actions will reduce costs the MOST? (Choose two.)",
        "ko": "회사의 CI 파이프라인은 연중무휴로 실행되는 온디맨드 EC2 20대에서 빌드를 실행하지만, 빌드는 업무 시간에만 있고 중단되면 다시 시도하면 됩니다.\n비용을 가장 많이 줄이는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Buy 3-year Reserved Instances for all 20 instances",
          "ko": "20대 모두 3년 예약 인스턴스를 구매한다"
        },
        {
          "k": "B",
          "en": "Add Provisioned IOPS volumes",
          "ko": "프로비저닝된 IOPS 볼륨을 추가한다"
        },
        {
          "k": "C",
          "en": "Use an Auto Scaling group that scales on build queue length, scaling to zero when no builds are waiting",
          "ko": "빌드 대기열 길이로 조정하고 대기 빌드가 없으면 0까지 줄이는 Auto Scaling 그룹을 쓴다"
        },
        {
          "k": "D",
          "en": "Run build agents on Spot Instances",
          "ko": "빌드 에이전트를 스팟 인스턴스에서 실행한다"
        },
        {
          "k": "E",
          "en": "Move to larger instances to make builds faster",
          "ko": "빌드가 빨라지도록 더 큰 인스턴스로 옮긴다"
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": {
        "en": "Retryable builds are a good fit for **Spot** discounts, and **scaling to zero** outside working hours stops paying for idle capacity.",
        "ko": "재시도할 수 있는 빌드는 **스팟** 할인에 잘 맞고, 업무 시간 외 **0까지 축소**하면 유휴 용량 비용을 내지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Commits to paying for idle nights and weekends.",
          "ko": "놀고 있는 밤과 주말까지 비용을 약정합니다."
        },
        "B": {
          "en": "Adds cost.",
          "ko": "비용이 늘어납니다."
        },
        "E": {
          "en": "May shorten builds but does not remove idle cost.",
          "ko": "빌드는 짧아질 수 있지만 유휴 비용은 그대로입니다."
        }
      }
    },
    {
      "id": "real2-50",
      "number": 50,
      "domain": "resilient",
      "tags": [
        "Serverless",
        "Amazon API Gateway",
        "AWS Lambda"
      ],
      "question": {
        "en": "A startup wants to build a new REST API that is highly available across multiple Availability Zones by default, scales automatically from zero to thousands of requests per second, and requires no server or cluster management.\nWhich architecture meets these requirements?",
        "ko": "스타트업은 기본적으로 여러 가용 영역에 걸쳐 고가용성이고, 0에서 초당 수천 요청까지 자동 확장되며, 서버나 클러스터를 관리하지 않는 새 REST API를 만들려 합니다.\n이를 충족하는 아키텍처는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon API Gateway with AWS Lambda and Amazon DynamoDB",
          "ko": "Amazon API Gateway, AWS Lambda, Amazon DynamoDB"
        },
        {
          "k": "B",
          "en": "EC2 instances in one AZ behind an NLB",
          "ko": "NLB 뒤 한 AZ의 EC2 인스턴스"
        },
        {
          "k": "C",
          "en": "A single large EC2 instance with an Elastic IP",
          "ko": "탄력적 IP가 있는 큰 EC2 인스턴스 하나"
        },
        {
          "k": "D",
          "en": "An Amazon EKS cluster with managed node groups",
          "ko": "관리형 노드 그룹이 있는 Amazon EKS 클러스터"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**API Gateway**, **Lambda** and **DynamoDB** are regional services that run across multiple AZs automatically, scale on demand, and need no servers to manage.",
        "ko": "**API Gateway**, **Lambda**, **DynamoDB**는 자동으로 여러 AZ에서 실행되는 리전 서비스로, 수요에 따라 확장되고 관리할 서버가 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Single AZ and servers to manage.",
          "ko": "단일 AZ이고 서버를 관리해야 합니다."
        },
        "C": {
          "en": "Single point of failure.",
          "ko": "단일 장애 지점입니다."
        },
        "D": {
          "en": "Requires cluster management.",
          "ko": "클러스터 관리가 필요합니다."
        }
      }
    },
    {
      "id": "real2-51",
      "number": 51,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "SSE-KMS",
        "Default Encryption"
      ],
      "question": {
        "en": "A compliance rule requires that every object stored in a specific S3 bucket be encrypted with a particular customer managed KMS key, even when an uploader does not specify any encryption settings.\nWhich configuration meets this requirement with the LEAST effort?",
        "ko": "규정상 특정 S3 버킷에 저장되는 모든 객체는 업로드하는 쪽이 암호화 설정을 지정하지 않더라도 특정 고객 관리형 KMS 키로 암호화되어야 합니다.\n가장 적은 노력으로 이를 충족하는 구성은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run a nightly job that re-encrypts new objects",
          "ko": "새 객체를 다시 암호화하는 야간 작업을 실행한다"
        },
        {
          "k": "B",
          "en": "Ask all uploaders to encrypt files on the client before uploading",
          "ko": "모든 업로더에게 업로드 전에 클라이언트에서 암호화하라고 요청한다"
        },
        {
          "k": "C",
          "en": "Set the bucket's default encryption to SSE-KMS with that key",
          "ko": "버킷 기본 암호화를 해당 키를 쓰는 SSE-KMS로 설정한다"
        },
        {
          "k": "D",
          "en": "Enable S3 Object Lock",
          "ko": "S3 객체 잠금을 켠다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Default bucket encryption** with **SSE-KMS** and a specified key encrypts every new object that arrives without encryption headers, with no change for uploaders.",
        "ko": "지정한 키로 **SSE-KMS 기본 버킷 암호화**를 설정하면 암호화 헤더 없이 들어오는 모든 새 객체가 암호화되며, 업로더는 바꿀 것이 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Objects stay unencrypted until the job runs.",
          "ko": "작업이 돌기 전까지 객체가 암호화되지 않은 상태입니다."
        },
        "B": {
          "en": "Relies on people and does not use the required KMS key.",
          "ko": "사람에게 의존하고 요구된 KMS 키도 쓰지 않습니다."
        },
        "D": {
          "en": "Object Lock prevents deletion; it does not encrypt.",
          "ko": "객체 잠금은 삭제를 막을 뿐 암호화하지 않습니다."
        }
      }
    },
    {
      "id": "real2-52",
      "number": 52,
      "domain": "cost",
      "tags": [
        "AWS Storage Gateway",
        "Tape Gateway",
        "Backup"
      ],
      "question": {
        "en": "A company backs up on-premises servers to a physical tape library and ships tapes to an off-site vault. The tape hardware is near end of life. The company wants to keep its existing backup software and lower costs.\nWhich solution meets these requirements?",
        "ko": "회사는 온프레미스 서버를 물리 테이프 라이브러리에 백업하고 테이프를 외부 보관소로 보냅니다. 테이프 하드웨어는 수명이 다해 갑니다. 기존 백업 소프트웨어는 유지하면서 비용을 낮추려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon EFS mounted on-premises",
          "ko": "온프레미스에 마운트한 Amazon EFS"
        },
        {
          "k": "B",
          "en": "AWS Storage Gateway Tape Gateway, archiving virtual tapes to S3 Glacier Flexible Retrieval or Deep Archive",
          "ko": "가상 테이프를 S3 Glacier Flexible Retrieval이나 Deep Archive에 보관하는 AWS Storage Gateway 테이프 게이트웨이"
        },
        {
          "k": "C",
          "en": "AWS Snowball Edge every week",
          "ko": "매주 AWS Snowball Edge"
        },
        {
          "k": "D",
          "en": "Buy a new tape library",
          "ko": "새 테이프 라이브러리를 산다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Tape Gateway** presents a virtual tape library (iSCSI VTL) that existing backup software already understands, and archives tapes to low-cost **Glacier** classes.",
        "ko": "**테이프 게이트웨이**는 기존 백업 소프트웨어가 이미 아는 가상 테이프 라이브러리(iSCSI VTL)를 제공하고, 테이프를 저렴한 **Glacier** 클래스에 보관합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Not a tape interface and costly for backups.",
          "ko": "테이프 인터페이스가 아니고 백업용으로 비쌉니다."
        },
        "C": {
          "en": "Weekly device shipping is operationally heavy and costly.",
          "ko": "매주 장치를 배송하는 것은 운영 부담과 비용이 큽니다."
        },
        "D": {
          "en": "Capital expense with the same off-site shipping costs.",
          "ko": "자본 지출이고 외부 배송 비용도 그대로입니다."
        }
      }
    },
    {
      "id": "real2-53",
      "number": 53,
      "domain": "secure",
      "tags": [
        "IAM",
        "Permissions Boundary",
        "Delegation"
      ],
      "question": {
        "en": "Developers need to create IAM roles for their own Lambda functions. The security team wants to make sure that any role a developer creates can never have more permissions than a predefined set, even if the developer attaches AdministratorAccess to it.\nWhat should the security team use?",
        "ko": "개발자는 자신의 Lambda 함수용 IAM 역할을 직접 만들어야 합니다. 보안팀은 개발자가 AdministratorAccess를 붙이더라도, 개발자가 만든 역할이 미리 정한 범위보다 더 많은 권한을 갖지 못하게 하려 합니다.\n보안팀은 무엇을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A permissions boundary, with a developer policy that allows iam:CreateRole only when that boundary is attached",
          "ko": "권한 경계를 사용하고, 그 경계가 붙어 있을 때만 iam:CreateRole을 허용하는 개발자 정책"
        },
        {
          "k": "B",
          "en": "An inline policy on each Lambda function",
          "ko": "각 Lambda 함수에 인라인 정책"
        },
        {
          "k": "C",
          "en": "A service control policy on the root",
          "ko": "루트에 서비스 제어 정책"
        },
        {
          "k": "D",
          "en": "IAM Access Analyzer",
          "ko": "IAM Access Analyzer"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **permissions boundary** sets the maximum permissions of a role. Requiring the boundary as a condition (`iam:PermissionsBoundary`) on `CreateRole` lets developers create roles safely.",
        "ko": "**권한 경계**는 역할이 가질 수 있는 최대 권한을 정합니다. `CreateRole`에 경계를 조건(`iam:PermissionsBoundary`)으로 요구하면 개발자가 안전하게 역할을 만들 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Lambda functions do not have inline IAM policies; roles do, and developers could change them.",
          "ko": "Lambda 함수에는 인라인 IAM 정책이 없고, 역할 정책은 개발자가 바꿀 수 있습니다."
        },
        "C": {
          "en": "An SCP limits the whole account, not specifically the roles developers create.",
          "ko": "SCP는 계정 전체를 제한할 뿐 개발자가 만든 역할만 따로 제한하지 않습니다."
        },
        "D": {
          "en": "Analyzes access; it does not enforce limits.",
          "ko": "접근을 분석할 뿐 제한을 강제하지 않습니다."
        }
      }
    },
    {
      "id": "real2-54",
      "number": 54,
      "domain": "resilient",
      "tags": [
        "Amazon EventBridge",
        "Archive and Replay",
        "Event-Driven"
      ],
      "question": {
        "en": "A company uses Amazon EventBridge to route order events to several consumers. After a bug in one consumer corrupted data for two hours, the team needs the ability to re-send past events to a fixed consumer.\nWhich feature should be used?",
        "ko": "회사는 Amazon EventBridge로 주문 이벤트를 여러 소비자에 라우팅합니다. 한 소비자의 버그로 2시간 동안 데이터가 손상된 뒤, 수정된 소비자에 과거 이벤트를 다시 보낼 수 있어야 합니다.\n어떤 기능을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "An SQS dead-letter queue",
          "ko": "SQS 배달 못한 편지 대기열"
        },
        {
          "k": "B",
          "en": "EventBridge Scheduler",
          "ko": "EventBridge Scheduler"
        },
        {
          "k": "C",
          "en": "CloudTrail event history",
          "ko": "CloudTrail 이벤트 기록"
        },
        {
          "k": "D",
          "en": "EventBridge archive and replay",
          "ko": "EventBridge 아카이브와 재생"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "An **archive** stores events matching a pattern for a chosen retention period, and **replay** re-sends events from a time window to the event bus.",
        "ko": "**아카이브**는 패턴에 맞는 이벤트를 정한 기간 동안 저장하고, **재생**은 특정 시간 구간의 이벤트를 이벤트 버스로 다시 보냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Holds only failed deliveries, not successfully delivered events.",
          "ko": "전달에 실패한 이벤트만 보관하고 성공한 이벤트는 없습니다."
        },
        "B": {
          "en": "Schedules invocations; it does not store past events.",
          "ko": "호출을 예약할 뿐 과거 이벤트를 저장하지 않습니다."
        },
        "C": {
          "en": "Records AWS API calls, not custom application events.",
          "ko": "AWS API 호출 기록이지 애플리케이션 이벤트가 아닙니다."
        }
      }
    },
    {
      "id": "real2-55",
      "number": 55,
      "domain": "performance",
      "tags": [
        "Network Load Balancer",
        "Extreme Performance",
        "Static IP"
      ],
      "question": {
        "en": "A financial trading platform needs a load balancer for TCP traffic that can handle millions of requests per second with ultra-low latency, and that provides one static IP address per Availability Zone for partner firewall allow lists.\nWhich load balancer should be used?",
        "ko": "금융 거래 플랫폼은 초저지연으로 초당 수백만 요청을 처리하고, 파트너 방화벽 허용 목록용으로 가용 영역마다 고정 IP 하나를 제공하는 TCP 로드 밸런서가 필요합니다.\n어떤 로드 밸런서를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Gateway Load Balancer",
          "ko": "Gateway Load Balancer"
        },
        {
          "k": "B",
          "en": "Network Load Balancer with an Elastic IP per AZ",
          "ko": "AZ마다 탄력적 IP를 둔 Network Load Balancer"
        },
        {
          "k": "C",
          "en": "Classic Load Balancer",
          "ko": "Classic Load Balancer"
        },
        {
          "k": "D",
          "en": "Application Load Balancer",
          "ko": "Application Load Balancer"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "The **NLB** operates at layer 4, handles millions of requests per second with very low latency, and supports one **static/Elastic IP per AZ**.",
        "ko": "**NLB**는 4계층에서 동작하며 매우 낮은 지연으로 초당 수백만 요청을 처리하고, **AZ마다 고정/탄력적 IP**를 지원합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Used to insert third-party appliances like firewalls.",
          "ko": "방화벽 같은 서드파티 어플라이언스를 넣을 때 씁니다."
        },
        "C": {
          "en": "Legacy, with no static IPs.",
          "ko": "구형이며 고정 IP가 없습니다."
        },
        "D": {
          "en": "Layer 7 with no static IPs.",
          "ko": "7계층이고 고정 IP가 없습니다."
        }
      }
    },
    {
      "id": "real2-56",
      "number": 56,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Point-in-Time Recovery",
        "Automated Backups"
      ],
      "question": {
        "en": "A developer accidentally ran a DELETE statement without a WHERE clause on a production Amazon RDS for MySQL table at 14:05. Automated backups are enabled with 7-day retention.\nHow can the team recover the data with the LEAST data loss?",
        "ko": "개발자가 14:05에 운영 중인 Amazon RDS for MySQL 테이블에 WHERE 절 없이 DELETE를 실행했습니다. 자동 백업은 7일 보존으로 켜져 있습니다.\n데이터 손실을 가장 적게 하며 복구하는 방법은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a read replica to undo the change",
          "ko": "읽기 전용 복제본으로 변경을 되돌린다"
        },
        {
          "k": "B",
          "en": "Restore last night's automated snapshot over the existing instance",
          "ko": "어젯밤 자동 스냅샷을 기존 인스턴스 위에 복원한다"
        },
        {
          "k": "C",
          "en": "Perform a point-in-time restore to 14:04 into a new DB instance and copy the table back",
          "ko": "14:04 시점으로 새 DB 인스턴스에 특정 시점 복원을 하고 테이블을 다시 복사한다"
        },
        {
          "k": "D",
          "en": "Promote the Multi-AZ standby",
          "ko": "다중 AZ 대기 인스턴스를 승격한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Automated backups plus transaction logs allow **point-in-time restore** to any second within the retention period (up to about the last 5 minutes). The restore creates a **new** instance.",
        "ko": "자동 백업과 트랜잭션 로그로 보존 기간 안의 원하는 초 단위 시점(최근 약 5분 전까지)으로 **특정 시점 복원**을 할 수 있습니다. 복원하면 **새** 인스턴스가 만들어집니다."
      },
      "why_wrong": {
        "A": {
          "en": "The replica also received the delete.",
          "ko": "복제본에도 삭제가 반영되었습니다."
        },
        "B": {
          "en": "Loses everything since last night, and restores always create a new instance.",
          "ko": "어젯밤 이후 데이터를 잃고, 복원은 항상 새 인스턴스를 만듭니다."
        },
        "D": {
          "en": "The standby already has the delete replicated synchronously.",
          "ko": "대기 인스턴스에도 삭제가 동기 복제되어 있습니다."
        }
      }
    },
    {
      "id": "real2-57",
      "number": 57,
      "domain": "cost",
      "tags": [
        "Data Transfer",
        "Availability Zones",
        "Chatty Workloads"
      ],
      "question": {
        "en": "An analytics application moves about 500 TB per month between EC2 instances that are spread across three Availability Zones. The application is a batch workload that can be rerun if an AZ fails. Inter-AZ data transfer is the largest cost item.\nWhich change will MOST reduce this cost?",
        "ko": "분석 애플리케이션이 세 가용 영역에 흩어진 EC2 인스턴스 간에 매월 약 500TB를 주고받습니다. AZ가 장애 나면 다시 실행하면 되는 배치 워크로드입니다. AZ 간 데이터 전송이 가장 큰 비용 항목입니다.\n이 비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use public IP addresses between instances",
          "ko": "인스턴스 간에 퍼블릭 IP를 쓴다"
        },
        {
          "k": "B",
          "en": "Use VPC peering between the AZs",
          "ko": "AZ 간에 VPC 피어링을 쓴다"
        },
        {
          "k": "C",
          "en": "Add a NAT gateway in each AZ",
          "ko": "AZ마다 NAT 게이트웨이를 추가한다"
        },
        {
          "k": "D",
          "en": "Run the batch cluster's instances in a single Availability Zone",
          "ko": "배치 클러스터 인스턴스를 단일 가용 영역에서 실행한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Data transfer between instances in the **same AZ** using private IPs is free, whereas inter-AZ traffic is charged in both directions. For a rerunnable batch job, single-AZ placement is acceptable.",
        "ko": "**같은 AZ** 안에서 프라이빗 IP로 주고받는 데이터는 무료이고, AZ 간 트래픽은 양방향으로 요금이 붙습니다. 다시 실행할 수 있는 배치라면 단일 AZ 배치도 괜찮습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Public IP traffic costs at least as much.",
          "ko": "퍼블릭 IP 트래픽도 최소한 같은 요금이 붙습니다."
        },
        "B": {
          "en": "The instances are already in one VPC; peering does not apply.",
          "ko": "인스턴스가 이미 한 VPC에 있어 피어링과 무관합니다."
        },
        "C": {
          "en": "Adds NAT costs and is unrelated.",
          "ko": "NAT 비용만 늘고 무관합니다."
        }
      }
    },
    {
      "id": "real2-58",
      "number": 58,
      "domain": "secure",
      "tags": [
        "Choose two",
        "End-to-End Encryption",
        "Application Load Balancer",
        "HTTPS"
      ],
      "question": {
        "en": "A healthcare application runs on EC2 behind an internet-facing Application Load Balancer. Compliance requires that traffic be encrypted all the way from the client to the instances, and that clients who use plain HTTP are sent to HTTPS.\nWhich actions should be taken? (Choose two.)",
        "ko": "의료 애플리케이션이 인터넷용 Application Load Balancer 뒤 EC2에서 실행됩니다. 규정상 클라이언트부터 인스턴스까지 트래픽이 끝까지 암호화되어야 하고, 평문 HTTP로 접속한 클라이언트는 HTTPS로 보내야 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a target group with the HTTPS protocol and configure TLS on the instances",
          "ko": "HTTPS 프로토콜 대상 그룹을 쓰고 인스턴스에 TLS를 구성한다"
        },
        {
          "k": "B",
          "en": "Add an HTTPS listener with an ACM certificate, and an HTTP listener that redirects to HTTPS",
          "ko": "ACM 인증서를 쓰는 HTTPS 리스너와 HTTPS로 리디렉션하는 HTTP 리스너를 추가한다"
        },
        {
          "k": "C",
          "en": "Enable encryption on the EBS volumes",
          "ko": "EBS 볼륨 암호화를 켠다"
        },
        {
          "k": "D",
          "en": "Enable AWS Shield Advanced",
          "ko": "AWS Shield Advanced를 켠다"
        },
        {
          "k": "E",
          "en": "Use a Network Load Balancer with TCP listeners only",
          "ko": "TCP 리스너만 있는 Network Load Balancer를 사용한다"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": {
        "en": "The **HTTPS listener** encrypts client-to-ALB traffic and the **redirect** moves HTTP users to HTTPS. An **HTTPS target group** re-encrypts ALB-to-instance traffic for end-to-end encryption.",
        "ko": "**HTTPS 리스너**가 클라이언트-ALB 구간을 암호화하고 **리디렉션**이 HTTP 사용자를 HTTPS로 보냅니다. **HTTPS 대상 그룹**은 ALB-인스턴스 구간을 다시 암호화해 종단 간 암호화를 완성합니다."
      },
      "why_wrong": {
        "C": {
          "en": "Encryption at rest, not in transit.",
          "ko": "저장 데이터 암호화이지 전송 중 암호화가 아닙니다."
        },
        "D": {
          "en": "DDoS protection, not encryption.",
          "ko": "DDoS 보호이지 암호화가 아닙니다."
        },
        "E": {
          "en": "TCP passthrough does not redirect HTTP to HTTPS.",
          "ko": "TCP 패스스루로는 HTTP를 HTTPS로 리디렉션할 수 없습니다."
        }
      }
    },
    {
      "id": "real2-59",
      "number": 59,
      "domain": "secure",
      "tags": [
        "AWS CloudHSM",
        "FIPS 140-2 Level 3",
        "Key Management"
      ],
      "question": {
        "en": "A payment processor must store encryption keys in a single-tenant hardware security module validated at FIPS 140-2 Level 3, where the company, not AWS, has exclusive control of the keys.\nWhich service should be used?",
        "ko": "결제 처리 회사는 FIPS 140-2 레벨 3 인증을 받은 단일 테넌트 하드웨어 보안 모듈에 암호화 키를 저장해야 하며, 키는 AWS가 아니라 회사만 독점적으로 통제해야 합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Systems Manager Parameter Store SecureString",
          "ko": "Systems Manager Parameter Store SecureString"
        },
        {
          "k": "B",
          "en": "AWS KMS with AWS managed keys",
          "ko": "AWS 관리형 키를 쓰는 AWS KMS"
        },
        {
          "k": "C",
          "en": "AWS CloudHSM",
          "ko": "AWS CloudHSM"
        },
        {
          "k": "D",
          "en": "AWS Secrets Manager",
          "ko": "AWS Secrets Manager"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**CloudHSM** provides dedicated, single-tenant HSMs in your VPC, validated at FIPS 140-2 Level 3, and only you manage the users and keys.",
        "ko": "**CloudHSM**은 VPC 안에 전용 단일 테넌트 HSM을 제공하고 FIPS 140-2 레벨 3 인증을 받았으며, 사용자와 키는 고객만 관리합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Uses KMS underneath; not single-tenant.",
          "ko": "내부적으로 KMS를 쓰며 단일 테넌트가 아닙니다."
        },
        "B": {
          "en": "Multi-tenant service, and AWS manages AWS managed keys.",
          "ko": "멀티 테넌트 서비스이고 AWS 관리형 키는 AWS가 관리합니다."
        },
        "D": {
          "en": "Stores secrets, not an HSM.",
          "ko": "보안 암호 저장소이지 HSM이 아닙니다."
        }
      }
    },
    {
      "id": "real2-60",
      "number": 60,
      "domain": "resilient",
      "tags": [
        "Amazon ECS",
        "Multi-AZ",
        "Service Scheduler"
      ],
      "question": {
        "en": "A company runs a containerized API on Amazon ECS with Fargate. Currently the service runs 2 tasks in a single subnet. The company wants the service to keep running if an Availability Zone fails and to replace failed tasks automatically.\nWhat should a solutions architect do?",
        "ko": "회사는 Fargate 기반 Amazon ECS에서 컨테이너 API를 실행합니다. 현재 서비스는 서브넷 하나에서 작업 2개를 실행합니다. AZ 하나가 장애 나도 서비스가 계속 동작하고, 실패한 작업은 자동으로 교체되길 원합니다.\n솔루션스 아키텍트는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run the tasks as standalone RunTask calls from a cron job",
          "ko": "cron 작업에서 RunTask로 독립 작업을 실행한다"
        },
        {
          "k": "B",
          "en": "Increase the task CPU and memory",
          "ko": "작업 CPU와 메모리를 늘린다"
        },
        {
          "k": "C",
          "en": "Configure the ECS service with subnets in multiple AZs behind an ALB, with a desired count of at least 2",
          "ko": "ECS 서비스에 여러 AZ의 서브넷을 지정하고 ALB 뒤에 두며, 원하는 작업 수를 2 이상으로 한다"
        },
        {
          "k": "D",
          "en": "Use a larger Fargate platform version",
          "ko": "더 큰 Fargate 플랫폼 버전을 쓴다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **ECS service** maintains the desired count, replaces failed tasks, and spreads tasks across the **subnets in multiple AZs**; the ALB routes only to healthy tasks.",
        "ko": "**ECS 서비스**는 원하는 작업 수를 유지하고 실패한 작업을 교체하며, **여러 AZ의 서브넷**에 작업을 분산합니다. ALB는 정상 작업으로만 라우팅합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Standalone tasks are not replaced automatically.",
          "ko": "독립 작업은 자동으로 교체되지 않습니다."
        },
        "B": {
          "en": "Does not add AZ redundancy.",
          "ko": "AZ 이중화가 생기지 않습니다."
        },
        "D": {
          "en": "Platform versions do not change availability.",
          "ko": "플랫폼 버전은 가용성과 무관합니다."
        }
      }
    },
    {
      "id": "real2-61",
      "number": 61,
      "domain": "performance",
      "tags": [
        "Choose two",
        "EC2 Auto Scaling",
        "Predictive Scaling",
        "Target Tracking"
      ],
      "question": {
        "en": "A web application's traffic rises sharply every weekday at 8 AM and falls at 6 PM, with occasional unplanned spikes. New instances take 5 minutes to become ready, so reactive scaling alone causes slow responses each morning.\nWhich scaling configuration should be used? (Choose two.)",
        "ko": "웹 애플리케이션 트래픽은 평일 오전 8시마다 급증하고 오후 6시에 줄며, 가끔 예상치 못한 급증도 있습니다. 새 인스턴스가 준비되기까지 5분이 걸려 사후 대응 조정만으로는 매일 아침 응답이 느려집니다.\n어떤 조정 구성을 사용해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "A fixed desired capacity equal to the peak",
          "ko": "피크에 맞춘 고정 원하는 용량"
        },
        {
          "k": "B",
          "en": "Simple scaling with a 30-minute cooldown",
          "ko": "30분 휴지 기간의 단순 조정"
        },
        {
          "k": "C",
          "en": "A predictive scaling policy that forecasts the daily pattern and launches capacity in advance",
          "ko": "일일 패턴을 예측해 미리 용량을 띄우는 예측 조정 정책"
        },
        {
          "k": "D",
          "en": "A target tracking policy on CPU utilization to handle unplanned spikes",
          "ko": "예상치 못한 급증에 대응하는 CPU 사용률 목표 추적 정책"
        },
        {
          "k": "E",
          "en": "Manual scaling by the operations team",
          "ko": "운영팀의 수동 조정"
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": {
        "en": "**Predictive scaling** learns recurring patterns and launches instances before the load arrives. Combined with **target tracking**, it also reacts to unexpected spikes.",
        "ko": "**예측 조정**은 반복 패턴을 학습해 부하가 오기 전에 인스턴스를 띄웁니다. **목표 추적**과 함께 쓰면 예상치 못한 급증에도 대응합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Wastes capacity outside peak hours.",
          "ko": "피크 외 시간에 용량을 낭비합니다."
        },
        "B": {
          "en": "Reactive only, and a long cooldown slows responses further.",
          "ko": "사후 대응일 뿐이고 긴 휴지 기간은 대응을 더 늦춥니다."
        },
        "E": {
          "en": "Not scalable and error-prone.",
          "ko": "확장성이 없고 실수하기 쉽습니다."
        }
      }
    },
    {
      "id": "real2-62",
      "number": 62,
      "domain": "performance",
      "tags": [
        "AWS Lambda",
        "Memory Configuration",
        "CPU Allocation"
      ],
      "question": {
        "en": "A CPU-intensive image-resizing Lambda function is configured with 128 MB of memory and takes 8 seconds per image, although it uses only 90 MB of memory.\nWhat is the MOST effective way to reduce the duration?",
        "ko": "CPU 집약적인 이미지 크기 조정 Lambda 함수가 메모리 128MB로 설정되어 있고 이미지당 8초가 걸리지만, 메모리는 90MB만 씁니다.\n실행 시간을 줄이는 가장 효과적인 방법은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the function's memory setting, which also allocates proportionally more CPU",
          "ko": "함수 메모리 설정을 늘린다. 그러면 CPU도 비례해서 더 할당된다"
        },
        {
          "k": "B",
          "en": "Move the function into a VPC",
          "ko": "함수를 VPC 안으로 옮긴다"
        },
        {
          "k": "C",
          "en": "Enable provisioned concurrency",
          "ko": "프로비저닝된 동시성을 켠다"
        },
        {
          "k": "D",
          "en": "Increase the function timeout",
          "ko": "함수 제한 시간을 늘린다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Lambda allocates **CPU in proportion to memory**. Raising memory gives more CPU, often reducing duration enough that cost stays about the same or drops.",
        "ko": "Lambda는 **메모리에 비례해 CPU**를 할당합니다. 메모리를 늘리면 CPU가 늘어 실행 시간이 줄고, 비용은 비슷하거나 오히려 줄기도 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Does not add CPU.",
          "ko": "CPU가 늘지 않습니다."
        },
        "C": {
          "en": "Removes cold starts, not per-invocation compute time.",
          "ko": "콜드 스타트만 없애고 호출당 계산 시간은 줄지 않습니다."
        },
        "D": {
          "en": "Allows longer runs but does not speed them up.",
          "ko": "더 오래 실행되게 할 뿐 빨라지지 않습니다."
        }
      }
    },
    {
      "id": "real2-63",
      "number": 63,
      "domain": "cost",
      "tags": [
        "AWS Organizations",
        "Consolidated Billing",
        "Reserved Instance Sharing"
      ],
      "question": {
        "en": "A company has 12 separate AWS accounts that are billed individually. Some accounts have unused Reserved Instances while others pay On-Demand rates for the same instance types, and S3 usage is spread so that no account reaches volume pricing tiers.\nWhat should the company do to reduce costs?",
        "ko": "회사는 따로 청구되는 AWS 계정 12개가 있습니다. 어떤 계정에는 쓰지 않는 예약 인스턴스가 있고, 다른 계정은 같은 인스턴스 유형에 온디맨드 요금을 냅니다. S3 사용량도 분산되어 어느 계정도 볼륨 할인 구간에 도달하지 못합니다.\n비용을 줄이려면 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an AWS Organization with consolidated billing and keep RI/Savings Plans discount sharing enabled",
          "ko": "통합 결제가 있는 AWS Organization을 만들고 RI/Savings Plans 할인 공유를 켜 둔다"
        },
        {
          "k": "B",
          "en": "Buy more Reserved Instances in each account",
          "ko": "계정마다 예약 인스턴스를 더 구매한다"
        },
        {
          "k": "C",
          "en": "Use AWS Budgets in each account",
          "ko": "계정마다 AWS Budgets를 쓴다"
        },
        {
          "k": "D",
          "en": "Merge all workloads into one account",
          "ko": "모든 워크로드를 한 계정으로 합친다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Consolidated billing** aggregates usage across accounts for **volume pricing tiers**, and unused RIs and Savings Plans in one account automatically apply to matching usage in others.",
        "ko": "**통합 결제**는 계정 간 사용량을 합쳐 **볼륨 요금 구간**을 적용하고, 한 계정의 미사용 RI와 Savings Plans가 다른 계정의 해당 사용량에 자동 적용됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Adds commitments while existing RIs are still unused.",
          "ko": "기존 RI가 남는데 약정만 늘어납니다."
        },
        "C": {
          "en": "Monitors spending but does not lower prices.",
          "ko": "지출을 감시할 뿐 단가를 낮추지 않습니다."
        },
        "D": {
          "en": "Loses account isolation; a big, risky change.",
          "ko": "계정 격리를 잃는 크고 위험한 변경입니다."
        }
      }
    },
    {
      "id": "real2-64",
      "number": 64,
      "domain": "secure",
      "tags": [
        "Application Load Balancer",
        "OIDC Authentication",
        "Corporate Identity Provider"
      ],
      "question": {
        "en": "An internal web application runs on EC2 behind an Application Load Balancer. The company wants employees to authenticate with the corporate OpenID Connect (OIDC) identity provider before any request reaches the application, without changing application code.\nWhich solution meets these requirements?",
        "ko": "내부 웹 애플리케이션이 Application Load Balancer 뒤의 EC2에서 실행됩니다. 회사는 애플리케이션 코드를 바꾸지 않고, 요청이 애플리케이션에 닿기 전에 직원이 회사 OIDC 자격 증명 공급자로 인증하게 하려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure an authenticate-oidc action on the ALB HTTPS listener rule before forwarding to the target group",
          "ko": "ALB HTTPS 리스너 규칙에서 대상 그룹으로 전달하기 전에 authenticate-oidc 작업을 구성한다"
        },
        {
          "k": "B",
          "en": "Add a Lambda authorizer to the ALB",
          "ko": "ALB에 Lambda 권한 부여자를 추가한다"
        },
        {
          "k": "C",
          "en": "Use security groups to allow only authenticated users",
          "ko": "보안 그룹으로 인증된 사용자만 허용한다"
        },
        {
          "k": "D",
          "en": "Add AWS WAF IP allow lists for office IPs",
          "ko": "사무실 IP에 대한 AWS WAF 허용 목록을 추가한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "The ALB can **authenticate users** with any OIDC-compliant IdP (or Cognito) in a listener rule, then forward authenticated requests with user claims in headers. No code changes are needed.",
        "ko": "ALB는 리스너 규칙에서 OIDC 호환 IdP(또는 Cognito)로 **사용자를 인증**한 뒤, 사용자 클레임을 헤더에 담아 요청을 전달합니다. 코드 변경이 필요 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Lambda authorizers belong to API Gateway, not ALB.",
          "ko": "Lambda 권한 부여자는 ALB가 아니라 API Gateway 기능입니다."
        },
        "C": {
          "en": "Security groups cannot identify users.",
          "ko": "보안 그룹은 사용자를 식별하지 못합니다."
        },
        "D": {
          "en": "IP filtering is not user authentication.",
          "ko": "IP 필터링은 사용자 인증이 아닙니다."
        }
      }
    },
    {
      "id": "real2-65",
      "number": 65,
      "domain": "resilient",
      "tags": [
        "AWS Transit Gateway",
        "Hub and Spoke",
        "Many VPCs"
      ],
      "question": {
        "en": "A company has 60 VPCs across several accounts and two on-premises sites connected with VPN. The current mesh of VPC peering connections is hard to manage and some VPCs cannot reach each other because peering is not transitive.\nWhich solution simplifies connectivity?",
        "ko": "회사는 여러 계정에 걸쳐 60개 VPC와 VPN으로 연결된 온프레미스 사이트 두 곳이 있습니다. 현재 VPC 피어링 메시는 관리가 어렵고, 피어링이 전이적이지 않아 일부 VPC끼리는 통신하지 못합니다.\n연결을 단순화하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use AWS PrivateLink for every VPC pair",
          "ko": "모든 VPC 쌍에 AWS PrivateLink를 쓴다"
        },
        {
          "k": "B",
          "en": "Deploy an AWS Transit Gateway, attach all VPCs and VPNs, and share it across accounts with AWS RAM",
          "ko": "AWS Transit Gateway를 배포해 모든 VPC와 VPN을 연결하고, AWS RAM으로 계정 간 공유한다"
        },
        {
          "k": "C",
          "en": "Add more VPC peering connections",
          "ko": "VPC 피어링 연결을 더 추가한다"
        },
        {
          "k": "D",
          "en": "Merge all VPCs into one large VPC",
          "ko": "모든 VPC를 하나의 큰 VPC로 합친다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **Transit Gateway** is a regional hub that routes transitively between attached VPCs and VPNs, replacing an N×N peering mesh. **AWS RAM** shares it with other accounts.",
        "ko": "**Transit Gateway**는 연결된 VPC와 VPN 사이를 전이적으로 라우팅하는 리전 허브로, N×N 피어링 메시를 대체합니다. **AWS RAM**으로 다른 계정과 공유합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Exposes single services, not full network routing.",
          "ko": "서비스 하나만 노출할 뿐 전체 네트워크 라우팅이 아닙니다."
        },
        "C": {
          "en": "Makes the mesh even harder to manage.",
          "ko": "메시 관리가 더 어려워집니다."
        },
        "D": {
          "en": "Impractical across accounts and breaks isolation.",
          "ko": "계정이 여러 개라 비현실적이고 격리도 깨집니다."
        }
      }
    }
  ]
});

/* 같은 문제를 실전 시험 세트 목록에도 노출한다 (mock-exams.js 다음에 로드되어야 함). */
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "real2",
  title: "실전 모의고사 13",
  note: "실전 난이도 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
