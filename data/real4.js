/* 실전 모의고사 15
 * 실제 SAA-C03 출제 범위·난이도 분포를 따라 새로 만든 실전형 세트 (오답 통계와 무관하게 전 범위를 고르게 출제).
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 * 2026-12 개편: 덤프처럼 상황·제약을 주고 고르게 하며, 오답도 실제로 쓰이는 그럴듯한 해법(조건 하나를 못 맞춤)으로 구성.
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
      "id": "real4-v2-1",
      "number": 1,
      "domain": "cost",
      "tags": [
        "Systems Manager Parameter Store",
        "Configuration Data",
        "AWS Secrets Manager"
      ],
      "question": {
        "en": "An application stores 5,000 non-sensitive configuration values, such as feature flags, URLs, and timeouts, as secrets in AWS Secrets Manager. None of the values need rotation. The monthly Secrets Manager bill is high, and the company wants to reduce it without losing central, versioned storage that the application reads through an AWS API.\nWhich solution is MOST cost-effective?",
        "ko": "애플리케이션이 민감하지 않은 구성 값 5,000개(기능 플래그, URL, 제한 시간)를 AWS Secrets Manager의 보안 암호로 저장합니다. 교체가 필요한 값은 없습니다. 매달 Secrets Manager 요금이 높아, 회사는 애플리케이션이 AWS API로 읽는 중앙의 버전 관리 저장소를 잃지 않고 요금을 줄이려 합니다.\n가장 비용 효율적인 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Combine the values into fewer secrets that each hold a JSON document of many values.",
          "ko": "값을 여러 값이 담긴 JSON 문서로 묶어 보안 암호 수를 줄인다."
        },
        {
          "k": "B",
          "en": "Move the values to AWS Systems Manager Parameter Store as standard parameters.",
          "ko": "값을 AWS Systems Manager Parameter Store의 표준 파라미터로 옮긴다."
        },
        {
          "k": "C",
          "en": "Store the values in an Amazon DynamoDB table and read them with GetItem.",
          "ko": "값을 Amazon DynamoDB 테이블에 저장하고 GetItem으로 읽는다."
        },
        {
          "k": "D",
          "en": "Store the values in a JSON file in Amazon S3 with versioning enabled.",
          "ko": "버전 관리를 켠 Amazon S3의 JSON 파일에 값을 저장한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Parameter Store standard parameters** have no storage charge, keep version history, and are read through the AWS API, which fits non-secret configuration that needs no rotation.",
        "ko": "**Parameter Store 표준 파라미터**는 저장 요금이 없고 버전 기록을 유지하며 AWS API로 읽으므로, 교체가 필요 없는 비밀이 아닌 구성 값에 맞습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Fewer secrets lower the bill but still pay a monthly charge per secret, and every change rewrites a large shared document.",
          "ko": "보안 암호를 줄이면 요금은 내려가지만 여전히 보안 암호마다 월 요금이 있고, 변경할 때마다 큰 공유 문서를 다시 써야 합니다."
        },
        "C": {
          "en": "DynamoDB works, but it adds table costs and has no built-in parameter versioning or hierarchy.",
          "ko": "DynamoDB도 되지만 테이블 비용이 붙고 기본 제공 파라미터 버전 관리나 계층 구조가 없습니다."
        },
        "D": {
          "en": "A single file must be rewritten for every change and parsed by every client, which is less manageable than individual parameters.",
          "ko": "파일 하나를 변경마다 다시 쓰고 모든 클라이언트가 파싱해야 해서 개별 파라미터보다 관리하기 어렵습니다."
        }
      }
    },
    {
      "id": "real4-v2-2",
      "number": 2,
      "domain": "secure",
      "tags": [
        "CloudFront Managed Prefix List",
        "Security Group",
        "Origin Protection"
      ],
      "question": {
        "en": "An Application Load Balancer is the origin for an Amazon CloudFront distribution that has AWS WAF rules. The company wants the ALB to accept traffic only from CloudFront so that users cannot bypass CloudFront and its WAF rules by calling the ALB directly. The solution must keep working as CloudFront IP ranges change.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "Application Load Balancer가 AWS WAF 규칙이 있는 Amazon CloudFront 배포의 원본입니다. 회사는 사용자가 ALB를 직접 호출해 CloudFront와 WAF 규칙을 우회하지 못하도록, ALB가 CloudFront의 트래픽만 받기를 원합니다. 솔루션은 CloudFront IP 범위가 바뀌어도 계속 동작해야 합니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Write a Lambda function that downloads the published AWS IP ranges daily and updates the ALB security group rules.",
          "ko": "공개된 AWS IP 범위를 매일 내려받아 ALB 보안 그룹 규칙을 갱신하는 Lambda 함수를 작성한다."
        },
        {
          "k": "B",
          "en": "Associate the same AWS WAF web ACL with the ALB as well as with the distribution.",
          "ko": "같은 AWS WAF 웹 ACL을 배포뿐 아니라 ALB에도 연결한다."
        },
        {
          "k": "C",
          "en": "Allow inbound traffic in the ALB security group only from the AWS managed prefix list for CloudFront origin-facing servers.",
          "ko": "ALB 보안 그룹에서 CloudFront 원본 방향 서버용 AWS 관리형 접두사 목록의 인바운드 트래픽만 허용한다."
        },
        {
          "k": "D",
          "en": "Make the ALB internal and connect CloudFront to it through a VPC peering connection.",
          "ko": "ALB를 내부용으로 만들고 CloudFront를 VPC 피어링 연결로 연결한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "The **CloudFront managed prefix list** (com.amazonaws.global.cloudfront.origin-facing) contains CloudFront's origin-facing IP ranges and is kept up to date by AWS, so a single security group rule limits the ALB to CloudFront traffic.",
        "ko": "**CloudFront 관리형 접두사 목록**(com.amazonaws.global.cloudfront.origin-facing)에는 CloudFront의 원본 방향 IP 범위가 들어 있고 AWS가 최신 상태로 유지하므로, 보안 그룹 규칙 하나로 ALB가 CloudFront 트래픽만 받게 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "It works, but the company must build and maintain the function, which AWS's managed prefix list makes unnecessary.",
          "ko": "동작은 하지만 함수를 직접 만들고 유지해야 하며, AWS 관리형 접두사 목록이 있으면 필요 없는 일입니다."
        },
        "B": {
          "en": "The ALB would apply the WAF rules, but users could still reach it directly and bypass CloudFront caching and its other protections.",
          "ko": "ALB에도 WAF 규칙이 적용되지만, 사용자는 여전히 ALB에 직접 접근해 CloudFront 캐싱과 다른 보호를 우회할 수 있습니다."
        },
        "D": {
          "en": "CloudFront cannot connect to origins through VPC peering; private origins need CloudFront VPC origins instead.",
          "ko": "CloudFront는 VPC 피어링으로 원본에 연결할 수 없으며, 프라이빗 원본에는 CloudFront VPC 원본이 필요합니다."
        }
      }
    },
    {
      "id": "real4-v2-3",
      "number": 3,
      "domain": "resilient",
      "tags": [
        "Amazon API Gateway",
        "Custom Domain",
        "Multi-Region Failover"
      ],
      "question": {
        "en": "A company deploys the same Regional Amazon API Gateway API in us-east-1 and us-west-2 and uses the custom domain api.example.com. Clients must keep using the same domain name, and traffic must move to us-west-2 automatically if the API in us-east-1 becomes unhealthy.\nWhich solution will meet these requirements?",
        "ko": "회사는 같은 리전 Amazon API Gateway API를 us-east-1과 us-west-2에 배포하고 사용자 지정 도메인 api.example.com을 씁니다. 클라이언트는 같은 도메인 이름을 계속 써야 하고, us-east-1의 API가 비정상이 되면 트래픽이 자동으로 us-west-2로 옮겨가야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change both APIs to edge-optimized endpoints so that CloudFront routes around the failed Region.",
          "ko": "CloudFront가 장애 리전을 피해 라우팅하도록 두 API를 엣지 최적화 엔드포인트로 바꾼다."
        },
        {
          "k": "B",
          "en": "Create one custom domain name in us-east-1 with base path mappings to both APIs.",
          "ko": "us-east-1에 두 API로 가는 기본 경로 매핑이 있는 사용자 지정 도메인 이름 하나를 만든다."
        },
        {
          "k": "C",
          "en": "Put a Network Load Balancer in front of both APIs and register them as targets.",
          "ko": "두 API 앞에 Network Load Balancer를 두고 대상으로 등록한다."
        },
        {
          "k": "D",
          "en": "Create the custom domain in both Regions, and use Route 53 failover records with a health check on the primary API.",
          "ko": "두 리전에 사용자 지정 도메인을 만들고, 기본 API에 상태 확인이 있는 Route 53 장애 조치 레코드를 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Creating the **same custom domain name in each Region** lets either API serve api.example.com. **Route 53 failover routing** with a health check sends traffic to the secondary Region when the primary is unhealthy.",
        "ko": "**리전마다 같은 사용자 지정 도메인 이름**을 만들면 어느 API든 api.example.com을 제공할 수 있습니다. 상태 확인이 있는 **Route 53 장애 조치 라우팅**은 기본 리전이 비정상일 때 보조 리전으로 트래픽을 보냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "An edge-optimized endpoint still targets one Regional API; CloudFront does not fail over between two APIs.",
          "ko": "엣지 최적화 엔드포인트도 리전 API 하나를 가리킬 뿐, CloudFront가 두 API 사이에서 장애 조치하지 않습니다."
        },
        "B": {
          "en": "A custom domain is a Regional resource; base path mappings cannot point to an API in another Region.",
          "ko": "사용자 지정 도메인은 리전 리소스라 기본 경로 매핑이 다른 리전의 API를 가리킬 수 없습니다."
        },
        "C": {
          "en": "An NLB cannot register API Gateway APIs as targets, and it is itself limited to one Region.",
          "ko": "NLB는 API Gateway API를 대상으로 등록할 수 없고, NLB 자체가 한 리전에 한정됩니다."
        }
      }
    },
    {
      "id": "real4-v2-4",
      "number": 4,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon EBS",
        "EBS-Optimized",
        "Database on EC2"
      ],
      "question": {
        "en": "A self-managed PostgreSQL database on an older-generation Amazon EC2 instance has high disk latency. Amazon CloudWatch shows that the gp2 volume is reaching its IOPS limit and that the instance is reaching its maximum EBS bandwidth. The company wants to fix the bottleneck without changing the database software.\nWhich combination of actions will meet these requirements? (Choose two.)",
        "ko": "구형 Amazon EC2 인스턴스 유형의 자체 관리형 PostgreSQL에서 디스크 지연이 높습니다. Amazon CloudWatch를 보면 gp2 볼륨이 IOPS 한도에 닿고, 인스턴스도 최대 EBS 대역폭에 닿고 있습니다. 회사는 데이터베이스 소프트웨어를 바꾸지 않고 병목을 해결하려 합니다.\n이 요구 사항을 충족하는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Modify the volume to gp3 or io2 and provision the IOPS the database needs.",
          "ko": "볼륨을 gp3나 io2로 변경하고 데이터베이스에 필요한 IOPS를 프로비저닝한다."
        },
        {
          "k": "B",
          "en": "Add an Amazon ElastiCache cluster in front of the database for all queries.",
          "ko": "모든 쿼리를 위해 데이터베이스 앞에 Amazon ElastiCache 클러스터를 추가한다."
        },
        {
          "k": "C",
          "en": "Change to a current-generation, EBS-optimized instance type with higher EBS bandwidth.",
          "ko": "EBS 대역폭이 더 큰 최신 세대 EBS 최적화 인스턴스 유형으로 바꾼다."
        },
        {
          "k": "D",
          "en": "Take more frequent EBS snapshots to reduce the amount of changed data on the volume.",
          "ko": "볼륨의 변경 데이터를 줄이도록 EBS 스냅샷을 더 자주 만든다."
        },
        {
          "k": "E",
          "en": "Move the data to an instance store volume for higher performance.",
          "ko": "더 높은 성능을 위해 데이터를 인스턴스 스토어 볼륨으로 옮긴다."
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "Both limits must be raised: a **gp3 or io2** volume provides IOPS independent of size, and a **current-generation EBS-optimized instance** provides more dedicated EBS bandwidth.",
        "ko": "두 한도를 모두 올려야 합니다. **gp3나 io2** 볼륨은 크기와 관계없이 IOPS를 제공하고, **최신 세대 EBS 최적화 인스턴스**는 전용 EBS 대역폭을 더 제공합니다."
      },
      "why_wrong": {
        "B": {
          "en": "A cache needs application changes and does not help writes, which still hit the volume and the bandwidth limit.",
          "ko": "캐시는 애플리케이션 변경이 필요하고 쓰기에는 도움이 되지 않아, 쓰기는 여전히 볼륨과 대역폭 한도에 닿습니다."
        },
        "D": {
          "en": "Snapshots copy data for backup; they do not reduce the I/O load of the database.",
          "ko": "스냅샷은 백업용으로 데이터를 복사할 뿐 데이터베이스의 I/O 부하를 줄이지 않습니다."
        },
        "E": {
          "en": "Instance store data is lost when the instance stops or fails, which is unsafe for a primary database.",
          "ko": "인스턴스 스토어 데이터는 인스턴스가 중지되거나 장애 나면 사라져 주 데이터베이스에는 안전하지 않습니다."
        }
      }
    },
    {
      "id": "real4-v2-5",
      "number": 5,
      "domain": "secure",
      "tags": [
        "Amazon RDS",
        "Cross-Region Read Replica",
        "AWS KMS"
      ],
      "question": {
        "en": "A company has an Amazon RDS for MySQL instance in us-east-1 that is encrypted with a customer managed KMS key. The company wants to create a cross-Region read replica in eu-west-1.\nWhat must the company do for the replica to be created?",
        "ko": "회사는 고객 관리형 KMS 키로 암호화한 Amazon RDS for MySQL 인스턴스가 us-east-1에 있습니다. 회사는 eu-west-1에 리전 간 읽기 전용 복제본을 만들려 합니다.\n복제본을 만들려면 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Grant the eu-west-1 RDS service access to the us-east-1 key, and use that key for the replica.",
          "ko": "eu-west-1의 RDS 서비스에 us-east-1 키 접근 권한을 주고, 복제본에 그 키를 쓴다."
        },
        {
          "k": "B",
          "en": "Specify a KMS key in eu-west-1 when creating the replica.",
          "ko": "복제본을 만들 때 eu-west-1의 KMS 키를 지정한다."
        },
        {
          "k": "C",
          "en": "Decrypt the source instance first, create the replica, and then encrypt both instances again.",
          "ko": "먼저 원본 인스턴스를 복호화하고 복제본을 만든 뒤 두 인스턴스를 다시 암호화한다."
        },
        {
          "k": "D",
          "en": "Copy the key material of the us-east-1 key to a new key in eu-west-1 before creating the replica.",
          "ko": "복제본을 만들기 전에 us-east-1 키의 키 자료를 eu-west-1의 새 키로 복사한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "KMS keys are Regional. For an encrypted **cross-Region read replica**, you specify a **KMS key in the destination Region**, and RDS re-encrypts the replicated data with it.",
        "ko": "KMS 키는 리전 단위입니다. 암호화된 **리전 간 읽기 전용 복제본**을 만들 때는 **대상 리전의 KMS 키**를 지정하고, RDS가 그 키로 복제 데이터를 다시 암호화합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A single-Region KMS key cannot be used in another Region.",
          "ko": "단일 리전 KMS 키는 다른 리전에서 쓸 수 없습니다."
        },
        "C": {
          "en": "An encrypted RDS instance cannot be decrypted in place, and this is not required for cross-Region replicas.",
          "ko": "암호화된 RDS 인스턴스는 그 자리에서 복호화할 수 없고, 리전 간 복제본에 이런 과정이 필요하지도 않습니다."
        },
        "D": {
          "en": "Key material generated by KMS cannot be exported or copied.",
          "ko": "KMS가 생성한 키 자료는 내보내거나 복사할 수 없습니다."
        }
      }
    },
    {
      "id": "real4-v2-6",
      "number": 6,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Amazon SQS",
        "Idempotency",
        "Poison Messages"
      ],
      "question": {
        "en": "Payment workers consume an Amazon SQS standard queue. Occasionally the same message is delivered twice, which causes double charges. Some malformed messages fail repeatedly and block the workers. The company wants to keep the standard queue for its throughput.\nWhich combination of actions will meet these requirements? (Choose two.)",
        "ko": "결제 워커가 Amazon SQS 표준 대기열을 소비합니다. 가끔 같은 메시지가 두 번 전달되어 이중 청구가 생기고, 형식이 잘못된 일부 메시지는 계속 실패해 워커를 막습니다. 회사는 처리량 때문에 표준 대기열을 유지하려 합니다.\n이 요구 사항을 충족하는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Make the payment processing idempotent by recording processed payment IDs in a DynamoDB table with a conditional write.",
          "ko": "처리한 결제 ID를 DynamoDB 테이블에 조건부 쓰기로 기록해 결제 처리를 멱등하게 만든다."
        },
        {
          "k": "B",
          "en": "Increase the visibility timeout to 12 hours so that messages are never delivered twice.",
          "ko": "메시지가 절대 두 번 전달되지 않도록 표시 제한 시간을 12시간으로 늘린다."
        },
        {
          "k": "C",
          "en": "Enable long polling on the queue by setting the receive message wait time to 20 seconds.",
          "ko": "메시지 수신 대기 시간을 20초로 설정해 대기열에 롱 폴링을 켠다."
        },
        {
          "k": "D",
          "en": "Enable content-based deduplication on the standard queue.",
          "ko": "표준 대기열에 콘텐츠 기반 중복 제거를 켠다."
        },
        {
          "k": "E",
          "en": "Configure a dead-letter queue with a maxReceiveCount of 5.",
          "ko": "maxReceiveCount가 5인 배달 못한 편지 대기열을 구성한다."
        }
      ],
      "answer": [
        "A",
        "E"
      ],
      "explanation": {
        "en": "Standard queues deliver **at least once**, so the consumer must be **idempotent**, for example by recording processed IDs with a conditional write. A **dead-letter queue** moves poison messages aside after repeated failures.",
        "ko": "표준 대기열은 **최소 한 번** 전달하므로 소비자가 **멱등**해야 합니다. 예를 들어 처리한 ID를 조건부 쓰기로 기록합니다. **배달 못한 편지 대기열**은 반복 실패한 독성 메시지를 따로 옮깁니다."
      },
      "why_wrong": {
        "B": {
          "en": "A long visibility timeout delays retries of failed messages, and standard queues can still deliver duplicates occasionally.",
          "ko": "긴 표시 제한 시간은 실패한 메시지의 재시도를 늦출 뿐이고, 표준 대기열은 여전히 가끔 중복을 전달할 수 있습니다."
        },
        "C": {
          "en": "Long polling reduces empty responses and cost; it does not prevent duplicates or isolate bad messages.",
          "ko": "롱 폴링은 빈 응답과 비용을 줄일 뿐 중복을 막거나 잘못된 메시지를 격리하지 않습니다."
        },
        "D": {
          "en": "Content-based deduplication is available only for FIFO queues.",
          "ko": "콘텐츠 기반 중복 제거는 FIFO 대기열에서만 쓸 수 있습니다."
        }
      }
    },
    {
      "id": "real4-v2-7",
      "number": 7,
      "domain": "performance",
      "tags": [
        "Amazon MemoryDB",
        "Durable In-Memory Database",
        "Microsecond Reads"
      ],
      "question": {
        "en": "A fintech company needs a primary database for account balances that uses Redis data structures, with microsecond read latency and single-digit millisecond write latency. The data must be durable across Availability Zones, and no committed write can be lost if a node fails.\nWhich solution will meet these requirements?",
        "ko": "핀테크 회사는 Redis 자료 구조를 쓰면서 읽기 마이크로초, 쓰기 한 자릿수 밀리초 지연인 계좌 잔액용 기본 데이터베이스가 필요합니다. 데이터는 가용 영역에 걸쳐 내구성이 있어야 하며, 노드가 장애 나도 커밋된 쓰기를 잃으면 안 됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon ElastiCache for Redis with Multi-AZ and automatic failover",
          "ko": "다중 AZ와 자동 장애 조치를 쓰는 Amazon ElastiCache for Redis"
        },
        {
          "k": "B",
          "en": "Amazon DynamoDB with DynamoDB Accelerator (DAX)",
          "ko": "DynamoDB Accelerator(DAX)를 쓰는 Amazon DynamoDB"
        },
        {
          "k": "C",
          "en": "Amazon ElastiCache for Redis with append-only file (AOF) persistence on each node",
          "ko": "노드마다 AOF(append-only file) 영속성을 켠 Amazon ElastiCache for Redis"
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
        "en": "**Amazon MemoryDB** is a Redis-compatible, durable in-memory database. It stores data in a **Multi-AZ transactional log**, so committed writes survive node failures while reads stay in microseconds.",
        "ko": "**Amazon MemoryDB**는 Redis 호환의 내구성 있는 인메모리 데이터베이스입니다. 데이터를 **다중 AZ 트랜잭션 로그**에 저장해 노드가 장애 나도 커밋된 쓰기가 남고, 읽기는 마이크로초를 유지합니다."
      },
      "why_wrong": {
        "A": {
          "en": "ElastiCache replication is asynchronous, so recent writes can be lost during a failover.",
          "ko": "ElastiCache 복제는 비동기라 장애 조치 중 최근 쓰기를 잃을 수 있습니다."
        },
        "B": {
          "en": "DAX gives microsecond reads, but the application would have to change from Redis data structures to the DynamoDB API.",
          "ko": "DAX는 마이크로초 읽기를 주지만 애플리케이션을 Redis 자료 구조에서 DynamoDB API로 바꿔야 합니다."
        },
        "C": {
          "en": "AOF on a node stays on that node, so it does not protect data across AZs, and recent writes can still be lost.",
          "ko": "노드의 AOF는 그 노드에만 남아 AZ 간에 데이터를 보호하지 못하고, 최근 쓰기를 여전히 잃을 수 있습니다."
        }
      }
    },
    {
      "id": "real4-v2-8",
      "number": 8,
      "domain": "secure",
      "tags": [
        "Recycle Bin",
        "EBS Snapshots",
        "Accidental Deletion"
      ],
      "question": {
        "en": "An operator accidentally deleted several important EBS snapshots and AMIs. The company wants a way to recover deleted snapshots and AMIs for up to 30 days after deletion, without changing existing backup processes.\nWhich solution will meet these requirements?",
        "ko": "운영자가 실수로 중요한 EBS 스냅샷과 AMI 여러 개를 삭제했습니다. 회사는 기존 백업 절차를 바꾸지 않고, 삭제 후 최대 30일까지 삭제된 스냅샷과 AMI를 복구할 방법을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create Recycle Bin retention rules for EBS snapshots and AMIs with a 30-day retention period.",
          "ko": "보존 기간 30일의 EBS 스냅샷·AMI용 휴지통 보존 규칙을 만든다."
        },
        {
          "k": "B",
          "en": "Enable EBS Snapshot Lock in governance mode on every new snapshot.",
          "ko": "새 스냅샷마다 거버넌스 모드 EBS 스냅샷 잠금을 켠다."
        },
        {
          "k": "C",
          "en": "Copy every snapshot and AMI to a second Region each day.",
          "ko": "모든 스냅샷과 AMI를 매일 두 번째 리전으로 복사한다."
        },
        {
          "k": "D",
          "en": "Add an IAM policy that denies ec2:DeleteSnapshot and ec2:DeregisterImage to all operators.",
          "ko": "모든 운영자에게 ec2:DeleteSnapshot과 ec2:DeregisterImage를 거부하는 IAM 정책을 추가한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Recycle Bin** keeps deleted EBS snapshots and AMIs for the retention period set in its rules, and they can be restored at any time during that period, with no change to backup processes.",
        "ko": "**휴지통**은 삭제된 EBS 스냅샷과 AMI를 규칙에 정한 보존 기간 동안 보관하며, 그 기간 안에는 언제든 복원할 수 있고 백업 절차는 바뀌지 않습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Snapshot Lock prevents deletion of locked snapshots instead of allowing recovery, does not cover AMIs, and must be applied to each snapshot.",
          "ko": "스냅샷 잠금은 복구가 아니라 잠긴 스냅샷의 삭제를 막는 것이고, AMI는 다루지 않으며 스냅샷마다 적용해야 합니다."
        },
        "C": {
          "en": "Copies cost more and change the backup process, and an operator could delete the copies as well.",
          "ko": "사본은 비용이 더 들고 백업 절차가 바뀌며, 운영자가 사본도 삭제할 수 있습니다."
        },
        "D": {
          "en": "Operators still need to delete old snapshots as part of normal work, so blocking deletion breaks existing processes.",
          "ko": "운영자는 정상 업무로 오래된 스냅샷을 지워야 하므로 삭제를 막으면 기존 절차가 깨집니다."
        }
      }
    },
    {
      "id": "real4-v2-9",
      "number": 9,
      "domain": "cost",
      "tags": [
        "Public IPv4 Addresses",
        "Elastic Load Balancing",
        "Cost Reduction"
      ],
      "question": {
        "en": "A cost review shows charges for hundreds of public IPv4 addresses. Most belong to EC2 instances in an Auto Scaling group behind an internet-facing Application Load Balancer. The instances use the addresses only to download updates from the internet and call AWS APIs.\nWhich solution will reduce costs while keeping the application working?",
        "ko": "비용 검토에서 수백 개 퍼블릭 IPv4 주소 요금이 나왔습니다. 대부분 인터넷용 Application Load Balancer 뒤 Auto Scaling 그룹의 EC2 인스턴스 것입니다. 인스턴스는 이 주소를 인터넷에서 업데이트를 내려받고 AWS API를 호출하는 데만 씁니다.\n애플리케이션이 계속 동작하면서 비용을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Replace the auto-assigned public IP addresses with Elastic IP addresses.",
          "ko": "자동 할당된 퍼블릭 IP 주소를 탄력적 IP 주소로 바꾼다."
        },
        {
          "k": "B",
          "en": "Replace the ALB with a Network Load Balancer so that the instances do not need public IP addresses.",
          "ko": "인스턴스에 퍼블릭 IP가 필요 없도록 ALB를 Network Load Balancer로 바꾼다."
        },
        {
          "k": "C",
          "en": "Move the instances to private subnets, and use a NAT gateway and VPC endpoints for outbound access.",
          "ko": "인스턴스를 프라이빗 서브넷으로 옮기고, 아웃바운드 접근에는 NAT 게이트웨이와 VPC 엔드포인트를 쓴다."
        },
        {
          "k": "D",
          "en": "Remove the public IP addresses and keep the instances in the public subnets.",
          "ko": "퍼블릭 IP 주소를 제거하고 인스턴스는 퍼블릭 서브넷에 그대로 둔다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Instances behind an ALB do not need public addresses. In **private subnets**, they reach the internet through a shared **NAT gateway** and AWS services through **VPC endpoints**, so hundreds of per-address charges are replaced by a few shared resources.",
        "ko": "ALB 뒤의 인스턴스는 퍼블릭 주소가 필요 없습니다. **프라이빗 서브넷**에서는 공유 **NAT 게이트웨이**로 인터넷에, **VPC 엔드포인트**로 AWS 서비스에 접근하므로, 수백 개의 주소별 요금이 공유 리소스 몇 개로 바뀝니다."
      },
      "why_wrong": {
        "A": {
          "en": "Elastic IP addresses are public IPv4 addresses and are billed at the same hourly rate.",
          "ko": "탄력적 IP 주소도 퍼블릭 IPv4 주소라 같은 시간당 요금이 붙습니다."
        },
        "B": {
          "en": "The instances do not need public addresses behind either load balancer; changing the load balancer does not address the outbound access.",
          "ko": "어느 로드 밸런서 뒤에서든 인스턴스에 퍼블릭 주소는 필요 없으며, 로드 밸런서를 바꿔도 아웃바운드 접근 문제는 해결되지 않습니다."
        },
        "D": {
          "en": "Without public IP addresses or a NAT gateway, instances in public subnets lose outbound internet access and cannot download updates.",
          "ko": "퍼블릭 IP나 NAT 게이트웨이가 없으면 퍼블릭 서브넷의 인스턴스는 아웃바운드 인터넷 접근을 잃어 업데이트를 받을 수 없습니다."
        }
      }
    },
    {
      "id": "real4-v2-10",
      "number": 10,
      "domain": "resilient",
      "tags": [
        "Amazon SQS",
        "Message Retention",
        "Downstream Outage"
      ],
      "question": {
        "en": "An Amazon SQS queue feeds messages to an order system that may be offline for up to 10 days during a planned migration. No messages can be lost during that time, and the queue must keep accepting new messages.\nWhich solution will meet these requirements?",
        "ko": "Amazon SQS 대기열이 주문 시스템에 메시지를 공급하는데, 계획된 마이그레이션 동안 이 시스템이 최대 10일간 오프라인일 수 있습니다. 그동안 메시지가 유실되면 안 되고, 대기열은 계속 새 메시지를 받아야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Keep the default retention period, and configure a dead-letter queue to hold the messages.",
          "ko": "기본 보존 기간을 유지하고, 메시지를 보관할 배달 못한 편지 대기열을 구성한다."
        },
        {
          "k": "B",
          "en": "Increase the queue's message retention period to the maximum of 14 days.",
          "ko": "대기열의 메시지 보존 기간을 최대치인 14일로 늘린다."
        },
        {
          "k": "C",
          "en": "Increase the visibility timeout to 12 hours so that messages are not deleted.",
          "ko": "메시지가 삭제되지 않도록 표시 제한 시간을 12시간으로 늘린다."
        },
        {
          "k": "D",
          "en": "Set a delivery delay of 15 minutes on the queue.",
          "ko": "대기열에 15분 전달 지연을 설정한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "The default retention period is 4 days. Raising the **message retention period** to the maximum of **14 days** keeps unconsumed messages for longer than the 10-day outage.",
        "ko": "기본 보존 기간은 4일입니다. **메시지 보존 기간**을 최대치인 **14일**로 늘리면 소비되지 않은 메시지가 10일 중단보다 오래 남습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Messages move to a dead-letter queue only after failed receives; unread messages are deleted after the 4-day default retention.",
          "ko": "메시지는 수신 실패 후에만 DLQ로 가며, 읽지 않은 메시지는 기본 보존 기간 4일이 지나면 삭제됩니다."
        },
        "C": {
          "en": "The visibility timeout applies only after a message is received; it does not extend retention.",
          "ko": "표시 제한 시간은 메시지를 받은 뒤에만 적용될 뿐 보존 기간을 늘리지 않습니다."
        },
        "D": {
          "en": "A delivery delay only postpones the first delivery by up to 15 minutes.",
          "ko": "전달 지연은 첫 전달을 최대 15분 미룰 뿐입니다."
        }
      }
    },
    {
      "id": "real4-v2-11",
      "number": 11,
      "domain": "cost",
      "tags": [
        "Amazon Kinesis Data Streams",
        "Provisioned Mode",
        "Steady Throughput"
      ],
      "question": {
        "en": "An Amazon Kinesis data stream in on-demand mode ingests a steady 8 MB per second, 24 hours a day, and the traffic pattern has been constant for a year. The stream costs more than expected. The company wants to reduce costs without losing data.\nWhich solution will meet these requirements?",
        "ko": "온디맨드 모드의 Amazon Kinesis 데이터 스트림이 24시간 내내 초당 8MB를 꾸준히 수집하며, 트래픽 패턴은 1년 동안 일정했습니다. 스트림 비용이 예상보다 높습니다. 회사는 데이터 손실 없이 비용을 줄이려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Reduce the stream's data retention period from 24 hours to 12 hours to lower storage charges.",
          "ko": "스토리지 요금을 낮추도록 스트림의 데이터 보존 기간을 24시간에서 12시간으로 줄인다."
        },
        {
          "k": "B",
          "en": "Enable enhanced fan-out for every consumer of the stream.",
          "ko": "스트림의 모든 소비자에 향상된 팬아웃을 켠다."
        },
        {
          "k": "C",
          "en": "Switch the stream to provisioned mode with a fixed number of shards.",
          "ko": "스트림을 고정된 샤드 수의 프로비저닝 모드로 전환한다."
        },
        {
          "k": "D",
          "en": "Replace the stream with an Amazon SQS standard queue.",
          "ko": "스트림을 Amazon SQS 표준 대기열로 바꾼다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "On-demand mode is priced for unpredictable traffic. For a **steady, predictable** load, **provisioned mode** with the right number of shards is usually much cheaper.",
        "ko": "온디맨드 모드는 예측하기 어려운 트래픽에 맞춘 가격입니다. **꾸준하고 예측 가능한** 부하라면 적절한 샤드 수의 **프로비저닝 모드**가 보통 훨씬 저렴합니다."
      },
      "why_wrong": {
        "A": {
          "en": "24 hours is already the minimum retention period.",
          "ko": "24시간은 이미 최소 보존 기간입니다."
        },
        "B": {
          "en": "Enhanced fan-out adds per-consumer charges and increases cost.",
          "ko": "향상된 팬아웃은 소비자별 요금이 붙어 비용이 늘어납니다."
        },
        "D": {
          "en": "SQS does not keep records for multiple consumers to replay or provide ordered shards, so consumers would have to be redesigned.",
          "ko": "SQS는 여러 소비자가 다시 읽도록 레코드를 보관하거나 순서 있는 샤드를 제공하지 않아 소비자를 다시 설계해야 합니다."
        }
      }
    },
    {
      "id": "real4-v2-12",
      "number": 12,
      "domain": "performance",
      "tags": [
        "Accelerated Computing",
        "GPU Instances",
        "Deep Learning Training"
      ],
      "question": {
        "en": "A data science team trains a large deep learning model on CPU-based Amazon EC2 instances, and each training run takes 2 weeks. The training code uses a framework that supports GPU acceleration. The team wants to significantly reduce the training time.\nWhich solution will meet these requirements?",
        "ko": "데이터 과학팀이 CPU 기반 Amazon EC2 인스턴스에서 대규모 딥러닝 모델을 학습시키며, 학습 한 번에 2주가 걸립니다. 학습 코드는 GPU 가속을 지원하는 프레임워크를 씁니다. 팀은 학습 시간을 크게 줄이려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run the training on accelerated computing instances, such as P5 or Trn1 instances.",
          "ko": "P5나 Trn1 같은 가속 컴퓨팅 인스턴스에서 학습을 실행한다."
        },
        {
          "k": "B",
          "en": "Move the training to larger compute-optimized C7i instances with more vCPUs.",
          "ko": "vCPU가 더 많은 큰 컴퓨팅 최적화 C7i 인스턴스로 학습을 옮긴다."
        },
        {
          "k": "C",
          "en": "Move the training to memory-optimized R7i instances so that the whole dataset fits in memory.",
          "ko": "전체 데이터셋이 메모리에 들어가도록 메모리 최적화 R7i 인스턴스로 학습을 옮긴다."
        },
        {
          "k": "D",
          "en": "Store the training data on io2 Block Express volumes to speed up data loading.",
          "ko": "데이터 로딩을 빠르게 하도록 학습 데이터를 io2 Block Express 볼륨에 저장한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Deep learning training is dominated by massively parallel matrix math. **Accelerated computing instances** with GPUs (P5) or AWS Trainium (Trn1) perform it far faster than CPUs.",
        "ko": "딥러닝 학습은 대규모 병렬 행렬 연산이 대부분입니다. GPU(P5)나 AWS Trainium(Trn1)이 있는 **가속 컴퓨팅 인스턴스**는 이를 CPU보다 훨씬 빠르게 처리합니다."
      },
      "why_wrong": {
        "B": {
          "en": "More vCPUs help somewhat, but CPUs are far slower than accelerators for deep learning math.",
          "ko": "vCPU가 늘면 조금 도움은 되지만 딥러닝 연산에서는 CPU가 가속기보다 훨씬 느립니다."
        },
        "C": {
          "en": "More memory does not speed up the computation, which is the bottleneck.",
          "ko": "메모리가 늘어도 병목인 연산은 빨라지지 않습니다."
        },
        "D": {
          "en": "Faster storage helps only if data loading is the bottleneck; the computation is.",
          "ko": "더 빠른 스토리지는 데이터 로딩이 병목일 때만 도움이 되는데, 병목은 연산입니다."
        }
      }
    },
    {
      "id": "real4-v2-13",
      "number": 13,
      "domain": "secure",
      "tags": [
        "VPC Endpoint Policy",
        "Data Exfiltration",
        "aws:ResourceOrgID"
      ],
      "question": {
        "en": "A security team is worried that an insider could copy data from EC2 instances in a private VPC to a personal S3 bucket in another AWS account through the S3 gateway endpoint. Access to the company's own buckets in all of its accounts must keep working.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "보안팀은 내부자가 S3 게이트웨이 엔드포인트를 통해 프라이빗 VPC의 EC2 인스턴스에서 다른 AWS 계정의 개인 S3 버킷으로 데이터를 복사할까 걱정합니다. 회사 모든 계정의 자체 버킷 접근은 계속 동작해야 합니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a bucket policy to every company bucket that allows access only from the VPC endpoint.",
          "ko": "회사의 모든 버킷에 VPC 엔드포인트에서 오는 접근만 허용하는 버킷 정책을 추가한다."
        },
        {
          "k": "B",
          "en": "Remove the S3 gateway endpoint so that S3 traffic must go through the NAT gateway.",
          "ko": "S3 트래픽이 NAT 게이트웨이를 거치도록 S3 게이트웨이 엔드포인트를 제거한다."
        },
        {
          "k": "C",
          "en": "Add a VPC endpoint policy that lists the ARNs of every approved bucket and update it whenever a bucket is created.",
          "ko": "승인된 모든 버킷의 ARN을 나열하는 VPC 엔드포인트 정책을 추가하고, 버킷이 만들어질 때마다 갱신한다."
        },
        {
          "k": "D",
          "en": "Add a VPC endpoint policy that allows access only to resources whose aws:ResourceOrgID matches the company's organization ID.",
          "ko": "aws:ResourceOrgID가 회사 조직 ID와 같은 리소스에만 접근을 허용하는 VPC 엔드포인트 정책을 추가한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **VPC endpoint policy** with the **aws:ResourceOrgID** condition limits the endpoint to buckets owned by accounts in the company's organization, so personal buckets are blocked and new company buckets work without updates.",
        "ko": "**aws:ResourceOrgID** 조건이 있는 **VPC 엔드포인트 정책**은 엔드포인트를 회사 조직 계정이 소유한 버킷으로 제한하므로, 개인 버킷은 막히고 새 회사 버킷은 갱신 없이 동작합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Bucket policies on company buckets do not control access to buckets in other people's accounts.",
          "ko": "회사 버킷의 버킷 정책은 다른 사람 계정의 버킷에 대한 접근을 제어하지 않습니다."
        },
        "B": {
          "en": "Traffic through the NAT gateway can still reach any bucket on the internet, and it adds data processing costs.",
          "ko": "NAT 게이트웨이를 거친 트래픽도 여전히 인터넷의 어떤 버킷에든 닿을 수 있고, 데이터 처리 비용이 늘어납니다."
        },
        "C": {
          "en": "It works, but the bucket list must be maintained constantly, which is more overhead.",
          "ko": "동작은 하지만 버킷 목록을 계속 관리해야 해서 오버헤드가 큽니다."
        }
      }
    },
    {
      "id": "real4-v2-14",
      "number": 14,
      "domain": "resilient",
      "tags": [
        "Amazon EventBridge",
        "Retry Policy",
        "Dead-Letter Queue"
      ],
      "question": {
        "en": "An Amazon EventBridge rule sends events to a partner's API destination. When the partner API is down for a while, events are dropped after the default retries are exhausted. The company wants failed events to be kept so they can be redelivered later.\nWhich solution will meet these requirements?",
        "ko": "Amazon EventBridge 규칙이 파트너의 API 대상으로 이벤트를 보냅니다. 파트너 API가 한동안 다운되면 기본 재시도가 끝난 뒤 이벤트가 버려집니다. 회사는 실패한 이벤트를 보관해 나중에 다시 전달하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the invocation rate limit of the API destination.",
          "ko": "API 대상의 호출 속도 제한을 높인다."
        },
        {
          "k": "B",
          "en": "Enable an archive on the event bus, and replay all events every hour.",
          "ko": "이벤트 버스에 아카이브를 켜고, 매시간 모든 이벤트를 재생한다."
        },
        {
          "k": "C",
          "en": "Configure a retry policy and an Amazon SQS dead-letter queue on the rule's target.",
          "ko": "규칙 대상에 재시도 정책과 Amazon SQS 배달 못한 편지 대기열을 구성한다."
        },
        {
          "k": "D",
          "en": "Add a second target to the rule that writes every event to CloudWatch Logs.",
          "ko": "모든 이벤트를 CloudWatch Logs에 쓰는 두 번째 대상을 규칙에 추가한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Each EventBridge target can have a **retry policy** (retry attempts and maximum event age) and an **SQS dead-letter queue**. Events that still fail are sent to the DLQ and can be redelivered later.",
        "ko": "EventBridge 대상마다 **재시도 정책**(재시도 횟수와 최대 이벤트 수명)과 **SQS 배달 못한 편지 대기열**을 둘 수 있습니다. 그래도 실패한 이벤트는 DLQ로 가서 나중에 다시 전달할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A higher rate limit does not help when the partner API is down.",
          "ko": "파트너 API가 다운되었을 때는 속도 제한을 높여도 도움이 되지 않습니다."
        },
        "B": {
          "en": "Replaying all events every hour would send duplicates of successful events to the partner.",
          "ko": "매시간 모든 이벤트를 재생하면 성공한 이벤트까지 파트너에게 중복 전송됩니다."
        },
        "D": {
          "en": "Logs keep a copy of every event but do not identify which ones failed, and redelivery would need custom code.",
          "ko": "로그는 모든 이벤트의 사본을 남길 뿐 어떤 것이 실패했는지 알려 주지 않고, 재전달에는 직접 코드가 필요합니다."
        }
      }
    },
    {
      "id": "real4-v2-15",
      "number": 15,
      "domain": "secure",
      "tags": [
        "S3 Batch Operations",
        "Encrypt Existing Objects",
        "SSE-KMS"
      ],
      "question": {
        "en": "A company enabled default SSE-KMS encryption on a bucket that already contains 2 billion unencrypted objects. Auditors require all existing objects to be encrypted with the KMS key as well. The company wants a managed approach that tracks progress and reports failures.\nWhich solution will meet these requirements?",
        "ko": "회사는 암호화되지 않은 객체 20억 개가 이미 있는 버킷에 SSE-KMS 기본 암호화를 켰습니다. 감사인은 기존 객체도 모두 KMS 키로 암호화하라고 요구합니다. 회사는 진행 상황을 추적하고 실패를 보고하는 관리형 방식을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Wait for default encryption to encrypt the existing objects in the background.",
          "ko": "기본 암호화가 백그라운드에서 기존 객체를 암호화할 때까지 기다린다."
        },
        {
          "k": "B",
          "en": "Use S3 Batch Operations with an S3 Inventory report to copy each object in place with SSE-KMS.",
          "ko": "S3 Inventory 보고서와 S3 Batch Operations로 각 객체를 SSE-KMS로 제자리 복사한다."
        },
        {
          "k": "C",
          "en": "Run aws s3 cp --recursive with SSE-KMS from a single EC2 instance.",
          "ko": "단일 EC2 인스턴스에서 SSE-KMS 옵션으로 aws s3 cp --recursive를 실행한다."
        },
        {
          "k": "D",
          "en": "Enable S3 Same-Region Replication to a new bucket that uses SSE-KMS.",
          "ko": "SSE-KMS를 쓰는 새 버킷으로 S3 동일 리전 복제를 켠다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Default encryption applies only to new objects. **S3 Batch Operations** can run a **copy in place** with SSE-KMS on billions of objects listed in an **S3 Inventory** report, with managed retries, progress tracking, and a completion report.",
        "ko": "기본 암호화는 새 객체에만 적용됩니다. **S3 Batch Operations**는 **S3 Inventory** 보고서에 나열된 수십억 개 객체에 SSE-KMS **제자리 복사**를 실행하며, 관리형 재시도, 진행 추적, 완료 보고서를 제공합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Default encryption does not change objects that already exist.",
          "ko": "기본 암호화는 이미 있는 객체를 바꾸지 않습니다."
        },
        "C": {
          "en": "A single instance would take a very long time for 2 billion objects, with no managed tracking or failure reporting.",
          "ko": "인스턴스 하나로 20억 개를 처리하면 매우 오래 걸리고, 관리형 추적이나 실패 보고도 없습니다."
        },
        "D": {
          "en": "Replication copies only new objects by default, and existing objects in the original bucket stay unencrypted.",
          "ko": "복제는 기본적으로 새 객체만 복사하고, 원래 버킷의 기존 객체는 암호화되지 않은 채로 남습니다."
        }
      }
    },
    {
      "id": "real4-v2-16",
      "number": 16,
      "domain": "performance",
      "tags": [
        "Amazon ElastiCache Serverless",
        "Unpredictable Load",
        "Caching"
      ],
      "question": {
        "en": "A new application needs a Redis-compatible cache, but the team cannot predict the traffic and does not want to choose node types, shard counts, or replicas. The cache must scale automatically within seconds and be highly available.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "새 애플리케이션에 Redis 호환 캐시가 필요하지만, 팀은 트래픽을 예측할 수 없고 노드 유형, 샤드 수, 복제본을 고르고 싶지 않습니다. 캐시는 몇 초 안에 자동으로 확장되고 고가용성이어야 합니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an ElastiCache for Redis cluster with cluster mode enabled and auto scaling policies for shards and replicas.",
          "ko": "클러스터 모드를 켜고 샤드와 복제본에 Auto Scaling 정책을 둔 ElastiCache for Redis 클러스터를 만든다."
        },
        {
          "k": "B",
          "en": "Run Redis on EC2 instances in an Auto Scaling group across multiple AZs.",
          "ko": "여러 AZ에 걸친 Auto Scaling 그룹의 EC2 인스턴스에서 Redis를 실행한다."
        },
        {
          "k": "C",
          "en": "Create the largest ElastiCache node type available with one replica.",
          "ko": "복제본 하나를 둔 가장 큰 ElastiCache 노드 유형을 만든다."
        },
        {
          "k": "D",
          "en": "Create an Amazon ElastiCache Serverless cache.",
          "ko": "Amazon ElastiCache Serverless 캐시를 만든다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**ElastiCache Serverless** requires no capacity planning: it scales automatically to the workload, replicates across multiple AZs, and is billed for data stored and requests processed.",
        "ko": "**ElastiCache Serverless**는 용량 계획이 필요 없습니다. 워크로드에 맞춰 자동으로 확장되고 여러 AZ에 복제되며, 저장한 데이터와 처리한 요청에 대해 과금됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "The team must still choose node types and tune policies, and adding shards takes much longer than seconds.",
          "ko": "팀이 여전히 노드 유형을 고르고 정책을 조정해야 하며, 샤드 추가는 몇 초보다 훨씬 오래 걸립니다."
        },
        "B": {
          "en": "Self-managed Redis on EC2 adds the most operational work: clustering, patching, and failover.",
          "ko": "EC2의 자체 관리형 Redis는 클러스터링, 패치, 장애 조치까지 운영 작업이 가장 많습니다."
        },
        "C": {
          "en": "The team still chooses a node type, pays for peak capacity at all times, and cannot scale beyond one node.",
          "ko": "팀이 여전히 노드 유형을 골라야 하고, 항상 피크 용량에 대해 비용을 내며, 노드 하나 이상으로 확장할 수 없습니다."
        }
      }
    },
    {
      "id": "real4-v2-17",
      "number": 17,
      "domain": "cost",
      "tags": [
        "AWS Lambda",
        "AWS Fargate",
        "Steady Workload"
      ],
      "question": {
        "en": "A service handles a constant stream of requests 24 hours a day. Each request takes several seconds, so about 200 AWS Lambda invocations are always running at the same time. The Lambda bill is very high. The code can run in a container, and the team does not want to manage servers.\nWhich solution is MOST cost-effective?",
        "ko": "한 서비스가 연중무휴로 일정한 요청 흐름을 처리합니다. 요청마다 몇 초씩 걸려 항상 약 200개의 AWS Lambda 호출이 동시에 실행됩니다. Lambda 요금이 매우 높습니다. 코드는 컨테이너에서 실행할 수 있고, 팀은 서버를 관리하고 싶지 않습니다.\n가장 비용 효율적인 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure provisioned concurrency of 200 for the function.",
          "ko": "함수에 프로비저닝된 동시성 200을 구성한다."
        },
        {
          "k": "B",
          "en": "Purchase a Compute Savings Plan and keep the workload on Lambda.",
          "ko": "Compute Savings Plan을 구매하고 워크로드는 Lambda에 둔다."
        },
        {
          "k": "C",
          "en": "Run the code as an Amazon ECS service on AWS Fargate.",
          "ko": "코드를 AWS Fargate 기반 Amazon ECS 서비스로 실행한다."
        },
        {
          "k": "D",
          "en": "Increase the memory of the function so that each invocation finishes faster.",
          "ko": "각 호출이 더 빨리 끝나도록 함수의 메모리를 늘린다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Lambda is priced per request and per millisecond, which is ideal for spiky traffic. For a **constant, high-concurrency** workload, a right-sized **Fargate** service running continuously is usually much cheaper and still serverless.",
        "ko": "Lambda는 요청과 밀리초 단위로 과금되어 들쭉날쭉한 트래픽에 이상적입니다. **꾸준하고 동시성이 높은** 워크로드에는 크기를 맞춰 계속 실행하는 **Fargate** 서비스가 보통 훨씬 저렴하고, 여전히 서버리스입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Provisioned concurrency lowers the duration price somewhat, but adds a charge for keeping 200 environments warm; the per-invocation model stays expensive at this scale.",
          "ko": "프로비저닝된 동시성은 실행 시간 가격을 조금 낮추지만 환경 200개를 유지하는 요금이 붙어, 이 규모에서는 호출당 과금 모델이 여전히 비쌉니다."
        },
        "B": {
          "en": "A Savings Plan discounts Lambda by a smaller percentage, so it saves less than moving the steady load to Fargate.",
          "ko": "Savings Plan의 Lambda 할인율은 작아서, 꾸준한 부하를 Fargate로 옮기는 것보다 절감이 적습니다."
        },
        "D": {
          "en": "The requests take several seconds because of their work; more memory raises the price per millisecond and may not shorten them enough.",
          "ko": "요청이 몇 초씩 걸리는 것은 작업 자체 때문이라, 메모리를 늘리면 밀리초당 가격이 오르고 충분히 짧아지지 않을 수 있습니다."
        }
      }
    },
    {
      "id": "real4-v2-18",
      "number": 18,
      "domain": "resilient",
      "tags": [
        "S3 Multi-Region Access Points",
        "Failover",
        "Active-Passive"
      ],
      "question": {
        "en": "An application reads and writes objects in S3 buckets in two Regions that replicate to each other. The company wants a single global endpoint for the application and the ability to shift all traffic to the secondary bucket within minutes during an outage, without changing application configuration.\nWhich solution will meet these requirements?",
        "ko": "애플리케이션이 서로 복제하는 두 리전의 S3 버킷에 객체를 읽고 씁니다. 회사는 애플리케이션용 전역 엔드포인트 하나와, 장애 시 애플리케이션 구성을 바꾸지 않고 몇 분 안에 모든 트래픽을 보조 버킷으로 옮기는 기능을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an S3 Multi-Region Access Point with active-passive failover controls for the two buckets.",
          "ko": "두 버킷에 대해 액티브-패시브 장애 조치 제어가 있는 S3 다중 리전 액세스 포인트를 만든다."
        },
        {
          "k": "B",
          "en": "Create a Route 53 failover record that points to the two bucket website endpoints.",
          "ko": "두 버킷 웹사이트 엔드포인트를 가리키는 Route 53 장애 조치 레코드를 만든다."
        },
        {
          "k": "C",
          "en": "Put a CloudFront distribution with an origin group in front of the two buckets.",
          "ko": "두 버킷 앞에 원본 그룹이 있는 CloudFront 배포를 둔다."
        },
        {
          "k": "D",
          "en": "Store both bucket names in Parameter Store, and change the parameter during an outage.",
          "ko": "두 버킷 이름을 Parameter Store에 저장하고, 장애 시 파라미터를 바꾼다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "An **S3 Multi-Region Access Point** gives one global endpoint for buckets in several Regions. Its **failover controls** shift read and write traffic between active and passive buckets within minutes.",
        "ko": "**S3 다중 리전 액세스 포인트**는 여러 리전의 버킷에 대한 전역 엔드포인트 하나를 줍니다. **장애 조치 제어**는 몇 분 안에 액티브와 패시브 버킷 사이의 읽기·쓰기 트래픽을 옮깁니다."
      },
      "why_wrong": {
        "B": {
          "en": "Website endpoints support only anonymous HTTP reads, not authenticated S3 API writes.",
          "ko": "웹사이트 엔드포인트는 익명 HTTP 읽기만 지원하고, 인증된 S3 API 쓰기는 지원하지 않습니다."
        },
        "C": {
          "en": "Origin group failover applies to reads (GET, HEAD, OPTIONS); writes are not failed over.",
          "ko": "원본 그룹 장애 조치는 읽기(GET, HEAD, OPTIONS)에만 적용되고 쓰기는 장애 조치되지 않습니다."
        },
        "D": {
          "en": "Changing a parameter is a configuration change, and every application instance must reload it.",
          "ko": "파라미터 변경은 구성 변경이고, 모든 애플리케이션 인스턴스가 이를 다시 읽어야 합니다."
        }
      }
    },
    {
      "id": "real4-v2-19",
      "number": 19,
      "domain": "secure",
      "tags": [
        "AWS IAM",
        "MFA Condition",
        "Sensitive Actions"
      ],
      "question": {
        "en": "Administrators must be able to view resources as usual, but terminating EC2 instances or deleting S3 buckets must be denied unless they signed in with MFA. Administrators sign in with IAM users.\nWhich solution will meet these requirements?",
        "ko": "관리자는 평소처럼 리소스를 볼 수 있어야 하지만, EC2 인스턴스 종료나 S3 버킷 삭제는 MFA로 로그인한 경우가 아니면 거부되어야 합니다. 관리자는 IAM 사용자로 로그인합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable MFA delete on every S3 bucket, and enable termination protection on every EC2 instance.",
          "ko": "모든 S3 버킷에 MFA 삭제를 켜고, 모든 EC2 인스턴스에 종료 방지를 켠다."
        },
        {
          "k": "B",
          "en": "Require MFA for every administrator at sign-in by using an account password policy.",
          "ko": "계정 암호 정책으로 모든 관리자의 로그인 시 MFA를 요구한다."
        },
        {
          "k": "C",
          "en": "Create an SCP that denies ec2:TerminateInstances and s3:DeleteBucket for all principals in the account.",
          "ko": "계정의 모든 주체에 ec2:TerminateInstances와 s3:DeleteBucket을 거부하는 SCP를 만든다."
        },
        {
          "k": "D",
          "en": "Add a Deny statement for the two actions with the condition BoolIfExists aws:MultiFactorAuthPresent false.",
          "ko": "두 작업에 대해 BoolIfExists aws:MultiFactorAuthPresent false 조건의 Deny 문을 추가한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **Deny** with the condition **BoolIfExists aws:MultiFactorAuthPresent = false** blocks only the sensitive actions when the session was not authenticated with MFA, and leaves read access unchanged.",
        "ko": "**BoolIfExists aws:MultiFactorAuthPresent = false** 조건의 **거부**는 세션이 MFA로 인증되지 않았을 때 민감한 작업만 막고, 읽기 접근은 그대로 둡니다."
      },
      "why_wrong": {
        "A": {
          "en": "MFA delete applies to deleting object versions, not to deleting buckets, and termination protection blocks everyone, even with MFA.",
          "ko": "MFA 삭제는 버킷 삭제가 아니라 객체 버전 삭제에 적용되고, 종료 방지는 MFA가 있어도 모두를 막습니다."
        },
        "B": {
          "en": "Password policies cannot require MFA, and this would not limit specific actions.",
          "ko": "암호 정책으로는 MFA를 요구할 수 없고, 특정 작업만 제한하지도 못합니다."
        },
        "C": {
          "en": "This denies the actions for everyone, even when they use MFA.",
          "ko": "MFA를 쓰더라도 모두에게 작업이 거부됩니다."
        }
      }
    },
    {
      "id": "real4-v2-20",
      "number": 20,
      "domain": "performance",
      "tags": [
        "Amazon Neptune",
        "Graph Database",
        "Recommendations"
      ],
      "question": {
        "en": "A social network wants to recommend friends of friends and detect connected fraud rings. The queries traverse many levels of relationships, and SQL joins in the current relational database become slower with every level that is added.\nWhich solution will provide the BEST performance for these queries?",
        "ko": "소셜 네트워크는 친구의 친구를 추천하고 연결된 사기 조직을 탐지하려 합니다. 쿼리가 여러 단계 깊이의 관계를 따라가는데, 현재 관계형 데이터베이스의 SQL 조인은 단계가 늘 때마다 느려집니다.\n이 쿼리에 가장 좋은 성능을 내는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add read replicas to the relational database and run the queries on them.",
          "ko": "관계형 데이터베이스에 읽기 복제본을 추가하고 거기서 쿼리를 실행한다."
        },
        {
          "k": "B",
          "en": "Store the relationships in Amazon Neptune and query them with Gremlin or openCypher.",
          "ko": "관계를 Amazon Neptune에 저장하고 Gremlin이나 openCypher로 쿼리한다."
        },
        {
          "k": "C",
          "en": "Store the relationships in Amazon DynamoDB with an adjacency list design.",
          "ko": "인접 목록 설계로 관계를 Amazon DynamoDB에 저장한다."
        },
        {
          "k": "D",
          "en": "Load the relationships into Amazon Redshift and run the joins there.",
          "ko": "관계를 Amazon Redshift에 적재하고 그곳에서 조인을 실행한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Amazon Neptune** is a graph database built for traversing highly connected data. Multi-hop queries in **Gremlin** or **openCypher** follow relationships directly instead of repeating joins.",
        "ko": "**Amazon Neptune**은 고도로 연결된 데이터를 탐색하도록 만든 그래프 데이터베이스입니다. **Gremlin**이나 **openCypher**의 다단계 쿼리는 조인을 반복하지 않고 관계를 직접 따라갑니다."
      },
      "why_wrong": {
        "A": {
          "en": "Replicas add read capacity, but each query still performs the same slow multi-level joins.",
          "ko": "복제본은 읽기 용량을 늘리지만 각 쿼리는 여전히 같은 느린 다단계 조인을 수행합니다."
        },
        "C": {
          "en": "An adjacency list works for one or two hops, but deep traversals need many round trips and custom code.",
          "ko": "인접 목록은 한두 단계에는 되지만 깊은 탐색에는 왕복이 많아지고 직접 코드가 필요합니다."
        },
        "D": {
          "en": "Redshift is built for analytical scans and aggregations, not for low-latency multi-hop relationship traversal.",
          "ko": "Redshift는 분석용 스캔과 집계에 맞을 뿐 지연이 낮은 다단계 관계 탐색에는 맞지 않습니다."
        }
      }
    },
    {
      "id": "real4-v2-21",
      "number": 21,
      "domain": "cost",
      "tags": [
        "S3 Standard-IA",
        "Minimum Storage Duration",
        "Short-Lived Objects"
      ],
      "question": {
        "en": "An application writes temporary export files to Amazon S3. Each file is downloaded once and deleted about 10 days later. To save money, a developer stores the files in S3 Standard-IA from the start, but the bill went up.\nWhich solution is MOST cost-effective?",
        "ko": "애플리케이션이 임시 내보내기 파일을 Amazon S3에 씁니다. 파일은 한 번 내려받고 약 10일 뒤 삭제합니다. 한 개발자가 비용을 아끼려고 처음부터 S3 Standard-IA에 저장했는데 요금이 올랐습니다.\n가장 비용 효율적인 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the files in S3 Standard and expire them with a lifecycle rule after 10 days.",
          "ko": "파일을 S3 Standard에 저장하고 수명 주기 규칙으로 10일 후 만료한다."
        },
        {
          "k": "B",
          "en": "Store the files in S3 One Zone-IA instead of S3 Standard-IA to lower the storage price.",
          "ko": "저장 가격을 낮추도록 S3 Standard-IA 대신 S3 One Zone-IA에 파일을 저장한다."
        },
        {
          "k": "C",
          "en": "Store the files in S3 Glacier Instant Retrieval.",
          "ko": "파일을 S3 Glacier Instant Retrieval에 저장한다."
        },
        {
          "k": "D",
          "en": "Store the files in S3 Intelligent-Tiering so that access tiers are chosen automatically.",
          "ko": "액세스 계층이 자동으로 선택되도록 파일을 S3 Intelligent-Tiering에 저장한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Standard-IA has a **30-day minimum storage duration** and retrieval fees, so files deleted after 10 days are billed for 30 days. **S3 Standard** has no minimum duration or retrieval fee, which suits short-lived files.",
        "ko": "Standard-IA는 **최소 저장 기간 30일**과 검색 요금이 있어, 10일 뒤 삭제한 파일도 30일 치가 과금됩니다. **S3 Standard**는 최소 기간이나 검색 요금이 없어 수명이 짧은 파일에 맞습니다."
      },
      "why_wrong": {
        "B": {
          "en": "One Zone-IA also has a 30-day minimum and retrieval fees, so the same problem remains.",
          "ko": "One Zone-IA도 최소 30일과 검색 요금이 있어 같은 문제가 남습니다."
        },
        "C": {
          "en": "Glacier Instant Retrieval has a 90-day minimum and higher retrieval fees.",
          "ko": "Glacier Instant Retrieval은 최소 90일이고 검색 요금이 더 높습니다."
        },
        "D": {
          "en": "Objects move to cheaper tiers only after 30 days without access, and a monitoring fee is added, so short-lived files gain nothing.",
          "ko": "객체는 30일 동안 접근이 없어야 저렴한 계층으로 가고 모니터링 요금이 붙어, 수명이 짧은 파일에는 이득이 없습니다."
        }
      }
    },
    {
      "id": "real4-v2-22",
      "number": 22,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Amazon EBS",
        "Encryption",
        "Existing Volumes"
      ],
      "question": {
        "en": "An unencrypted EBS data volume is attached to a running EC2 instance. A new policy requires the data on the volume to be encrypted with a customer managed KMS key, with minimal disruption.\nWhich combination of steps will meet these requirements? (Choose two.)",
        "ko": "암호화되지 않은 EBS 데이터 볼륨이 실행 중인 EC2 인스턴스에 연결되어 있습니다. 새 정책은 최소한의 중단으로 볼륨 데이터를 고객 관리형 KMS 키로 암호화하라고 요구합니다.\n이 요구 사항을 충족하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable encryption on the existing volume by modifying the volume.",
          "ko": "볼륨 수정으로 기존 볼륨의 암호화를 켠다."
        },
        {
          "k": "B",
          "en": "Create a snapshot of the volume, and copy the snapshot with encryption enabled by using the customer managed key.",
          "ko": "볼륨의 스냅샷을 만들고, 고객 관리형 키로 암호화를 켜서 스냅샷을 복사한다."
        },
        {
          "k": "C",
          "en": "Enable EBS encryption by default in the Region so that the existing volume is encrypted.",
          "ko": "기존 볼륨이 암호화되도록 리전에서 EBS 기본 암호화를 켠다."
        },
        {
          "k": "D",
          "en": "Create a new volume from the encrypted snapshot, and replace the old volume on the instance with it.",
          "ko": "암호화된 스냅샷으로 새 볼륨을 만들고, 인스턴스의 기존 볼륨을 그것으로 교체한다."
        },
        {
          "k": "E",
          "en": "Attach a second encrypted volume, and enable RAID 1 between the old and new volumes.",
          "ko": "암호화된 두 번째 볼륨을 연결하고, 기존 볼륨과 새 볼륨 사이에 RAID 1을 켠다."
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": {
        "en": "An existing volume cannot be encrypted in place. The supported path is **snapshot → encrypted copy of the snapshot → new volume from that copy**, and then swapping the new volume in during a short maintenance window.",
        "ko": "기존 볼륨은 그 자리에서 암호화할 수 없습니다. 지원되는 방법은 **스냅샷 → 암호화된 스냅샷 사본 → 그 사본으로 새 볼륨**을 만든 뒤, 짧은 유지 관리 시간에 새 볼륨으로 교체하는 것입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Modifying a volume can change its type, size, and IOPS, but not its encryption.",
          "ko": "볼륨 수정으로는 유형, 크기, IOPS는 바꿀 수 있어도 암호화는 바꿀 수 없습니다."
        },
        "C": {
          "en": "Encryption by default applies only to new volumes and snapshots, not to existing volumes.",
          "ko": "기본 암호화는 새 볼륨과 스냅샷에만 적용되고 기존 볼륨에는 적용되지 않습니다."
        },
        "E": {
          "en": "A software RAID mirror is complex to set up, risks data loss during the rebuild, and still leaves the unencrypted volume in use.",
          "ko": "소프트웨어 RAID 미러는 구성이 복잡하고 재구축 중 데이터 손실 위험이 있으며, 암호화되지 않은 볼륨이 여전히 쓰입니다."
        }
      }
    },
    {
      "id": "real4-v2-23",
      "number": 23,
      "domain": "resilient",
      "tags": [
        "Amazon SNS FIFO",
        "Amazon SQS FIFO",
        "Ordered Fan-Out"
      ],
      "question": {
        "en": "A trading platform publishes price updates. Several downstream systems must each receive every update exactly in the order it was published, without duplicates. Each system processes updates at its own pace.\nWhich solution will meet these requirements?",
        "ko": "거래 플랫폼이 가격 업데이트를 발행합니다. 여러 다운스트림 시스템이 각자 모든 업데이트를 발행된 순서 그대로 중복 없이 받아야 합니다. 시스템마다 자기 속도로 업데이트를 처리합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Publish to an Amazon SNS standard topic with an Amazon SQS standard queue subscribed for each system.",
          "ko": "Amazon SNS 표준 주제에 게시하고, 시스템마다 Amazon SQS 표준 대기열을 구독시킨다."
        },
        {
          "k": "B",
          "en": "Send the updates to one Amazon SQS FIFO queue that all systems consume.",
          "ko": "모든 시스템이 소비하는 Amazon SQS FIFO 대기열 하나로 업데이트를 보낸다."
        },
        {
          "k": "C",
          "en": "Publish to an Amazon SNS FIFO topic with an Amazon SQS FIFO queue subscribed for each system.",
          "ko": "Amazon SNS FIFO 주제에 게시하고, 시스템마다 Amazon SQS FIFO 대기열을 구독시킨다."
        },
        {
          "k": "D",
          "en": "Publish to an Amazon EventBridge event bus with a rule and target for each system.",
          "ko": "Amazon EventBridge 이벤트 버스에 게시하고, 시스템마다 규칙과 대상을 둔다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **SNS FIFO topic** fans out messages in order and with deduplication to subscribed **SQS FIFO queues**. Each system gets its own ordered, deduplicated queue and consumes at its own pace.",
        "ko": "**SNS FIFO 주제**는 구독한 **SQS FIFO 대기열**로 순서를 지키고 중복을 제거해 메시지를 팬아웃합니다. 시스템마다 순서가 보장되고 중복이 없는 자기 대기열을 갖고 자기 속도로 소비합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Standard topics and queues do not guarantee ordering and can deliver duplicates.",
          "ko": "표준 주제와 대기열은 순서를 보장하지 않고 중복을 전달할 수 있습니다."
        },
        "B": {
          "en": "Consumers of one queue compete for messages, so each update would go to only one system.",
          "ko": "한 대기열의 소비자들은 메시지를 나눠 가지므로 각 업데이트가 한 시스템에만 갑니다."
        },
        "D": {
          "en": "EventBridge does not guarantee ordering and delivers at least once.",
          "ko": "EventBridge는 순서를 보장하지 않고 최소 한 번 전달합니다."
        }
      }
    },
    {
      "id": "real4-v2-24",
      "number": 24,
      "domain": "performance",
      "tags": [
        "Amazon QuickSight",
        "SPICE",
        "Dashboards"
      ],
      "question": {
        "en": "Hundreds of business users open interactive dashboards built on Amazon Athena data. Every time a dashboard is opened, Athena queries run, so the dashboards are slow and query costs are high. The data is updated once a day.\nWhich solution will improve dashboard performance and reduce costs?",
        "ko": "수백 명의 비즈니스 사용자가 Amazon Athena 데이터로 만든 대화형 대시보드를 엽니다. 대시보드를 열 때마다 Athena 쿼리가 실행되어 대시보드가 느리고 쿼리 비용도 높습니다. 데이터는 하루에 한 번 갱신됩니다.\n대시보드 성능을 높이고 비용을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Athena query result reuse with a maximum age of 60 minutes.",
          "ko": "최대 수명 60분으로 Athena 쿼리 결과 재사용을 켠다."
        },
        {
          "k": "B",
          "en": "Convert the source data to Parquet and partition it by date.",
          "ko": "원본 데이터를 Parquet로 바꾸고 날짜별로 파티셔닝한다."
        },
        {
          "k": "C",
          "en": "Move the dashboards to Amazon Managed Grafana with the Athena data source.",
          "ko": "Athena 데이터 원본을 쓰는 Amazon Managed Grafana로 대시보드를 옮긴다."
        },
        {
          "k": "D",
          "en": "Import the data into QuickSight SPICE and schedule a daily refresh.",
          "ko": "데이터를 QuickSight SPICE로 가져오고 일일 새로 고침을 예약한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**SPICE** is QuickSight's in-memory engine. Dashboards query the imported copy quickly, and a **scheduled daily refresh** matches the data's update frequency, so Athena runs once a day instead of on every view.",
        "ko": "**SPICE**는 QuickSight의 인메모리 엔진입니다. 대시보드가 가져온 사본을 빠르게 쿼리하고, **일일 새로 고침 예약**이 데이터 갱신 주기와 맞아서 Athena가 조회할 때마다가 아니라 하루에 한 번만 실행됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Result reuse helps only for identical queries within an hour, so most views still run new queries every day.",
          "ko": "결과 재사용은 1시간 안의 같은 쿼리에만 도움이 되어, 대부분의 조회는 여전히 매일 새 쿼리를 실행합니다."
        },
        "B": {
          "en": "Parquet and partitioning make each query cheaper and faster, but every dashboard view still runs Athena queries.",
          "ko": "Parquet와 파티셔닝은 쿼리 하나를 싸고 빠르게 만들지만, 대시보드를 볼 때마다 여전히 Athena 쿼리가 실행됩니다."
        },
        "C": {
          "en": "Grafana with Athena still runs a query for every panel view, and the business users would need new dashboards.",
          "ko": "Athena를 쓰는 Grafana도 패널을 볼 때마다 쿼리를 실행하고, 비즈니스 사용자가 새 대시보드를 써야 합니다."
        }
      }
    },
    {
      "id": "real4-v2-25",
      "number": 25,
      "domain": "secure",
      "tags": [
        "S3 Access Points",
        "Shared Dataset",
        "Bucket Policy"
      ],
      "question": {
        "en": "A single S3 bucket holds a shared data lake used by 15 teams. Each team needs different permissions on different prefixes, and the bucket policy has become too large and complex to manage safely. It is close to the bucket policy size limit.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "S3 버킷 하나에 15개 팀이 쓰는 공유 데이터 레이크가 있습니다. 팀마다 다른 접두사에 다른 권한이 필요하고, 버킷 정책이 너무 크고 복잡해져 안전하게 관리하기 어렵습니다. 버킷 정책 크기 한도에도 가까워졌습니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Split the data into 15 buckets, one per team, and copy shared data to each bucket.",
          "ko": "데이터를 팀마다 하나씩 15개 버킷으로 나누고, 공유 데이터는 버킷마다 복사한다."
        },
        {
          "k": "B",
          "en": "Create an S3 access point for each team with its own access point policy.",
          "ko": "팀마다 자체 액세스 포인트 정책이 있는 S3 액세스 포인트를 만든다."
        },
        {
          "k": "C",
          "en": "Use object ACLs to grant each team access to the objects under its prefixes.",
          "ko": "객체 ACL로 각 팀에 자기 접두사 아래 객체에 대한 접근 권한을 준다."
        },
        {
          "k": "D",
          "en": "Move all permissions to IAM policies on each team's roles, and remove the bucket policy.",
          "ko": "모든 권한을 각 팀 역할의 IAM 정책으로 옮기고, 버킷 정책을 제거한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**S3 access points** give each team its own named endpoint with its own **access point policy**, so permissions are managed per team instead of in one huge bucket policy.",
        "ko": "**S3 액세스 포인트**는 팀마다 자체 **액세스 포인트 정책**이 있는 이름 붙은 엔드포인트를 주므로, 거대한 버킷 정책 하나가 아니라 팀별로 권한을 관리합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Copying shared data into 15 buckets multiplies storage and requires keeping the copies in sync.",
          "ko": "공유 데이터를 15개 버킷에 복사하면 스토리지가 몇 배로 늘고 사본을 계속 동기화해야 합니다."
        },
        "C": {
          "en": "ACLs are a legacy mechanism, are managed per object, and are disabled by default on new buckets.",
          "ko": "ACL은 레거시 방식이고 객체마다 관리해야 하며 새 버킷에서는 기본으로 꺼져 있습니다."
        },
        "D": {
          "en": "This works only for principals in the same account; cross-account teams still need a resource policy.",
          "ko": "같은 계정의 주체에게만 동작하며, 다른 계정의 팀에는 여전히 리소스 정책이 필요합니다."
        }
      }
    },
    {
      "id": "real4-v2-26",
      "number": 26,
      "domain": "resilient",
      "tags": [
        "EC2 Auto Scaling",
        "Health Check Grace Period",
        "Termination Loop"
      ],
      "question": {
        "en": "New instances in an Auto Scaling group take about 6 minutes to download dependencies and start the application. The group uses ELB health checks. Instances are being marked unhealthy and terminated before they finish starting, so the group never reaches a stable state.\nWhich solution will fix this?",
        "ko": "Auto Scaling 그룹의 새 인스턴스는 의존성을 내려받고 애플리케이션을 시작하는 데 약 6분이 걸립니다. 그룹은 ELB 상태 확인을 씁니다. 인스턴스가 시작을 마치기 전에 비정상으로 표시되어 종료되므로, 그룹이 안정 상태에 도달하지 못합니다.\n어떻게 해결해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Set the group's health check grace period to 420 seconds.",
          "ko": "그룹의 상태 확인 유예 기간을 420초로 설정한다."
        },
        {
          "k": "B",
          "en": "Switch the group from ELB health checks to EC2 status checks only.",
          "ko": "그룹을 ELB 상태 확인에서 EC2 상태 확인만 쓰도록 바꾼다."
        },
        {
          "k": "C",
          "en": "Increase the target group's unhealthy threshold count to 10.",
          "ko": "대상 그룹의 비정상 임계값 수를 10으로 늘린다."
        },
        {
          "k": "D",
          "en": "Increase the deregistration delay of the target group to 10 minutes.",
          "ko": "대상 그룹의 등록 취소 지연을 10분으로 늘린다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "The **health check grace period** tells Auto Scaling to wait before acting on health check results for a new instance. Setting it longer than the startup time prevents healthy-but-starting instances from being replaced.",
        "ko": "**상태 확인 유예 기간**은 새 인스턴스의 상태 확인 결과에 따라 조치하기 전에 기다리게 합니다. 시작 시간보다 길게 설정하면 시작 중인 정상 인스턴스가 교체되지 않습니다."
      },
      "why_wrong": {
        "B": {
          "en": "EC2 status checks would stop the loop but would no longer detect instances whose application is unhealthy.",
          "ko": "EC2 상태 확인으로 바꾸면 반복은 멈추지만 애플리케이션이 비정상인 인스턴스를 더 이상 탐지하지 못합니다."
        },
        "C": {
          "en": "A higher threshold only delays detection slightly and also slows detection of real failures.",
          "ko": "임계값을 올리면 탐지가 조금 늦춰질 뿐이고, 실제 장애 탐지도 느려집니다."
        },
        "D": {
          "en": "Deregistration delay controls in-flight requests when a target is removed; it does not affect health checks during startup.",
          "ko": "등록 취소 지연은 대상이 제거될 때 진행 중인 요청을 다룰 뿐 시작 중 상태 확인에는 영향이 없습니다."
        }
      }
    },
    {
      "id": "real4-v2-27",
      "number": 27,
      "domain": "performance",
      "tags": [
        "Amazon CloudFront",
        "Dynamic Content",
        "API Acceleration"
      ],
      "question": {
        "en": "A REST API behind an Application Load Balancer in us-east-1 returns personalized responses that cannot be cached. Users around the world use it. Users in Asia see high latency, mostly from TCP and TLS handshakes over long distances. The company wants to improve latency for global users at a low cost.\nWhich solution will meet these requirements?",
        "ko": "us-east-1의 Application Load Balancer 뒤 REST API는 캐시할 수 없는 개인화된 응답을 줍니다. 전 세계 사용자가 이 API를 씁니다. 아시아 사용자는 지연이 큰데, 대부분 먼 거리의 TCP와 TLS 핸드셰이크 때문입니다. 회사는 낮은 비용으로 전 세계 사용자의 지연을 개선하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Deploy a full copy of the API and database in an Asian Region with latency-based routing.",
          "ko": "아시아 리전에 API와 데이터베이스 전체 사본을 배포하고 지연 시간 기반 라우팅을 쓴다."
        },
        {
          "k": "B",
          "en": "Enable caching for the API responses with a short TTL in API Gateway.",
          "ko": "API Gateway에서 짧은 TTL로 API 응답 캐싱을 켠다."
        },
        {
          "k": "C",
          "en": "Put an Amazon CloudFront distribution with caching disabled in front of the ALB.",
          "ko": "캐싱을 끈 Amazon CloudFront 배포를 ALB 앞에 둔다."
        },
        {
          "k": "D",
          "en": "Enable S3 Transfer Acceleration for the API.",
          "ko": "API에 S3 Transfer Acceleration을 켠다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Even without caching, **CloudFront** terminates TCP and TLS at nearby edge locations and reuses persistent connections over the AWS backbone to the origin, which lowers latency for dynamic, personalized responses.",
        "ko": "캐싱이 없어도 **CloudFront**는 가까운 엣지 로케이션에서 TCP와 TLS를 종료하고 AWS 백본으로 원본까지 지속 연결을 재사용하므로, 동적이고 개인화된 응답의 지연을 낮춥니다."
      },
      "why_wrong": {
        "A": {
          "en": "A second Regional deployment helps latency but is far more expensive and requires data replication.",
          "ko": "두 번째 리전 배포는 지연에 도움이 되지만 훨씬 비싸고 데이터 복제가 필요합니다."
        },
        "B": {
          "en": "The responses are personalized and cannot be cached, and caching would not reduce handshake time.",
          "ko": "응답은 개인화되어 캐시할 수 없고, 캐싱으로 핸드셰이크 시간이 줄지도 않습니다."
        },
        "D": {
          "en": "Transfer Acceleration works only for Amazon S3 buckets.",
          "ko": "Transfer Acceleration은 Amazon S3 버킷에만 동작합니다."
        }
      }
    },
    {
      "id": "real4-v2-28",
      "number": 28,
      "domain": "cost",
      "tags": [
        "Spot Instances",
        "Allocation Strategy",
        "Interruptions"
      ],
      "question": {
        "en": "A company runs a large fleet of Spot Instances for batch jobs by using an Auto Scaling group with a lowest-price allocation strategy and a single instance type. Jobs are often interrupted and restarted, which wastes compute. The company wants to keep using Spot while reducing interruptions.\nWhich solution will meet these requirements?",
        "ko": "회사는 최저 가격 할당 전략과 단일 인스턴스 유형을 쓰는 Auto Scaling 그룹으로 배치 작업용 대규모 스팟 플릿을 운영합니다. 작업이 자주 중단되어 다시 시작하느라 컴퓨팅이 낭비됩니다. 회사는 스팟을 계속 쓰면서 중단을 줄이려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Set the maximum Spot price equal to the On-Demand price for the instance type.",
          "ko": "최대 스팟 가격을 그 인스턴스 유형의 온디맨드 가격과 같게 설정한다."
        },
        {
          "k": "B",
          "en": "Switch to Spot blocks with a defined duration of up to 6 hours.",
          "ko": "최대 6시간의 정해진 기간이 있는 스팟 블록으로 바꾼다."
        },
        {
          "k": "C",
          "en": "Turn on Capacity Rebalancing in the group and keep the current single instance type.",
          "ko": "그룹에 용량 재조정을 켜고 현재 단일 인스턴스 유형을 유지한다."
        },
        {
          "k": "D",
          "en": "Use many instance types across all AZs with the price-capacity-optimized strategy.",
          "ko": "모든 AZ에서 여러 인스턴스 유형을 price-capacity-optimized 전략으로 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "The **price-capacity-optimized** strategy picks Spot pools with the most available capacity and a low price, and **diversifying** across many instance types and AZs gives it more pools to choose from, which reduces interruptions.",
        "ko": "**price-capacity-optimized** 전략은 가용 용량이 가장 많고 가격이 낮은 스팟 풀을 고르며, 여러 인스턴스 유형과 AZ로 **다양화**하면 고를 풀이 많아져 중단이 줄어듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Interruptions happen mainly when AWS needs the capacity back, not because of the price, so a higher maximum price does little.",
          "ko": "중단은 주로 가격이 아니라 AWS가 용량을 회수할 때 일어나므로, 최대 가격을 올려도 효과가 적습니다."
        },
        "B": {
          "en": "Spot blocks (defined-duration Spot Instances) are no longer offered.",
          "ko": "스팟 블록(기간이 정해진 스팟 인스턴스)은 더 이상 제공되지 않습니다."
        },
        "C": {
          "en": "Capacity Rebalancing replaces at-risk instances early, but with one instance type the replacements come from the same constrained pools.",
          "ko": "용량 재조정은 위험한 인스턴스를 미리 교체하지만, 인스턴스 유형이 하나면 같은 부족한 풀에서 교체됩니다."
        }
      }
    },
    {
      "id": "real4-v2-29",
      "number": 29,
      "domain": "secure",
      "tags": [
        "Service Control Policy",
        "Protect Security Services",
        "Guardrails"
      ],
      "question": {
        "en": "A company wants to ensure that no one in any member account, including account administrators, can turn off AWS CloudTrail, delete Amazon GuardDuty detectors, or leave the organization. The security team in the management account must still be able to manage these services.\nWhich solution will meet these requirements?",
        "ko": "회사는 계정 관리자를 포함해 어떤 멤버 계정의 누구도 AWS CloudTrail을 끄거나, Amazon GuardDuty 탐지기를 삭제하거나, 조직을 탈퇴할 수 없게 하려 합니다. 관리 계정의 보안팀은 이 서비스들을 계속 관리할 수 있어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Attach an IAM policy that denies these actions to every IAM role in every member account.",
          "ko": "모든 멤버 계정의 모든 IAM 역할에 이 작업을 거부하는 IAM 정책을 연결한다."
        },
        {
          "k": "B",
          "en": "Attach an SCP to the organization's root that denies these actions.",
          "ko": "이 작업을 거부하는 SCP를 조직 루트에 연결한다."
        },
        {
          "k": "C",
          "en": "Create AWS Config rules that detect when CloudTrail or GuardDuty is turned off and re-enable them.",
          "ko": "CloudTrail이나 GuardDuty가 꺼지면 탐지해 다시 켜는 AWS Config 규칙을 만든다."
        },
        {
          "k": "D",
          "en": "Attach a permissions boundary that denies these actions to every administrator in member accounts.",
          "ko": "멤버 계정의 모든 관리자에게 이 작업을 거부하는 권한 경계를 연결한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "An **SCP** attached to the root applies to every principal in every member account, including administrators and the root user, and cannot be removed from within those accounts. SCPs do not affect the management account.",
        "ko": "루트에 연결한 **SCP**는 관리자와 루트 사용자를 포함해 모든 멤버 계정의 모든 주체에 적용되며, 그 계정 안에서는 제거할 수 없습니다. SCP는 관리 계정에는 영향을 주지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Account administrators can detach or edit IAM policies in their own accounts.",
          "ko": "계정 관리자는 자기 계정의 IAM 정책을 분리하거나 수정할 수 있습니다."
        },
        "C": {
          "en": "This is detective and reacts after the services are off; leaving the organization cannot be undone this way.",
          "ko": "탐지형이라 서비스가 꺼진 뒤에 대응하며, 조직 탈퇴는 이 방법으로 되돌릴 수 없습니다."
        },
        "D": {
          "en": "Administrators can remove permissions boundaries in their own accounts, and the root user is not affected.",
          "ko": "관리자가 자기 계정에서 권한 경계를 제거할 수 있고, 루트 사용자에게는 적용되지 않습니다."
        }
      }
    },
    {
      "id": "real4-v2-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "DynamoDB Streams",
        "AWS Lambda",
        "Change Data Capture"
      ],
      "question": {
        "en": "An application writes orders to an Amazon DynamoDB table. A separate service must react reliably to every new or changed order, with changes to each item processed in order. The application must not need to publish events itself.\nWhich solution will meet these requirements?",
        "ko": "애플리케이션이 주문을 Amazon DynamoDB 테이블에 씁니다. 별도 서비스는 새 주문이나 변경된 주문마다 안정적으로 반응해야 하며, 항목별 변경은 순서대로 처리되어야 합니다. 애플리케이션이 직접 이벤트를 게시하지 않아도 되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Have the application publish an Amazon SNS message after each write.",
          "ko": "애플리케이션이 쓰기마다 Amazon SNS 메시지를 게시하게 한다."
        },
        {
          "k": "B",
          "en": "Run a scheduled Lambda function every minute that scans the table for changed items.",
          "ko": "매분 테이블을 Scan해 변경된 항목을 찾는 예약 Lambda 함수를 실행한다."
        },
        {
          "k": "C",
          "en": "Enable DynamoDB Streams on the table, and process the stream with an AWS Lambda function.",
          "ko": "테이블에 DynamoDB Streams를 켜고, AWS Lambda 함수로 스트림을 처리한다."
        },
        {
          "k": "D",
          "en": "Use CloudTrail data events for the table to trigger the service.",
          "ko": "테이블의 CloudTrail 데이터 이벤트로 서비스를 트리거한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**DynamoDB Streams** captures every item-level change in order per item, and a **Lambda event source mapping** processes the stream reliably with retries, with no change to the writing application.",
        "ko": "**DynamoDB Streams**는 모든 항목 수준 변경을 항목별 순서대로 캡처하고, **Lambda 이벤트 소스 매핑**이 재시도와 함께 스트림을 안정적으로 처리하며, 쓰는 애플리케이션은 바꿀 필요가 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "The application would have to publish events itself, and a failure between the write and the publish loses the event.",
          "ko": "애플리케이션이 직접 이벤트를 게시해야 하고, 쓰기와 게시 사이에 실패하면 이벤트를 잃습니다."
        },
        "B": {
          "en": "Scanning every minute is expensive, adds delay, and cannot see intermediate changes or deletions reliably.",
          "ko": "매분 Scan은 비싸고 지연이 생기며, 중간 변경이나 삭제를 안정적으로 볼 수 없습니다."
        },
        "D": {
          "en": "CloudTrail data events are for auditing, are delivered with delay, and do not contain the full item images.",
          "ko": "CloudTrail 데이터 이벤트는 감사용이고 지연되어 전달되며, 항목 전체 이미지가 들어 있지 않습니다."
        }
      }
    },
    {
      "id": "real4-v2-31",
      "number": 31,
      "domain": "cost",
      "tags": [
        "Amazon Lightsail",
        "Simple Website",
        "Predictable Pricing"
      ],
      "question": {
        "en": "A small bakery wants to run a simple WordPress website with low, steady traffic. The owner has little AWS experience and wants a fixed, predictable monthly price that bundles compute, storage, and data transfer.\nWhich solution will meet these requirements?",
        "ko": "작은 빵집이 트래픽이 적고 꾸준한 간단한 WordPress 웹사이트를 운영하려 합니다. 주인은 AWS 경험이 거의 없고, 컴퓨팅, 스토리지, 데이터 전송을 묶은 고정되고 예측 가능한 월 요금을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Launch a WordPress instance in Amazon Lightsail.",
          "ko": "Amazon Lightsail에서 WordPress 인스턴스를 시작한다."
        },
        {
          "k": "B",
          "en": "Launch a t4g.small EC2 instance with a WordPress AMI from AWS Marketplace.",
          "ko": "AWS Marketplace의 WordPress AMI로 t4g.small EC2 인스턴스를 시작한다."
        },
        {
          "k": "C",
          "en": "Deploy WordPress with AWS Elastic Beanstalk and Amazon RDS for MySQL.",
          "ko": "AWS Elastic Beanstalk와 Amazon RDS for MySQL로 WordPress를 배포한다."
        },
        {
          "k": "D",
          "en": "Run WordPress on Amazon ECS with AWS Fargate and Amazon EFS.",
          "ko": "AWS Fargate와 Amazon EFS를 쓰는 Amazon ECS에서 WordPress를 실행한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Amazon Lightsail** offers preconfigured WordPress instances with a simple console and **fixed monthly bundles** that include compute, SSD storage, and a data transfer allowance.",
        "ko": "**Amazon Lightsail**은 간단한 콘솔과, 컴퓨팅, SSD 스토리지, 데이터 전송량을 포함한 **고정 월 번들**로 미리 구성된 WordPress 인스턴스를 제공합니다."
      },
      "why_wrong": {
        "B": {
          "en": "EC2 bills compute, EBS storage, and data transfer separately, so the monthly price is less predictable, and setup needs more AWS knowledge.",
          "ko": "EC2는 컴퓨팅, EBS 스토리지, 데이터 전송을 따로 과금해 월 요금을 예측하기 어렵고, 설정에 더 많은 AWS 지식이 필요합니다."
        },
        "C": {
          "en": "This adds a load balancer and a managed database, which is more complex and more expensive than a small site needs.",
          "ko": "로드 밸런서와 관리형 데이터베이스가 붙어 작은 사이트에 필요한 것보다 복잡하고 비쌉니다."
        },
        "D": {
          "en": "A container platform with shared file storage is far more complex than the owner can manage, and the price varies with use.",
          "ko": "공유 파일 스토리지가 있는 컨테이너 플랫폼은 주인이 관리하기에 훨씬 복잡하고, 요금이 사용량에 따라 달라집니다."
        }
      }
    },
    {
      "id": "real4-v2-32",
      "number": 32,
      "domain": "performance",
      "tags": [
        "Amazon SQS FIFO",
        "High Throughput Mode",
        "Message Groups"
      ],
      "question": {
        "en": "An order pipeline uses an Amazon SQS FIFO queue and is hitting its throughput limit. Ordering is needed only per customer. Currently, the application sets the same message group ID on every message.\nWhich solution will increase throughput while keeping per-customer ordering?",
        "ko": "주문 파이프라인은 Amazon SQS FIFO 대기열을 쓰는데 처리량 한도에 걸리고 있습니다. 순서는 고객별로만 필요합니다. 지금 애플리케이션은 모든 메시지에 같은 메시지 그룹 ID를 설정합니다.\n고객별 순서를 지키면서 처리량을 높이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Replace the FIFO queue with a standard queue, and sort messages by timestamp in the consumer.",
          "ko": "FIFO 대기열을 표준 대기열로 바꾸고, 소비자에서 타임스탬프로 메시지를 정렬한다."
        },
        {
          "k": "B",
          "en": "Use the customer ID as the message group ID, and enable high throughput mode for the FIFO queue.",
          "ko": "고객 ID를 메시지 그룹 ID로 쓰고, FIFO 대기열에 높은 처리량 모드를 켠다."
        },
        {
          "k": "C",
          "en": "Increase the number of consumers while keeping a single message group ID.",
          "ko": "메시지 그룹 ID 하나를 유지한 채 소비자 수를 늘린다."
        },
        {
          "k": "D",
          "en": "Increase the batch size to 10 and keep a single message group ID.",
          "ko": "배치 크기를 10으로 늘리고 메시지 그룹 ID 하나를 유지한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "FIFO ordering is kept **within each message group**. Using the **customer ID as the group ID** lets many groups be processed in parallel, and **high throughput mode** raises the queue's limits.",
        "ko": "FIFO 순서는 **메시지 그룹 안에서** 지켜집니다. **고객 ID를 그룹 ID로** 쓰면 여러 그룹을 병렬로 처리할 수 있고, **높은 처리량 모드**가 대기열 한도를 올립니다."
      },
      "why_wrong": {
        "A": {
          "en": "Standard queues can deliver out of order and duplicate messages, and sorting in the consumer cannot fully fix this.",
          "ko": "표준 대기열은 순서가 뒤바뀌거나 중복될 수 있고, 소비자에서 정렬해도 완전히 해결되지 않습니다."
        },
        "C": {
          "en": "With one message group, only one message is in flight at a time, so more consumers stay idle.",
          "ko": "메시지 그룹이 하나면 한 번에 메시지 하나만 처리 중일 수 있어 소비자를 늘려도 놀게 됩니다."
        },
        "D": {
          "en": "Batching helps a little, but a single group still processes messages strictly one batch at a time.",
          "ko": "배치는 조금 도움이 되지만 그룹이 하나면 여전히 한 번에 한 배치씩만 처리합니다."
        }
      }
    },
    {
      "id": "real4-v2-33",
      "number": 33,
      "domain": "secure",
      "tags": [
        "AWS Audit Manager",
        "Audit Evidence",
        "Compliance Frameworks"
      ],
      "question": {
        "en": "Before every annual PCI DSS audit, the security team spends weeks manually collecting screenshots and configuration evidence from AWS. The team wants evidence to be collected continuously and organized by control, so that audit-ready reports can be produced quickly.\nWhich solution will meet these requirements?",
        "ko": "매년 PCI DSS 감사 전에 보안팀은 몇 주 동안 AWS에서 스크린숏과 구성 증거를 수동으로 모읍니다. 팀은 감사용 보고서를 빠르게 만들 수 있도록, 증거가 지속적으로 수집되고 통제 항목별로 정리되기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable AWS Security Hub with the PCI DSS standard, and export the findings before each audit.",
          "ko": "PCI DSS 표준으로 AWS Security Hub를 켜고, 감사 전마다 결과를 내보낸다."
        },
        {
          "k": "B",
          "en": "Download the AWS PCI DSS attestation of compliance from AWS Artifact.",
          "ko": "AWS Artifact에서 AWS PCI DSS 준수 증명서를 내려받는다."
        },
        {
          "k": "C",
          "en": "Create an assessment in AWS Audit Manager by using the PCI DSS framework.",
          "ko": "PCI DSS 프레임워크로 AWS Audit Manager에 평가를 만든다."
        },
        {
          "k": "D",
          "en": "Deploy an AWS Config conformance pack for PCI DSS and take screenshots of its dashboard.",
          "ko": "PCI DSS용 AWS Config 적합성 팩을 배포하고 대시보드 스크린숏을 찍는다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS Audit Manager** continuously collects evidence from AWS services and maps it to the controls of prebuilt **frameworks** such as PCI DSS, then generates **assessment reports** for auditors.",
        "ko": "**AWS Audit Manager**는 AWS 서비스에서 증거를 지속적으로 수집해 PCI DSS 같은 미리 만들어진 **프레임워크**의 통제 항목에 매핑하고, 감사인용 **평가 보고서**를 만듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Security Hub checks the configuration against best practices, but its findings are not evidence organized by audit control.",
          "ko": "Security Hub는 모범 사례 대비 구성을 점검하지만, 그 결과는 감사 통제 항목별로 정리된 증거가 아닙니다."
        },
        "B": {
          "en": "The AWS attestation covers AWS's side of the shared responsibility model, not the company's own controls.",
          "ko": "AWS 증명서는 공동 책임 모델에서 AWS 쪽만 다룰 뿐 회사 자체 통제는 다루지 않습니다."
        },
        "D": {
          "en": "Conformance packs evaluate compliance but do not organize evidence for auditors, and screenshots are still manual.",
          "ko": "적합성 팩은 준수 여부를 평가하지만 감사인용 증거를 정리하지 않고, 스크린숏은 여전히 수작업입니다."
        }
      }
    },
    {
      "id": "real4-v2-34",
      "number": 34,
      "domain": "secure",
      "tags": [
        "AWS CloudTrail",
        "Data Events",
        "S3 Object-Level Auditing"
      ],
      "question": {
        "en": "Auditors require a record of who read or deleted individual objects in a bucket that stores financial reports. The company's existing CloudTrail trail records only management events. The company wants to limit the extra logging cost to this bucket.\nWhich solution will meet these requirements?",
        "ko": "감사인은 재무 보고서가 있는 버킷에서 누가 개별 객체를 읽거나 삭제했는지 기록을 요구합니다. 회사의 기존 CloudTrail 추적은 관리 이벤트만 기록합니다. 회사는 추가 로깅 비용을 이 버킷으로 한정하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable CloudTrail Insights on the existing trail to capture unusual API activity.",
          "ko": "비정상 API 활동을 잡도록 기존 추적에 CloudTrail Insights를 켠다."
        },
        {
          "k": "B",
          "en": "Add S3 data events for this bucket to the trail by using an advanced event selector.",
          "ko": "고급 이벤트 선택기로 이 버킷의 S3 데이터 이벤트를 추적에 추가한다."
        },
        {
          "k": "C",
          "en": "Enable S3 Storage Lens advanced metrics and recommendations for the bucket.",
          "ko": "버킷에 S3 Storage Lens 고급 지표와 권장 사항을 켠다."
        },
        {
          "k": "D",
          "en": "Enable AWS Config recording for all S3 bucket resources in the account.",
          "ko": "계정의 모든 S3 버킷 리소스에 대해 AWS Config 기록을 켠다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Object-level operations such as GetObject and DeleteObject are **CloudTrail data events**, which are not logged by default. An **advanced event selector** can log them for just this bucket.",
        "ko": "GetObject와 DeleteObject 같은 객체 수준 작업은 기본으로 기록되지 않는 **CloudTrail 데이터 이벤트**입니다. **고급 이벤트 선택기**로 이 버킷에 대해서만 기록할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Insights detects unusual API activity in management events; it does not record object reads.",
          "ko": "Insights는 관리 이벤트의 비정상 API 활동을 탐지할 뿐 객체 읽기를 기록하지 않습니다."
        },
        "C": {
          "en": "Storage Lens gives aggregated usage and activity metrics, not a record of who accessed each object.",
          "ko": "Storage Lens는 집계된 사용량과 활동 지표를 줄 뿐 객체마다 누가 접근했는지는 기록하지 않습니다."
        },
        "D": {
          "en": "AWS Config records configuration changes to buckets, not reads or deletes of objects.",
          "ko": "AWS Config는 버킷 구성 변경을 기록할 뿐 객체 읽기나 삭제는 기록하지 않습니다."
        }
      }
    },
    {
      "id": "real4-v2-35",
      "number": 35,
      "domain": "resilient",
      "tags": [
        "Amazon Route 53",
        "Calculated Health Check",
        "Composite Health"
      ],
      "question": {
        "en": "An application in one Region is healthy only if its web tier, API tier, and payment endpoint all work. The company wants Route 53 to fail over to a DR Region when any two of these three components fail.\nWhich solution will meet these requirements?",
        "ko": "한 리전의 애플리케이션은 웹 계층, API 계층, 결제 엔드포인트가 모두 동작해야 정상입니다. 회사는 세 구성 요소 중 둘이 실패하면 Route 53이 DR 리전으로 장애 조치하기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Associate three separate health checks with the primary failover record.",
          "ko": "세 개의 개별 상태 확인을 기본 장애 조치 레코드에 연결한다."
        },
        {
          "k": "B",
          "en": "Create one health check for the web tier only, because it depends on the other components.",
          "ko": "다른 구성 요소에 의존하는 웹 계층만 상태 확인 하나로 확인한다."
        },
        {
          "k": "C",
          "en": "Create a CloudWatch alarm for each component and a Lambda function that edits the DNS records when two alarms fire.",
          "ko": "구성 요소마다 CloudWatch 경보를 만들고, 경보 두 개가 울리면 DNS 레코드를 수정하는 Lambda 함수를 둔다."
        },
        {
          "k": "D",
          "en": "Create a health check for each component and a calculated health check that is unhealthy when fewer than two children are healthy.",
          "ko": "구성 요소마다 상태 확인을 만들고, 정상인 하위 상태 확인이 2개 미만이면 비정상이 되는 계산된 상태 확인을 만든다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **calculated health check** combines the status of child health checks and reports healthy only when at least a chosen number of children are healthy. Associating it with the primary failover record triggers failover on the combined condition.",
        "ko": "**계산된 상태 확인**은 하위 상태 확인들의 상태를 합쳐, 지정한 수 이상이 정상일 때만 정상으로 보고합니다. 이를 기본 장애 조치 레코드에 연결하면 합친 조건으로 장애 조치가 일어납니다."
      },
      "why_wrong": {
        "A": {
          "en": "A record can be associated with only one health check.",
          "ko": "레코드 하나에는 상태 확인 하나만 연결할 수 있습니다."
        },
        "B": {
          "en": "The web tier may still respond while the payment endpoint has failed, so this does not reflect the requirement.",
          "ko": "결제 엔드포인트가 실패해도 웹 계층은 응답할 수 있어 요구 사항을 반영하지 못합니다."
        },
        "C": {
          "en": "It could work, but it adds custom code and is slower and less reliable than a built-in health check.",
          "ko": "가능은 하지만 직접 코드가 늘고, 기본 제공 상태 확인보다 느리고 덜 안정적입니다."
        }
      }
    },
    {
      "id": "real4-v2-36",
      "number": 36,
      "domain": "resilient",
      "tags": [
        "Amazon Route 53",
        "Weighted Routing",
        "Gradual Migration"
      ],
      "question": {
        "en": "A company is moving its website from an on-premises environment to a new AWS environment. It wants to send 5% of users to AWS at first and increase the percentage gradually. If problems occur, all traffic must be able to return to on premises quickly.\nWhich solution will meet these requirements?",
        "ko": "회사는 웹사이트를 온프레미스 환경에서 새 AWS 환경으로 옮기고 있습니다. 처음에는 사용자 5%만 AWS로 보내고 비율을 점차 늘리려 합니다. 문제가 생기면 모든 트래픽을 빠르게 온프레미스로 되돌릴 수 있어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Route 53 weighted routing records for the two environments, starting with weights of 95 and 5.",
          "ko": "두 환경에 Route 53 가중치 기반 라우팅 레코드를 쓰고, 가중치 95와 5로 시작한다."
        },
        {
          "k": "B",
          "en": "Use Route 53 failover routing with the on-premises environment as primary.",
          "ko": "온프레미스 환경을 기본으로 하는 Route 53 장애 조치 라우팅을 쓴다."
        },
        {
          "k": "C",
          "en": "Use Route 53 geolocation routing to send users from one country to AWS first.",
          "ko": "Route 53 지리적 위치 라우팅으로 한 나라의 사용자를 먼저 AWS로 보낸다."
        },
        {
          "k": "D",
          "en": "Use Route 53 latency-based routing so that users go to the faster environment.",
          "ko": "Route 53 지연 시간 기반 라우팅으로 사용자가 더 빠른 환경으로 가게 한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Weighted routing** sends a chosen share of DNS responses to each record. Changing the weights shifts traffic gradually, and setting the AWS weight to 0 sends everything back to on premises.",
        "ko": "**가중치 기반 라우팅**은 정한 비율만큼 DNS 응답을 각 레코드로 보냅니다. 가중치를 바꾸면 트래픽이 점차 옮겨 가고, AWS 가중치를 0으로 하면 모두 온프레미스로 돌아갑니다."
      },
      "why_wrong": {
        "B": {
          "en": "Failover routing sends all traffic to one environment at a time, so it cannot send 5%.",
          "ko": "장애 조치 라우팅은 한 번에 한 환경으로 모든 트래픽을 보내므로 5%만 보낼 수 없습니다."
        },
        "C": {
          "en": "Geolocation splits by location, not by percentage, so the share cannot be controlled precisely.",
          "ko": "지리적 위치는 비율이 아니라 위치로 나누므로 비율을 정확히 제어할 수 없습니다."
        },
        "D": {
          "en": "Latency routing chooses by network latency and gives no control over the percentage.",
          "ko": "지연 시간 라우팅은 네트워크 지연으로 고르며 비율을 제어할 수 없습니다."
        }
      }
    },
    {
      "id": "real4-v2-37",
      "number": 37,
      "domain": "cost",
      "tags": [
        "S3 Storage Classes",
        "Small Objects",
        "Minimum Billable Size"
      ],
      "question": {
        "en": "A bucket holds 500 million objects, and most are 20 KB JSON files that are rarely read. A lifecycle rule moved them to S3 Standard-IA, but the bill went up instead of down.\nWhat is the MOST likely reason, and which change will reduce costs?",
        "ko": "버킷에 객체 5억 개가 있고 대부분 거의 읽지 않는 20KB JSON 파일입니다. 수명 주기 규칙으로 S3 Standard-IA로 옮겼는데 요금이 줄기는커녕 올랐습니다.\n가장 가능성 높은 이유와, 비용을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Standard-IA charges retrieval fees for every list request; enable S3 Inventory instead of listing.",
          "ko": "Standard-IA는 목록 요청마다 검색 요금을 받으니, 목록 대신 S3 Inventory를 켠다."
        },
        {
          "k": "B",
          "en": "The lifecycle transition did not complete; run the rule again with S3 Batch Operations.",
          "ko": "수명 주기 전환이 끝나지 않았으니, S3 Batch Operations로 규칙을 다시 실행한다."
        },
        {
          "k": "C",
          "en": "Each object is billed as at least 128 KB; keep the small files in S3 Standard.",
          "ko": "객체마다 최소 128KB로 과금되니, 작은 파일은 S3 Standard에 둔다."
        },
        {
          "k": "D",
          "en": "Standard-IA stores an extra copy in another Region; move the objects to S3 One Zone-IA instead.",
          "ko": "Standard-IA는 다른 리전에 추가 사본을 두니, 대신 S3 One Zone-IA로 옮긴다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Standard-IA has a **minimum billable object size of 128 KB**, so a 20 KB object is billed as 128 KB, and each transition is a billed request. For huge numbers of small objects, staying in **S3 Standard** or **aggregating** them first is cheaper.",
        "ko": "Standard-IA는 **최소 과금 객체 크기가 128KB**라 20KB 객체도 128KB로 과금되고, 전환도 요청마다 과금됩니다. 작은 객체가 아주 많다면 **S3 Standard**에 두거나 먼저 **묶는** 편이 저렴합니다."
      },
      "why_wrong": {
        "A": {
          "en": "List requests are billed like other requests and are not retrieval fees; the cost comes from the minimum object size.",
          "ko": "목록 요청은 다른 요청처럼 과금될 뿐 검색 요금이 아니며, 비용의 원인은 최소 객체 크기입니다."
        },
        "B": {
          "en": "Lifecycle transitions are applied asynchronously but reliably; nothing needs to be rerun.",
          "ko": "수명 주기 전환은 비동기지만 확실히 적용되므로 다시 실행할 것이 없습니다."
        },
        "D": {
          "en": "Standard-IA stores data across multiple AZs in one Region, and One Zone-IA has the same 128 KB minimum.",
          "ko": "Standard-IA는 한 리전의 여러 AZ에 저장하며, One Zone-IA도 같은 128KB 최소 크기가 있습니다."
        }
      }
    },
    {
      "id": "real4-v2-38",
      "number": 38,
      "domain": "secure",
      "tags": [
        "SAML 2.0 Federation",
        "AWS STS",
        "Console Access"
      ],
      "question": {
        "en": "A company with one AWS account uses a SAML 2.0 identity provider for all employees. Employees must sign in to the AWS Management Console with their corporate credentials, without IAM users, and receive permissions based on their group in the identity provider.\nWhich solution will meet these requirements?",
        "ko": "AWS 계정이 하나인 회사는 모든 직원에게 SAML 2.0 자격 증명 공급자를 씁니다. 직원은 IAM 사용자 없이 회사 자격 증명으로 AWS Management Console에 로그인하고, 자격 증명 공급자의 그룹에 따라 권한을 받아야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an IAM user for each employee with the same user name as the corporate account, and sync passwords nightly.",
          "ko": "직원마다 회사 계정과 같은 이름의 IAM 사용자를 만들고, 매일 밤 암호를 동기화한다."
        },
        {
          "k": "B",
          "en": "Create an Amazon Cognito user pool federated with the identity provider, and use it to sign in to the console.",
          "ko": "자격 증명 공급자와 페더레이션한 Amazon Cognito 사용자 풀을 만들고, 그것으로 콘솔에 로그인한다."
        },
        {
          "k": "C",
          "en": "Create a SAML identity provider in IAM and IAM roles that trust it, mapped to the corporate groups.",
          "ko": "IAM에 SAML 자격 증명 공급자와 그것을 신뢰하는 IAM 역할을 만들고, 회사 그룹에 매핑한다."
        },
        {
          "k": "D",
          "en": "Create one shared IAM user for each corporate group, and store the credentials in the identity provider.",
          "ko": "회사 그룹마다 공유 IAM 사용자 하나를 만들고, 자격 증명을 자격 증명 공급자에 저장한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "With **SAML 2.0 federation**, IAM trusts the corporate identity provider, and users assume **IAM roles** mapped to their groups through **AWS STS** to get temporary console access without IAM users. IAM Identity Center is an alternative that does the same.",
        "ko": "**SAML 2.0 페더레이션**에서는 IAM이 회사 자격 증명 공급자를 신뢰하고, 사용자는 **AWS STS**를 통해 그룹에 매핑된 **IAM 역할**을 맡아 IAM 사용자 없이 임시 콘솔 접근을 받습니다. IAM Identity Center도 같은 일을 하는 대안입니다."
      },
      "why_wrong": {
        "A": {
          "en": "This creates IAM users, which the requirement forbids, and syncing passwords is insecure.",
          "ko": "요구 사항이 금지한 IAM 사용자를 만들고, 암호 동기화는 안전하지 않습니다."
        },
        "B": {
          "en": "Cognito user pools are for customer-facing application sign-in, not for workforce access to the AWS Management Console.",
          "ko": "Cognito 사용자 풀은 고객용 애플리케이션 로그인용이지 직원의 AWS Management Console 접근용이 아닙니다."
        },
        "D": {
          "en": "Shared users break individual accountability and still use long-term IAM credentials.",
          "ko": "공유 사용자는 개인별 책임 추적을 깨고, 여전히 장기 IAM 자격 증명을 씁니다."
        }
      }
    },
    {
      "id": "real4-v2-39",
      "number": 39,
      "domain": "performance",
      "tags": [
        "Choose two",
        "WordPress",
        "Amazon CloudFront",
        "Amazon ElastiCache"
      ],
      "question": {
        "en": "A WordPress site running on Amazon EC2 and Amazon RDS for MySQL slows down during traffic peaks. Most page views are anonymous and request the same pages and media files, and the database CPU is high from repeated identical queries.\nWhich combination of actions will improve performance the MOST? (Choose two.)",
        "ko": "Amazon EC2와 Amazon RDS for MySQL로 운영하는 WordPress 사이트가 트래픽 피크 때 느려집니다. 페이지 조회 대부분은 익명이며 같은 페이지와 미디어 파일을 요청하고, 반복되는 같은 쿼리로 데이터베이스 CPU가 높습니다.\n성능을 가장 많이 개선하는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Put an Amazon CloudFront distribution in front of the site to cache pages and media at edge locations.",
          "ko": "사이트 앞에 Amazon CloudFront 배포를 두어 엣지 로케이션에서 페이지와 미디어를 캐시한다."
        },
        {
          "k": "B",
          "en": "Convert the RDS instance to a Multi-AZ deployment.",
          "ko": "RDS 인스턴스를 다중 AZ 배포로 바꾼다."
        },
        {
          "k": "C",
          "en": "Move the media files to an EBS volume with higher IOPS.",
          "ko": "미디어 파일을 IOPS가 더 높은 EBS 볼륨으로 옮긴다."
        },
        {
          "k": "D",
          "en": "Add an Amazon ElastiCache cluster as an object cache for repeated database queries.",
          "ko": "반복되는 데이터베이스 쿼리를 위한 객체 캐시로 Amazon ElastiCache 클러스터를 추가한다."
        },
        {
          "k": "E",
          "en": "Switch the EC2 instances to a larger memory-optimized instance type.",
          "ko": "EC2 인스턴스를 더 큰 메모리 최적화 유형으로 바꾼다."
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "**CloudFront** serves the same anonymous pages and media from edge caches, so most requests never reach the servers. **ElastiCache** as an object cache answers repeated queries from memory and lowers database CPU.",
        "ko": "**CloudFront**는 같은 익명 페이지와 미디어를 엣지 캐시에서 제공해 대부분의 요청이 서버에 닿지 않게 합니다. 객체 캐시로 쓰는 **ElastiCache**는 반복 쿼리를 메모리에서 응답해 데이터베이스 CPU를 낮춥니다."
      },
      "why_wrong": {
        "B": {
          "en": "Multi-AZ improves availability; the standby does not serve traffic or reduce load.",
          "ko": "다중 AZ는 가용성을 높일 뿐, 대기 인스턴스는 트래픽을 처리하거나 부하를 줄이지 않습니다."
        },
        "C": {
          "en": "Media delivery is better solved by caching at the edge than by faster disks on the server.",
          "ko": "미디어 전송은 서버의 빠른 디스크보다 엣지 캐싱으로 해결하는 편이 낫습니다."
        },
        "E": {
          "en": "Larger web servers do not reduce repeated database queries or the number of requests.",
          "ko": "웹 서버를 키워도 반복 데이터베이스 쿼리나 요청 수는 줄지 않습니다."
        }
      }
    },
    {
      "id": "real4-v2-40",
      "number": 40,
      "domain": "secure",
      "tags": [
        "AWS Config",
        "Aggregator",
        "Multi-Account Compliance"
      ],
      "question": {
        "en": "A company has 80 accounts across 5 Regions in AWS Organizations. The compliance team needs one view of AWS Config rule compliance and resource configurations across all accounts and Regions, including accounts added in the future.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "회사는 AWS Organizations에서 5개 리전에 걸쳐 80개 계정이 있습니다. 규정 준수팀은 앞으로 추가될 계정을 포함해 모든 계정과 리전의 AWS Config 규칙 준수 상태와 리소스 구성을 한 화면에서 봐야 합니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Send AWS Config snapshots from every account to a central S3 bucket, and query them with Athena.",
          "ko": "모든 계정의 AWS Config 스냅샷을 중앙 S3 버킷으로 보내고, Athena로 쿼리한다."
        },
        {
          "k": "B",
          "en": "Create an AWS Config aggregator for the organization in a delegated administrator account.",
          "ko": "위임된 관리자 계정에 조직용 AWS Config 집계자를 만든다."
        },
        {
          "k": "C",
          "en": "Sign in to each account and Region every week and export the AWS Config compliance results.",
          "ko": "매주 계정과 리전마다 로그인해 AWS Config 준수 결과를 내보낸다."
        },
        {
          "k": "D",
          "en": "Create an AWS Config aggregator that lists each account ID individually, and update it when accounts are added.",
          "ko": "계정 ID를 하나씩 나열한 AWS Config 집계자를 만들고, 계정이 추가되면 갱신한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "An **AWS Config aggregator** with the **organization** as its source collects compliance and configuration data from every account and Region, and automatically includes new accounts.",
        "ko": "**조직**을 원본으로 하는 **AWS Config 집계자**는 모든 계정과 리전의 준수·구성 데이터를 모으고, 새 계정도 자동으로 포함합니다."
      },
      "why_wrong": {
        "A": {
          "en": "It can work, but the company must build the pipeline and the queries.",
          "ko": "가능은 하지만 파이프라인과 쿼리를 직접 만들어야 합니다."
        },
        "C": {
          "en": "Manually exporting 400 account-Region combinations every week is a lot of work.",
          "ko": "매주 400개 계정·리전 조합을 수동으로 내보내는 것은 작업이 많습니다."
        },
        "D": {
          "en": "An individual-account aggregator works, but someone must update it for every new account.",
          "ko": "계정별 집계자도 동작은 하지만 새 계정마다 누군가 갱신해야 합니다."
        }
      }
    },
    {
      "id": "real4-v2-41",
      "number": 41,
      "domain": "performance",
      "tags": [
        "Amazon Timestream",
        "Time Series",
        "IoT"
      ],
      "question": {
        "en": "An industrial company collects temperature and vibration readings every second from 100,000 sensors. Engineers query recent data for dashboards and analyze trends over months. Older data should be moved to cheaper storage automatically. The company does not want to manage database servers.\nWhich solution will meet these requirements?",
        "ko": "산업 회사는 센서 100,000개에서 매초 온도와 진동 측정값을 수집합니다. 엔지니어는 대시보드용으로 최근 데이터를 조회하고 몇 달에 걸친 추세를 분석합니다. 오래된 데이터는 자동으로 저렴한 스토리지로 옮겨져야 합니다. 회사는 데이터베이스 서버를 관리하고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the readings in Amazon RDS for PostgreSQL with a table partitioned by day.",
          "ko": "일 단위로 파티셔닝한 테이블을 쓰는 Amazon RDS for PostgreSQL에 측정값을 저장한다."
        },
        {
          "k": "B",
          "en": "Store the readings in Amazon DynamoDB with the sensor ID as the partition key and the timestamp as the sort key.",
          "ko": "센서 ID를 파티션 키, 타임스탬프를 정렬 키로 하는 Amazon DynamoDB에 측정값을 저장한다."
        },
        {
          "k": "C",
          "en": "Store the readings in Amazon Timestream with memory store and magnetic store retention policies.",
          "ko": "메모리 스토어와 마그네틱 스토어 보존 정책을 쓰는 Amazon Timestream에 측정값을 저장한다."
        },
        {
          "k": "D",
          "en": "Store the readings in Amazon Redshift Serverless and load them every minute.",
          "ko": "측정값을 Amazon Redshift Serverless에 저장하고 매분 적재한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Amazon Timestream** is a serverless time series database. Recent data stays in the fast **memory store**, older data moves automatically to the cheaper **magnetic store**, and built-in time series functions support trend analysis.",
        "ko": "**Amazon Timestream**은 서버리스 시계열 데이터베이스입니다. 최근 데이터는 빠른 **메모리 스토어**에 있고, 오래된 데이터는 저렴한 **마그네틱 스토어**로 자동 이동하며, 기본 제공 시계열 함수가 추세 분석을 지원합니다."
      },
      "why_wrong": {
        "A": {
          "en": "RDS requires managing instance size and storage, and 100,000 writes per second is a heavy load for a single database.",
          "ko": "RDS는 인스턴스 크기와 스토리지를 관리해야 하고, 초당 100,000건 쓰기는 단일 데이터베이스에 큰 부하입니다."
        },
        "B": {
          "en": "DynamoDB handles the writes, but trend analysis over months and automatic tiering of old data require extra work.",
          "ko": "DynamoDB는 쓰기는 감당하지만 몇 달에 걸친 추세 분석과 오래된 데이터의 자동 계층화에 추가 작업이 필요합니다."
        },
        "D": {
          "en": "Redshift is built for batch analytics; frequent small loads and low-latency dashboard queries on recent data are not its strength.",
          "ko": "Redshift는 배치 분석용이라 잦은 작은 적재와 최근 데이터의 지연이 낮은 대시보드 쿼리에는 강하지 않습니다."
        }
      }
    },
    {
      "id": "real4-v2-42",
      "number": 42,
      "domain": "resilient",
      "tags": [
        "Amazon ElastiCache",
        "Global Datastore",
        "Cross-Region"
      ],
      "question": {
        "en": "A global application keeps session data in Amazon ElastiCache for Redis in us-east-1. The company is adding a DR Region. During an outage, the secondary Region must be promoted quickly with session data that is less than a second behind.\nWhich solution will meet these requirements?",
        "ko": "글로벌 애플리케이션은 us-east-1의 Amazon ElastiCache for Redis에 세션 데이터를 둡니다. 회사는 DR 리전을 추가하고 있습니다. 장애 시 보조 리전을 빠르게 승격해야 하며, 세션 데이터는 1초 미만으로 뒤처져야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an ElastiCache Global Datastore with a secondary cluster in the DR Region.",
          "ko": "DR 리전에 보조 클러스터가 있는 ElastiCache 글로벌 데이터 스토어를 만든다."
        },
        {
          "k": "B",
          "en": "Export a backup of the cluster to Amazon S3 every 5 minutes and restore it in the DR Region during an outage.",
          "ko": "5분마다 클러스터 백업을 Amazon S3로 내보내고, 장애 시 DR 리전에서 복원한다."
        },
        {
          "k": "C",
          "en": "Enable Multi-AZ with automatic failover on the cluster in us-east-1.",
          "ko": "us-east-1의 클러스터에 자동 장애 조치가 있는 다중 AZ를 켠다."
        },
        {
          "k": "D",
          "en": "Have the application write every session to two separate clusters in the two Regions.",
          "ko": "애플리케이션이 모든 세션을 두 리전의 별도 클러스터 두 곳에 쓰게 한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **Global Datastore** replicates from the primary cluster to secondary clusters in other Regions with typical lag under 1 second, and a secondary cluster can be **promoted** to primary during an outage.",
        "ko": "**글로벌 데이터 스토어**는 기본 클러스터에서 다른 리전의 보조 클러스터로 보통 1초 미만 지연으로 복제하며, 장애 시 보조 클러스터를 기본으로 **승격**할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Backups every 5 minutes lose up to 5 minutes of sessions, and a restore is slow.",
          "ko": "5분마다 백업하면 최대 5분 치 세션을 잃고, 복원은 느립니다."
        },
        "C": {
          "en": "Multi-AZ protects against node and AZ failures but not against a Regional outage.",
          "ko": "다중 AZ는 노드와 AZ 장애는 막지만 리전 장애는 막지 못합니다."
        },
        "D": {
          "en": "Dual writes add latency and code, and the two clusters can drift apart when one write fails.",
          "ko": "이중 쓰기는 지연과 코드를 늘리고, 한쪽 쓰기가 실패하면 두 클러스터가 어긋날 수 있습니다."
        }
      }
    },
    {
      "id": "real4-v2-43",
      "number": 43,
      "domain": "resilient",
      "tags": [
        "AWS Lambda",
        "Aliases",
        "Canary Deployment"
      ],
      "question": {
        "en": "A team deploys new versions of a critical AWS Lambda function several times a week. Some releases have caused errors for all users. The team wants to send 10% of traffic to a new version first and roll back automatically if errors increase.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "팀은 일주일에 여러 번 핵심 AWS Lambda 함수의 새 버전을 배포합니다. 일부 릴리스가 모든 사용자에게 오류를 일으켰습니다. 팀은 먼저 트래픽 10%만 새 버전으로 보내고, 오류가 늘면 자동으로 롤백하려 합니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Deploy the new version as a separate function, and use Route 53 weighted records to split traffic.",
          "ko": "새 버전을 별도 함수로 배포하고, Route 53 가중치 기반 레코드로 트래픽을 나눈다."
        },
        {
          "k": "B",
          "en": "Publish the new version, and manually update the alias weights while watching CloudWatch metrics.",
          "ko": "새 버전을 게시하고, CloudWatch 지표를 보면서 별칭 가중치를 수동으로 바꾼다."
        },
        {
          "k": "C",
          "en": "Use $LATEST in production, and test new code in a staging account before each deployment.",
          "ko": "운영에서는 $LATEST를 쓰고, 배포 전마다 스테이징 계정에서 새 코드를 테스트한다."
        },
        {
          "k": "D",
          "en": "Use AWS CodeDeploy with a Lambda alias, a canary deployment configuration, and CloudWatch alarms for automatic rollback.",
          "ko": "Lambda 별칭, 카나리 배포 구성, 자동 롤백용 CloudWatch 경보로 AWS CodeDeploy를 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**CodeDeploy** shifts traffic between Lambda versions through **alias weights** by using a **canary** configuration (for example, 10% for 10 minutes) and rolls back automatically when the associated **CloudWatch alarms** fire.",
        "ko": "**CodeDeploy**는 **카나리** 구성(예: 10분 동안 10%)으로 **별칭 가중치**를 통해 Lambda 버전 간 트래픽을 옮기고, 연결된 **CloudWatch 경보**가 울리면 자동으로 롤백합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Lambda functions are not DNS endpoints; this requires separate API front ends and does not roll back automatically.",
          "ko": "Lambda 함수는 DNS 엔드포인트가 아니라서 별도 API 프런트엔드가 필요하고 자동 롤백도 없습니다."
        },
        "B": {
          "en": "Alias weights can split traffic, but watching metrics and rolling back manually is the overhead the team wants to remove.",
          "ko": "별칭 가중치로 트래픽은 나눌 수 있지만, 지표를 보며 수동으로 롤백하는 것이 팀이 없애려는 오버헤드입니다."
        },
        "C": {
          "en": "$LATEST sends all traffic to the new code at once, and staging tests do not catch every production issue.",
          "ko": "$LATEST는 모든 트래픽을 한 번에 새 코드로 보내고, 스테이징 테스트로 모든 운영 문제를 잡을 수는 없습니다."
        }
      }
    },
    {
      "id": "real4-v2-44",
      "number": 44,
      "domain": "cost",
      "tags": [
        "Amazon Aurora",
        "I/O-Optimized",
        "Storage Configuration"
      ],
      "question": {
        "en": "An Amazon Aurora PostgreSQL cluster runs an I/O-heavy workload. Analysis shows that I/O charges are more than 25% of the cluster's total Aurora cost and are hard to predict. The company wants to lower and stabilize the cost without changing the application.\nWhich solution will meet these requirements?",
        "ko": "Amazon Aurora PostgreSQL 클러스터가 I/O가 많은 워크로드를 실행합니다. 분석해 보니 I/O 요금이 클러스터 Aurora 총비용의 25%를 넘고 예측하기도 어렵습니다. 회사는 애플리케이션을 바꾸지 않고 비용을 낮추고 안정화하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add Aurora Replicas so that reads are spread across more instances.",
          "ko": "읽기가 더 많은 인스턴스로 분산되도록 Aurora 복제본을 추가한다."
        },
        {
          "k": "B",
          "en": "Change the cluster storage configuration to Aurora I/O-Optimized.",
          "ko": "클러스터 스토리지 구성을 Aurora I/O-Optimized로 바꾼다."
        },
        {
          "k": "C",
          "en": "Migrate the database to Amazon RDS for PostgreSQL with Provisioned IOPS storage.",
          "ko": "데이터베이스를 프로비저닝된 IOPS 스토리지의 Amazon RDS for PostgreSQL로 마이그레이션한다."
        },
        {
          "k": "D",
          "en": "Purchase Reserved Instances for the cluster's DB instances.",
          "ko": "클러스터 DB 인스턴스에 예약 인스턴스를 구매한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Aurora I/O-Optimized** has no per-request I/O charges, in exchange for higher instance and storage prices. AWS recommends it when I/O is **more than 25%** of total Aurora spend; it is a configuration change with no application changes.",
        "ko": "**Aurora I/O-Optimized**는 인스턴스와 스토리지 가격이 높은 대신 요청당 I/O 요금이 없습니다. AWS는 I/O가 Aurora 총지출의 **25%를 넘을 때** 이를 권장하며, 애플리케이션 변경 없는 구성 변경입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Replicas add instance costs, and the reads still generate I/O charges.",
          "ko": "복제본은 인스턴스 비용을 늘리고, 읽기는 여전히 I/O 요금을 만듭니다."
        },
        "C": {
          "en": "A migration is a large change, and it gives up Aurora features that the application may rely on.",
          "ko": "마이그레이션은 큰 변경이고, 애플리케이션이 의존할 수 있는 Aurora 기능을 포기하게 됩니다."
        },
        "D": {
          "en": "Reserved Instances discount instance hours but do not change the I/O charges, which are the problem.",
          "ko": "예약 인스턴스는 인스턴스 시간을 할인할 뿐 문제인 I/O 요금은 바꾸지 않습니다."
        }
      }
    },
    {
      "id": "real4-v2-45",
      "number": 45,
      "domain": "secure",
      "tags": [
        "AWS Artifact",
        "Compliance Reports",
        "Shared Responsibility"
      ],
      "question": {
        "en": "A customer's auditor asks for AWS's SOC 2 Type II report and PCI DSS attestation of compliance to evaluate the controls that AWS operates under the shared responsibility model. The company needs to provide these documents quickly.\nWhich solution will meet these requirements?",
        "ko": "고객의 감사인이 공동 책임 모델에서 AWS가 운영하는 통제를 평가하려고 AWS의 SOC 2 Type II 보고서와 PCI DSS 준수 증명서를 요청합니다. 회사는 이 문서들을 빠르게 제공해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Download the reports from AWS Artifact.",
          "ko": "AWS Artifact에서 보고서를 내려받는다."
        },
        {
          "k": "B",
          "en": "Generate the reports from an AWS Audit Manager assessment.",
          "ko": "AWS Audit Manager 평가에서 보고서를 생성한다."
        },
        {
          "k": "C",
          "en": "Export the AWS Security Hub compliance summary for the PCI DSS standard.",
          "ko": "PCI DSS 표준에 대한 AWS Security Hub 준수 요약을 내보낸다."
        },
        {
          "k": "D",
          "en": "Open an AWS Support case and ask AWS to send the reports to the auditor by email.",
          "ko": "AWS Support 케이스를 열고 AWS가 감사인에게 이메일로 보고서를 보내 달라고 요청한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**AWS Artifact** is the self-service portal for AWS's own compliance reports, such as SOC reports and PCI DSS attestations, which cover the controls AWS operates.",
        "ko": "**AWS Artifact**는 AWS가 운영하는 통제를 다루는 SOC 보고서, PCI DSS 증명서 같은 AWS 자체 규정 준수 보고서를 받는 셀프 서비스 포털입니다."
      },
      "why_wrong": {
        "B": {
          "en": "Audit Manager collects evidence about the company's own resources; it does not produce AWS's third-party audit reports.",
          "ko": "Audit Manager는 회사 자체 리소스의 증거를 수집할 뿐 AWS의 제3자 감사 보고서를 만들지 않습니다."
        },
        "C": {
          "en": "Security Hub shows the company's configuration findings, not AWS's audited controls.",
          "ko": "Security Hub는 회사의 구성 결과를 보여 줄 뿐 AWS의 감사된 통제는 보여 주지 않습니다."
        },
        "D": {
          "en": "The reports are available on demand through AWS Artifact, so a support case is slower and unnecessary.",
          "ko": "보고서는 AWS Artifact에서 바로 받을 수 있어 지원 케이스는 더 느리고 불필요합니다."
        }
      }
    },
    {
      "id": "real4-v2-46",
      "number": 46,
      "domain": "performance",
      "tags": [
        "AWS Wavelength",
        "5G",
        "Mobile Edge"
      ],
      "question": {
        "en": "A company is building an augmented reality game for smartphones on 5G networks. To keep latency to devices as low as possible, the game logic must run inside the telecommunications carrier's network.\nWhich solution will meet these requirements?",
        "ko": "회사는 5G 네트워크의 스마트폰용 증강 현실 게임을 만들고 있습니다. 기기와의 지연을 가능한 한 낮추려면 게임 로직이 이동 통신사 네트워크 안에서 실행되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Deploy the game servers in AWS Local Zones near the largest cities.",
          "ko": "가장 큰 도시 근처의 AWS Local Zones에 게임 서버를 배포한다."
        },
        {
          "k": "B",
          "en": "Put AWS Global Accelerator in front of game servers in the nearest Region.",
          "ko": "가장 가까운 리전의 게임 서버 앞에 AWS Global Accelerator를 둔다."
        },
        {
          "k": "C",
          "en": "Deploy the game servers in AWS Wavelength Zones.",
          "ko": "AWS Wavelength 영역에 게임 서버를 배포한다."
        },
        {
          "k": "D",
          "en": "Run the game logic in CloudFront Functions at edge locations.",
          "ko": "엣지 로케이션의 CloudFront Functions에서 게임 로직을 실행한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS Wavelength** embeds AWS compute and storage inside telecommunications providers' 5G networks, so traffic from mobile devices reaches the application without leaving the carrier network.",
        "ko": "**AWS Wavelength**는 통신사의 5G 네트워크 안에 AWS 컴퓨팅과 스토리지를 두므로, 모바일 기기의 트래픽이 통신사 네트워크를 벗어나지 않고 애플리케이션에 도달합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Local Zones bring AWS close to metro areas, but traffic still leaves the carrier network to reach them.",
          "ko": "Local Zones는 AWS를 대도시 가까이 두지만, 트래픽이 여전히 통신사 네트워크를 벗어나야 도달합니다."
        },
        "B": {
          "en": "Global Accelerator improves the path to a Region, but traffic still leaves the carrier network and travels to the Region.",
          "ko": "Global Accelerator는 리전까지의 경로를 개선하지만 트래픽은 여전히 통신사 네트워크를 벗어나 리전까지 갑니다."
        },
        "D": {
          "en": "CloudFront Functions run lightweight HTTP request manipulations, not stateful game servers.",
          "ko": "CloudFront Functions는 가벼운 HTTP 요청 조작용이지 상태를 가진 게임 서버용이 아닙니다."
        }
      }
    },
    {
      "id": "real4-v2-47",
      "number": 47,
      "domain": "performance",
      "tags": [
        "Amazon Managed Service for Apache Flink",
        "Stream Processing",
        "Real-Time Analytics"
      ],
      "question": {
        "en": "A payments company streams card transactions into Amazon Kinesis Data Streams. It must compute 5-minute rolling aggregates per card and flag anomalies within seconds. The company wants a managed service that supports stateful stream processing.\nWhich solution will meet these requirements?",
        "ko": "결제 회사는 카드 거래를 Amazon Kinesis Data Streams로 스트리밍합니다. 카드별 5분 이동 집계를 계산하고 몇 초 안에 이상 거래를 표시해야 합니다. 회사는 상태 저장 스트림 처리를 지원하는 관리형 서비스를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Deliver the stream to Amazon S3 with Amazon Data Firehose, and query it with Athena every minute.",
          "ko": "Amazon Data Firehose로 스트림을 Amazon S3에 전달하고, 매분 Athena로 쿼리한다."
        },
        {
          "k": "B",
          "en": "Process the stream with an Amazon Managed Service for Apache Flink application.",
          "ko": "Amazon Managed Service for Apache Flink 애플리케이션으로 스트림을 처리한다."
        },
        {
          "k": "C",
          "en": "Process each record with a Lambda function that stores running totals in DynamoDB.",
          "ko": "레코드마다 누계를 DynamoDB에 저장하는 Lambda 함수로 처리한다."
        },
        {
          "k": "D",
          "en": "Run a nightly AWS Glue job that computes aggregates for each card.",
          "ko": "카드마다 집계를 계산하는 AWS Glue 작업을 매일 밤 실행한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Amazon Managed Service for Apache Flink** runs stateful stream processing with **windowed aggregations** over Kinesis data and produces results within seconds, with no infrastructure to manage.",
        "ko": "**Amazon Managed Service for Apache Flink**는 Kinesis 데이터에 대해 **윈도 집계**를 쓰는 상태 저장 스트림 처리를 실행해 몇 초 안에 결과를 내며, 관리할 인프라가 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Firehose buffers data for up to minutes before delivery, and periodic queries are not near-real-time.",
          "ko": "Firehose는 전달 전에 최대 몇 분간 데이터를 버퍼링하고, 주기적 쿼리는 실시간에 가깝지 않습니다."
        },
        "C": {
          "en": "It can work, but the team must build windowing and state handling, which Flink provides natively.",
          "ko": "가능은 하지만 윈도와 상태 처리를 직접 만들어야 하며, Flink는 이를 기본으로 제공합니다."
        },
        "D": {
          "en": "A nightly job cannot flag anomalies within seconds.",
          "ko": "매일 밤 작업으로는 몇 초 안에 이상 거래를 표시할 수 없습니다."
        }
      }
    },
    {
      "id": "real4-v2-48",
      "number": 48,
      "domain": "secure",
      "tags": [
        "Amazon GuardDuty",
        "Malware Protection for S3",
        "File Uploads"
      ],
      "question": {
        "en": "A web application lets customers upload documents to an S3 bucket, and other systems process the files. The company wants every new object scanned for malware before processing, without managing scanning servers, and wants infected files tagged so they can be blocked.\nWhich solution will meet these requirements?",
        "ko": "웹 애플리케이션이 고객에게 S3 버킷으로 문서를 업로드하게 하고, 다른 시스템이 그 파일을 처리합니다. 회사는 스캔 서버를 관리하지 않고 처리 전에 모든 새 객체를 악성 코드 검사하고, 감염된 파일에는 태그를 붙여 차단하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Amazon Macie automated sensitive data discovery on the bucket.",
          "ko": "버킷에 Amazon Macie 자동 민감 데이터 검색을 켠다."
        },
        {
          "k": "B",
          "en": "Enable Amazon Inspector scanning for the bucket.",
          "ko": "버킷에 대한 Amazon Inspector 스캔을 켠다."
        },
        {
          "k": "C",
          "en": "Run antivirus software on an Auto Scaling group of EC2 instances that polls an SQS queue of S3 events.",
          "ko": "S3 이벤트의 SQS 대기열을 폴링하는 EC2 Auto Scaling 그룹에서 백신 소프트웨어를 실행한다."
        },
        {
          "k": "D",
          "en": "Enable Amazon GuardDuty Malware Protection for S3 on the bucket with object tagging.",
          "ko": "객체 태깅을 켠 Amazon GuardDuty Malware Protection for S3를 버킷에 적용한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**GuardDuty Malware Protection for S3** automatically scans newly uploaded objects, with no servers to manage, and can **tag** each object with its scan result so that bucket policies or processors can block infected files.",
        "ko": "**GuardDuty Malware Protection for S3**는 관리할 서버 없이 새로 업로드된 객체를 자동으로 스캔하고, 객체마다 스캔 결과를 **태그**로 붙여 버킷 정책이나 처리기가 감염 파일을 막게 할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Macie finds sensitive data such as PII; it does not scan for malware.",
          "ko": "Macie는 PII 같은 민감 데이터를 찾을 뿐 악성 코드를 스캔하지 않습니다."
        },
        "B": {
          "en": "Inspector scans EC2, ECR images, and Lambda for vulnerabilities, not S3 objects for malware.",
          "ko": "Inspector는 EC2, ECR 이미지, Lambda의 취약점을 스캔할 뿐 S3 객체의 악성 코드는 스캔하지 않습니다."
        },
        "C": {
          "en": "It works, but the company must manage the scanning servers, which it wants to avoid.",
          "ko": "동작은 하지만 회사가 피하려는 스캔 서버 관리가 필요합니다."
        }
      }
    },
    {
      "id": "real4-v2-49",
      "number": 49,
      "domain": "cost",
      "tags": [
        "Application Load Balancer",
        "Host-Based Routing",
        "Consolidation"
      ],
      "question": {
        "en": "A company runs 25 small internal web applications in the same VPC, each behind its own Application Load Balancer. Each application has low traffic and its own host name, such as app1.example.internal. The company wants to reduce load balancer costs without changing the host names users use.\nWhich solution will meet these requirements?",
        "ko": "회사는 같은 VPC에서 작은 내부 웹 애플리케이션 25개를 각자의 Application Load Balancer 뒤에서 운영합니다. 애플리케이션마다 트래픽이 적고 app1.example.internal 같은 자체 호스트 이름이 있습니다. 회사는 사용자가 쓰는 호스트 이름을 바꾸지 않고 로드 밸런서 비용을 줄이려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use one ALB with host-based routing rules that forward each host name to its own target group.",
          "ko": "호스트 이름마다 자체 대상 그룹으로 전달하는 호스트 기반 라우팅 규칙이 있는 ALB 하나를 쓴다."
        },
        {
          "k": "B",
          "en": "Replace each ALB with a Network Load Balancer, which has a lower hourly price.",
          "ko": "각 ALB를 시간당 가격이 낮은 Network Load Balancer로 바꾼다."
        },
        {
          "k": "C",
          "en": "Use one ALB with path-based routing, and change each application's URL to a path such as /app1.",
          "ko": "경로 기반 라우팅이 있는 ALB 하나를 쓰고, 애플리케이션마다 URL을 /app1 같은 경로로 바꾼다."
        },
        {
          "k": "D",
          "en": "Remove the ALBs and use Route 53 multivalue answer records that point to the instances.",
          "ko": "ALB를 없애고 인스턴스를 가리키는 Route 53 다중 값 응답 레코드를 쓴다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "An ALB can have up to 100 rules, and **host-based routing** sends each host name to its own **target group**, so one ALB can serve all 25 applications under their existing names.",
        "ko": "ALB 하나에 규칙을 최대 100개까지 둘 수 있고, **호스트 기반 라우팅**은 호스트 이름마다 자체 **대상 그룹**으로 보내므로, ALB 하나로 25개 애플리케이션을 기존 이름 그대로 제공할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "25 NLBs still pay 25 hourly charges, and NLBs cannot route by host name.",
          "ko": "NLB 25개도 여전히 시간당 요금 25개를 내고, NLB는 호스트 이름으로 라우팅할 수 없습니다."
        },
        "C": {
          "en": "This consolidates load balancers, but it changes the URLs users use, which is not allowed.",
          "ko": "로드 밸런서는 통합되지만 사용자가 쓰는 URL이 바뀌어 허용되지 않습니다."
        },
        "D": {
          "en": "DNS cannot do health-aware load balancing per request, TLS termination, or routing, and clients would reach instances directly.",
          "ko": "DNS는 요청 단위의 상태 기반 부하 분산, TLS 종료, 라우팅을 할 수 없고 클라이언트가 인스턴스에 직접 접근하게 됩니다."
        }
      }
    },
    {
      "id": "real4-v2-50",
      "number": 50,
      "domain": "resilient",
      "tags": [
        "Elastic Load Balancing",
        "Deregistration Delay",
        "Zero-Downtime Deployment"
      ],
      "question": {
        "en": "During rolling deployments, instances are removed from an Application Load Balancer target group and terminated. Users with in-flight requests, such as large file downloads that take up to 2 minutes, receive errors.\nWhich solution will allow in-flight requests to complete?",
        "ko": "롤링 배포 중에 인스턴스가 Application Load Balancer 대상 그룹에서 제거되고 종료됩니다. 최대 2분 걸리는 대용량 파일 다운로드처럼 진행 중인 요청이 있는 사용자가 오류를 받습니다.\n진행 중인 요청이 끝날 수 있게 하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable sticky sessions on the target group so that users stay on the same instance.",
          "ko": "사용자가 같은 인스턴스에 머물도록 대상 그룹에 고정 세션을 켠다."
        },
        {
          "k": "B",
          "en": "Increase the ALB idle timeout to 10 minutes.",
          "ko": "ALB 유휴 제한 시간을 10분으로 늘린다."
        },
        {
          "k": "C",
          "en": "Set the target group's deregistration delay to longer than the longest request, such as 180 seconds.",
          "ko": "대상 그룹의 등록 취소 지연을 가장 긴 요청보다 길게, 예를 들어 180초로 설정한다."
        },
        {
          "k": "D",
          "en": "Enable cross-zone load balancing on the ALB.",
          "ko": "ALB에 교차 영역 로드 밸런싱을 켠다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Deregistration delay** (connection draining) stops new requests to a deregistering target but keeps existing connections open for the set time, so in-flight downloads can finish before the instance is terminated.",
        "ko": "**등록 취소 지연**(연결 드레이닝)은 등록 취소 중인 대상으로 새 요청을 보내지 않으면서 기존 연결을 정한 시간 동안 열어 두므로, 진행 중인 다운로드가 인스턴스 종료 전에 끝날 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Sticky sessions keep users on an instance that is about to be terminated, which does not help.",
          "ko": "고정 세션은 곧 종료될 인스턴스에 사용자를 붙잡아 둘 뿐 도움이 되지 않습니다."
        },
        "B": {
          "en": "The idle timeout applies to idle connections; active downloads are cut when the target is removed.",
          "ko": "유휴 제한 시간은 유휴 연결에 적용될 뿐, 대상이 제거되면 진행 중인 다운로드는 끊깁니다."
        },
        "D": {
          "en": "Cross-zone load balancing spreads traffic across AZs; it does not protect in-flight requests.",
          "ko": "교차 영역 로드 밸런싱은 AZ 간에 트래픽을 분산할 뿐 진행 중인 요청을 보호하지 않습니다."
        }
      }
    },
    {
      "id": "real4-v2-51",
      "number": 51,
      "domain": "resilient",
      "tags": [
        "Amazon Keyspaces",
        "Apache Cassandra",
        "Serverless"
      ],
      "question": {
        "en": "A company runs a self-managed Apache Cassandra cluster on Amazon EC2 that needs constant patching, node replacement, and capacity planning. The company wants to keep using its existing CQL code and drivers and wants a highly available, serverless database.\nWhich solution will meet these requirements?",
        "ko": "회사는 Amazon EC2에서 자체 관리형 Apache Cassandra 클러스터를 운영하는데, 패치, 노드 교체, 용량 계획이 계속 필요합니다. 회사는 기존 CQL 코드와 드라이버를 그대로 쓰면서 고가용성 서버리스 데이터베이스를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Migrate to Amazon DynamoDB and rewrite the data access layer to use the DynamoDB API.",
          "ko": "Amazon DynamoDB로 마이그레이션하고 데이터 접근 계층을 DynamoDB API로 다시 작성한다."
        },
        {
          "k": "B",
          "en": "Migrate to Amazon DocumentDB with a cluster of three instances across AZs.",
          "ko": "AZ에 걸친 인스턴스 3개 클러스터의 Amazon DocumentDB로 마이그레이션한다."
        },
        {
          "k": "C",
          "en": "Keep Cassandra on EC2, and move the nodes into an Auto Scaling group with a fixed size.",
          "ko": "Cassandra를 EC2에 두고, 노드를 고정 크기의 Auto Scaling 그룹으로 옮긴다."
        },
        {
          "k": "D",
          "en": "Migrate to Amazon Keyspaces (for Apache Cassandra).",
          "ko": "Amazon Keyspaces(Apache Cassandra용)로 마이그레이션한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Amazon Keyspaces** is a serverless, Cassandra-compatible database. It supports **CQL** and existing Cassandra drivers, replicates data across three AZs, and scales without servers to manage.",
        "ko": "**Amazon Keyspaces**는 서버리스 Cassandra 호환 데이터베이스입니다. **CQL**과 기존 Cassandra 드라이버를 지원하고, 데이터를 세 AZ에 복제하며, 관리할 서버 없이 확장됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "DynamoDB is serverless, but the company would have to rewrite its CQL code.",
          "ko": "DynamoDB는 서버리스지만 회사가 CQL 코드를 다시 작성해야 합니다."
        },
        "B": {
          "en": "DocumentDB is MongoDB-compatible, not Cassandra-compatible, and it is not serverless in this configuration.",
          "ko": "DocumentDB는 Cassandra가 아니라 MongoDB 호환이며, 이 구성에서는 서버리스도 아닙니다."
        },
        "C": {
          "en": "The company still manages Cassandra, its patching, and its node replacements.",
          "ko": "회사가 여전히 Cassandra와 그 패치, 노드 교체를 관리해야 합니다."
        }
      }
    },
    {
      "id": "real4-v2-52",
      "number": 52,
      "domain": "secure",
      "tags": [
        "AWS Private CA",
        "Mutual TLS",
        "Internal Services"
      ],
      "question": {
        "en": "Hundreds of internal microservices must authenticate each other with mutual TLS by using certificates from a private certificate authority. The company wants AWS to manage the CA infrastructure and wants certificates renewed automatically.\nWhich solution will meet these requirements?",
        "ko": "수백 개의 내부 마이크로서비스가 프라이빗 인증 기관의 인증서로 상호 TLS 인증을 해야 합니다. 회사는 CA 인프라를 AWS가 관리하고 인증서가 자동으로 갱신되기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Request public certificates from AWS Certificate Manager for each service.",
          "ko": "서비스마다 AWS Certificate Manager에서 퍼블릭 인증서를 요청한다."
        },
        {
          "k": "B",
          "en": "Create a CA in AWS Private CA, and issue private certificates through AWS Certificate Manager with managed renewal.",
          "ko": "AWS Private CA에 CA를 만들고, 관리형 갱신이 되는 AWS Certificate Manager로 프라이빗 인증서를 발급한다."
        },
        {
          "k": "C",
          "en": "Run an open source CA on EC2 instances in an Auto Scaling group, and store the root key in Secrets Manager.",
          "ko": "Auto Scaling 그룹의 EC2 인스턴스에서 오픈 소스 CA를 실행하고, 루트 키를 Secrets Manager에 저장한다."
        },
        {
          "k": "D",
          "en": "Create self-signed certificates for each service, and rotate them with a scheduled Lambda function.",
          "ko": "서비스마다 자체 서명 인증서를 만들고, 예약 Lambda 함수로 교체한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**AWS Private CA** is a managed private certificate authority. Private certificates issued through **ACM** can be **renewed automatically**, and the CA's keys are protected in HSMs managed by AWS.",
        "ko": "**AWS Private CA**는 관리형 프라이빗 인증 기관입니다. **ACM**으로 발급한 프라이빗 인증서는 **자동으로 갱신**될 수 있고, CA 키는 AWS가 관리하는 HSM에서 보호됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Public certificates require publicly resolvable domain names and are not issued by a private CA for internal service identity.",
          "ko": "퍼블릭 인증서는 공개적으로 확인 가능한 도메인 이름이 필요하고, 내부 서비스 신원을 위한 프라이빗 CA가 발급하는 것이 아닙니다."
        },
        "C": {
          "en": "The company would manage the CA servers and key protection itself, which it wants to avoid.",
          "ko": "회사가 CA 서버와 키 보호를 직접 관리해야 해서 피하려는 방식입니다."
        },
        "D": {
          "en": "Self-signed certificates have no common trust chain, which makes mutual TLS across hundreds of services hard to manage.",
          "ko": "자체 서명 인증서는 공통 신뢰 체인이 없어 수백 개 서비스 간 상호 TLS를 관리하기 어렵습니다."
        }
      }
    },
    {
      "id": "real4-v2-53",
      "number": 53,
      "domain": "cost",
      "tags": [
        "Amazon ECR",
        "Lifecycle Policy",
        "Image Cleanup"
      ],
      "question": {
        "en": "A CI pipeline pushes a new container image to Amazon ECR on every commit, and the repositories now hold tens of thousands of old, unused images. Storage costs keep growing. The company wants to keep only the 50 most recent images in each repository and delete untagged images after 7 days.\nWhich solution will meet these requirements with the LEAST effort?",
        "ko": "CI 파이프라인이 커밋마다 Amazon ECR에 새 컨테이너 이미지를 푸시해, 이제 저장소에 쓰지 않는 오래된 이미지가 수만 개 있습니다. 스토리지 비용이 계속 늘어납니다. 회사는 저장소마다 최신 이미지 50개만 남기고, 태그 없는 이미지는 7일 후 삭제하려 합니다.\n가장 적은 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create ECR lifecycle policies with rules for image count and for untagged image age.",
          "ko": "이미지 수와 태그 없는 이미지 나이에 대한 규칙이 있는 ECR 수명 주기 정책을 만든다."
        },
        {
          "k": "B",
          "en": "Write a scheduled Lambda function that lists images and deletes the old ones.",
          "ko": "이미지를 나열하고 오래된 것을 삭제하는 예약 Lambda 함수를 작성한다."
        },
        {
          "k": "C",
          "en": "Enable ECR replication to a cheaper Region and delete the source repositories.",
          "ko": "더 저렴한 리전으로 ECR 복제를 켜고 원본 저장소를 삭제한다."
        },
        {
          "k": "D",
          "en": "Enable tag immutability on the repositories so that fewer images are created.",
          "ko": "생성되는 이미지가 줄도록 저장소에 태그 불변성을 켠다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**ECR lifecycle policies** automatically expire images based on rules such as **image count** (keep the last 50) or **age since push** for untagged images, with no custom code.",
        "ko": "**ECR 수명 주기 정책**은 **이미지 수**(최근 50개 유지)나 태그 없는 이미지의 **푸시 후 경과일** 같은 규칙에 따라 이미지를 자동 만료하며 직접 코드가 필요 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "It works, but it is custom code to build and maintain when lifecycle policies do this natively.",
          "ko": "동작은 하지만 수명 주기 정책이 기본으로 하는 일을 위해 직접 코드를 만들고 유지해야 합니다."
        },
        "C": {
          "en": "Replication copies images and adds cost; it does not remove old images.",
          "ko": "복제는 이미지를 복사해 비용을 늘릴 뿐 오래된 이미지를 지우지 않습니다."
        },
        "D": {
          "en": "Tag immutability prevents tags from being overwritten; it does not delete images or reduce how many are pushed.",
          "ko": "태그 불변성은 태그 덮어쓰기를 막을 뿐 이미지를 지우거나 푸시 수를 줄이지 않습니다."
        }
      }
    },
    {
      "id": "real4-v2-54",
      "number": 54,
      "domain": "performance",
      "tags": [
        "AWS Local Zones",
        "Ultra-Low Latency",
        "Metro Area"
      ],
      "question": {
        "en": "A film studio in Los Angeles wants its artists to use EC2 graphics workstations from the office with single-digit millisecond latency. The nearest AWS Region has too much latency for interactive work. The workstations must still use EC2 and connect to the studio's VPC.\nWhich solution will meet these requirements?",
        "ko": "로스앤젤레스의 영화 스튜디오는 아티스트가 사무실에서 한 자릿수 밀리초 지연으로 EC2 그래픽 워크스테이션을 쓰기를 원합니다. 가장 가까운 AWS 리전은 대화형 작업에 지연이 너무 큽니다. 워크스테이션은 여전히 EC2를 쓰고 스튜디오 VPC에 연결되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run the workstations in the nearest Region and use AWS Global Accelerator for the remote display traffic.",
          "ko": "가장 가까운 리전에서 워크스테이션을 실행하고 원격 디스플레이 트래픽에 AWS Global Accelerator를 쓴다."
        },
        {
          "k": "B",
          "en": "Install AWS Outposts racks in a colocation facility in another state.",
          "ko": "다른 주의 코로케이션 시설에 AWS Outposts 랙을 설치한다."
        },
        {
          "k": "C",
          "en": "Run the workstations in AWS Wavelength Zones of a mobile carrier.",
          "ko": "이동 통신사의 AWS Wavelength 영역에서 워크스테이션을 실행한다."
        },
        {
          "k": "D",
          "en": "Extend the VPC to the Los Angeles AWS Local Zone and run the GPU instances there.",
          "ko": "VPC를 로스앤젤레스 AWS Local Zone으로 확장하고 그곳에서 GPU 인스턴스를 실행한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "An **AWS Local Zone** places EC2 and other services in a metro area such as Los Angeles. Extending the VPC with a Local Zone subnet gives users nearby **single-digit millisecond latency**.",
        "ko": "**AWS Local Zone**은 EC2 같은 서비스를 로스앤젤레스 같은 대도시에 둡니다. Local Zone 서브넷으로 VPC를 확장하면 근처 사용자에게 **한 자릿수 밀리초 지연**을 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Global Accelerator improves the network path, but it cannot remove the distance to the Region.",
          "ko": "Global Accelerator는 네트워크 경로를 개선하지만 리전까지의 거리를 없앨 수는 없습니다."
        },
        "B": {
          "en": "An Outpost in another state is far from the office, and Outposts require ordering and managing hardware.",
          "ko": "다른 주의 Outpost는 사무실에서 멀고, Outposts는 하드웨어를 주문하고 관리해야 합니다."
        },
        "C": {
          "en": "Wavelength is for devices on 5G mobile networks, not for office workstations on wired networks.",
          "ko": "Wavelength는 5G 모바일 네트워크의 기기용이지 유선 네트워크의 사무실 워크스테이션용이 아닙니다."
        }
      }
    },
    {
      "id": "real4-v2-55",
      "number": 55,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Credential Stuffing",
        "Amazon Cognito",
        "AWS WAF"
      ],
      "question": {
        "en": "A consumer web app that uses an Amazon Cognito user pool is under a credential stuffing attack, in which leaked user name and password pairs are tried against the sign-in endpoint. The company wants to block the automated attempts and to require additional verification for risky sign-ins, with the least custom code.\nWhich combination of actions will meet these requirements? (Choose two.)",
        "ko": "Amazon Cognito 사용자 풀을 쓰는 소비자 웹 앱이 유출된 사용자 이름·암호 조합을 로그인 엔드포인트에 대입하는 크리덴셜 스터핑 공격을 받고 있습니다. 회사는 직접 코드를 최소화하면서 자동화된 시도를 막고, 위험한 로그인에는 추가 확인을 요구하려 합니다.\n이 요구 사항을 충족하는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the minimum password length in the user pool to 16 characters.",
          "ko": "사용자 풀의 최소 암호 길이를 16자로 늘린다."
        },
        {
          "k": "B",
          "en": "Enable Cognito threat protection with adaptive authentication for risky sign-ins.",
          "ko": "위험한 로그인에 적응형 인증을 쓰는 Cognito 위협 보호를 켠다."
        },
        {
          "k": "C",
          "en": "Associate an AWS WAF web ACL with the user pool that uses rate-based rules and the account takeover prevention managed rule group.",
          "ko": "속도 기반 규칙과 계정 탈취 방지 관리형 규칙 그룹을 쓰는 AWS WAF 웹 ACL을 사용자 풀에 연결한다."
        },
        {
          "k": "D",
          "en": "Write a pre-authentication Lambda trigger that checks each sign-in against a list of known bad IP addresses.",
          "ko": "로그인마다 알려진 악성 IP 주소 목록과 대조하는 인증 전 Lambda 트리거를 작성한다."
        },
        {
          "k": "E",
          "en": "Enable AWS Shield Advanced on the user pool's domain.",
          "ko": "사용자 풀 도메인에 AWS Shield Advanced를 켠다."
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": {
        "en": "**Cognito threat protection** detects compromised credentials and risky sign-ins and can require **adaptive MFA** or block them. **AWS WAF** on the user pool, with rate-based rules and **account takeover prevention**, blocks automated attempts before they reach Cognito.",
        "ko": "**Cognito 위협 보호**는 유출된 자격 증명과 위험한 로그인을 탐지해 **적응형 MFA**를 요구하거나 차단할 수 있습니다. 사용자 풀에 연결한 **AWS WAF**는 속도 기반 규칙과 **계정 탈취 방지**로 자동화된 시도를 Cognito에 닿기 전에 막습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Leaked passwords are tried as they are, so stricter rules for new passwords do not stop the attack.",
          "ko": "유출된 암호를 그대로 대입하므로 새 암호 규칙을 강화해도 공격은 막지 못합니다."
        },
        "D": {
          "en": "Attackers rotate through many IP addresses, and maintaining the list is custom work.",
          "ko": "공격자는 많은 IP 주소를 바꿔 가며 쓰고, 목록 유지는 직접 해야 하는 작업입니다."
        },
        "E": {
          "en": "Shield Advanced protects against DDoS attacks, not against low-volume login attempts with valid-looking credentials.",
          "ko": "Shield Advanced는 DDoS 공격을 막을 뿐, 그럴듯한 자격 증명으로 하는 소량의 로그인 시도는 막지 못합니다."
        }
      }
    },
    {
      "id": "real4-v2-56",
      "number": 56,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Amazon EC2",
        "Cross-Region Recovery",
        "AWS Backup"
      ],
      "question": {
        "en": "A stateful application runs on a few Amazon EC2 instances with large EBS volumes in us-east-1. After a Regional outage, the application must be recovered in us-west-2 within 4 hours, with at most 24 hours of data loss. The company wants to minimize cost while the DR Region is not in use.\nWhich combination of steps will meet these requirements? (Choose two.)",
        "ko": "상태 저장 애플리케이션이 us-east-1에서 대용량 EBS 볼륨이 있는 EC2 인스턴스 몇 대로 실행됩니다. 리전 장애 후 4시간 안에 us-west-2에서 복구해야 하며, 데이터 손실은 최대 24시간까지 허용됩니다. 회사는 DR 리전을 쓰지 않는 동안 비용을 최소화하려 합니다.\n이 요구 사항을 충족하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an AWS Backup plan that backs up the instances daily and copies the backups to us-west-2.",
          "ko": "인스턴스를 매일 백업하고 백업을 us-west-2로 복사하는 AWS Backup 계획을 만든다."
        },
        {
          "k": "B",
          "en": "Run a scaled-down copy of the instances in us-west-2 at all times.",
          "ko": "us-west-2에서 인스턴스의 축소 사본을 항상 실행한다."
        },
        {
          "k": "C",
          "en": "Enable EBS Multi-Attach so that the volumes can be attached in us-west-2.",
          "ko": "볼륨을 us-west-2에서 연결할 수 있도록 EBS Multi-Attach를 켠다."
        },
        {
          "k": "D",
          "en": "Use AWS Elastic Disaster Recovery with continuous replication to us-west-2.",
          "ko": "us-west-2로 지속 복제하는 AWS Elastic Disaster Recovery를 쓴다."
        },
        {
          "k": "E",
          "en": "Define the VPC, security groups, and launch settings in AWS CloudFormation so the environment can be built in us-west-2 during recovery.",
          "ko": "복구 시 us-west-2에 환경을 만들 수 있도록 VPC, 보안 그룹, 시작 설정을 AWS CloudFormation으로 정의한다."
        }
      ],
      "answer": [
        "A",
        "E"
      ],
      "explanation": {
        "en": "With a 24-hour RPO and a 4-hour RTO, **backup and restore** is the cheapest fit: **AWS Backup** copies daily backups to the DR Region, and **CloudFormation** rebuilds the surrounding environment quickly during recovery.",
        "ko": "RPO 24시간, RTO 4시간이면 **백업 및 복원**이 가장 저렴한 선택입니다. **AWS Backup**이 일일 백업을 DR 리전으로 복사하고, 복구 시 **CloudFormation**이 주변 환경을 빠르게 다시 만듭니다."
      },
      "why_wrong": {
        "B": {
          "en": "A warm standby works but costs more than needed for these recovery objectives.",
          "ko": "웜 스탠바이도 되지만 이 복구 목표에 비해 비용이 더 듭니다."
        },
        "C": {
          "en": "Multi-Attach works only within one AZ for io1 and io2 volumes; volumes cannot be attached in another Region.",
          "ko": "Multi-Attach는 io1과 io2 볼륨에서 한 AZ 안에서만 동작하며, 다른 리전에서는 볼륨을 연결할 수 없습니다."
        },
        "D": {
          "en": "Continuous replication gives an RPO of seconds, which is far more than the 24-hour requirement needs and costs more than daily backups.",
          "ko": "지속 복제는 초 단위 RPO를 주는데, 24시간 요구 사항에는 과하고 일일 백업보다 비쌉니다."
        }
      }
    },
    {
      "id": "real4-v2-57",
      "number": 57,
      "domain": "secure",
      "tags": [
        "Amazon CloudFront",
        "Field-Level Encryption",
        "Sensitive Data"
      ],
      "question": {
        "en": "A payment form sends credit card numbers through Amazon CloudFront to a web tier, which passes them to a payment microservice. Even if the web tier is compromised, the card numbers must remain unreadable there; only the payment microservice may decrypt them.\nWhich solution will meet these requirements?",
        "ko": "결제 양식은 Amazon CloudFront를 거쳐 웹 계층으로 신용카드 번호를 보내고, 웹 계층은 이를 결제 마이크로서비스로 넘깁니다. 웹 계층이 침해되더라도 카드 번호는 그곳에서 읽을 수 없어야 하며, 결제 마이크로서비스만 복호화할 수 있어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure an HTTPS-only viewer protocol policy and use HTTPS between CloudFront and the origin.",
          "ko": "HTTPS 전용 뷰어 프로토콜 정책을 구성하고 CloudFront와 원본 사이에도 HTTPS를 쓴다."
        },
        {
          "k": "B",
          "en": "Associate an AWS WAF web ACL that inspects the card number field.",
          "ko": "카드 번호 필드를 검사하는 AWS WAF 웹 ACL을 연결한다."
        },
        {
          "k": "C",
          "en": "Configure CloudFront field-level encryption for the card number field.",
          "ko": "카드 번호 필드에 CloudFront 필드 수준 암호화를 구성한다."
        },
        {
          "k": "D",
          "en": "Encrypt the web tier's EBS volumes with a customer managed KMS key.",
          "ko": "웹 계층의 EBS 볼륨을 고객 관리형 KMS 키로 암호화한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Field-level encryption** encrypts specific POST fields at the edge with a **public key**. The data stays encrypted through the web tier, and only the service holding the **private key** can decrypt it.",
        "ko": "**필드 수준 암호화**는 엣지에서 특정 POST 필드를 **공개 키**로 암호화합니다. 데이터는 웹 계층을 거치는 동안 계속 암호화되어 있고, **개인 키**를 가진 서비스만 복호화할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "HTTPS protects data in transit, but the web tier decrypts the TLS connection and can read the card numbers.",
          "ko": "HTTPS는 전송 중 데이터를 보호하지만 웹 계층이 TLS를 해독해 카드 번호를 읽을 수 있습니다."
        },
        "B": {
          "en": "WAF inspects and filters requests; it does not encrypt fields.",
          "ko": "WAF는 요청을 검사하고 거를 뿐 필드를 암호화하지 않습니다."
        },
        "D": {
          "en": "EBS encryption protects data at rest on disk, not data in memory on a compromised web tier.",
          "ko": "EBS 암호화는 디스크의 저장 데이터를 보호할 뿐, 침해된 웹 계층 메모리의 데이터는 보호하지 않습니다."
        }
      }
    },
    {
      "id": "real4-v2-58",
      "number": 58,
      "domain": "performance",
      "tags": [
        "Amazon DocumentDB",
        "JSON Documents",
        "MongoDB Compatibility"
      ],
      "question": {
        "en": "A content platform stores flexible JSON product documents and uses MongoDB drivers and queries. It needs to scale reads with up to 15 replicas and wants storage replicated across three AZs, without managing database servers or rewriting queries.\nWhich solution will meet these requirements?",
        "ko": "콘텐츠 플랫폼은 유연한 JSON 상품 문서를 저장하고 MongoDB 드라이버와 쿼리를 씁니다. 최대 15개 복제본으로 읽기를 확장해야 하고, 스토리지를 3개 AZ에 복제하기를 원하며, 데이터베이스 서버를 관리하거나 쿼리를 다시 작성하고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run MongoDB on EC2 instances in a replica set across three AZs.",
          "ko": "세 AZ에 걸친 복제본 세트로 EC2 인스턴스에서 MongoDB를 실행한다."
        },
        {
          "k": "B",
          "en": "Use Amazon DocumentDB (with MongoDB compatibility).",
          "ko": "Amazon DocumentDB(MongoDB 호환)를 쓴다."
        },
        {
          "k": "C",
          "en": "Use Amazon DynamoDB and store each document as an item.",
          "ko": "Amazon DynamoDB를 쓰고 문서마다 항목으로 저장한다."
        },
        {
          "k": "D",
          "en": "Use Amazon Aurora PostgreSQL with JSONB columns.",
          "ko": "JSONB 열이 있는 Amazon Aurora PostgreSQL을 쓴다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Amazon DocumentDB** is a managed, MongoDB-compatible document database. Its storage is replicated six ways across **three AZs**, and it supports up to **15 read replicas**.",
        "ko": "**Amazon DocumentDB**는 관리형 MongoDB 호환 문서 데이터베이스입니다. 스토리지가 **3개 AZ**에 걸쳐 6중으로 복제되고, 최대 **15개 읽기 복제본**을 지원합니다."
      },
      "why_wrong": {
        "A": {
          "en": "The company would manage the database servers itself, which it wants to avoid.",
          "ko": "회사가 데이터베이스 서버를 직접 관리해야 해서 피하려는 방식입니다."
        },
        "C": {
          "en": "DynamoDB does not support MongoDB drivers or queries, so the code would be rewritten.",
          "ko": "DynamoDB는 MongoDB 드라이버나 쿼리를 지원하지 않아 코드를 다시 작성해야 합니다."
        },
        "D": {
          "en": "PostgreSQL uses SQL, so MongoDB queries would have to be rewritten.",
          "ko": "PostgreSQL은 SQL을 쓰므로 MongoDB 쿼리를 다시 작성해야 합니다."
        }
      }
    },
    {
      "id": "real4-v2-59",
      "number": 59,
      "domain": "cost",
      "tags": [
        "Choose two",
        "Dev/Test Accounts",
        "AWS Budgets Actions",
        "Service Control Policy"
      ],
      "question": {
        "en": "Developers in sandbox accounts sometimes launch large GPU instances and forget them, causing unexpected bills. The company wants to block expensive instance types in the sandboxes and automatically restrict further provisioning when a sandbox exceeds its monthly budget.\nWhich combination of actions will meet these requirements? (Choose two.)",
        "ko": "샌드박스 계정의 개발자가 가끔 큰 GPU 인스턴스를 띄우고 잊어버려 예상치 못한 요금이 나옵니다. 회사는 샌드박스에서 비싼 인스턴스 유형을 막고, 샌드박스가 월 예산을 넘으면 추가 프로비저닝을 자동으로 제한하려 합니다.\n이 요구 사항을 충족하는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Attach an SCP to the sandbox OU that allows only approved instance types.",
          "ko": "승인된 인스턴스 유형만 허용하는 SCP를 샌드박스 OU에 연결한다."
        },
        {
          "k": "B",
          "en": "Enable AWS Cost Anomaly Detection for the sandbox accounts with email alerts.",
          "ko": "샌드박스 계정에 이메일 알림이 있는 AWS Cost Anomaly Detection을 켠다."
        },
        {
          "k": "C",
          "en": "Tag every sandbox instance with an owner tag so that costs can be allocated.",
          "ko": "비용을 할당할 수 있도록 모든 샌드박스 인스턴스에 소유자 태그를 붙인다."
        },
        {
          "k": "D",
          "en": "Create an AWS Budgets budget for each sandbox with an action that applies a restrictive policy.",
          "ko": "샌드박스마다 제한적인 정책을 적용하는 작업이 있는 AWS Budgets 예산을 만든다."
        },
        {
          "k": "E",
          "en": "Purchase Savings Plans that cover GPU instances in the sandbox accounts.",
          "ko": "샌드박스 계정의 GPU 인스턴스를 커버하는 Savings Plans를 구매한다."
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "An **SCP** with an **ec2:InstanceType** condition prevents expensive instance types from being launched. **AWS Budgets actions** automatically apply a restrictive policy when a sandbox exceeds its budget.",
        "ko": "**ec2:InstanceType** 조건이 있는 **SCP**는 비싼 인스턴스 유형의 시작을 막습니다. **AWS Budgets 작업**은 샌드박스가 예산을 넘으면 제한적인 정책을 자동으로 적용합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Anomaly alerts tell people about unusual spending but do not block anything.",
          "ko": "이상 알림은 비정상 지출을 알려 줄 뿐 아무것도 막지 않습니다."
        },
        "C": {
          "en": "Tags help attribute costs but do not prevent or limit spending.",
          "ko": "태그는 비용 귀속에 도움이 될 뿐 지출을 막거나 제한하지 않습니다."
        },
        "E": {
          "en": "Committing to GPU usage in sandboxes adds spend instead of limiting it.",
          "ko": "샌드박스의 GPU 사용을 약정하면 지출을 제한하기는커녕 늘립니다."
        }
      }
    },
    {
      "id": "real4-v2-60",
      "number": 60,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Blue/Green Deployments",
        "Major Version Upgrade"
      ],
      "question": {
        "en": "A company must upgrade a production Amazon RDS for MySQL database to a new major version. A previous in-place upgrade caused 40 minutes of downtime. The company wants to test the new version with production data and switch over with downtime of about a minute or less.\nWhich solution will meet these requirements?",
        "ko": "회사는 운영 중인 Amazon RDS for MySQL 데이터베이스를 새 메이저 버전으로 업그레이드해야 합니다. 예전에 제자리 업그레이드로 40분간 중단되었습니다. 회사는 운영 데이터로 새 버전을 테스트하고, 약 1분 이하의 중단으로 전환하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Perform the in-place major version upgrade during a maintenance window on a Multi-AZ instance.",
          "ko": "다중 AZ 인스턴스에서 유지 관리 기간에 제자리 메이저 버전 업그레이드를 한다."
        },
        {
          "k": "B",
          "en": "Restore a snapshot to a new instance on the new version, and point the application to it.",
          "ko": "스냅샷을 새 버전의 새 인스턴스로 복원하고, 애플리케이션이 그것을 가리키게 한다."
        },
        {
          "k": "C",
          "en": "Create an RDS Blue/Green Deployment with the green environment on the new version, test it, and switch over.",
          "ko": "그린 환경을 새 버전으로 하는 RDS 블루/그린 배포를 만들어 테스트하고 전환한다."
        },
        {
          "k": "D",
          "en": "Create a read replica, upgrade the replica, and promote it during a maintenance window.",
          "ko": "읽기 전용 복제본을 만들어 업그레이드하고, 유지 관리 기간에 승격한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**RDS Blue/Green Deployments** create a synchronized green copy that can run the new major version and be tested. **Switchover** usually takes under a minute and keeps the same endpoints.",
        "ko": "**RDS 블루/그린 배포**는 새 메이저 버전을 실행하고 테스트할 수 있는 동기화된 그린 사본을 만듭니다. **전환**은 보통 1분 이내이며 같은 엔드포인트를 유지합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Multi-AZ does not avoid downtime for major version upgrades; both instances are upgraded together.",
          "ko": "다중 AZ도 메이저 버전 업그레이드의 중단을 피하지 못하며, 두 인스턴스가 함께 업그레이드됩니다."
        },
        "B": {
          "en": "Writes made after the snapshot are lost or must be copied manually, and the application endpoint changes.",
          "ko": "스냅샷 이후의 쓰기를 잃거나 수동으로 복사해야 하고, 애플리케이션 엔드포인트가 바뀝니다."
        },
        "D": {
          "en": "It can work, but the company must manage replication and the endpoint change itself, and promotion breaks replication without built-in switchover safeguards.",
          "ko": "가능은 하지만 복제와 엔드포인트 변경을 직접 관리해야 하고, 승격은 기본 제공 전환 보호 장치 없이 복제를 끊습니다."
        }
      }
    },
    {
      "id": "real4-v2-61",
      "number": 61,
      "domain": "secure",
      "tags": [
        "EC2 Instance Connect Endpoint",
        "Private Subnet",
        "SSH Access"
      ],
      "question": {
        "en": "Developers occasionally need SSH access to Linux instances in private subnets that have no public IP addresses. The company does not want to run bastion hosts, install agents, or give the instances internet access. Access must be controlled with IAM.\nWhich solution will meet these requirements?",
        "ko": "개발자는 가끔 퍼블릭 IP가 없는 프라이빗 서브넷의 Linux 인스턴스에 SSH로 접속해야 합니다. 회사는 배스천 호스트 운영, 에이전트 설치, 인스턴스의 인터넷 접근 허용을 원하지 않습니다. 접근은 IAM으로 제어해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Launch a bastion host in a public subnet that allows SSH only from the office IP range.",
          "ko": "사무실 IP 범위에서만 SSH를 허용하는 배스천 호스트를 퍼블릭 서브넷에 시작한다."
        },
        {
          "k": "B",
          "en": "Use AWS Systems Manager Session Manager with SSM Agent and interface endpoints for Systems Manager.",
          "ko": "SSM Agent와 Systems Manager용 인터페이스 엔드포인트로 AWS Systems Manager Session Manager를 쓴다."
        },
        {
          "k": "C",
          "en": "Set up an AWS Client VPN endpoint, and let developers SSH directly to the private IP addresses.",
          "ko": "AWS Client VPN 엔드포인트를 설정하고, 개발자가 프라이빗 IP로 직접 SSH하게 한다."
        },
        {
          "k": "D",
          "en": "Create an EC2 Instance Connect Endpoint in the VPC, and control access with IAM policies.",
          "ko": "VPC에 EC2 Instance Connect Endpoint를 만들고, IAM 정책으로 접근을 제어한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "An **EC2 Instance Connect Endpoint** lets users SSH to instances in private subnets without public IPs, bastion hosts, or agents, and access is authorized with **IAM** policies.",
        "ko": "**EC2 Instance Connect Endpoint**는 퍼블릭 IP, 배스천 호스트, 에이전트 없이 프라이빗 서브넷의 인스턴스에 SSH로 접속하게 해 주며, 접근은 **IAM** 정책으로 승인합니다."
      },
      "why_wrong": {
        "A": {
          "en": "This requires running a bastion host, which the company does not want.",
          "ko": "회사가 원하지 않는 배스천 호스트를 운영해야 합니다."
        },
        "B": {
          "en": "Session Manager works without a bastion, but it requires SSM Agent on the instances, which the company does not want to install.",
          "ko": "Session Manager는 배스천 없이 되지만 인스턴스에 SSM Agent가 필요한데, 회사는 에이전트를 설치하고 싶지 않습니다."
        },
        "C": {
          "en": "Client VPN adds a service to manage, and access to instances is controlled by network rules rather than IAM.",
          "ko": "Client VPN은 관리할 서비스가 늘고, 인스턴스 접근이 IAM이 아니라 네트워크 규칙으로 제어됩니다."
        }
      }
    },
    {
      "id": "real4-v2-62",
      "number": 62,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Key Policy",
        "Separation of Duties"
      ],
      "question": {
        "en": "A security policy requires separation of duties for a KMS key. The security team must be able to manage the key (enable, disable, rotate, schedule deletion) but must not decrypt data. The application role must be able to encrypt and decrypt but must not manage the key.\nWhich solution will meet these requirements?",
        "ko": "보안 정책은 KMS 키에 직무 분리를 요구합니다. 보안팀은 키를 관리(활성화, 비활성화, 교체, 삭제 예약)할 수 있지만 데이터를 복호화하면 안 됩니다. 애플리케이션 역할은 암호화와 복호화를 할 수 있지만 키를 관리하면 안 됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "In the key policy, grant the security team only administrative actions and the application role only cryptographic actions.",
          "ko": "키 정책에서 보안팀에는 관리 작업만, 애플리케이션 역할에는 암호화 작업만 부여한다."
        },
        {
          "k": "B",
          "en": "Give both the security team and the application role kms:* in the key policy, and rely on CloudTrail to detect misuse.",
          "ko": "키 정책에서 보안팀과 애플리케이션 역할 모두에 kms:*를 주고, 오용은 CloudTrail로 탐지한다."
        },
        {
          "k": "C",
          "en": "Use two separate KMS keys, one managed by the security team and one used by the application role.",
          "ko": "보안팀이 관리하는 키와 애플리케이션 역할이 쓰는 키로 KMS 키를 두 개 따로 쓴다."
        },
        {
          "k": "D",
          "en": "Use an AWS managed key so that AWS separates the duties automatically.",
          "ko": "AWS가 직무를 자동으로 분리하도록 AWS 관리형 키를 쓴다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **key policy** can grant **key administrators** management actions without cryptographic operations, and grant **key users** cryptographic operations without management actions, which enforces separation of duties.",
        "ko": "**키 정책**에서 **키 관리자**에게는 암호화 작업 없이 관리 작업만, **키 사용자**에게는 관리 작업 없이 암호화 작업만 줄 수 있어 직무 분리를 강제합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Detecting misuse after the fact does not enforce separation; both parties could do everything.",
          "ko": "나중에 오용을 탐지해도 분리가 강제되지 않으며, 양쪽 모두 모든 것을 할 수 있습니다."
        },
        "C": {
          "en": "The security team would not manage the key the application uses, so the requirement is not met.",
          "ko": "보안팀이 애플리케이션이 쓰는 키를 관리하지 못해 요구 사항을 충족하지 못합니다."
        },
        "D": {
          "en": "AWS managed keys cannot be disabled, rotated on demand, or controlled by the security team.",
          "ko": "AWS 관리형 키는 비활성화하거나 원할 때 교체할 수 없고, 보안팀이 통제할 수도 없습니다."
        }
      }
    },
    {
      "id": "real4-v2-63",
      "number": 63,
      "domain": "performance",
      "tags": [
        "AWS Batch",
        "Batch Computing",
        "Job Queues"
      ],
      "question": {
        "en": "A research lab submits thousands of containerized simulation jobs with different CPU and memory requirements. The lab does not want to manage a scheduler and wants AWS to provision the right amount and type of compute, including Spot Instances, and to scale it down when the queue is empty.\nWhich solution will meet these requirements?",
        "ko": "연구소는 CPU와 메모리 요구량이 다른 컨테이너 시뮬레이션 작업 수천 개를 제출합니다. 연구소는 스케줄러를 관리하고 싶지 않고, AWS가 스팟 인스턴스를 포함해 알맞은 양과 유형의 컴퓨팅을 프로비저닝하고 대기열이 비면 축소하기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run the jobs with a scheduled AWS Lambda function that launches an EC2 instance for each job.",
          "ko": "작업마다 EC2 인스턴스를 시작하는 예약 AWS Lambda 함수로 작업을 실행한다."
        },
        {
          "k": "B",
          "en": "Install an open source scheduler such as Slurm on EC2 instances in an Auto Scaling group.",
          "ko": "Auto Scaling 그룹의 EC2 인스턴스에 Slurm 같은 오픈 소스 스케줄러를 설치한다."
        },
        {
          "k": "C",
          "en": "Submit the jobs to AWS Batch job queues with managed compute environments that use Spot Instances.",
          "ko": "스팟 인스턴스를 쓰는 관리형 컴퓨팅 환경의 AWS Batch 작업 대기열에 작업을 제출한다."
        },
        {
          "k": "D",
          "en": "Run each job as an AWS Lambda function with up to 10 GB of memory.",
          "ko": "작업마다 최대 10GB 메모리의 AWS Lambda 함수로 실행한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS Batch** queues jobs and, with **managed compute environments**, provisions the right instance types and sizes (including Spot) for the queued jobs, then scales to zero when the queue is empty.",
        "ko": "**AWS Batch**는 작업을 대기열에 넣고, **관리형 컴퓨팅 환경**으로 대기 중인 작업에 맞는 인스턴스 유형과 크기(스팟 포함)를 프로비저닝한 뒤, 대기열이 비면 0으로 축소합니다."
      },
      "why_wrong": {
        "A": {
          "en": "This is a custom scheduler that the lab would have to build and maintain.",
          "ko": "연구소가 직접 만들고 유지해야 하는 사용자 지정 스케줄러입니다."
        },
        "B": {
          "en": "The lab would manage the scheduler and its cluster, which it wants to avoid.",
          "ko": "연구소가 스케줄러와 그 클러스터를 관리해야 해서 피하려는 방식입니다."
        },
        "D": {
          "en": "Lambda has a 15-minute limit and limited resources, which may not fit long simulations.",
          "ko": "Lambda는 15분 제한과 리소스 한도가 있어 긴 시뮬레이션에 맞지 않을 수 있습니다."
        }
      }
    },
    {
      "id": "real4-v2-64",
      "number": 64,
      "domain": "resilient",
      "tags": [
        "AWS Step Functions",
        "Task Token",
        "Human Approval"
      ],
      "question": {
        "en": "An expense workflow built with AWS Step Functions must pause until a manager approves it by clicking an email link, which can take days. The workflow must not consume compute while waiting and must resume as soon as the manager responds.\nWhich solution will meet these requirements?",
        "ko": "AWS Step Functions로 만든 경비 워크플로는 관리자가 이메일 링크를 눌러 승인할 때까지 멈춰야 하며, 며칠이 걸릴 수 있습니다. 워크플로는 기다리는 동안 컴퓨팅을 쓰면 안 되고, 관리자가 응답하는 즉시 재개되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a Lambda function that polls a DynamoDB table every minute until the approval is recorded.",
          "ko": "승인이 기록될 때까지 매분 DynamoDB 테이블을 폴링하는 Lambda 함수를 추가한다."
        },
        {
          "k": "B",
          "en": "Use a .waitForTaskToken task, and call SendTaskSuccess from the approval link.",
          "ko": "waitForTaskToken 작업을 쓰고, 승인 링크에서 SendTaskSuccess를 호출한다."
        },
        {
          "k": "C",
          "en": "Add a Wait state of 7 days, then check whether the approval was recorded.",
          "ko": "7일짜리 Wait 상태를 추가한 뒤 승인이 기록되었는지 확인한다."
        },
        {
          "k": "D",
          "en": "Use an Express workflow so that the workflow can wait longer at a lower cost.",
          "ko": "워크플로가 더 낮은 비용으로 더 오래 기다리도록 Express 워크플로를 쓴다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "The **.waitForTaskToken** pattern pauses a Standard workflow without running compute. The approval link calls **SendTaskSuccess** (or SendTaskFailure) with the **task token**, and the workflow resumes immediately.",
        "ko": "**waitForTaskToken** 패턴은 컴퓨팅을 실행하지 않고 Standard 워크플로를 멈춥니다. 승인 링크가 **작업 토큰**과 함께 **SendTaskSuccess**(또는 SendTaskFailure)를 호출하면 워크플로가 즉시 재개됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Polling every minute runs compute and adds state transitions during the whole wait.",
          "ko": "매분 폴링은 기다리는 내내 컴퓨팅을 실행하고 상태 전환을 늘립니다."
        },
        "C": {
          "en": "A fixed wait does not resume when the manager responds; it always waits the full 7 days.",
          "ko": "고정 대기는 관리자가 응답해도 재개되지 않고 항상 7일을 다 기다립니다."
        },
        "D": {
          "en": "Express workflows run for at most 5 minutes, so they cannot wait for days.",
          "ko": "Express 워크플로는 최대 5분만 실행되어 며칠을 기다릴 수 없습니다."
        }
      }
    },
    {
      "id": "real4-v2-65",
      "number": 65,
      "domain": "cost",
      "tags": [
        "Amazon DynamoDB",
        "Time to Live",
        "Expired Data"
      ],
      "question": {
        "en": "A DynamoDB table stores user session records that are useless after 24 hours. A nightly job scans the table to delete old items, which consumes a lot of read and write capacity. The company wants to remove expired items at the lowest cost.\nWhich solution will meet these requirements?",
        "ko": "DynamoDB 테이블에 24시간이 지나면 쓸모없는 사용자 세션 기록이 저장됩니다. 야간 작업이 테이블을 Scan해 오래된 항목을 지우느라 읽기·쓰기 용량을 많이 씁니다. 회사는 가장 낮은 비용으로 만료된 항목을 지우려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a new table every day, write sessions to it, and delete the table from two days earlier.",
          "ko": "매일 새 테이블을 만들어 세션을 쓰고, 이틀 전 테이블을 삭제한다."
        },
        {
          "k": "B",
          "en": "Add a GSI on the creation time and query it to find old items to delete.",
          "ko": "생성 시간에 GSI를 추가하고 쿼리해 삭제할 오래된 항목을 찾는다."
        },
        {
          "k": "C",
          "en": "Move the table to the Standard-Infrequent Access table class.",
          "ko": "테이블을 Standard-Infrequent Access 테이블 클래스로 옮긴다."
        },
        {
          "k": "D",
          "en": "Add an expiration timestamp attribute to each item, and enable Time to Live on that attribute.",
          "ko": "항목마다 만료 타임스탬프 속성을 추가하고, 그 속성에 TTL을 켠다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**DynamoDB Time to Live (TTL)** deletes items automatically after their expiration timestamp, at no extra cost and without consuming write capacity.",
        "ko": "**DynamoDB TTL**은 만료 타임스탬프가 지난 항목을 자동으로 삭제하며, 추가 비용이 없고 쓰기 용량도 쓰지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Daily tables work but complicate the application, which must know which table to read and write.",
          "ko": "일별 테이블도 되지만 애플리케이션이 어느 테이블을 읽고 쓸지 알아야 해서 복잡해집니다."
        },
        "B": {
          "en": "A GSI avoids the Scan, but deletes still consume write capacity and the index adds cost.",
          "ko": "GSI로 Scan은 피하지만 삭제가 여전히 쓰기 용량을 쓰고 인덱스 비용이 붙습니다."
        },
        "C": {
          "en": "Standard-IA lowers storage price for rarely accessed data; frequently written session data would cost more.",
          "ko": "Standard-IA는 드물게 접근하는 데이터의 저장 가격을 낮출 뿐, 자주 쓰는 세션 데이터에는 오히려 비쌉니다."
        }
      }
    }
  ]
});

// 실전 시험 세트로도 등록 (문항 순서 그대로)
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "real4",
  title: "실전 모의고사 15",
  note: "실전 난이도 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
