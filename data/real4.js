/* 실전 모의고사 15
 * 실제 SAA-C03 출제 범위·난이도 분포를 따라 새로 만든 실전형 세트 (오답 통계와 무관하게 전 범위를 고르게 출제).
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 *
 * 파일 이름이 exam*.js 가 아니므로 scripts/build-mock-exams.js 의 원본 풀에 섞이지 않는다
 * (기존 실전 모의고사 배치와 응시 기록이 그대로 유지됨). index.html 에서 mock-exams.js 다음에 로드한다.
 */
window.SAA_EXAMS = window.SAA_EXAMS || [];
window.SAA_EXAMS.push({
  "id": "real4",
  "title": "실전 모의고사 15",
  "note": "실전 난이도 · 65문항",
  "questions": [
    {
      "id": "real4-1",
      "number": 1,
      "domain": "cost",
      "tags": [
        "Systems Manager Parameter Store",
        "Configuration Data",
        "AWS Secrets Manager"
      ],
      "question": {
        "en": "An application stores 5,000 non-sensitive configuration values (feature flags, URLs, timeouts) as secrets in AWS Secrets Manager. None of them need rotation. The company wants to reduce cost.\nWhat should a solutions architect recommend?",
        "ko": "애플리케이션이 민감하지 않은 구성 값 5,000개(기능 플래그, URL, 제한 시간)를 AWS Secrets Manager의 보안 암호로 저장합니다. 교체가 필요한 값은 없습니다. 비용을 줄이려 합니다.\n솔루션스 아키텍트는 무엇을 권장해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move the values to Systems Manager Parameter Store standard parameters",
          "ko": "값을 Systems Manager Parameter Store 표준 파라미터로 옮긴다"
        },
        {
          "k": "B",
          "en": "Enable rotation to justify the cost",
          "ko": "비용을 정당화하려고 교체를 켠다"
        },
        {
          "k": "C",
          "en": "Store the values in DynamoDB with encryption",
          "ko": "암호화한 DynamoDB에 값을 저장한다"
        },
        {
          "k": "D",
          "en": "Combine all values into one secret per Region",
          "ko": "리전마다 모든 값을 보안 암호 하나로 합친다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Secrets Manager charges per secret per month. **Parameter Store standard parameters** are free to store and well suited to non-secret configuration.",
        "ko": "Secrets Manager는 보안 암호마다 월 요금이 있습니다. **Parameter Store 표준 파라미터**는 저장이 무료이고 비밀이 아닌 구성 값에 잘 맞습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Adds Lambda cost and complexity.",
          "ko": "Lambda 비용과 복잡도만 늘어납니다."
        },
        "C": {
          "en": "Requires custom code for a solved problem.",
          "ko": "이미 해결된 문제에 직접 코드를 짜야 합니다."
        },
        "D": {
          "en": "Awkward to manage and still uses the wrong tool.",
          "ko": "관리하기 불편하고 여전히 맞지 않는 도구입니다."
        }
      }
    },
    {
      "id": "real4-2",
      "number": 2,
      "domain": "secure",
      "tags": [
        "CloudFront Managed Prefix List",
        "Security Group",
        "Origin Protection"
      ],
      "question": {
        "en": "An ALB is the origin for a CloudFront distribution. The company wants the ALB to accept HTTPS traffic only from CloudFront, so users cannot bypass CloudFront and its AWS WAF rules.\nWhich solution requires the LEAST ongoing maintenance?",
        "ko": "ALB가 CloudFront 배포의 원본입니다. 회사는 사용자가 CloudFront와 그 AWS WAF 규칙을 우회하지 못하도록, ALB가 CloudFront에서 오는 HTTPS 트래픽만 받게 하려 합니다.\n지속적인 유지 관리가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Allow 0.0.0.0/0 and rely on WAF",
          "ko": "0.0.0.0/0을 허용하고 WAF에 의존한다"
        },
        {
          "k": "B",
          "en": "Maintain a list of CloudFront IP ranges in the security group with a scheduled script",
          "ko": "예약 스크립트로 CloudFront IP 범위 목록을 보안 그룹에 유지한다"
        },
        {
          "k": "C",
          "en": "Reference the AWS-managed prefix list for CloudFront origin-facing servers in the ALB security group, and optionally require a secret custom header",
          "ko": "ALB 보안 그룹에서 CloudFront 원본 방향 서버용 AWS 관리형 접두사 목록을 참조하고, 필요하면 비밀 사용자 지정 헤더도 요구한다"
        },
        {
          "k": "D",
          "en": "Make the ALB internal",
          "ko": "ALB를 내부용으로 만든다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "The **com.amazonaws.global.cloudfront.origin-facing** managed prefix list is kept up to date by AWS. A **custom header** checked by the ALB further ensures traffic came through your distribution.",
        "ko": "**com.amazonaws.global.cloudfront.origin-facing** 관리형 접두사 목록은 AWS가 최신으로 유지합니다. ALB가 확인하는 **사용자 지정 헤더**까지 쓰면 트래픽이 자기 배포를 거쳤음을 더 확실히 보장합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Users can bypass CloudFront.",
          "ko": "사용자가 CloudFront를 우회할 수 있습니다."
        },
        "B": {
          "en": "Works but needs constant maintenance.",
          "ko": "동작은 하지만 계속 관리해야 합니다."
        },
        "D": {
          "en": "CloudFront cannot reach an internal ALB without VPC origins setup; not the intended answer here.",
          "ko": "VPC 원본 구성 없이는 CloudFront가 내부 ALB에 닿을 수 없어 여기서 의도한 답이 아닙니다."
        }
      }
    },
    {
      "id": "real4-3",
      "number": 3,
      "domain": "resilient",
      "tags": [
        "Amazon API Gateway",
        "Custom Domain",
        "Multi-Region Failover"
      ],
      "question": {
        "en": "A company deploys the same Regional API Gateway API in us-east-1 and us-west-2 with the custom domain api.example.com. Clients must keep using the same domain, and traffic must fail over to us-west-2 if us-east-1 becomes unhealthy.\nWhich solution meets these requirements?",
        "ko": "회사는 같은 리전 API Gateway API를 us-east-1과 us-west-2에 배포하고 사용자 지정 도메인 api.example.com을 씁니다. 클라이언트는 같은 도메인을 계속 써야 하고, us-east-1이 비정상이면 트래픽이 us-west-2로 넘어가야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Point the domain to both APIs with a simple record",
          "ko": "단순 레코드로 도메인을 두 API에 연결한다"
        },
        {
          "k": "B",
          "en": "Use an edge-optimized API in one Region",
          "ko": "한 리전에 엣지 최적화 API를 쓴다"
        },
        {
          "k": "C",
          "en": "Use an Application Load Balancer in front of both APIs",
          "ko": "두 API 앞에 Application Load Balancer를 둔다"
        },
        {
          "k": "D",
          "en": "Create the custom domain name in both Regions with Regional certificates, and use Route 53 failover records with health checks pointing to each Regional domain endpoint",
          "ko": "두 리전에 리전 인증서로 사용자 지정 도메인을 만들고, 각 리전 도메인 엔드포인트를 가리키는 상태 확인 기반 Route 53 장애 조치 레코드를 쓴다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **Regional custom domain** in each Region plus **Route 53 failover** routing (with health checks) lets the same hostname move between Regions automatically.",
        "ko": "리전마다 **리전 사용자 지정 도메인**을 두고 **Route 53 장애 조치** 라우팅(상태 확인 포함)을 쓰면, 같은 호스트 이름이 리전 사이를 자동으로 옮겨 갑니다."
      },
      "why_wrong": {
        "A": {
          "en": "Cannot point one simple record at two alias targets with health awareness.",
          "ko": "단순 레코드 하나로 상태를 고려해 두 별칭 대상을 가리킬 수 없습니다."
        },
        "B": {
          "en": "Still one Region.",
          "ko": "여전히 리전 하나입니다."
        },
        "C": {
          "en": "An ALB is regional and cannot front APIs in two Regions.",
          "ko": "ALB는 리전 리소스라 두 리전의 API를 앞단에서 받을 수 없습니다."
        }
      }
    },
    {
      "id": "real4-4",
      "number": 4,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon EBS",
        "EBS-Optimized",
        "Database on EC2"
      ],
      "question": {
        "en": "A self-managed PostgreSQL database on an older EC2 instance type shows high disk latency. CloudWatch shows the gp2 volume is hitting its IOPS limit and the instance is close to its EBS bandwidth limit.\nWhich actions will improve storage performance? (Choose two.)",
        "ko": "구형 EC2 인스턴스 유형의 자체 관리형 PostgreSQL에서 디스크 지연이 높습니다. CloudWatch를 보면 gp2 볼륨이 IOPS 한도에 닿고, 인스턴스도 EBS 대역폭 한도에 가깝습니다.\n스토리지 성능을 개선하는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Move to a current-generation, EBS-optimized instance type with higher EBS bandwidth",
          "ko": "EBS 대역폭이 더 큰 최신 세대 EBS 최적화 인스턴스 유형으로 옮긴다"
        },
        {
          "k": "B",
          "en": "Add a second network interface",
          "ko": "두 번째 네트워크 인터페이스를 추가한다"
        },
        {
          "k": "C",
          "en": "Change the volume to gp3 or io2 with the required provisioned IOPS",
          "ko": "볼륨을 필요한 IOPS를 프로비저닝한 gp3나 io2로 바꾼다"
        },
        {
          "k": "D",
          "en": "Change the volume to sc1",
          "ko": "볼륨을 sc1로 바꾼다"
        },
        {
          "k": "E",
          "en": "Enable EBS encryption",
          "ko": "EBS 암호화를 켠다"
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "Both limits must be lifted: the **instance's EBS bandwidth** (EBS-optimized, current generation) and the **volume's IOPS** (provisioned with gp3 or io2).",
        "ko": "두 한도를 모두 풀어야 합니다. **인스턴스의 EBS 대역폭**(EBS 최적화, 최신 세대)과 **볼륨의 IOPS**(gp3나 io2로 프로비저닝)입니다."
      },
      "why_wrong": {
        "B": {
          "en": "EBS traffic does not use extra ENIs.",
          "ko": "EBS 트래픽은 추가 ENI를 쓰지 않습니다."
        },
        "D": {
          "en": "Cold HDD with very low IOPS.",
          "ko": "IOPS가 매우 낮은 콜드 HDD입니다."
        },
        "E": {
          "en": "No performance gain.",
          "ko": "성능이 좋아지지 않습니다."
        }
      }
    },
    {
      "id": "real4-5",
      "number": 5,
      "domain": "secure",
      "tags": [
        "Amazon RDS",
        "Cross-Region Read Replica",
        "KMS"
      ],
      "question": {
        "en": "A company has an encrypted Amazon RDS for MySQL instance in us-east-1 using a customer managed KMS key. It wants to create a cross-Region read replica in eu-west-1.\nWhat is required for the replica's encryption?",
        "ko": "회사는 고객 관리형 KMS 키로 암호화한 Amazon RDS for MySQL 인스턴스가 us-east-1에 있습니다. eu-west-1에 리전 간 읽기 전용 복제본을 만들려 합니다.\n복제본 암호화에 필요한 것은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Encryption must be disabled on the source first",
          "ko": "먼저 원본의 암호화를 꺼야 한다"
        },
        {
          "k": "B",
          "en": "Specify a KMS key in eu-west-1 for the replica",
          "ko": "복제본용으로 eu-west-1의 KMS 키를 지정한다"
        },
        {
          "k": "C",
          "en": "The same KMS key ARN from us-east-1 must be used",
          "ko": "us-east-1의 같은 KMS 키 ARN을 써야 한다"
        },
        {
          "k": "D",
          "en": "The replica can be unencrypted",
          "ko": "복제본은 암호화하지 않아도 된다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "KMS keys are regional (unless multi-Region keys), so an encrypted cross-Region replica must use a **KMS key in the destination Region**.",
        "ko": "KMS 키는 리전 단위이므로(다중 리전 키 제외), 암호화된 리전 간 복제본은 **대상 리전의 KMS 키**를 써야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Encryption cannot be disabled on an existing instance and is not needed.",
          "ko": "기존 인스턴스의 암호화는 끌 수 없고 그럴 필요도 없습니다."
        },
        "C": {
          "en": "A single-Region key cannot be used in another Region.",
          "ko": "단일 리전 키는 다른 리전에서 쓸 수 없습니다."
        },
        "D": {
          "en": "Replicas of encrypted instances must be encrypted.",
          "ko": "암호화된 인스턴스의 복제본은 암호화되어야 합니다."
        }
      }
    },
    {
      "id": "real4-6",
      "number": 6,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Amazon SQS",
        "Idempotency",
        "Poison Messages"
      ],
      "question": {
        "en": "A payment worker consumes an SQS standard queue. Occasionally the same message is delivered twice, causing double charges, and some malformed messages fail repeatedly and block workers.\nWhich actions should be taken? (Choose two.)",
        "ko": "결제 워커가 SQS 표준 대기열을 소비합니다. 가끔 같은 메시지가 두 번 전달되어 이중 청구가 생기고, 형식이 잘못된 일부 메시지는 계속 실패해 워커를 막습니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Disable message retention",
          "ko": "메시지 보존을 끈다"
        },
        {
          "k": "B",
          "en": "Use SNS instead of SQS",
          "ko": "SQS 대신 SNS를 쓴다"
        },
        {
          "k": "C",
          "en": "Make processing idempotent, for example by recording processed message IDs with a DynamoDB conditional write",
          "ko": "예를 들어 처리한 메시지 ID를 DynamoDB 조건부 쓰기로 기록해 처리를 멱등하게 만든다"
        },
        {
          "k": "D",
          "en": "Configure a dead-letter queue with a maxReceiveCount",
          "ko": "maxReceiveCount를 둔 배달 못한 편지 대기열을 구성한다"
        },
        {
          "k": "E",
          "en": "Reduce the visibility timeout to 1 second",
          "ko": "가시성 제한 시간을 1초로 줄인다"
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": {
        "en": "Standard queues are **at-least-once**, so consumers must be **idempotent**. A **DLQ** moves repeatedly failing messages out of the main queue.",
        "ko": "표준 대기열은 **최소 1회 전달**이므로 소비자가 **멱등**해야 합니다. **DLQ**는 계속 실패하는 메시지를 주 대기열에서 빼냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Not possible and would lose messages.",
          "ko": "불가능하고 메시지를 잃게 됩니다."
        },
        "B": {
          "en": "Removes buffering and still delivers at least once.",
          "ko": "버퍼링이 사라지고 여전히 최소 1회 전달입니다."
        },
        "E": {
          "en": "Causes even more duplicate deliveries.",
          "ko": "중복 전달이 더 늘어납니다."
        }
      }
    },
    {
      "id": "real4-7",
      "number": 7,
      "domain": "performance",
      "tags": [
        "Amazon MemoryDB",
        "Durable In-Memory Database",
        "Microsecond Reads"
      ],
      "question": {
        "en": "A fintech company needs a primary database for account balances with microsecond read latency and single-digit millisecond writes, using Redis data structures. Data must be durable across Availability Zones and must not be lost if nodes fail.\nWhich service should be used?",
        "ko": "핀테크 회사는 Redis 자료 구조를 쓰면서 읽기 마이크로초, 쓰기 한 자릿수 밀리초 지연인 계좌 잔액용 기본 DB가 필요합니다. 데이터는 가용 영역에 걸쳐 내구성이 있어야 하고 노드가 장애 나도 잃으면 안 됩니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon ElastiCache for Memcached",
          "ko": "Amazon ElastiCache for Memcached"
        },
        {
          "k": "B",
          "en": "Amazon DynamoDB with DAX",
          "ko": "DAX를 쓰는 Amazon DynamoDB"
        },
        {
          "k": "C",
          "en": "Amazon RDS for PostgreSQL",
          "ko": "Amazon RDS for PostgreSQL"
        },
        {
          "k": "D",
          "en": "Amazon MemoryDB",
          "ko": "Amazon MemoryDB"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**MemoryDB** is a Redis-compatible, **durable** in-memory database that stores data in a Multi-AZ transaction log, so it can serve as a primary database with microsecond reads.",
        "ko": "**MemoryDB**는 Redis 호환이며 다중 AZ 트랜잭션 로그에 데이터를 저장하는 **내구성 있는** 인메모리 DB라, 마이크로초 읽기의 기본 DB로 쓸 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A cache without durability or Redis data structures.",
          "ko": "내구성도 Redis 자료 구조도 없는 캐시입니다."
        },
        "B": {
          "en": "Not Redis-compatible.",
          "ko": "Redis 호환이 아닙니다."
        },
        "C": {
          "en": "Millisecond latency and not Redis.",
          "ko": "지연이 밀리초 단위이고 Redis도 아닙니다."
        }
      }
    },
    {
      "id": "real4-8",
      "number": 8,
      "domain": "secure",
      "tags": [
        "Recycle Bin",
        "EBS Snapshots",
        "Accidental Deletion"
      ],
      "question": {
        "en": "An operator accidentally deleted several critical EBS snapshots and AMIs. The company wants a way to recover deleted snapshots and AMIs for up to 30 days after deletion.\nWhich feature should be configured?",
        "ko": "운영자가 실수로 중요한 EBS 스냅샷과 AMI 여러 개를 삭제했습니다. 회사는 삭제 후 최대 30일까지 삭제된 스냅샷과 AMI를 복구할 방법을 원합니다.\n어떤 기능을 구성해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "EBS Multi-Attach",
          "ko": "EBS Multi-Attach"
        },
        {
          "k": "B",
          "en": "Amazon Data Lifecycle Manager creation policies",
          "ko": "Amazon Data Lifecycle Manager 생성 정책"
        },
        {
          "k": "C",
          "en": "Recycle Bin retention rules for EBS snapshots and AMIs",
          "ko": "EBS 스냅샷과 AMI용 휴지통(Recycle Bin) 보존 규칙"
        },
        {
          "k": "D",
          "en": "S3 Versioning",
          "ko": "S3 버전 관리"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Recycle Bin** keeps deleted EBS snapshots and EBS-backed AMIs for a configured retention period, during which they can be restored.",
        "ko": "**휴지통(Recycle Bin)**은 삭제된 EBS 스냅샷과 EBS 기반 AMI를 정한 보존 기간 동안 보관하며, 그동안 복원할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Attaches a volume to multiple instances.",
          "ko": "볼륨을 여러 인스턴스에 연결하는 기능입니다."
        },
        "B": {
          "en": "Creates and deletes snapshots on a schedule; does not recover deleted ones.",
          "ko": "일정에 따라 스냅샷을 만들고 지울 뿐 삭제된 것을 복구하지 않습니다."
        },
        "D": {
          "en": "Applies to S3 objects, not snapshots you manage.",
          "ko": "S3 객체용이지 관리하는 스냅샷과 무관합니다."
        }
      }
    },
    {
      "id": "real4-9",
      "number": 9,
      "domain": "cost",
      "tags": [
        "Public IPv4 Addresses",
        "Elastic Load Balancing",
        "Cost Reduction"
      ],
      "question": {
        "en": "A cost review shows charges for hundreds of public IPv4 addresses. Most belong to EC2 instances in Auto Scaling groups that sit behind an internet-facing ALB and only need outbound access to AWS services and a few internet APIs.\nWhich change reduces these charges?",
        "ko": "비용 검토에서 수백 개 퍼블릭 IPv4 주소 요금이 나왔습니다. 대부분 인터넷용 ALB 뒤 Auto Scaling 그룹의 EC2 인스턴스 것이며, 이들은 AWS 서비스와 일부 인터넷 API로의 아웃바운드 접근만 필요합니다.\n이 요금을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use larger instances so fewer are needed",
          "ko": "더 큰 인스턴스를 써서 대수를 줄인다"
        },
        {
          "k": "B",
          "en": "Assign Elastic IP addresses to the instances instead",
          "ko": "대신 인스턴스에 탄력적 IP를 할당한다"
        },
        {
          "k": "C",
          "en": "Move the instances to private subnets without public IPs, using VPC endpoints for AWS services and a NAT gateway for the internet APIs",
          "ko": "인스턴스를 퍼블릭 IP 없는 프라이빗 서브넷으로 옮기고, AWS 서비스는 VPC 엔드포인트, 인터넷 API는 NAT 게이트웨이로 접근한다"
        },
        {
          "k": "D",
          "en": "Disable the ALB",
          "ko": "ALB를 끈다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "AWS charges for **every public IPv4 address**. Instances behind an ALB do not need one; private subnets with **gateway endpoints** and a **NAT gateway** keep outbound access with far fewer public IPs.",
        "ko": "AWS는 **모든 퍼블릭 IPv4 주소**에 요금을 매깁니다. ALB 뒤 인스턴스에는 필요 없으며, **게이트웨이 엔드포인트**와 **NAT 게이트웨이**가 있는 프라이빗 서브넷이면 훨씬 적은 퍼블릭 IP로 아웃바운드 접근을 유지합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Reduces but does not remove unnecessary public IPs, and may not fit the workload.",
          "ko": "줄일 수는 있어도 불필요한 퍼블릭 IP가 남고 워크로드에 안 맞을 수 있습니다."
        },
        "B": {
          "en": "Elastic IPs are public IPv4 addresses and are billed the same way.",
          "ko": "탄력적 IP도 퍼블릭 IPv4라 똑같이 과금됩니다."
        },
        "D": {
          "en": "Breaks the application.",
          "ko": "애플리케이션이 멈춥니다."
        }
      }
    },
    {
      "id": "real4-10",
      "number": 10,
      "domain": "resilient",
      "tags": [
        "Amazon SQS",
        "Message Retention",
        "Downstream Outage"
      ],
      "question": {
        "en": "A queue feeds an order system that may be offline for up to 10 days during a planned migration. No messages may be lost during that time, and the default queue settings are in use.\nWhat should be changed?",
        "ko": "대기열이 주문 시스템에 메시지를 공급하는데, 계획된 마이그레이션 동안 이 시스템이 최대 10일간 오프라인일 수 있습니다. 그동안 메시지가 유실되면 안 되며, 대기열은 기본 설정을 쓰고 있습니다.\n무엇을 바꿔야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the message retention period to 14 days",
          "ko": "메시지 보존 기간을 14일로 늘린다"
        },
        {
          "k": "B",
          "en": "Enable long polling",
          "ko": "긴 폴링을 켠다"
        },
        {
          "k": "C",
          "en": "Increase the visibility timeout to 12 hours",
          "ko": "가시성 제한 시간을 12시간으로 늘린다"
        },
        {
          "k": "D",
          "en": "Convert the queue to FIFO",
          "ko": "대기열을 FIFO로 바꾼다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "SQS keeps messages for **4 days by default**, up to a maximum of **14 days**. Raising retention to 14 days covers a 10-day outage.",
        "ko": "SQS는 메시지를 **기본 4일**, 최대 **14일**까지 보관합니다. 보존 기간을 14일로 늘리면 10일 중단을 견딜 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Does not extend retention.",
          "ko": "보존 기간이 늘지 않습니다."
        },
        "C": {
          "en": "Affects in-flight messages, not how long unread messages are kept.",
          "ko": "처리 중 메시지에만 영향을 주고 미처리 메시지 보관 기간과 무관합니다."
        },
        "D": {
          "en": "FIFO has the same retention limits.",
          "ko": "FIFO도 보존 한도가 같습니다."
        }
      }
    },
    {
      "id": "real4-11",
      "number": 11,
      "domain": "cost",
      "tags": [
        "Amazon Kinesis Data Streams",
        "Provisioned Mode",
        "Steady Throughput"
      ],
      "question": {
        "en": "A Kinesis data stream in on-demand mode ingests a steady 8 MB/s around the clock, and the traffic pattern has been flat for a year. The stream's cost is higher than expected.\nWhich change will MOST likely reduce cost?",
        "ko": "온디맨드 모드의 Kinesis 데이터 스트림이 24시간 내내 초당 8MB를 꾸준히 수집하며, 트래픽 패턴은 1년 동안 일정했습니다. 스트림 비용이 예상보다 높습니다.\n비용을 줄일 가능성이 가장 높은 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the retention period",
          "ko": "보존 기간을 늘린다"
        },
        {
          "k": "B",
          "en": "Move the stream to another Region",
          "ko": "스트림을 다른 리전으로 옮긴다"
        },
        {
          "k": "C",
          "en": "Switch to provisioned mode with enough shards for the steady load",
          "ko": "꾸준한 부하에 맞는 샤드 수로 프로비저닝 모드로 바꾼다"
        },
        {
          "k": "D",
          "en": "Add enhanced fan-out consumers",
          "ko": "향상된 팬아웃 소비자를 추가한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**On-demand** mode is convenient for unpredictable traffic, but for steady, predictable throughput **provisioned** shards are usually cheaper.",
        "ko": "**온디맨드** 모드는 예측하기 어려운 트래픽에 편하지만, 꾸준하고 예측 가능한 처리량에는 **프로비저닝** 샤드가 보통 더 쌉니다."
      },
      "why_wrong": {
        "A": {
          "en": "Extended retention costs more.",
          "ko": "보존 기간 연장은 비용이 더 듭니다."
        },
        "B": {
          "en": "Does not change the pricing model.",
          "ko": "요금 모델은 그대로입니다."
        },
        "D": {
          "en": "Adds per-consumer charges.",
          "ko": "소비자당 요금이 붙습니다."
        }
      }
    },
    {
      "id": "real4-12",
      "number": 12,
      "domain": "performance",
      "tags": [
        "Accelerated Computing",
        "GPU Instances",
        "Deep Learning Training"
      ],
      "question": {
        "en": "A data science team trains large deep learning models on CPU-based EC2 instances, and each training run takes two weeks. They want to reduce training time significantly.\nWhich instance choice is MOST appropriate?",
        "ko": "데이터 과학팀은 CPU 기반 EC2 인스턴스에서 대규모 딥러닝 모델을 학습시키며, 학습 한 번에 2주가 걸립니다. 학습 시간을 크게 줄이려 합니다.\n가장 적절한 인스턴스 선택은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Memory optimized R instances",
          "ko": "메모리 최적화 R 인스턴스"
        },
        {
          "k": "B",
          "en": "Storage optimized I instances",
          "ko": "스토리지 최적화 I 인스턴스"
        },
        {
          "k": "C",
          "en": "Burstable T instances",
          "ko": "버스트 가능 T 인스턴스"
        },
        {
          "k": "D",
          "en": "Accelerated computing instances with GPUs (for example, P family)",
          "ko": "GPU가 있는 가속 컴퓨팅 인스턴스(예: P 패밀리)"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Deep learning training is massively parallel matrix math that runs far faster on **GPU-based accelerated computing** instances such as the P family (or Trainium-based Trn instances).",
        "ko": "딥러닝 학습은 대규모 병렬 행렬 연산이라 P 패밀리(또는 Trainium 기반 Trn) 같은 **GPU 기반 가속 컴퓨팅** 인스턴스에서 훨씬 빠릅니다."
      },
      "why_wrong": {
        "A": {
          "en": "More memory does not accelerate training math.",
          "ko": "메모리가 많아도 학습 연산이 빨라지지 않습니다."
        },
        "B": {
          "en": "Optimized for local disk I/O.",
          "ko": "로컬 디스크 I/O용입니다."
        },
        "C": {
          "en": "For low baseline CPU workloads.",
          "ko": "기본 CPU 사용량이 낮은 워크로드용입니다."
        }
      }
    },
    {
      "id": "real4-13",
      "number": 13,
      "domain": "secure",
      "tags": [
        "VPC Endpoint Policy",
        "Data Exfiltration",
        "aws:ResourceOrgID"
      ],
      "question": {
        "en": "A security team worries that an insider could copy data from EC2 instances in a private VPC to a personal S3 bucket in another AWS account through the S3 gateway endpoint.\nWhich control prevents this while still allowing access to the company's own buckets?",
        "ko": "보안팀은 내부자가 S3 게이트웨이 엔드포인트를 통해 프라이빗 VPC의 EC2에서 다른 AWS 계정의 개인 S3 버킷으로 데이터를 복사할까 걱정합니다.\n회사 자체 버킷 접근은 허용하면서 이를 막는 통제는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable GuardDuty",
          "ko": "GuardDuty를 켠다"
        },
        {
          "k": "B",
          "en": "An S3 gateway endpoint policy that allows access only to buckets owned by the company's organization (aws:ResourceOrgID)",
          "ko": "회사 조직이 소유한 버킷(aws:ResourceOrgID)에만 접근을 허용하는 S3 게이트웨이 엔드포인트 정책"
        },
        {
          "k": "C",
          "en": "Enable S3 default encryption",
          "ko": "S3 기본 암호화를 켠다"
        },
        {
          "k": "D",
          "en": "A security group rule that blocks S3",
          "ko": "S3를 차단하는 보안 그룹 규칙"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **VPC endpoint policy** controls which S3 resources can be reached through the endpoint. Restricting it to buckets in the company's organization blocks uploads to outside buckets.",
        "ko": "**VPC 엔드포인트 정책**은 엔드포인트로 접근할 수 있는 S3 리소스를 제한합니다. 회사 조직의 버킷으로 제한하면 외부 버킷으로의 업로드가 막힙니다."
      },
      "why_wrong": {
        "A": {
          "en": "May detect but does not prevent.",
          "ko": "탐지는 할 수 있어도 막지는 못합니다."
        },
        "C": {
          "en": "Does not control destinations.",
          "ko": "목적지를 제어하지 않습니다."
        },
        "D": {
          "en": "Would block company buckets too and cannot filter by bucket owner.",
          "ko": "회사 버킷까지 막고 버킷 소유자 기준 필터링도 안 됩니다."
        }
      }
    },
    {
      "id": "real4-14",
      "number": 14,
      "domain": "resilient",
      "tags": [
        "Amazon EventBridge",
        "Retry Policy",
        "Dead-Letter Queue"
      ],
      "question": {
        "en": "An EventBridge rule sends events to an API destination at a partner. When the partner's API is down for a while, events are dropped after the default retries. The company needs to keep failed events for later replay.\nWhat should be configured?",
        "ko": "EventBridge 규칙이 파트너의 API 대상으로 이벤트를 보냅니다. 파트너 API가 한동안 다운되면 기본 재시도 후 이벤트가 버려집니다. 실패한 이벤트를 나중에 다시 보낼 수 있도록 보관해야 합니다.\n무엇을 구성해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A second event bus",
          "ko": "두 번째 이벤트 버스"
        },
        {
          "k": "B",
          "en": "CloudWatch Logs for the rule",
          "ko": "규칙에 CloudWatch Logs"
        },
        {
          "k": "C",
          "en": "A schedule expression on the rule",
          "ko": "규칙에 일정 표현식"
        },
        {
          "k": "D",
          "en": "A retry policy and a dead-letter queue (SQS) on the rule target",
          "ko": "규칙 대상에 재시도 정책과 배달 못한 편지 대기열(SQS)"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Each EventBridge target can have a **retry policy** (maximum age and attempts) and a **DLQ**. Events that still fail are sent to the SQS DLQ for later reprocessing.",
        "ko": "EventBridge 대상마다 **재시도 정책**(최대 기간과 횟수)과 **DLQ**를 둘 수 있습니다. 그래도 실패한 이벤트는 SQS DLQ로 가서 나중에 다시 처리할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not capture failed deliveries.",
          "ko": "전달 실패 이벤트를 붙잡지 못합니다."
        },
        "B": {
          "en": "Logs are not a replay mechanism for failed deliveries.",
          "ko": "로그는 실패한 전달을 다시 보내는 수단이 아닙니다."
        },
        "C": {
          "en": "Unrelated to failures.",
          "ko": "실패 처리와 무관합니다."
        }
      }
    },
    {
      "id": "real4-15",
      "number": 15,
      "domain": "secure",
      "tags": [
        "S3 Batch Operations",
        "Encrypt Existing Objects",
        "SSE-KMS"
      ],
      "question": {
        "en": "A company enabled SSE-KMS default encryption on a bucket that already contains 2 billion unencrypted objects. Auditors require all existing objects to be encrypted with the KMS key as well.\nWhat is the MOST efficient way to do this?",
        "ko": "회사는 암호화되지 않은 객체 20억 개가 이미 있는 버킷에 SSE-KMS 기본 암호화를 켰습니다. 감사인은 기존 객체도 모두 KMS 키로 암호화하라고 요구합니다.\n이를 처리하는 가장 효율적인 방법은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use S3 Batch Operations with an S3 Inventory report to copy objects in place with SSE-KMS",
          "ko": "S3 인벤토리 보고서와 S3 Batch Operations로 객체를 SSE-KMS로 그 자리에 복사한다"
        },
        {
          "k": "B",
          "en": "Download and re-upload every object from an EC2 instance",
          "ko": "EC2 인스턴스에서 모든 객체를 내려받았다가 다시 업로드한다"
        },
        {
          "k": "C",
          "en": "Default encryption automatically encrypts existing objects",
          "ko": "기본 암호화가 기존 객체도 자동으로 암호화한다"
        },
        {
          "k": "D",
          "en": "Enable S3 Versioning",
          "ko": "S3 버전 관리를 켠다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Default encryption applies only to **new** objects. **S3 Batch Operations** can run a Copy operation on billions of objects listed in an **Inventory** report, re-encrypting them in place.",
        "ko": "기본 암호화는 **새** 객체에만 적용됩니다. **S3 Batch Operations**는 **인벤토리** 보고서에 있는 수십억 개 객체에 복사 작업을 실행해 그 자리에서 다시 암호화합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Very slow and costly at this scale.",
          "ko": "이 규모에서는 매우 느리고 비쌉니다."
        },
        "C": {
          "en": "Existing objects are not changed.",
          "ko": "기존 객체는 바뀌지 않습니다."
        },
        "D": {
          "en": "Does not encrypt anything.",
          "ko": "아무것도 암호화하지 않습니다."
        }
      }
    },
    {
      "id": "real4-16",
      "number": 16,
      "domain": "performance",
      "tags": [
        "Amazon ElastiCache Serverless",
        "Unpredictable Load",
        "Caching"
      ],
      "question": {
        "en": "A new application needs a Redis-compatible cache, but the team cannot predict traffic and does not want to choose node types, shard counts or replicas. The cache must scale automatically within seconds.\nWhich solution meets these requirements?",
        "ko": "새 애플리케이션에 Redis 호환 캐시가 필요하지만, 팀은 트래픽을 예측할 수 없고 노드 유형, 샤드 수, 복제본을 고르고 싶지 않습니다. 캐시는 몇 초 안에 자동으로 확장되어야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon ElastiCache Serverless",
          "ko": "Amazon ElastiCache Serverless"
        },
        {
          "k": "B",
          "en": "DynamoDB Accelerator",
          "ko": "DynamoDB Accelerator"
        },
        {
          "k": "C",
          "en": "Redis installed on an EC2 Auto Scaling group",
          "ko": "EC2 Auto Scaling 그룹에 설치한 Redis"
        },
        {
          "k": "D",
          "en": "ElastiCache for Redis with a single large node",
          "ko": "큰 노드 하나의 ElastiCache for Redis"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**ElastiCache Serverless** removes capacity planning: it scales compute and memory automatically with demand and is highly available by default.",
        "ko": "**ElastiCache Serverless**는 용량 계획이 필요 없습니다. 수요에 따라 컴퓨팅과 메모리를 자동 확장하고 기본적으로 고가용성입니다."
      },
      "why_wrong": {
        "B": {
          "en": "DAX is only for DynamoDB and is not Redis-compatible.",
          "ko": "DAX는 DynamoDB 전용이고 Redis 호환이 아닙니다."
        },
        "C": {
          "en": "Self-managed clustering is complex.",
          "ko": "직접 클러스터링하는 것은 복잡합니다."
        },
        "D": {
          "en": "Requires sizing and can run out of capacity.",
          "ko": "크기를 정해야 하고 용량이 부족해질 수 있습니다."
        }
      }
    },
    {
      "id": "real4-17",
      "number": 17,
      "domain": "cost",
      "tags": [
        "AWS Lambda",
        "AWS Fargate",
        "Steady Workload"
      ],
      "question": {
        "en": "A service processes a constant stream of requests 24/7, keeping about 200 Lambda invocations running concurrently at all times with each request taking several seconds. The Lambda bill has become very large.\nWhich option is MOST likely to reduce cost?",
        "ko": "한 서비스가 연중무휴로 일정한 요청 흐름을 처리하며, 요청마다 몇 초씩 걸려 항상 약 200개의 Lambda 호출이 동시에 실행됩니다. Lambda 요금이 매우 커졌습니다.\n비용을 줄일 가능성이 가장 높은 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add an SQS queue in front of Lambda",
          "ko": "Lambda 앞에 SQS 대기열을 둔다"
        },
        {
          "k": "B",
          "en": "Run the service as containers on ECS with Fargate (or EC2) covered by a Compute Savings Plan",
          "ko": "Compute Savings Plan을 적용한 Fargate(또는 EC2) 기반 ECS 컨테이너로 서비스를 실행한다"
        },
        {
          "k": "C",
          "en": "Enable provisioned concurrency for 200",
          "ko": "프로비저닝된 동시성을 200으로 켠다"
        },
        {
          "k": "D",
          "en": "Increase Lambda memory",
          "ko": "Lambda 메모리를 늘린다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Lambda is cost-effective for spiky or idle-heavy workloads. For **constant, high utilization**, containers on Fargate or EC2 with **Savings Plans** usually cost much less per unit of compute.",
        "ko": "Lambda는 들쭉날쭉하거나 노는 시간이 많은 워크로드에 비용 효율적입니다. **꾸준하고 사용률이 높은** 경우에는 **Savings Plans**를 적용한 Fargate나 EC2 컨테이너가 컴퓨팅 단위당 보통 훨씬 쌉니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not reduce the amount of compute.",
          "ko": "컴퓨팅 양이 줄지 않습니다."
        },
        "C": {
          "en": "Provisioned concurrency is cheaper per GB-second when fully used, but still usually costs more than containers at constant load.",
          "ko": "완전히 쓰면 GB-초당 조금 싸지만, 일정한 부하에서는 보통 여전히 컨테이너보다 비쌉니다."
        },
        "D": {
          "en": "Higher memory raises the per-ms price; savings are uncertain.",
          "ko": "메모리를 늘리면 ms당 가격이 올라 절감이 불확실합니다."
        }
      }
    },
    {
      "id": "real4-18",
      "number": 18,
      "domain": "resilient",
      "tags": [
        "S3 Multi-Region Access Points",
        "Failover",
        "Active-Passive"
      ],
      "question": {
        "en": "An application reads and writes objects in S3 buckets in two Regions that replicate to each other. The company wants one global endpoint for the application and the ability to shift all traffic to the secondary Region within minutes during an outage.\nWhich solution meets these requirements?",
        "ko": "애플리케이션이 서로 복제하는 두 리전의 S3 버킷에 객체를 읽고 씁니다. 회사는 애플리케이션용 전역 엔드포인트 하나와, 장애 시 몇 분 안에 모든 트래픽을 보조 리전으로 옮기는 기능을 원합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "CloudFront with one bucket as the origin",
          "ko": "버킷 하나를 원본으로 둔 CloudFront"
        },
        {
          "k": "B",
          "en": "Two bucket endpoints hard-coded in the application",
          "ko": "애플리케이션에 두 버킷 엔드포인트를 하드코딩한다"
        },
        {
          "k": "C",
          "en": "S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration"
        },
        {
          "k": "D",
          "en": "An S3 Multi-Region Access Point with failover controls (active-passive routing)",
          "ko": "장애 조치 제어(액티브-패시브 라우팅)가 있는 S3 다중 리전 액세스 포인트"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **Multi-Region Access Point** provides a single global endpoint across buckets in several Regions, and **failover controls** let you switch routing between active and passive buckets in minutes.",
        "ko": "**다중 리전 액세스 포인트**는 여러 리전 버킷에 대한 전역 엔드포인트 하나를 제공하고, **장애 조치 제어**로 몇 분 안에 활성·대기 버킷 간 라우팅을 전환할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "One origin gives no Regional failover for writes.",
          "ko": "원본이 하나라 쓰기의 리전 장애 조치가 없습니다."
        },
        "B": {
          "en": "Failover requires application changes.",
          "ko": "장애 조치에 애플리케이션 변경이 필요합니다."
        },
        "C": {
          "en": "Speeds up uploads to one bucket; no failover.",
          "ko": "한 버킷 업로드만 빠르게 할 뿐 장애 조치가 없습니다."
        }
      }
    },
    {
      "id": "real4-19",
      "number": 19,
      "domain": "secure",
      "tags": [
        "IAM",
        "MFA Condition",
        "Sensitive Actions"
      ],
      "question": {
        "en": "Administrators must be able to view resources normally, but any attempt to terminate EC2 instances or delete S3 buckets must be denied unless the administrator signed in with MFA.\nHow should this be implemented?",
        "ko": "관리자는 평소처럼 리소스를 볼 수 있어야 하지만, EC2 인스턴스 종료나 S3 버킷 삭제는 MFA로 로그인한 경우가 아니면 거부되어야 합니다.\n어떻게 구현해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a policy statement that denies those actions when aws:MultiFactorAuthPresent is false or missing",
          "ko": "aws:MultiFactorAuthPresent가 false이거나 없으면 해당 작업을 거부하는 정책 문을 추가한다"
        },
        {
          "k": "B",
          "en": "Require MFA for all console logins only",
          "ko": "모든 콘솔 로그인에만 MFA를 요구한다"
        },
        {
          "k": "C",
          "en": "Enable S3 MFA Delete only",
          "ko": "S3 MFA Delete만 켠다"
        },
        {
          "k": "D",
          "en": "Use AWS Config to detect deletions",
          "ko": "AWS Config로 삭제를 탐지한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "The **aws:MultiFactorAuthPresent** condition key lets a policy deny specific high-risk actions for sessions that were not authenticated with MFA (using `BoolIfExists`).",
        "ko": "**aws:MultiFactorAuthPresent** 조건 키를 쓰면 MFA로 인증되지 않은 세션에 대해 특정 고위험 작업만 거부할 수 있습니다(`BoolIfExists` 사용)."
      },
      "why_wrong": {
        "B": {
          "en": "Does not cover API/CLI access and is not action-specific.",
          "ko": "API/CLI 접근을 다루지 못하고 작업별 제어도 아닙니다."
        },
        "C": {
          "en": "Covers only S3 version deletion.",
          "ko": "S3 버전 삭제만 다룹니다."
        },
        "D": {
          "en": "Detects after the fact.",
          "ko": "사후 탐지일 뿐입니다."
        }
      }
    },
    {
      "id": "real4-20",
      "number": 20,
      "domain": "performance",
      "tags": [
        "Amazon Neptune",
        "Graph Database",
        "Recommendations"
      ],
      "question": {
        "en": "A social network wants to recommend friends-of-friends and detect connected fraud rings. Queries traverse many relationships several levels deep, which is very slow with SQL joins in the current relational database.\nWhich database is BEST suited?",
        "ko": "소셜 네트워크는 친구의 친구를 추천하고 연결된 사기 조직을 탐지하려 합니다. 쿼리가 여러 단계 깊이의 관계를 많이 따라가는데, 현재 관계형 DB의 SQL 조인으로는 매우 느립니다.\n가장 적합한 데이터베이스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Aurora with more read replicas",
          "ko": "읽기 복제본을 늘린 Amazon Aurora"
        },
        {
          "k": "B",
          "en": "Amazon Timestream",
          "ko": "Amazon Timestream"
        },
        {
          "k": "C",
          "en": "Amazon DynamoDB",
          "ko": "Amazon DynamoDB"
        },
        {
          "k": "D",
          "en": "Amazon Neptune",
          "ko": "Amazon Neptune"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Neptune** is a graph database optimized for traversing highly connected data using Gremlin, openCypher or SPARQL, making multi-hop relationship queries fast.",
        "ko": "**Neptune**은 Gremlin, openCypher, SPARQL로 고도로 연결된 데이터를 탐색하도록 최적화된 그래프 DB라, 여러 단계 관계 쿼리가 빠릅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Replicas do not fix expensive recursive joins.",
          "ko": "복제본으로는 비싼 재귀 조인을 해결하지 못합니다."
        },
        "B": {
          "en": "Time-series data.",
          "ko": "시계열 데이터용입니다."
        },
        "C": {
          "en": "Key-value lookups, not graph traversal.",
          "ko": "키-값 조회용이지 그래프 탐색용이 아닙니다."
        }
      }
    },
    {
      "id": "real4-21",
      "number": 21,
      "domain": "cost",
      "tags": [
        "S3 Standard-IA",
        "Minimum Storage Duration",
        "Short-Lived Objects"
      ],
      "question": {
        "en": "An application writes temporary export files to S3 that are downloaded once and deleted after about 10 days. A developer proposes storing them in S3 Standard-IA from the start to save money.\nWhat is the BEST advice?",
        "ko": "애플리케이션은 한 번 내려받고 약 10일 뒤 삭제하는 임시 내보내기 파일을 S3에 씁니다. 한 개발자가 비용을 아끼려고 처음부터 S3 Standard-IA에 저장하자고 제안합니다.\n가장 좋은 조언은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use S3 One Zone-IA",
          "ko": "S3 One Zone-IA를 쓴다"
        },
        {
          "k": "B",
          "en": "Keep them in S3 Standard with a lifecycle expiration, because Standard-IA bills a 30-day minimum and retrieval fees",
          "ko": "Standard-IA는 최소 30일 과금과 검색 요금이 있으므로, 수명 주기 만료를 건 S3 Standard에 둔다"
        },
        {
          "k": "C",
          "en": "Use Standard-IA because it has the lowest storage price",
          "ko": "저장 가격이 가장 낮으니 Standard-IA를 쓴다"
        },
        {
          "k": "D",
          "en": "Use S3 Glacier Deep Archive",
          "ko": "S3 Glacier Deep Archive를 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Standard-IA charges for a **30-day minimum storage duration** plus per-GB retrieval. For files kept 10 days and read once, **S3 Standard** with an expiration rule is cheaper.",
        "ko": "Standard-IA는 **최소 30일 저장 기간** 요금과 GB당 검색 요금이 있습니다. 10일 보관 후 한 번 읽는 파일은 만료 규칙을 건 **S3 Standard**가 더 쌉니다."
      },
      "why_wrong": {
        "A": {
          "en": "Also has a 30-day minimum and retrieval fees.",
          "ko": "역시 최소 30일과 검색 요금이 있습니다."
        },
        "C": {
          "en": "Ignores the minimum duration and retrieval charges.",
          "ko": "최소 기간과 검색 요금을 무시합니다."
        },
        "D": {
          "en": "180-day minimum and hours to retrieve.",
          "ko": "최소 180일이고 검색에 몇 시간이 걸립니다."
        }
      }
    },
    {
      "id": "real4-22",
      "number": 22,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Amazon EBS",
        "Encryption",
        "Existing Volumes"
      ],
      "question": {
        "en": "An unencrypted EBS data volume is attached to a running EC2 instance. Policy now requires the data on it to be encrypted with a customer managed KMS key, with minimal downtime.\nWhich steps should be taken? (Choose two.)",
        "ko": "암호화되지 않은 EBS 데이터 볼륨이 실행 중인 EC2 인스턴스에 연결되어 있습니다. 이제 정책상 최소한의 중단으로 볼륨 데이터를 고객 관리형 KMS 키로 암호화해야 합니다.\n어떤 단계를 수행해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a snapshot of the volume and copy it with encryption using the customer managed key",
          "ko": "볼륨 스냅샷을 만들고 고객 관리형 키로 암호화해 복사한다"
        },
        {
          "k": "B",
          "en": "Enable encryption on the instance's network interface",
          "ko": "인스턴스 네트워크 인터페이스에서 암호화를 켠다"
        },
        {
          "k": "C",
          "en": "Create a new volume from the encrypted snapshot and swap it for the old volume",
          "ko": "암호화된 스냅샷으로 새 볼륨을 만들어 기존 볼륨과 교체한다"
        },
        {
          "k": "D",
          "en": "Change the volume type to io2",
          "ko": "볼륨 유형을 io2로 바꾼다"
        },
        {
          "k": "E",
          "en": "Modify the existing volume to enable encryption in place",
          "ko": "기존 볼륨을 수정해 그 자리에서 암호화를 켠다"
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "An existing volume cannot be encrypted in place. You **snapshot → encrypted copy → new volume**, then detach the old volume and attach the new one (a short maintenance window).",
        "ko": "기존 볼륨은 그 자리에서 암호화할 수 없습니다. **스냅샷 → 암호화 복사 → 새 볼륨** 순서로 만든 뒤, 기존 볼륨을 분리하고 새 볼륨을 연결합니다(짧은 유지 관리 시간 필요)."
      },
      "why_wrong": {
        "B": {
          "en": "No such feature for EBS encryption.",
          "ko": "EBS 암호화에 그런 기능은 없습니다."
        },
        "D": {
          "en": "Volume type does not change encryption.",
          "ko": "볼륨 유형은 암호화와 무관합니다."
        },
        "E": {
          "en": "Not supported.",
          "ko": "지원되지 않습니다."
        }
      }
    },
    {
      "id": "real4-23",
      "number": 23,
      "domain": "resilient",
      "tags": [
        "Amazon SNS FIFO",
        "Amazon SQS FIFO",
        "Ordered Fan-Out"
      ],
      "question": {
        "en": "A trading platform publishes price updates that several downstream systems must each receive in exactly the order they were published, with no duplicates.\nWhich solution meets these requirements?",
        "ko": "거래 플랫폼은 가격 업데이트를 발행하며, 여러 다운스트림 시스템이 각자 발행된 순서 그대로 중복 없이 받아야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "One SQS FIFO queue shared by all systems",
          "ko": "모든 시스템이 공유하는 SQS FIFO 대기열 하나"
        },
        {
          "k": "B",
          "en": "Amazon EventBridge with Lambda targets",
          "ko": "Lambda 대상이 있는 Amazon EventBridge"
        },
        {
          "k": "C",
          "en": "An SNS standard topic with SQS standard queues",
          "ko": "SQS 표준 대기열이 구독한 SNS 표준 주제"
        },
        {
          "k": "D",
          "en": "An SNS FIFO topic with an SQS FIFO queue subscribed for each system",
          "ko": "시스템마다 SQS FIFO 대기열이 구독한 SNS FIFO 주제"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**SNS FIFO** topics deliver messages in order and deduplicate them to subscribed **SQS FIFO** queues, giving ordered fan-out to multiple consumers.",
        "ko": "**SNS FIFO** 주제는 구독한 **SQS FIFO** 대기열로 메시지를 순서대로, 중복 없이 전달해 여러 소비자에게 순서가 보장된 팬아웃을 제공합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Each message would go to only one system.",
          "ko": "메시지마다 한 시스템만 받게 됩니다."
        },
        "B": {
          "en": "EventBridge does not guarantee ordering.",
          "ko": "EventBridge는 순서를 보장하지 않습니다."
        },
        "C": {
          "en": "Standard topics and queues do not guarantee order.",
          "ko": "표준 주제와 대기열은 순서를 보장하지 않습니다."
        }
      }
    },
    {
      "id": "real4-24",
      "number": 24,
      "domain": "performance",
      "tags": [
        "Amazon QuickSight",
        "SPICE",
        "Dashboards"
      ],
      "question": {
        "en": "Hundreds of business users open interactive dashboards built on data in Athena. Each dashboard load runs Athena queries, making dashboards slow and increasing query costs.\nWhich solution improves dashboard performance?",
        "ko": "수백 명의 비즈니스 사용자가 Athena 데이터로 만든 대화형 대시보드를 엽니다. 대시보드를 열 때마다 Athena 쿼리가 실행되어 대시보드가 느리고 쿼리 비용도 늘어납니다.\n대시보드 성능을 개선하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Build the dashboards in Amazon QuickSight and import the data into SPICE with scheduled refreshes",
          "ko": "Amazon QuickSight로 대시보드를 만들고 예약 새로 고침으로 데이터를 SPICE에 가져온다"
        },
        {
          "k": "B",
          "en": "Store the data in S3 Standard-IA",
          "ko": "데이터를 S3 Standard-IA에 저장한다"
        },
        {
          "k": "C",
          "en": "Use CloudFront in front of Athena",
          "ko": "Athena 앞에 CloudFront를 둔다"
        },
        {
          "k": "D",
          "en": "Increase Athena query concurrency",
          "ko": "Athena 쿼리 동시성을 늘린다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**SPICE** is QuickSight's in-memory engine. Data imported on a schedule is served from memory for fast interactive dashboards, without running Athena on every view.",
        "ko": "**SPICE**는 QuickSight의 인메모리 엔진입니다. 일정에 따라 가져온 데이터를 메모리에서 제공해, 볼 때마다 Athena를 실행하지 않고도 대화형 대시보드가 빠릅니다."
      },
      "why_wrong": {
        "B": {
          "en": "Slower and adds retrieval fees.",
          "ko": "더 느려지고 검색 요금이 붙습니다."
        },
        "C": {
          "en": "CloudFront cannot cache Athena queries.",
          "ko": "CloudFront는 Athena 쿼리를 캐시할 수 없습니다."
        },
        "D": {
          "en": "Each view still runs queries and costs money.",
          "ko": "볼 때마다 여전히 쿼리가 실행되고 비용이 듭니다."
        }
      }
    },
    {
      "id": "real4-25",
      "number": 25,
      "domain": "secure",
      "tags": [
        "S3 Access Points",
        "Shared Dataset",
        "Bucket Policy"
      ],
      "question": {
        "en": "A single S3 bucket holds a shared data lake used by 15 teams. Each team needs different permissions on different prefixes, and the bucket policy has become too large and complex to manage safely.\nWhich solution simplifies access management?",
        "ko": "S3 버킷 하나에 15개 팀이 쓰는 공유 데이터 레이크가 있습니다. 팀마다 다른 접두사에 다른 권한이 필요하고, 버킷 정책이 너무 크고 복잡해져 안전하게 관리하기 어렵습니다.\n접근 관리를 단순화하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Give all teams full access and rely on naming conventions",
          "ko": "모든 팀에 전체 권한을 주고 이름 규칙에 의존한다"
        },
        {
          "k": "B",
          "en": "Create an S3 access point for each team with its own access point policy",
          "ko": "팀마다 자체 액세스 포인트 정책이 있는 S3 액세스 포인트를 만든다"
        },
        {
          "k": "C",
          "en": "Create a separate bucket per team and copy the data",
          "ko": "팀마다 버킷을 따로 만들고 데이터를 복사한다"
        },
        {
          "k": "D",
          "en": "Use S3 ACLs on each object",
          "ko": "객체마다 S3 ACL을 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**S3 Access Points** give each application or team a dedicated endpoint with its own policy (and optionally VPC restriction), avoiding one huge bucket policy.",
        "ko": "**S3 액세스 포인트**는 애플리케이션이나 팀마다 자체 정책(선택적으로 VPC 제한 포함)이 있는 전용 엔드포인트를 줘서, 거대한 버킷 정책 하나를 피하게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Violates least privilege.",
          "ko": "최소 권한 원칙을 어깁니다."
        },
        "C": {
          "en": "Duplicates data and pipelines.",
          "ko": "데이터와 파이프라인이 중복됩니다."
        },
        "D": {
          "en": "ACLs are legacy, coarse and hard to manage at scale.",
          "ko": "ACL은 구식이고 거칠며 대규모 관리가 어렵습니다."
        }
      }
    },
    {
      "id": "real4-26",
      "number": 26,
      "domain": "resilient",
      "tags": [
        "EC2 Auto Scaling",
        "Health Check Grace Period",
        "Termination Loop"
      ],
      "question": {
        "en": "New instances in an Auto Scaling group take about 6 minutes to download dependencies and start the application. The group uses ELB health checks, and instances are being terminated and replaced repeatedly before they ever become healthy.\nWhat is the MOST likely fix?",
        "ko": "Auto Scaling 그룹의 새 인스턴스는 의존성을 내려받고 애플리케이션을 시작하는 데 약 6분이 걸립니다. 그룹은 ELB 상태 확인을 쓰며, 인스턴스가 정상이 되기도 전에 계속 종료되고 교체됩니다.\n가장 가능성 높은 해결책은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Reduce the ALB health check interval",
          "ko": "ALB 상태 확인 간격을 줄인다"
        },
        {
          "k": "B",
          "en": "Increase the health check grace period to longer than the startup time",
          "ko": "상태 확인 유예 기간을 시작 시간보다 길게 늘린다"
        },
        {
          "k": "C",
          "en": "Switch to EC2 status checks only",
          "ko": "EC2 상태 확인만 쓰도록 바꾼다"
        },
        {
          "k": "D",
          "en": "Increase the maximum capacity of the group",
          "ko": "그룹 최대 용량을 늘린다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "The **health check grace period** tells Auto Scaling to wait before acting on failed health checks for new instances. It must cover the application's startup time.",
        "ko": "**상태 확인 유예 기간**은 새 인스턴스의 상태 확인 실패에 반응하기 전에 기다릴 시간입니다. 애플리케이션 시작 시간보다 길어야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Makes instances fail checks sooner.",
          "ko": "상태 확인 실패가 더 빨리 납니다."
        },
        "C": {
          "en": "Would hide real application failures later.",
          "ko": "나중에 실제 애플리케이션 장애를 놓치게 됩니다."
        },
        "D": {
          "en": "More instances would loop the same way.",
          "ko": "인스턴스가 늘어도 똑같이 반복됩니다."
        }
      }
    },
    {
      "id": "real4-27",
      "number": 27,
      "domain": "performance",
      "tags": [
        "Amazon CloudFront",
        "Dynamic Content",
        "API Acceleration"
      ],
      "question": {
        "en": "A REST API hosted behind an ALB in us-east-1 serves personalized, uncacheable responses to users worldwide. Users in Asia experience high latency, mostly from TCP and TLS handshakes over long distances.\nWhich solution reduces latency without deploying the API in more Regions?",
        "ko": "us-east-1의 ALB 뒤 REST API는 전 세계 사용자에게 개인화된, 캐시할 수 없는 응답을 줍니다. 아시아 사용자는 지연이 큰데, 대부분 먼 거리의 TCP·TLS 핸드셰이크 때문입니다.\nAPI를 더 많은 리전에 배포하지 않고 지연을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable sticky sessions on the ALB",
          "ko": "ALB에 고정 세션을 켠다"
        },
        {
          "k": "B",
          "en": "Put a CloudFront distribution in front of the ALB with caching disabled for the API paths",
          "ko": "API 경로의 캐싱을 끈 CloudFront 배포를 ALB 앞에 둔다"
        },
        {
          "k": "C",
          "en": "Use S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration을 쓴다"
        },
        {
          "k": "D",
          "en": "Use larger instances",
          "ko": "더 큰 인스턴스를 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Even without caching, **CloudFront** terminates TCP/TLS at a nearby edge and reuses persistent, optimized connections over the AWS backbone to the origin, reducing round-trip latency.",
        "ko": "캐싱이 없어도 **CloudFront**는 가까운 엣지에서 TCP/TLS를 종료하고 AWS 백본을 통해 원본까지 최적화된 지속 연결을 재사용해 왕복 지연을 줄입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not affect network distance.",
          "ko": "네트워크 거리와 무관합니다."
        },
        "C": {
          "en": "Applies only to S3 uploads.",
          "ko": "S3 업로드에만 적용됩니다."
        },
        "D": {
          "en": "The bottleneck is network latency.",
          "ko": "병목은 네트워크 지연입니다."
        }
      }
    },
    {
      "id": "real4-28",
      "number": 28,
      "domain": "cost",
      "tags": [
        "Spot Instances",
        "Allocation Strategy",
        "Interruptions"
      ],
      "question": {
        "en": "A company runs a large Spot fleet for batch jobs. Jobs are frequently interrupted, which wastes compute because tasks restart. The company wants to keep using Spot but reduce interruptions.\nWhich change should be made?",
        "ko": "회사는 배치 작업용으로 대규모 스팟 플릿을 운영합니다. 작업이 자주 중단되어 다시 시작하느라 컴퓨팅이 낭비됩니다. 스팟을 계속 쓰면서 중단을 줄이려 합니다.\n어떤 변경을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use the lowest-price allocation strategy with a single instance type",
          "ko": "인스턴스 유형 하나로 최저 가격 할당 전략을 쓴다"
        },
        {
          "k": "B",
          "en": "Use the price-capacity-optimized allocation strategy across many instance types and AZs",
          "ko": "여러 인스턴스 유형과 AZ에 걸쳐 가격·용량 최적화 할당 전략을 쓴다"
        },
        {
          "k": "C",
          "en": "Switch all jobs to On-Demand",
          "ko": "모든 작업을 온디맨드로 바꾼다"
        },
        {
          "k": "D",
          "en": "Set a very high maximum Spot price",
          "ko": "스팟 최고 가격을 매우 높게 설정한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Price-capacity-optimized** launches Spot capacity from the pools with the most available capacity at low prices, and diversifying across many **instance types and AZs** further reduces interruptions.",
        "ko": "**가격·용량 최적화**는 가용 용량이 가장 많으면서 가격이 낮은 풀에서 스팟을 띄우고, 여러 **인스턴스 유형과 AZ**로 분산하면 중단이 더 줄어듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Concentrates on one pool and increases interruptions.",
          "ko": "한 풀에 몰려 중단이 늘어납니다."
        },
        "C": {
          "en": "Removes Spot savings.",
          "ko": "스팟 절감 효과가 사라집니다."
        },
        "D": {
          "en": "Interruptions are driven by capacity, not just price; this can raise cost.",
          "ko": "중단은 가격보다 용량 때문이고 비용만 오를 수 있습니다."
        }
      }
    },
    {
      "id": "real4-29",
      "number": 29,
      "domain": "secure",
      "tags": [
        "Service Control Policy",
        "Protect Security Services",
        "Guardrails"
      ],
      "question": {
        "en": "A company wants to ensure that no one in any member account, including account administrators, can disable CloudTrail, delete GuardDuty detectors, or leave the organization.\nWhich solution meets this requirement?",
        "ko": "회사는 계정 관리자를 포함해 어떤 멤버 계정의 누구도 CloudTrail을 끄거나, GuardDuty 탐지기를 삭제하거나, 조직을 탈퇴할 수 없게 하려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Config rules that alert on changes",
          "ko": "변경 시 알리는 AWS Config 규칙"
        },
        {
          "k": "B",
          "en": "An SCP that denies cloudtrail:StopLogging, cloudtrail:DeleteTrail, guardduty:DeleteDetector and organizations:LeaveOrganization",
          "ko": "cloudtrail:StopLogging, cloudtrail:DeleteTrail, guardduty:DeleteDetector, organizations:LeaveOrganization을 거부하는 SCP"
        },
        {
          "k": "C",
          "en": "A permissions boundary on all users",
          "ko": "모든 사용자에 권한 경계"
        },
        {
          "k": "D",
          "en": "IAM policies in each account",
          "ko": "계정마다 IAM 정책"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "An **SCP** applies to every principal in member accounts, including the account root user, and administrators in those accounts cannot remove it.",
        "ko": "**SCP**는 멤버 계정의 루트 사용자를 포함한 모든 보안 주체에 적용되고, 그 계정의 관리자가 제거할 수 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Detective only.",
          "ko": "탐지만 합니다."
        },
        "C": {
          "en": "Administrators can remove boundaries, and root is not affected.",
          "ko": "관리자가 경계를 제거할 수 있고 루트에는 적용되지 않습니다."
        },
        "D": {
          "en": "Account administrators can change their own IAM policies.",
          "ko": "계정 관리자는 자기 IAM 정책을 바꿀 수 있습니다."
        }
      }
    },
    {
      "id": "real4-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "DynamoDB Streams",
        "AWS Lambda",
        "Change Data Capture"
      ],
      "question": {
        "en": "An application writes orders to DynamoDB. A separate service must react to every new or changed order reliably, in order per item, without the application making a second call after each write.\nWhich solution meets these requirements?",
        "ko": "애플리케이션이 주문을 DynamoDB에 씁니다. 별도 서비스는 새 주문이나 변경된 주문마다 안정적으로 반응해야 하며 항목별 순서가 지켜져야 하고, 애플리케이션이 쓸 때마다 두 번째 호출을 하지 않아야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Scan the table every minute for changes",
          "ko": "1분마다 테이블을 Scan해 변경을 찾는다"
        },
        {
          "k": "B",
          "en": "Enable DynamoDB Streams and use it as an event source for a Lambda function",
          "ko": "DynamoDB Streams를 켜고 Lambda 함수의 이벤트 소스로 쓴다"
        },
        {
          "k": "C",
          "en": "Have the application also publish to SNS after each write",
          "ko": "애플리케이션이 쓸 때마다 SNS에도 발행한다"
        },
        {
          "k": "D",
          "en": "Enable DynamoDB TTL",
          "ko": "DynamoDB TTL을 켠다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**DynamoDB Streams** captures every item-level change in order per item, and Lambda polls it with retries, so no extra call is needed from the writer.",
        "ko": "**DynamoDB Streams**는 항목 수준의 모든 변경을 항목별 순서대로 캡처하고, Lambda가 재시도와 함께 폴링하므로 쓰는 쪽에서 추가 호출이 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Expensive, slow and can miss intermediate changes.",
          "ko": "비싸고 느리며 중간 변경을 놓칠 수 있습니다."
        },
        "C": {
          "en": "Requires a second call and can be inconsistent if one call fails.",
          "ko": "두 번째 호출이 필요하고 한쪽이 실패하면 불일치가 생깁니다."
        },
        "D": {
          "en": "Expires items; it is not change capture.",
          "ko": "항목을 만료시킬 뿐 변경 캡처가 아닙니다."
        }
      }
    },
    {
      "id": "real4-31",
      "number": 31,
      "domain": "cost",
      "tags": [
        "Amazon Lightsail",
        "Simple Website",
        "Predictable Pricing"
      ],
      "question": {
        "en": "A small bakery wants to run a simple WordPress website with low, steady traffic. The owner has little AWS experience and wants a low, predictable monthly price that bundles compute, storage and data transfer.\nWhich solution is MOST appropriate?",
        "ko": "작은 빵집은 트래픽이 적고 꾸준한 간단한 WordPress 웹사이트를 운영하려 합니다. 주인은 AWS 경험이 거의 없고, 컴퓨팅, 스토리지, 데이터 전송을 묶은 낮고 예측 가능한 월 요금을 원합니다.\n가장 적절한 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon EC2 with an Application Load Balancer and Amazon RDS Multi-AZ",
          "ko": "Application Load Balancer와 다중 AZ Amazon RDS를 쓰는 Amazon EC2"
        },
        {
          "k": "B",
          "en": "An Amazon Lightsail WordPress instance",
          "ko": "Amazon Lightsail WordPress 인스턴스"
        },
        {
          "k": "C",
          "en": "Amazon EKS",
          "ko": "Amazon EKS"
        },
        {
          "k": "D",
          "en": "AWS Outposts",
          "ko": "AWS Outposts"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Lightsail** offers preconfigured instances (including WordPress) with a fixed monthly price that bundles compute, SSD storage and a data transfer allowance.",
        "ko": "**Lightsail**은 WordPress를 포함한 사전 구성 인스턴스를 컴퓨팅, SSD 스토리지, 데이터 전송량을 묶은 고정 월 요금으로 제공합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Over-engineered and more expensive for this need.",
          "ko": "이 용도에는 과하고 더 비쌉니다."
        },
        "C": {
          "en": "Complex and costly for a simple site.",
          "ko": "간단한 사이트에 복잡하고 비쌉니다."
        },
        "D": {
          "en": "On-premises racks; far too expensive.",
          "ko": "온프레미스 랙이라 너무 비쌉니다."
        }
      }
    },
    {
      "id": "real4-32",
      "number": 32,
      "domain": "performance",
      "tags": [
        "Amazon SQS FIFO",
        "High Throughput Mode",
        "Message Groups"
      ],
      "question": {
        "en": "An order pipeline uses an SQS FIFO queue and is hitting throughput limits. Ordering is required only per customer, and the application currently uses the same message group ID for all messages.\nWhich change will MOST increase throughput while keeping the required ordering?",
        "ko": "주문 파이프라인은 SQS FIFO 대기열을 쓰는데 처리량 한도에 걸리고 있습니다. 순서는 고객별로만 필요하고, 현재 애플리케이션은 모든 메시지에 같은 메시지 그룹 ID를 씁니다.\n필요한 순서를 지키면서 처리량을 가장 크게 늘리는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Switch to a standard queue",
          "ko": "표준 대기열로 바꾼다"
        },
        {
          "k": "B",
          "en": "Use the customer ID as the message group ID and enable high throughput mode for the FIFO queue",
          "ko": "고객 ID를 메시지 그룹 ID로 쓰고 FIFO 대기열의 높은 처리량 모드를 켠다"
        },
        {
          "k": "C",
          "en": "Increase the visibility timeout",
          "ko": "가시성 제한 시간을 늘린다"
        },
        {
          "k": "D",
          "en": "Add a delay of 1 second to each message",
          "ko": "메시지마다 1초 지연을 둔다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Throughput in FIFO queues scales with the number of **message groups**. Using the customer ID allows parallel processing across customers, and **high throughput mode** raises per-queue limits.",
        "ko": "FIFO 대기열 처리량은 **메시지 그룹** 수에 따라 늘어납니다. 고객 ID를 쓰면 고객끼리 병렬 처리가 되고, **높은 처리량 모드**는 대기열당 한도를 높입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Loses ordering guarantees.",
          "ko": "순서 보장을 잃습니다."
        },
        "C": {
          "en": "Does not raise throughput.",
          "ko": "처리량이 늘지 않습니다."
        },
        "D": {
          "en": "Slows things down.",
          "ko": "더 느려집니다."
        }
      }
    },
    {
      "id": "real4-33",
      "number": 33,
      "domain": "secure",
      "tags": [
        "AWS Audit Manager",
        "Audit Evidence",
        "Compliance Frameworks"
      ],
      "question": {
        "en": "Before each annual PCI DSS audit, the security team spends weeks manually collecting screenshots and configuration evidence from AWS. The team wants evidence to be collected continuously and organized by control.\nWhich service should be used?",
        "ko": "매년 PCI DSS 감사 전에 보안팀은 몇 주 동안 AWS에서 스크린샷과 구성 증거를 수동으로 모읍니다. 증거가 지속적으로 수집되고 통제 항목별로 정리되기를 원합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Audit Manager",
          "ko": "AWS Audit Manager"
        },
        {
          "k": "B",
          "en": "Amazon Inspector",
          "ko": "Amazon Inspector"
        },
        {
          "k": "C",
          "en": "AWS Trusted Advisor",
          "ko": "AWS Trusted Advisor"
        },
        {
          "k": "D",
          "en": "AWS Artifact",
          "ko": "AWS Artifact"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Audit Manager** continuously collects evidence from Config, CloudTrail, Security Hub and more, and maps it to controls in prebuilt frameworks such as PCI DSS.",
        "ko": "**Audit Manager**는 Config, CloudTrail, Security Hub 등에서 증거를 지속적으로 수집해 PCI DSS 같은 사전 구성 프레임워크의 통제 항목에 매핑합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Vulnerability scanning only.",
          "ko": "취약점 스캔만 합니다."
        },
        "C": {
          "en": "Best-practice checks, not audit evidence management.",
          "ko": "모범 사례 점검이지 감사 증거 관리가 아닙니다."
        },
        "D": {
          "en": "Provides AWS's own compliance reports, not evidence about your resources.",
          "ko": "AWS 자체의 규정 준수 보고서를 줄 뿐 고객 리소스 증거가 아닙니다."
        }
      }
    },
    {
      "id": "real4-34",
      "number": 34,
      "domain": "secure",
      "tags": [
        "AWS CloudTrail",
        "Data Events",
        "S3 Object-Level Auditing"
      ],
      "question": {
        "en": "Auditors need a record of who read or deleted individual objects in a bucket containing financial reports. The company's existing CloudTrail trail records only management events.\nWhat should be done?",
        "ko": "감사인은 재무 보고서가 있는 버킷에서 누가 개별 객체를 읽거나 삭제했는지 기록을 요구합니다. 회사의 기존 CloudTrail 추적은 관리 이벤트만 기록합니다.\n무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable CloudTrail data events for S3 on that bucket",
          "ko": "해당 버킷에 대해 S3 CloudTrail 데이터 이벤트를 켠다"
        },
        {
          "k": "B",
          "en": "Enable S3 Inventory",
          "ko": "S3 인벤토리를 켠다"
        },
        {
          "k": "C",
          "en": "Enable AWS Config for the bucket",
          "ko": "버킷에 AWS Config를 켠다"
        },
        {
          "k": "D",
          "en": "Enable VPC Flow Logs",
          "ko": "VPC 흐름 로그를 켠다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**CloudTrail data events** record object-level API calls such as `GetObject`, `PutObject` and `DeleteObject`, including the caller identity.",
        "ko": "**CloudTrail 데이터 이벤트**는 `GetObject`, `PutObject`, `DeleteObject` 같은 객체 수준 API 호출을 호출자 정보와 함께 기록합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Lists objects; no access records.",
          "ko": "객체 목록일 뿐 접근 기록이 없습니다."
        },
        "C": {
          "en": "Records configuration, not object reads.",
          "ko": "구성을 기록할 뿐 객체 읽기는 기록하지 않습니다."
        },
        "D": {
          "en": "Network metadata only, no identities or object names.",
          "ko": "네트워크 메타데이터뿐이고 신원이나 객체 이름이 없습니다."
        }
      }
    },
    {
      "id": "real4-35",
      "number": 35,
      "domain": "resilient",
      "tags": [
        "Amazon Route 53",
        "Calculated Health Check",
        "Composite Health"
      ],
      "question": {
        "en": "An application in a Region is healthy only if its web tier, API tier and payment endpoint are all working. The company wants Route 53 to fail over to the DR Region if any two of the three components fail.\nWhich Route 53 feature should be used?",
        "ko": "한 리전의 애플리케이션은 웹 계층, API 계층, 결제 엔드포인트가 모두 동작해야 정상입니다. 회사는 세 구성 요소 중 둘이 실패하면 Route 53이 DR 리전으로 장애 조치하기를 원합니다.\n어떤 Route 53 기능을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Geoproximity routing",
          "ko": "지리 근접 라우팅"
        },
        {
          "k": "B",
          "en": "Three separate failover records",
          "ko": "장애 조치 레코드 세 개"
        },
        {
          "k": "C",
          "en": "A calculated health check that combines the three component health checks with a threshold",
          "ko": "세 구성 요소 상태 확인을 임계값과 함께 묶는 계산된 상태 확인"
        },
        {
          "k": "D",
          "en": "A single health check on the web tier",
          "ko": "웹 계층에만 상태 확인 하나"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **calculated health check** monitors other health checks and reports healthy based on how many child checks are healthy, so one record can reflect overall application health.",
        "ko": "**계산된 상태 확인**은 다른 상태 확인들을 감시하고 정상인 하위 확인 수에 따라 상태를 보고하므로, 레코드 하나가 애플리케이션 전체 상태를 반영할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Routes by location, not health.",
          "ko": "상태가 아니라 위치 기준입니다."
        },
        "B": {
          "en": "Records cannot combine components this way.",
          "ko": "레코드로는 이런 식으로 구성 요소를 묶을 수 없습니다."
        },
        "D": {
          "en": "Ignores API and payment failures.",
          "ko": "API와 결제 장애를 무시합니다."
        }
      }
    },
    {
      "id": "real4-36",
      "number": 36,
      "domain": "resilient",
      "tags": [
        "Amazon Route 53",
        "Weighted Routing",
        "Gradual Migration"
      ],
      "question": {
        "en": "A company is migrating its website from an on-premises environment to a new AWS environment. It wants to send 5% of users to AWS first, increase the share gradually, and be able to shift all traffic back quickly if problems appear.\nWhich solution meets these requirements?",
        "ko": "회사는 웹사이트를 온프레미스 환경에서 새 AWS 환경으로 옮기고 있습니다. 먼저 사용자 5%를 AWS로 보내고 점차 비율을 늘리며, 문제가 생기면 모든 트래픽을 빠르게 되돌리려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Route 53 geolocation records",
          "ko": "Route 53 지리적 위치 레코드"
        },
        {
          "k": "B",
          "en": "Route 53 multivalue answer records",
          "ko": "Route 53 다중 값 응답 레코드"
        },
        {
          "k": "C",
          "en": "Route 53 weighted records for the on-premises and AWS endpoints",
          "ko": "온프레미스와 AWS 엔드포인트에 대한 Route 53 가중치 레코드"
        },
        {
          "k": "D",
          "en": "A single CNAME changed at cutover",
          "ko": "전환 시점에 바꾸는 CNAME 하나"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Weighted routing** sends a configurable share of DNS answers to each endpoint, so traffic can be shifted gradually and rolled back by changing weights.",
        "ko": "**가중치 라우팅**은 엔드포인트마다 설정한 비율로 DNS 응답을 보내므로, 가중치만 바꿔 트래픽을 점진적으로 옮기거나 되돌릴 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Splits by location, not percentage.",
          "ko": "비율이 아니라 위치로 나눕니다."
        },
        "B": {
          "en": "Random selection without controlled percentages.",
          "ko": "비율 제어 없이 무작위로 고릅니다."
        },
        "D": {
          "en": "All-or-nothing cutover.",
          "ko": "전부 아니면 전무 방식의 전환입니다."
        }
      }
    },
    {
      "id": "real4-37",
      "number": 37,
      "domain": "cost",
      "tags": [
        "S3 Storage Classes",
        "Small Objects",
        "Minimum Billable Size"
      ],
      "question": {
        "en": "A bucket contains 500 million objects, most of them 20 KB JSON files that are rarely read. A lifecycle rule moved them to S3 Standard-IA, but the bill went up instead of down.\nWhat is the MOST likely reason?",
        "ko": "버킷에 객체 5억 개가 있고 대부분 거의 읽지 않는 20KB JSON 파일입니다. 수명 주기 규칙으로 S3 Standard-IA로 옮겼는데 요금이 줄기는커녕 올랐습니다.\n가장 가능성 높은 이유는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Standard-IA has higher storage prices than Standard",
          "ko": "Standard-IA의 저장 가격이 Standard보다 높다"
        },
        {
          "k": "B",
          "en": "Lifecycle rules double the storage",
          "ko": "수명 주기 규칙이 스토리지를 두 배로 만든다"
        },
        {
          "k": "C",
          "en": "Standard-IA bills each object as at least 128 KB, and transition requests are charged per object",
          "ko": "Standard-IA는 객체마다 최소 128KB로 과금하고, 전환 요청도 객체마다 요금이 붙는다"
        },
        {
          "k": "D",
          "en": "Versioning was enabled automatically",
          "ko": "버전 관리가 자동으로 켜졌다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Standard-IA has a **128 KB minimum billable object size**, so a 20 KB object is billed as 128 KB, and per-object **transition requests** add cost. Small objects are usually best left in Standard (or aggregated).",
        "ko": "Standard-IA는 **최소 과금 객체 크기가 128KB**라 20KB 객체도 128KB로 과금되고, 객체마다 **전환 요청** 비용도 붙습니다. 작은 객체는 보통 Standard에 두거나 묶는 편이 낫습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Standard-IA's per-GB storage price is lower.",
          "ko": "Standard-IA의 GB당 저장 가격은 더 낮습니다."
        },
        "B": {
          "en": "Lifecycle transitions do not duplicate data.",
          "ko": "수명 주기 전환은 데이터를 복제하지 않습니다."
        },
        "D": {
          "en": "Versioning is never enabled automatically.",
          "ko": "버전 관리는 자동으로 켜지지 않습니다."
        }
      }
    },
    {
      "id": "real4-38",
      "number": 38,
      "domain": "secure",
      "tags": [
        "SAML 2.0 Federation",
        "AWS STS",
        "Console Access"
      ],
      "question": {
        "en": "A company with a single AWS account uses a SAML 2.0 identity provider for all employees. It wants employees to sign in to the AWS Management Console with corporate credentials and receive permissions based on their IdP group, without creating IAM users.\nWhich solution meets these requirements?",
        "ko": "AWS 계정이 하나인 회사는 모든 직원에게 SAML 2.0 자격 증명 공급자를 씁니다. IAM 사용자를 만들지 않고 직원이 회사 자격 증명으로 AWS Management Console에 로그인하고, IdP 그룹에 따라 권한을 받게 하려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create IAM users and sync passwords from the IdP",
          "ko": "IAM 사용자를 만들고 IdP에서 암호를 동기화한다"
        },
        {
          "k": "B",
          "en": "Use Amazon Cognito user pools for console access",
          "ko": "콘솔 접근에 Amazon Cognito 사용자 풀을 쓴다"
        },
        {
          "k": "C",
          "en": "Create an IAM SAML identity provider and IAM roles that trust it, mapping IdP groups to roles (AssumeRoleWithSAML)",
          "ko": "IAM SAML 자격 증명 공급자와 이를 신뢰하는 IAM 역할을 만들고, IdP 그룹을 역할에 매핑한다(AssumeRoleWithSAML)"
        },
        {
          "k": "D",
          "en": "Share one IAM user among each department",
          "ko": "부서마다 IAM 사용자 하나를 공유한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "With **SAML federation**, the IdP's assertion is exchanged through **AssumeRoleWithSAML** for temporary credentials of the mapped role. IAM Identity Center is another option, especially for multiple accounts.",
        "ko": "**SAML 페더레이션**에서는 IdP의 어설션을 **AssumeRoleWithSAML**로 매핑된 역할의 임시 자격 증명으로 교환합니다. 계정이 여러 개라면 IAM Identity Center도 좋은 선택입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Creates long-lived IAM users, which they want to avoid.",
          "ko": "피하려는 장기 IAM 사용자를 만들게 됩니다."
        },
        "B": {
          "en": "Cognito is for application users, not console access.",
          "ko": "Cognito는 애플리케이션 사용자용이지 콘솔 접근용이 아닙니다."
        },
        "D": {
          "en": "Shared credentials break accountability.",
          "ko": "공유 자격 증명은 책임 추적을 깨뜨립니다."
        }
      }
    },
    {
      "id": "real4-39",
      "number": 39,
      "domain": "performance",
      "tags": [
        "Choose two",
        "WordPress",
        "Amazon CloudFront",
        "Amazon ElastiCache"
      ],
      "question": {
        "en": "A WordPress site on EC2 with Amazon RDS for MySQL becomes slow during traffic peaks. Most page views are anonymous and serve the same pages and media, and database CPU is high from repeated identical queries.\nWhich actions will MOST improve performance? (Choose two.)",
        "ko": "EC2와 Amazon RDS for MySQL로 운영하는 WordPress 사이트가 트래픽 피크 때 느려집니다. 페이지 조회 대부분은 익명이며 같은 페이지와 미디어를 제공하고, 반복되는 같은 쿼리로 DB CPU가 높습니다.\n성능을 가장 크게 개선하는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the RDS backup retention period",
          "ko": "RDS 백업 보존 기간을 늘린다"
        },
        {
          "k": "B",
          "en": "Store media on EBS gp2 volumes",
          "ko": "미디어를 EBS gp2 볼륨에 저장한다"
        },
        {
          "k": "C",
          "en": "Serve pages and media through Amazon CloudFront",
          "ko": "페이지와 미디어를 Amazon CloudFront로 제공한다"
        },
        {
          "k": "D",
          "en": "Add an ElastiCache object cache for database query results",
          "ko": "DB 쿼리 결과용 ElastiCache 객체 캐시를 추가한다"
        },
        {
          "k": "E",
          "en": "Enable Multi-AZ on the database",
          "ko": "DB에 다중 AZ를 켠다"
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": {
        "en": "**CloudFront** serves repeated anonymous pages and media from the edge, and an **ElastiCache** object cache removes repeated identical database queries.",
        "ko": "**CloudFront**는 반복되는 익명 페이지와 미디어를 엣지에서 제공하고, **ElastiCache** 객체 캐시는 반복되는 같은 DB 쿼리를 없앱니다."
      },
      "why_wrong": {
        "A": {
          "en": "Unrelated to performance.",
          "ko": "성능과 무관합니다."
        },
        "B": {
          "en": "Does not reduce load.",
          "ko": "부하가 줄지 않습니다."
        },
        "E": {
          "en": "Improves availability, not performance.",
          "ko": "가용성을 높일 뿐 성능과 무관합니다."
        }
      }
    },
    {
      "id": "real4-40",
      "number": 40,
      "domain": "secure",
      "tags": [
        "AWS Config",
        "Aggregator",
        "Multi-Account Compliance"
      ],
      "question": {
        "en": "A company has 80 accounts across 5 Regions. The compliance team needs a single view of AWS Config rule compliance and resource configurations across all accounts and Regions.\nWhat should be configured?",
        "ko": "회사는 5개 리전에 걸쳐 80개 계정이 있습니다. 규정 준수팀은 모든 계정과 리전의 AWS Config 규칙 준수 상태와 리소스 구성을 한 화면에서 봐야 합니다.\n무엇을 구성해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Log in to each account and Region separately",
          "ko": "계정과 리전마다 따로 로그인한다"
        },
        {
          "k": "B",
          "en": "Use Trusted Advisor",
          "ko": "Trusted Advisor를 쓴다"
        },
        {
          "k": "C",
          "en": "Use CloudWatch dashboards in each account",
          "ko": "계정마다 CloudWatch 대시보드를 쓴다"
        },
        {
          "k": "D",
          "en": "Create an AWS Config aggregator for the organization in a delegated administrator account",
          "ko": "위임된 관리자 계정에 조직용 AWS Config 애그리게이터를 만든다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **Config aggregator** collects configuration and compliance data from all accounts and Regions in the organization into one account for a central view.",
        "ko": "**Config 애그리게이터**는 조직의 모든 계정과 리전의 구성·규정 준수 데이터를 한 계정으로 모아 중앙에서 보게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Not practical for 400 account-Region pairs.",
          "ko": "계정-리전 조합 400개는 비현실적입니다."
        },
        "B": {
          "en": "Not a Config compliance view.",
          "ko": "Config 규정 준수 화면이 아닙니다."
        },
        "C": {
          "en": "Still per-account and not compliance data.",
          "ko": "여전히 계정별이고 규정 준수 데이터도 아닙니다."
        }
      }
    },
    {
      "id": "real4-41",
      "number": 41,
      "domain": "performance",
      "tags": [
        "Amazon Timestream",
        "Time Series",
        "IoT"
      ],
      "question": {
        "en": "An industrial company collects temperature and vibration readings from 100,000 sensors every second. Engineers query recent data for dashboards and run trend analysis over months, and old data should move to cheaper storage automatically.\nWhich database is MOST suitable?",
        "ko": "산업 회사는 센서 100,000개에서 매초 온도와 진동 측정값을 수집합니다. 엔지니어는 대시보드용으로 최근 데이터를 조회하고 몇 달에 걸친 추세를 분석하며, 오래된 데이터는 자동으로 더 싼 스토리지로 옮겨져야 합니다.\n가장 적합한 데이터베이스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Neptune",
          "ko": "Amazon Neptune"
        },
        {
          "k": "B",
          "en": "Amazon RDS for MySQL",
          "ko": "Amazon RDS for MySQL"
        },
        {
          "k": "C",
          "en": "Amazon Timestream",
          "ko": "Amazon Timestream"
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
        "en": "**Timestream** is a serverless time-series database with built-in time-series functions and automatic tiering from a memory store to a cost-optimized magnetic store.",
        "ko": "**Timestream**은 시계열 함수가 내장된 서버리스 시계열 DB로, 메모리 스토어에서 비용 최적화된 마그네틱 스토어로 데이터를 자동 계층화합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Graph database.",
          "ko": "그래프 DB입니다."
        },
        "B": {
          "en": "Struggles with this ingest rate and has no automatic tiering.",
          "ko": "이 수집 속도를 감당하기 어렵고 자동 계층화가 없습니다."
        },
        "D": {
          "en": "A cache, not long-term time-series storage.",
          "ko": "캐시이지 장기 시계열 저장소가 아닙니다."
        }
      }
    },
    {
      "id": "real4-42",
      "number": 42,
      "domain": "resilient",
      "tags": [
        "Amazon ElastiCache",
        "Global Datastore",
        "Cross-Region"
      ],
      "question": {
        "en": "A global application uses ElastiCache for Redis in us-east-1 for session data. The company is adding a DR Region and wants the cache data replicated there with low latency so the secondary Region can be promoted quickly during an outage.\nWhich solution meets these requirements?",
        "ko": "글로벌 애플리케이션은 us-east-1의 ElastiCache for Redis에 세션 데이터를 둡니다. 회사는 DR 리전을 추가하며, 장애 시 보조 리전을 빠르게 승격할 수 있도록 캐시 데이터를 낮은 지연으로 그곳에 복제하려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "ElastiCache Global Datastore with a secondary cluster in the DR Region",
          "ko": "DR 리전에 보조 클러스터를 둔 ElastiCache Global Datastore"
        },
        {
          "k": "B",
          "en": "Export Redis backups to S3 daily and restore in the DR Region",
          "ko": "매일 Redis 백업을 S3로 내보내 DR 리전에서 복원한다"
        },
        {
          "k": "C",
          "en": "Enable Multi-AZ only",
          "ko": "다중 AZ만 켠다"
        },
        {
          "k": "D",
          "en": "Use Memcached with client-side replication",
          "ko": "클라이언트 측 복제를 쓰는 Memcached"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Global Datastore** replicates Redis data to secondary Regions with typically sub-second lag, and a secondary cluster can be **promoted** to primary.",
        "ko": "**Global Datastore**는 보통 1초 미만 지연으로 Redis 데이터를 보조 리전에 복제하고, 보조 클러스터를 기본으로 **승격**할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "RPO of a day and slow recovery.",
          "ko": "RPO가 하루이고 복구가 느립니다."
        },
        "C": {
          "en": "Protects only within one Region.",
          "ko": "한 리전 안에서만 보호합니다."
        },
        "D": {
          "en": "Memcached has no replication; custom code is fragile.",
          "ko": "Memcached는 복제가 없고 직접 짠 코드는 취약합니다."
        }
      }
    },
    {
      "id": "real4-43",
      "number": 43,
      "domain": "resilient",
      "tags": [
        "AWS Lambda",
        "Aliases",
        "Canary Deployment"
      ],
      "question": {
        "en": "A team deploys new versions of a critical Lambda function several times a week. Some releases have caused errors for all users. The team wants to send 10% of traffic to a new version first and roll back automatically if errors increase.\nWhich solution meets these requirements?",
        "ko": "팀은 일주일에 여러 번 핵심 Lambda 함수의 새 버전을 배포합니다. 일부 릴리스가 모든 사용자에게 오류를 일으켰습니다. 먼저 트래픽 10%만 새 버전으로 보내고, 오류가 늘면 자동으로 롤백하려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Publish versions and use an alias with weighted traffic shifting through AWS CodeDeploy canary deployments with CloudWatch alarms",
          "ko": "버전을 게시하고, CloudWatch 경보가 걸린 AWS CodeDeploy 카나리 배포로 별칭의 가중치 트래픽을 이동한다"
        },
        {
          "k": "B",
          "en": "Update $LATEST directly",
          "ko": "$LATEST를 직접 갱신한다"
        },
        {
          "k": "C",
          "en": "Create a second function and use Route 53 weighted routing",
          "ko": "두 번째 함수를 만들고 Route 53 가중치 라우팅을 쓴다"
        },
        {
          "k": "D",
          "en": "Increase reserved concurrency for the new version",
          "ko": "새 버전의 예약된 동시성을 늘린다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A Lambda **alias** can split traffic between two **versions**. **CodeDeploy** automates canary or linear shifting and rolls back when **CloudWatch alarms** fire.",
        "ko": "Lambda **별칭**은 두 **버전** 사이에 트래픽을 나눌 수 있습니다. **CodeDeploy**는 카나리·선형 이동을 자동화하고 **CloudWatch 경보**가 울리면 롤백합니다."
      },
      "why_wrong": {
        "B": {
          "en": "All traffic gets the new code immediately.",
          "ko": "모든 트래픽이 즉시 새 코드를 받습니다."
        },
        "C": {
          "en": "Lambda functions behind API Gateway are not addressed by DNS like this; complex.",
          "ko": "API Gateway 뒤 Lambda는 이렇게 DNS로 다루지 않으며 복잡합니다."
        },
        "D": {
          "en": "Does not split traffic or roll back.",
          "ko": "트래픽을 나누거나 롤백하지 않습니다."
        }
      }
    },
    {
      "id": "real4-44",
      "number": 44,
      "domain": "cost",
      "tags": [
        "Amazon Aurora",
        "I/O-Optimized",
        "Storage Configuration"
      ],
      "question": {
        "en": "An Aurora PostgreSQL cluster runs an I/O-heavy workload. Analysis shows that I/O charges are more than 25% of the cluster's total Aurora cost and are hard to predict.\nWhich change will MOST likely reduce and stabilize cost?",
        "ko": "Aurora PostgreSQL 클러스터가 I/O가 많은 워크로드를 실행합니다. 분석해 보니 I/O 요금이 클러스터 Aurora 총비용의 25%를 넘고 예측하기도 어렵습니다.\n비용을 줄이고 안정화할 가능성이 가장 높은 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Switch the cluster storage configuration to Aurora I/O-Optimized",
          "ko": "클러스터 스토리지 구성을 Aurora I/O-Optimized로 바꾼다"
        },
        {
          "k": "B",
          "en": "Move to RDS for PostgreSQL with gp2 storage",
          "ko": "gp2 스토리지의 RDS for PostgreSQL로 옮긴다"
        },
        {
          "k": "C",
          "en": "Add more Aurora Replicas",
          "ko": "Aurora 복제본을 더 추가한다"
        },
        {
          "k": "D",
          "en": "Enable Performance Insights",
          "ko": "Performance Insights를 켠다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Aurora I/O-Optimized** has no charges for read/write I/O, with higher instance and storage prices; it is typically cheaper when I/O exceeds about **25%** of Aurora spend.",
        "ko": "**Aurora I/O-Optimized**는 읽기·쓰기 I/O 요금이 없고 인스턴스·스토리지 가격이 조금 높습니다. I/O가 Aurora 지출의 약 **25%**를 넘으면 보통 더 쌉니다."
      },
      "why_wrong": {
        "B": {
          "en": "A large migration with uncertain savings and lower performance.",
          "ko": "절감이 불확실하고 성능이 낮아지는 큰 마이그레이션입니다."
        },
        "C": {
          "en": "Adds instance cost.",
          "ko": "인스턴스 비용이 늘어납니다."
        },
        "D": {
          "en": "Monitoring only.",
          "ko": "모니터링일 뿐입니다."
        }
      }
    },
    {
      "id": "real4-45",
      "number": 45,
      "domain": "secure",
      "tags": [
        "AWS Artifact",
        "Compliance Reports",
        "Shared Responsibility"
      ],
      "question": {
        "en": "A customer's auditor asks for AWS's SOC 2 Type II report and PCI DSS Attestation of Compliance to evaluate the controls AWS operates under the shared responsibility model.\nWhere can the company obtain these documents?",
        "ko": "고객의 감사인이 공동 책임 모델에서 AWS가 운영하는 통제를 평가하려고 AWS의 SOC 2 Type II 보고서와 PCI DSS 준수 증명서를 요청합니다.\n회사는 이 문서를 어디에서 받을 수 있습니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Support Center only by phone",
          "ko": "전화로만 AWS Support Center"
        },
        {
          "k": "B",
          "en": "AWS Security Hub",
          "ko": "AWS Security Hub"
        },
        {
          "k": "C",
          "en": "AWS Audit Manager",
          "ko": "AWS Audit Manager"
        },
        {
          "k": "D",
          "en": "AWS Artifact",
          "ko": "AWS Artifact"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**AWS Artifact** is the self-service portal for AWS compliance reports (SOC, PCI, ISO) and agreements such as the BAA.",
        "ko": "**AWS Artifact**는 AWS 규정 준수 보고서(SOC, PCI, ISO)와 BAA 같은 계약을 받는 셀프서비스 포털입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Reports are available on demand in Artifact.",
          "ko": "보고서는 Artifact에서 바로 받을 수 있습니다."
        },
        "B": {
          "en": "Aggregates security findings in your accounts.",
          "ko": "고객 계정의 보안 탐지 결과를 모읍니다."
        },
        "C": {
          "en": "Collects evidence about your own resources.",
          "ko": "고객 자신의 리소스 증거를 수집합니다."
        }
      }
    },
    {
      "id": "real4-46",
      "number": 46,
      "domain": "performance",
      "tags": [
        "AWS Wavelength",
        "5G",
        "Mobile Edge"
      ],
      "question": {
        "en": "A company builds an augmented reality game for smartphones on a 5G network. Game logic must run within the mobile carrier's network to achieve the lowest possible latency to devices.\nWhich AWS offering should be used?",
        "ko": "회사는 5G 네트워크의 스마트폰용 증강 현실 게임을 만듭니다. 기기와의 지연을 가능한 한 낮추려면 게임 로직이 이동 통신사 네트워크 안에서 실행되어야 합니다.\n어떤 AWS 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Wavelength Zones",
          "ko": "AWS Wavelength 영역"
        },
        {
          "k": "B",
          "en": "AWS Outposts",
          "ko": "AWS Outposts"
        },
        {
          "k": "C",
          "en": "Amazon CloudFront",
          "ko": "Amazon CloudFront"
        },
        {
          "k": "D",
          "en": "AWS Local Zones",
          "ko": "AWS Local Zones"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Wavelength** embeds AWS compute and storage inside telecom providers' 5G networks, so traffic from mobile devices does not leave the carrier network.",
        "ko": "**Wavelength**는 AWS 컴퓨팅과 스토리지를 통신사 5G 네트워크 안에 두어, 모바일 기기 트래픽이 통신사 네트워크를 벗어나지 않게 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Racks in your own data center, not the carrier network.",
          "ko": "고객 데이터 센터의 랙이지 통신사 네트워크가 아닙니다."
        },
        "C": {
          "en": "A CDN, not compute inside the 5G network.",
          "ko": "CDN이지 5G 네트워크 안 컴퓨팅이 아닙니다."
        },
        "D": {
          "en": "Close to metro areas, but traffic still leaves the carrier network.",
          "ko": "대도시와 가깝지만 트래픽이 여전히 통신사 네트워크를 벗어납니다."
        }
      }
    },
    {
      "id": "real4-47",
      "number": 47,
      "domain": "performance",
      "tags": [
        "Amazon Managed Service for Apache Flink",
        "Stream Processing",
        "Real-Time Analytics"
      ],
      "question": {
        "en": "A payments company streams card transactions into Kinesis Data Streams. It must compute rolling 5-minute aggregates per card and flag anomalies within seconds, using SQL or Java with managed, stateful stream processing.\nWhich service should be used?",
        "ko": "결제 회사는 카드 거래를 Kinesis Data Streams로 스트리밍합니다. 카드별 5분 이동 집계를 계산하고 몇 초 안에 이상 거래를 표시해야 하며, 관리형 상태 저장 스트림 처리로 SQL이나 Java를 쓰려 합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Athena",
          "ko": "Amazon Athena"
        },
        {
          "k": "B",
          "en": "AWS Glue crawlers",
          "ko": "AWS Glue 크롤러"
        },
        {
          "k": "C",
          "en": "Amazon Redshift COPY",
          "ko": "Amazon Redshift COPY"
        },
        {
          "k": "D",
          "en": "Amazon Managed Service for Apache Flink",
          "ko": "Amazon Managed Service for Apache Flink"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Managed Service for Apache Flink** runs stateful stream processing with windowed aggregations over Kinesis or MSK data, producing results within seconds.",
        "ko": "**Managed Service for Apache Flink**는 Kinesis나 MSK 데이터에 대해 윈도 집계 같은 상태 저장 스트림 처리를 실행해 몇 초 안에 결과를 냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Queries data at rest in S3, not streams in real time.",
          "ko": "S3의 저장 데이터를 쿼리할 뿐 실시간 스트림이 아닙니다."
        },
        "B": {
          "en": "Catalogs data; no stream processing.",
          "ko": "데이터를 카탈로그화할 뿐 스트림 처리가 아닙니다."
        },
        "C": {
          "en": "Batch loading, not real-time.",
          "ko": "배치 적재이지 실시간이 아닙니다."
        }
      }
    },
    {
      "id": "real4-48",
      "number": 48,
      "domain": "secure",
      "tags": [
        "Amazon GuardDuty",
        "Malware Protection for S3",
        "File Uploads"
      ],
      "question": {
        "en": "A web application lets customers upload documents to an S3 bucket, and other systems process those files. The company must scan every new object for malware before it is processed, without managing scanning servers.\nWhich solution meets this requirement?",
        "ko": "웹 애플리케이션은 고객이 S3 버킷에 문서를 업로드하게 하고, 다른 시스템이 그 파일을 처리합니다. 회사는 스캔 서버를 관리하지 않고, 처리 전에 모든 새 객체를 악성 코드 검사해야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Object Lock",
          "ko": "S3 객체 잠금"
        },
        {
          "k": "B",
          "en": "Amazon Inspector",
          "ko": "Amazon Inspector"
        },
        {
          "k": "C",
          "en": "Amazon GuardDuty Malware Protection for S3, with processing triggered only by clean scan results (for example, by object tags)",
          "ko": "Amazon GuardDuty Malware Protection for S3를 쓰고, 깨끗한 스캔 결과(예: 객체 태그)일 때만 처리를 시작한다"
        },
        {
          "k": "D",
          "en": "Amazon Macie sensitive data discovery",
          "ko": "Amazon Macie 민감 데이터 검색"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**GuardDuty Malware Protection for S3** automatically scans newly uploaded objects and can tag them with the result, so downstream processing can act only on clean files.",
        "ko": "**GuardDuty Malware Protection for S3**는 새로 업로드된 객체를 자동 스캔하고 결과를 태그로 달 수 있어, 후속 처리가 깨끗한 파일만 다루게 할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Prevents deletion; does not scan.",
          "ko": "삭제를 막을 뿐 스캔하지 않습니다."
        },
        "B": {
          "en": "Scans workloads for CVEs, not uploaded files.",
          "ko": "워크로드의 CVE를 점검할 뿐 업로드 파일은 아닙니다."
        },
        "D": {
          "en": "Finds sensitive data, not malware.",
          "ko": "민감 데이터를 찾을 뿐 악성 코드는 보지 않습니다."
        }
      }
    },
    {
      "id": "real4-49",
      "number": 49,
      "domain": "cost",
      "tags": [
        "Application Load Balancer",
        "Host-Based Routing",
        "Consolidation"
      ],
      "question": {
        "en": "A company runs 25 small internal web applications, each behind its own Application Load Balancer, all in the same VPC. Each application receives little traffic, and ALB hourly charges are a noticeable cost.\nWhich change reduces cost while keeping the applications separate?",
        "ko": "회사는 같은 VPC에서 작은 내부 웹 애플리케이션 25개를 각자의 Application Load Balancer 뒤에서 운영합니다. 애플리케이션마다 트래픽이 적고 ALB 시간당 요금이 눈에 띄는 비용입니다.\n애플리케이션을 분리한 채로 비용을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Global Accelerator for each application",
          "ko": "애플리케이션마다 Global Accelerator를 쓴다"
        },
        {
          "k": "B",
          "en": "Give every instance an Elastic IP and remove the ALBs",
          "ko": "모든 인스턴스에 탄력적 IP를 주고 ALB를 없앤다"
        },
        {
          "k": "C",
          "en": "Replace each ALB with a Network Load Balancer",
          "ko": "ALB마다 Network Load Balancer로 바꾼다"
        },
        {
          "k": "D",
          "en": "Use a few shared ALBs with host-based routing rules and separate target groups per application",
          "ko": "애플리케이션별 대상 그룹과 호스트 기반 라우팅 규칙을 쓰는 공유 ALB 몇 개를 쓴다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "One ALB supports many **listener rules** and **target groups**, so host-based routing can serve many applications through a shared load balancer and cut fixed hourly charges.",
        "ko": "ALB 하나는 여러 **리스너 규칙**과 **대상 그룹**을 지원하므로, 호스트 기반 라우팅으로 많은 애플리케이션을 공유 로드 밸런서로 제공해 고정 시간당 요금을 줄일 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds cost.",
          "ko": "비용이 늘어납니다."
        },
        "B": {
          "en": "Loses load balancing and adds public IPv4 charges and exposure.",
          "ko": "로드 밸런싱을 잃고 퍼블릭 IPv4 요금과 노출이 늘어납니다."
        },
        "C": {
          "en": "Still 25 load balancers with hourly charges.",
          "ko": "여전히 시간당 요금이 붙는 로드 밸런서 25개입니다."
        }
      }
    },
    {
      "id": "real4-50",
      "number": 50,
      "domain": "resilient",
      "tags": [
        "Elastic Load Balancing",
        "Deregistration Delay",
        "Zero-Downtime Deployment"
      ],
      "question": {
        "en": "During rolling deployments, instances are removed from an ALB target group and terminated. Users with in-flight requests, such as large file downloads lasting up to 2 minutes, receive errors.\nWhat should be adjusted?",
        "ko": "롤링 배포 중에 인스턴스가 ALB 대상 그룹에서 제거되고 종료됩니다. 최대 2분 걸리는 대용량 파일 다운로드처럼 진행 중인 요청이 있는 사용자가 오류를 받습니다.\n무엇을 조정해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Cross-zone load balancing",
          "ko": "교차 영역 로드 밸런싱"
        },
        {
          "k": "B",
          "en": "Sticky session duration",
          "ko": "고정 세션 기간"
        },
        {
          "k": "C",
          "en": "The target group's deregistration delay (connection draining) to longer than 2 minutes",
          "ko": "대상 그룹의 등록 취소 지연(연결 드레이닝)을 2분보다 길게"
        },
        {
          "k": "D",
          "en": "The health check interval",
          "ko": "상태 확인 간격"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "The **deregistration delay** lets in-flight requests to a deregistering target complete before the target is removed, preventing dropped connections during deployments.",
        "ko": "**등록 취소 지연**은 등록 해제 중인 대상의 진행 중 요청이 끝날 때까지 기다린 뒤 대상을 제거해, 배포 중 연결이 끊기지 않게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Affects load distribution across AZs.",
          "ko": "AZ 간 부하 분산에만 영향을 줍니다."
        },
        "B": {
          "en": "Keeps users on a target but does not delay its removal.",
          "ko": "사용자를 대상에 붙여 둘 뿐 제거를 늦추지 않습니다."
        },
        "D": {
          "en": "Does not affect in-flight requests.",
          "ko": "진행 중 요청과 무관합니다."
        }
      }
    },
    {
      "id": "real4-51",
      "number": 51,
      "domain": "resilient",
      "tags": [
        "Amazon Keyspaces",
        "Apache Cassandra",
        "Serverless"
      ],
      "question": {
        "en": "A company runs a self-managed Apache Cassandra cluster on EC2 that requires constant patching, node replacement and capacity planning. It wants a highly available, serverless, Cassandra-compatible service so its CQL code can stay the same.\nWhich service should be used?",
        "ko": "회사는 EC2에서 자체 관리형 Apache Cassandra 클러스터를 운영하는데, 패치, 노드 교체, 용량 계획이 계속 필요합니다. CQL 코드를 그대로 쓸 수 있는 고가용성 서버리스 Cassandra 호환 서비스를 원합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Keyspaces (for Apache Cassandra)",
          "ko": "Amazon Keyspaces(Apache Cassandra용)"
        },
        {
          "k": "B",
          "en": "Amazon DocumentDB",
          "ko": "Amazon DocumentDB"
        },
        {
          "k": "C",
          "en": "Amazon Neptune",
          "ko": "Amazon Neptune"
        },
        {
          "k": "D",
          "en": "Amazon DynamoDB",
          "ko": "Amazon DynamoDB"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Amazon Keyspaces** is serverless and Cassandra-compatible (CQL), replicates data across three AZs, and scales automatically.",
        "ko": "**Amazon Keyspaces**는 서버리스이고 Cassandra(CQL) 호환이며, 데이터를 3개 AZ에 복제하고 자동으로 확장됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "MongoDB-compatible.",
          "ko": "MongoDB 호환입니다."
        },
        "C": {
          "en": "Graph database.",
          "ko": "그래프 데이터베이스입니다."
        },
        "D": {
          "en": "Not CQL-compatible; code changes needed.",
          "ko": "CQL 호환이 아니라 코드 변경이 필요합니다."
        }
      }
    },
    {
      "id": "real4-52",
      "number": 52,
      "domain": "secure",
      "tags": [
        "AWS Private CA",
        "Mutual TLS",
        "Internal Services"
      ],
      "question": {
        "en": "Hundreds of internal microservices must authenticate each other with mutual TLS using certificates from a private certificate authority. The company wants AWS to manage the CA infrastructure and wants certificates to renew automatically.\nWhich service should be used?",
        "ko": "수백 개의 내부 마이크로서비스가 프라이빗 인증 기관의 인증서로 상호 TLS 인증을 해야 합니다. 회사는 CA 인프라를 AWS가 관리하고 인증서가 자동 갱신되기를 원합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Private Certificate Authority with ACM-issued private certificates",
          "ko": "ACM이 발급하는 프라이빗 인증서와 AWS Private Certificate Authority"
        },
        {
          "k": "B",
          "en": "Self-signed certificates generated on each instance",
          "ko": "인스턴스마다 생성한 자체 서명 인증서"
        },
        {
          "k": "C",
          "en": "AWS KMS asymmetric keys",
          "ko": "AWS KMS 비대칭 키"
        },
        {
          "k": "D",
          "en": "Public certificates from AWS Certificate Manager",
          "ko": "AWS Certificate Manager의 퍼블릭 인증서"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**AWS Private CA** provides a managed private CA hierarchy, and **ACM** can issue and automatically renew private certificates from it for internal services.",
        "ko": "**AWS Private CA**는 관리형 프라이빗 CA 계층을 제공하고, **ACM**은 그 CA로 내부 서비스용 프라이빗 인증서를 발급하고 자동 갱신합니다."
      },
      "why_wrong": {
        "B": {
          "en": "No common trust chain and no automated renewal.",
          "ko": "공통 신뢰 체인이 없고 자동 갱신도 없습니다."
        },
        "C": {
          "en": "Keys alone are not certificates or a CA.",
          "ko": "키만으로는 인증서나 CA가 되지 않습니다."
        },
        "D": {
          "en": "Public certificates are for public domain names, not internal mTLS identities.",
          "ko": "퍼블릭 인증서는 공개 도메인용이지 내부 mTLS 신원용이 아닙니다."
        }
      }
    },
    {
      "id": "real4-53",
      "number": 53,
      "domain": "cost",
      "tags": [
        "Amazon ECR",
        "Lifecycle Policy",
        "Image Cleanup"
      ],
      "question": {
        "en": "A CI pipeline pushes a new container image to Amazon ECR on every commit, and repositories now hold tens of thousands of old images that are never used. Storage costs keep growing.\nWhat is the simplest way to control these costs?",
        "ko": "CI 파이프라인이 커밋마다 Amazon ECR에 새 컨테이너 이미지를 푸시해, 이제 저장소에 쓰지 않는 오래된 이미지가 수만 개 있습니다. 스토리지 비용이 계속 늘어납니다.\n이 비용을 통제하는 가장 간단한 방법은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable image scanning",
          "ko": "이미지 스캔을 켠다"
        },
        {
          "k": "B",
          "en": "Configure ECR lifecycle policies to expire untagged images and keep only the last N tagged images",
          "ko": "태그 없는 이미지는 만료시키고 태그된 최신 N개만 남기는 ECR 수명 주기 정책을 구성한다"
        },
        {
          "k": "C",
          "en": "Delete images manually each quarter",
          "ko": "분기마다 이미지를 수동으로 삭제한다"
        },
        {
          "k": "D",
          "en": "Move images to S3 Glacier",
          "ko": "이미지를 S3 Glacier로 옮긴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**ECR lifecycle policies** automatically expire images by age, count or tag status, keeping repositories small with no manual work.",
        "ko": "**ECR 수명 주기 정책**은 기간, 개수, 태그 상태에 따라 이미지를 자동 만료시켜 수작업 없이 저장소를 작게 유지합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Security feature, not cost control.",
          "ko": "보안 기능이지 비용 통제가 아닙니다."
        },
        "C": {
          "en": "Manual and error-prone.",
          "ko": "수작업이고 실수하기 쉽습니다."
        },
        "D": {
          "en": "Not a supported ECR feature.",
          "ko": "ECR이 지원하는 기능이 아닙니다."
        }
      }
    },
    {
      "id": "real4-54",
      "number": 54,
      "domain": "performance",
      "tags": [
        "AWS Local Zones",
        "Ultra-Low Latency",
        "Metro Area"
      ],
      "question": {
        "en": "A film studio in Los Angeles wants artists to run graphics workstations on EC2 with single-digit millisecond latency from their offices. The nearest AWS Region adds too much latency.\nWhich solution meets this requirement?",
        "ko": "로스앤젤레스의 영화 스튜디오는 아티스트가 사무실에서 한 자릿수 밀리초 지연으로 EC2 그래픽 워크스테이션을 쓰기를 원합니다. 가장 가까운 AWS 리전은 지연이 너무 큽니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use CloudFront in front of the workstations",
          "ko": "워크스테이션 앞에 CloudFront를 둔다"
        },
        {
          "k": "B",
          "en": "Deploy the instances in the AWS Local Zone in Los Angeles",
          "ko": "로스앤젤레스의 AWS Local Zone에 인스턴스를 배포한다"
        },
        {
          "k": "C",
          "en": "Use AWS Global Accelerator",
          "ko": "AWS Global Accelerator를 쓴다"
        },
        {
          "k": "D",
          "en": "Use a larger instance type in the Region",
          "ko": "리전에서 더 큰 인스턴스 유형을 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Local Zones** place compute, storage and other services in large metro areas close to end users, providing single-digit millisecond latency for latency-sensitive workloads.",
        "ko": "**Local Zones**는 컴퓨팅, 스토리지 등을 최종 사용자와 가까운 대도시에 두어, 지연에 민감한 워크로드에 한 자릿수 밀리초 지연을 제공합니다."
      },
      "why_wrong": {
        "A": {
          "en": "CloudFront caches content; it does not host interactive workstations.",
          "ko": "CloudFront는 콘텐츠를 캐시할 뿐 대화형 워크스테이션을 호스팅하지 않습니다."
        },
        "C": {
          "en": "Improves the path to the Region, but the Region is still far away.",
          "ko": "리전까지 경로는 개선되지만 리전 자체가 여전히 멉니다."
        },
        "D": {
          "en": "Distance is the issue, not size.",
          "ko": "문제는 크기가 아니라 거리입니다."
        }
      }
    },
    {
      "id": "real4-55",
      "number": 55,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Credential Stuffing",
        "Amazon Cognito",
        "AWS WAF"
      ],
      "question": {
        "en": "A consumer web app using an Amazon Cognito user pool is hit by credential-stuffing attacks that try leaked username/password pairs against the login endpoint. The company wants to reduce account takeovers.\nWhich actions should be taken? (Choose two.)",
        "ko": "Amazon Cognito 사용자 풀을 쓰는 소비자 웹 앱이 유출된 사용자 이름·암호 조합을 로그인 엔드포인트에 대입하는 크리덴셜 스터핑 공격을 받고 있습니다. 회사는 계정 탈취를 줄이려 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Disable the hosted UI",
          "ko": "호스팅 UI를 끈다"
        },
        {
          "k": "B",
          "en": "Enable S3 Block Public Access",
          "ko": "S3 퍼블릭 액세스 차단을 켠다"
        },
        {
          "k": "C",
          "en": "Enable MFA for the user pool",
          "ko": "사용자 풀에 MFA를 켠다"
        },
        {
          "k": "D",
          "en": "Add the AWS WAF Account Takeover Prevention (ATP) managed rule group in front of the login endpoint",
          "ko": "로그인 엔드포인트 앞에 AWS WAF 계정 탈취 방지(ATP) 관리형 규칙 그룹을 추가한다"
        },
        {
          "k": "E",
          "en": "Increase the password minimum length to 6",
          "ko": "암호 최소 길이를 6으로 늘린다"
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": {
        "en": "**MFA** stops attackers who have only a stolen password. The **WAF ATP** rule group inspects login attempts and blocks requests using compromised credentials or abnormal patterns.",
        "ko": "**MFA**는 훔친 암호만 가진 공격자를 막습니다. **WAF ATP** 규칙 그룹은 로그인 시도를 검사해 유출된 자격 증명이나 비정상 패턴의 요청을 차단합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Attackers can call the APIs directly.",
          "ko": "공격자가 API를 직접 호출할 수 있습니다."
        },
        "B": {
          "en": "Unrelated to login attacks.",
          "ko": "로그인 공격과 무관합니다."
        },
        "E": {
          "en": "Six characters is weak and does not stop leaked-password reuse.",
          "ko": "6자는 약하고 유출된 암호 재사용을 막지 못합니다."
        }
      }
    },
    {
      "id": "real4-56",
      "number": 56,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Amazon EC2",
        "Cross-Region Recovery",
        "AWS Backup"
      ],
      "question": {
        "en": "A stateful application runs on a few EC2 instances with large EBS volumes in us-east-1. The company needs to recover it in us-west-2 within 4 hours after a Regional failure, with no more than 1 hour of data loss, at low cost.\nWhich actions should be taken? (Choose two.)",
        "ko": "상태 저장 애플리케이션이 us-east-1에서 대용량 EBS 볼륨이 있는 EC2 몇 대로 실행됩니다. 리전 장애 후 4시간 안에 us-west-2에서 복구해야 하고, 데이터 손실은 1시간 이내여야 하며, 비용은 낮아야 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Take weekly snapshots",
          "ko": "매주 스냅샷을 만든다"
        },
        {
          "k": "B",
          "en": "Enable EBS Multi-Attach",
          "ko": "EBS Multi-Attach를 켠다"
        },
        {
          "k": "C",
          "en": "Use AWS Backup to take hourly backups of the instances and copy them to us-west-2",
          "ko": "AWS Backup으로 인스턴스를 매시간 백업하고 us-west-2로 복사한다"
        },
        {
          "k": "D",
          "en": "Define the networking and launch configuration in AWS CloudFormation so the stack can be deployed in us-west-2 during recovery",
          "ko": "복구 때 us-west-2에 배포할 수 있도록 네트워크와 시작 구성을 AWS CloudFormation으로 정의한다"
        },
        {
          "k": "E",
          "en": "Run a full-size copy of the application in us-west-2 at all times",
          "ko": "us-west-2에 전체 규모 사본을 상시 실행한다"
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": {
        "en": "**Hourly cross-Region backups** meet the 1-hour RPO cheaply, and **infrastructure as code** lets the environment be rebuilt from those backups well within 4 hours.",
        "ko": "**매시간 리전 간 백업**으로 1시간 RPO를 저렴하게 맞추고, **코드형 인프라**로 그 백업에서 4시간 안에 환경을 다시 만들 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "RPO of up to a week.",
          "ko": "RPO가 최대 일주일입니다."
        },
        "B": {
          "en": "Works within one AZ only.",
          "ko": "한 AZ 안에서만 동작합니다."
        },
        "E": {
          "en": "Meets the goals but at much higher cost.",
          "ko": "목표는 맞추지만 비용이 훨씬 큽니다."
        }
      }
    },
    {
      "id": "real4-57",
      "number": 57,
      "domain": "secure",
      "tags": [
        "Amazon CloudFront",
        "Field-Level Encryption",
        "Sensitive Data"
      ],
      "question": {
        "en": "A checkout form submits credit card numbers through CloudFront to a web tier, which passes them to a payment microservice. Only the payment microservice should ever be able to read the card number, even if the web tier is compromised.\nWhich solution meets this requirement?",
        "ko": "결제 양식은 CloudFront를 거쳐 웹 계층으로 신용카드 번호를 보내고, 웹 계층은 이를 결제 마이크로서비스로 넘깁니다. 웹 계층이 침해되더라도 카드 번호는 결제 마이크로서비스만 읽을 수 있어야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Encrypt the web tier's EBS volumes",
          "ko": "웹 계층 EBS 볼륨을 암호화한다"
        },
        {
          "k": "B",
          "en": "Use AWS WAF to block requests containing card numbers",
          "ko": "카드 번호가 든 요청을 AWS WAF로 차단한다"
        },
        {
          "k": "C",
          "en": "Configure CloudFront field-level encryption with a public key, and give the private key only to the payment microservice",
          "ko": "공개 키로 CloudFront 필드 수준 암호화를 구성하고, 개인 키는 결제 마이크로서비스에만 준다"
        },
        {
          "k": "D",
          "en": "Use HTTPS between viewers and CloudFront",
          "ko": "뷰어와 CloudFront 사이에 HTTPS를 쓴다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Field-level encryption** encrypts specific POST fields at the edge with a public key, so they stay encrypted through every tier until the service holding the **private key** decrypts them.",
        "ko": "**필드 수준 암호화**는 엣지에서 공개 키로 특정 POST 필드를 암호화하므로, **개인 키**를 가진 서비스가 복호화할 때까지 모든 계층에서 암호화된 상태로 유지됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Encryption at rest does not protect data in memory or transit.",
          "ko": "저장 데이터 암호화는 메모리나 전송 중 데이터를 보호하지 않습니다."
        },
        "B": {
          "en": "Would block legitimate payments.",
          "ko": "정상 결제까지 막습니다."
        },
        "D": {
          "en": "TLS ends at CloudFront and the origin; the web tier sees plaintext.",
          "ko": "TLS는 CloudFront와 원본에서 끝나 웹 계층은 평문을 봅니다."
        }
      }
    },
    {
      "id": "real4-58",
      "number": 58,
      "domain": "performance",
      "tags": [
        "Amazon DocumentDB",
        "JSON Documents",
        "MongoDB Compatibility"
      ],
      "question": {
        "en": "A content platform stores flexible JSON product documents and uses MongoDB drivers and queries. It needs a managed database that scales reads with up to 15 replicas and keeps storage replicated across three AZs.\nWhich service should be used?",
        "ko": "콘텐츠 플랫폼은 유연한 JSON 상품 문서를 저장하고 MongoDB 드라이버와 쿼리를 씁니다. 최대 15개 복제본으로 읽기를 확장하고 스토리지를 3개 AZ에 복제하는 관리형 DB가 필요합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Redshift",
          "ko": "Amazon Redshift"
        },
        {
          "k": "B",
          "en": "Amazon Keyspaces",
          "ko": "Amazon Keyspaces"
        },
        {
          "k": "C",
          "en": "Amazon Neptune",
          "ko": "Amazon Neptune"
        },
        {
          "k": "D",
          "en": "Amazon DocumentDB (with MongoDB compatibility)",
          "ko": "Amazon DocumentDB(MongoDB 호환)"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**DocumentDB** is MongoDB-compatible, stores JSON documents, separates compute from storage replicated across three AZs, and supports up to 15 read replicas.",
        "ko": "**DocumentDB**는 MongoDB 호환으로 JSON 문서를 저장하며, 3개 AZ에 복제되는 스토리지와 컴퓨팅이 분리되어 있고 읽기 복제본을 최대 15개 지원합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Data warehouse.",
          "ko": "데이터 웨어하우스입니다."
        },
        "B": {
          "en": "Cassandra-compatible.",
          "ko": "Cassandra 호환입니다."
        },
        "C": {
          "en": "Graph database.",
          "ko": "그래프 DB입니다."
        }
      }
    },
    {
      "id": "real4-59",
      "number": 59,
      "domain": "cost",
      "tags": [
        "Choose two",
        "Dev/Test Accounts",
        "AWS Budgets Actions",
        "Service Control Policy"
      ],
      "question": {
        "en": "Developers in sandbox accounts sometimes launch large GPU instances and forget them, causing unexpected bills. The company wants to prevent expensive instance types in sandboxes and automatically act when a sandbox exceeds its monthly budget.\nWhich actions should be taken? (Choose two.)",
        "ko": "샌드박스 계정의 개발자가 가끔 큰 GPU 인스턴스를 띄우고 잊어버려 예상치 못한 요금이 나옵니다. 회사는 샌드박스에서 비싼 인스턴스 유형을 막고, 샌드박스가 월 예산을 넘으면 자동으로 조치하려 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Attach an SCP to the sandbox OU that denies ec2:RunInstances unless ec2:InstanceType is in an approved list",
          "ko": "승인된 목록에 없는 ec2:InstanceType이면 ec2:RunInstances를 거부하는 SCP를 샌드박스 OU에 연결한다"
        },
        {
          "k": "B",
          "en": "Configure AWS Budgets actions to apply a restrictive IAM policy or stop instances when the budget is exceeded",
          "ko": "예산 초과 시 제한 IAM 정책을 적용하거나 인스턴스를 중지하는 AWS Budgets 작업을 구성한다"
        },
        {
          "k": "C",
          "en": "Enable detailed billing reports",
          "ko": "상세 청구 보고서를 켠다"
        },
        {
          "k": "D",
          "en": "Buy Reserved Instances for GPU types",
          "ko": "GPU 유형의 예약 인스턴스를 구매한다"
        },
        {
          "k": "E",
          "en": "Enable Cost Explorer hourly granularity",
          "ko": "Cost Explorer 시간 단위 세분화를 켠다"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": {
        "en": "An **SCP** preventively blocks unapproved instance types for every principal in the OU. **Budgets actions** automatically apply IAM or SCP policies or stop EC2/RDS instances when thresholds are crossed.",
        "ko": "**SCP**는 OU의 모든 보안 주체에게 승인되지 않은 인스턴스 유형을 사전에 막습니다. **Budgets 작업**은 임계값을 넘으면 IAM이나 SCP 정책을 적용하거나 EC2/RDS 인스턴스를 자동 중지합니다."
      },
      "why_wrong": {
        "C": {
          "en": "Visibility only.",
          "ko": "가시성만 줍니다."
        },
        "D": {
          "en": "Commits money to the wasteful usage.",
          "ko": "낭비되는 사용에 돈을 약정합니다."
        },
        "E": {
          "en": "Visibility only.",
          "ko": "가시성만 줍니다."
        }
      }
    },
    {
      "id": "real4-60",
      "number": 60,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Blue/Green Deployments",
        "Major Version Upgrade"
      ],
      "question": {
        "en": "A company must upgrade its production Amazon RDS for MySQL database to a new major version. A past in-place upgrade caused 40 minutes of downtime. The company wants to test the new version with production data and switch over with about a minute of downtime.\nWhich solution meets these requirements?",
        "ko": "회사는 운영 중인 Amazon RDS for MySQL을 새 메이저 버전으로 업그레이드해야 합니다. 예전에 제자리 업그레이드로 40분간 중단되었습니다. 운영 데이터로 새 버전을 테스트하고 약 1분의 중단으로 전환하려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Upgrade in place during a maintenance window",
          "ko": "유지 관리 기간에 제자리 업그레이드한다"
        },
        {
          "k": "B",
          "en": "Create a cross-Region read replica",
          "ko": "리전 간 읽기 전용 복제본을 만든다"
        },
        {
          "k": "C",
          "en": "Take a snapshot and restore it to the new version",
          "ko": "스냅샷을 만들어 새 버전으로 복원한다"
        },
        {
          "k": "D",
          "en": "Use Amazon RDS Blue/Green Deployments and switch over when testing is complete",
          "ko": "Amazon RDS 블루/그린 배포를 쓰고 테스트가 끝나면 전환한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Blue/Green Deployments** create a synchronized green copy that can be upgraded and tested; **switchover** typically completes in about a minute and keeps the same endpoints.",
        "ko": "**블루/그린 배포**는 동기화된 그린 사본을 만들어 업그레이드하고 테스트할 수 있게 하며, **전환**은 보통 1분 안에 끝나고 엔드포인트도 그대로입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Same long downtime risk.",
          "ko": "같은 긴 중단 위험이 있습니다."
        },
        "B": {
          "en": "Not an upgrade mechanism.",
          "ko": "업그레이드 수단이 아닙니다."
        },
        "C": {
          "en": "Data written after the snapshot is lost or must be resynced; endpoints change.",
          "ko": "스냅샷 이후 데이터를 잃거나 다시 맞춰야 하고 엔드포인트가 바뀝니다."
        }
      }
    },
    {
      "id": "real4-61",
      "number": 61,
      "domain": "secure",
      "tags": [
        "EC2 Instance Connect Endpoint",
        "Private Subnet",
        "SSH Access"
      ],
      "question": {
        "en": "Developers occasionally need SSH access to Linux instances in private subnets that have no public IP addresses. The company does not want to run bastion hosts, install agents, or open the instances to the internet, and wants access controlled by IAM.\nWhich solution meets these requirements?",
        "ko": "개발자는 가끔 퍼블릭 IP가 없는 프라이빗 서브넷의 Linux 인스턴스에 SSH로 접속해야 합니다. 회사는 배스천 호스트 운영, 에이전트 설치, 인스턴스의 인터넷 노출을 원하지 않으며, 접근은 IAM으로 통제하려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Attach Elastic IP addresses temporarily",
          "ko": "탄력적 IP를 임시로 붙인다"
        },
        {
          "k": "B",
          "en": "Launch a bastion host in a public subnet",
          "ko": "퍼블릭 서브넷에 배스천 호스트를 띄운다"
        },
        {
          "k": "C",
          "en": "Create an EC2 Instance Connect Endpoint in the VPC and allow SSH from the endpoint's security group",
          "ko": "VPC에 EC2 Instance Connect Endpoint를 만들고 엔드포인트 보안 그룹에서 오는 SSH를 허용한다"
        },
        {
          "k": "D",
          "en": "Open port 22 to 0.0.0.0/0 on a NAT gateway",
          "ko": "NAT 게이트웨이에서 22번 포트를 0.0.0.0/0에 연다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **EC2 Instance Connect Endpoint** lets IAM-authorized users open SSH/RDP connections to private instances through the AWS network, with no public IPs, bastions or agents.",
        "ko": "**EC2 Instance Connect Endpoint**는 IAM 권한이 있는 사용자가 AWS 네트워크를 통해 프라이빗 인스턴스에 SSH/RDP로 연결하게 하며, 퍼블릭 IP, 배스천, 에이전트가 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Exposes instances to the internet.",
          "ko": "인스턴스를 인터넷에 노출합니다."
        },
        "B": {
          "en": "They explicitly do not want bastion hosts.",
          "ko": "배스천 호스트는 원하지 않는다고 했습니다."
        },
        "D": {
          "en": "NAT gateways do not accept inbound connections, and this would be insecure anyway.",
          "ko": "NAT 게이트웨이는 인바운드 연결을 받지 않으며, 어차피 안전하지 않습니다."
        }
      }
    },
    {
      "id": "real4-62",
      "number": 62,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Key Policy",
        "Separation of Duties"
      ],
      "question": {
        "en": "A security policy requires separation of duties for a KMS key: the security team can manage the key (enable, disable, rotate, schedule deletion) but must not be able to decrypt data, and the application role can encrypt and decrypt but not manage the key.\nHow should this be configured?",
        "ko": "보안 정책은 KMS 키에 직무 분리를 요구합니다. 보안팀은 키를 관리(활성화, 비활성화, 교체, 삭제 예약)할 수 있지만 데이터를 복호화하면 안 되고, 애플리케이션 역할은 암호화·복호화는 되지만 키를 관리하면 안 됩니다.\n어떻게 구성해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "In the key policy, grant the security team only key administration actions and grant the application role only cryptographic actions such as kms:Encrypt and kms:Decrypt",
          "ko": "키 정책에서 보안팀에는 키 관리 작업만, 애플리케이션 역할에는 kms:Encrypt, kms:Decrypt 같은 암호화 작업만 허용한다"
        },
        {
          "k": "B",
          "en": "Create two separate keys",
          "ko": "키를 두 개 따로 만든다"
        },
        {
          "k": "C",
          "en": "Give both principals kms:* in their IAM policies",
          "ko": "두 보안 주체 모두 IAM 정책에 kms:*를 준다"
        },
        {
          "k": "D",
          "en": "Use the AWS managed key",
          "ko": "AWS 관리형 키를 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **key policy** can separate **key administrators** (management actions) from **key users** (cryptographic actions), enforcing separation of duties on one key.",
        "ko": "**키 정책**으로 **키 관리자**(관리 작업)와 **키 사용자**(암호화 작업)를 나눠, 키 하나에 직무 분리를 적용할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Does not separate management from use of the same data key.",
          "ko": "같은 키에 대한 관리와 사용을 분리하지 못합니다."
        },
        "C": {
          "en": "Both could do everything.",
          "ko": "둘 다 모든 것을 할 수 있게 됩니다."
        },
        "D": {
          "en": "The company cannot control AWS managed key policies.",
          "ko": "AWS 관리형 키 정책은 회사가 통제할 수 없습니다."
        }
      }
    },
    {
      "id": "real4-63",
      "number": 63,
      "domain": "performance",
      "tags": [
        "AWS Batch",
        "Batch Computing",
        "Job Queues"
      ],
      "question": {
        "en": "A research lab submits thousands of containerized simulation jobs with different CPU and memory requirements. It wants AWS to provision the right amount and type of compute, queue jobs by priority and handle dependencies between jobs, without managing a scheduler.\nWhich service should be used?",
        "ko": "연구소는 CPU와 메모리 요구량이 다른 컨테이너 시뮬레이션 작업 수천 개를 제출합니다. 스케줄러를 관리하지 않고, AWS가 알맞은 양과 유형의 컴퓨팅을 프로비저닝하고, 우선순위로 작업을 대기시키며, 작업 간 의존성을 처리하기를 원합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon EC2 Auto Scaling with cron jobs",
          "ko": "cron 작업이 있는 Amazon EC2 Auto Scaling"
        },
        {
          "k": "B",
          "en": "AWS Batch",
          "ko": "AWS Batch"
        },
        {
          "k": "C",
          "en": "AWS Lambda",
          "ko": "AWS Lambda"
        },
        {
          "k": "D",
          "en": "Amazon SQS",
          "ko": "Amazon SQS"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**AWS Batch** manages job queues, priorities and dependencies, and provisions optimal EC2, Spot or Fargate capacity for each job's requirements.",
        "ko": "**AWS Batch**는 작업 대기열, 우선순위, 의존성을 관리하고, 각 작업 요구량에 맞춰 최적의 EC2, 스팟, Fargate 용량을 프로비저닝합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Requires building your own scheduler.",
          "ko": "스케줄러를 직접 만들어야 합니다."
        },
        "C": {
          "en": "15-minute limit and limited resources.",
          "ko": "15분 제한과 리소스 한도가 있습니다."
        },
        "D": {
          "en": "A queue, not a compute scheduler.",
          "ko": "대기열이지 컴퓨팅 스케줄러가 아닙니다."
        }
      }
    },
    {
      "id": "real4-64",
      "number": 64,
      "domain": "resilient",
      "tags": [
        "AWS Step Functions",
        "Task Token",
        "Human Approval"
      ],
      "question": {
        "en": "An expense workflow built with Step Functions must pause until a manager approves the request by clicking a link in an email, which may take several days. The workflow must not consume compute while waiting.\nWhich solution meets these requirements?",
        "ko": "Step Functions로 만든 경비 워크플로는 관리자가 이메일 링크를 눌러 승인할 때까지 멈춰야 하며, 며칠이 걸릴 수 있습니다. 기다리는 동안 컴퓨팅을 쓰면 안 됩니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A Lambda function that loops and polls for approval",
          "ko": "반복하며 승인을 폴링하는 Lambda 함수"
        },
        {
          "k": "B",
          "en": "Restart the workflow when the manager replies",
          "ko": "관리자가 답하면 워크플로를 다시 시작한다"
        },
        {
          "k": "C",
          "en": "An Express Workflow with a Wait state of 5 minutes",
          "ko": "5분 Wait 상태의 Express 워크플로"
        },
        {
          "k": "D",
          "en": "A Standard Workflow task using the .waitForTaskToken pattern, where the approval link calls SendTaskSuccess",
          "ko": "승인 링크가 SendTaskSuccess를 호출하는 .waitForTaskToken 패턴의 Standard 워크플로 작업"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "The **callback pattern** pauses a Standard Workflow until something calls `SendTaskSuccess` or `SendTaskFailure` with the **task token**. Standard Workflows can run for up to a year.",
        "ko": "**콜백 패턴**은 누군가 **작업 토큰**으로 `SendTaskSuccess`나 `SendTaskFailure`를 호출할 때까지 Standard 워크플로를 멈춥니다. Standard 워크플로는 최대 1년간 실행될 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Wastes compute and is limited to 15 minutes.",
          "ko": "컴퓨팅을 낭비하고 15분 제한이 있습니다."
        },
        "B": {
          "en": "Loses the workflow state.",
          "ko": "워크플로 상태를 잃습니다."
        },
        "C": {
          "en": "Express Workflows run for at most 5 minutes.",
          "ko": "Express 워크플로는 최대 5분만 실행됩니다."
        }
      }
    },
    {
      "id": "real4-65",
      "number": 65,
      "domain": "cost",
      "tags": [
        "Amazon DynamoDB",
        "Time to Live",
        "Expired Data"
      ],
      "question": {
        "en": "A DynamoDB table stores user session records that are useless after 24 hours. A nightly job scans the table and deletes old items, consuming a lot of read and write capacity.\nWhich solution reduces cost with the LEAST effort?",
        "ko": "DynamoDB 테이블에 24시간이 지나면 쓸모없는 사용자 세션 기록이 저장됩니다. 야간 작업이 테이블을 Scan해 오래된 항목을 지우느라 읽기·쓰기 용량을 많이 씁니다.\n가장 적은 노력으로 비용을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run the cleanup job more often",
          "ko": "정리 작업을 더 자주 돌린다"
        },
        {
          "k": "B",
          "en": "Enable point-in-time recovery",
          "ko": "특정 시점 복구를 켠다"
        },
        {
          "k": "C",
          "en": "Enable DynamoDB Time to Live (TTL) on an expiration timestamp attribute",
          "ko": "만료 타임스탬프 속성에 DynamoDB TTL을 켠다"
        },
        {
          "k": "D",
          "en": "Use a global secondary index on the timestamp",
          "ko": "타임스탬프에 글로벌 보조 인덱스를 둔다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**TTL** deletes expired items automatically in the background **without consuming write throughput**, so the scan-and-delete job can be removed.",
        "ko": "**TTL**은 만료된 항목을 백그라운드에서 **쓰기 처리량을 쓰지 않고** 자동 삭제하므로, Scan 후 삭제하는 작업을 없앨 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Uses even more capacity.",
          "ko": "용량을 더 씁니다."
        },
        "B": {
          "en": "Adds backup cost; does not delete data.",
          "ko": "백업 비용이 늘 뿐 데이터를 지우지 않습니다."
        },
        "D": {
          "en": "Adds index costs.",
          "ko": "인덱스 비용이 추가됩니다."
        }
      }
    }
  ]
});

/* 같은 문제를 실전 시험 세트 목록에도 노출한다 (mock-exams.js 다음에 로드되어야 함). */
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "real4",
  title: "실전 모의고사 15",
  note: "실전 난이도 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
