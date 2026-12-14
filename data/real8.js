/* 실전 모의고사 19
 * 실제 SAA-C03 출제 범위·난이도 분포를 따라 새로 만든 실전형 세트 (오답 통계와 무관하게 전 범위를 고르게 출제).
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 *
 * 파일 이름이 exam*.js 가 아니므로 scripts/build-mock-exams.js 의 원본 풀에 섞이지 않는다
 * (기존 실전 모의고사 배치와 응시 기록이 그대로 유지됨). index.html 에서 mock-exams.js 다음에 로드한다.
 */
window.SAA_EXAMS = window.SAA_EXAMS || [];
window.SAA_EXAMS.push({
  "id": "real8",
  "title": "실전 모의고사 19",
  "note": "실전 난이도 · 65문항",
  "questions": [
    {
      "id": "real8-1",
      "number": 1,
      "domain": "resilient",
      "tags": [
        "Amazon Aurora",
        "Aurora Replicas",
        "Failover Time"
      ],
      "question": {
        "en": "An Aurora MySQL cluster has only a writer instance. When the writer failed, the cluster was unavailable for about 10 minutes while Aurora created a new instance.\nWhich change reduces the failover time the MOST?",
        "ko": "Aurora MySQL 클러스터에 쓰기 인스턴스 하나만 있습니다. 쓰기 인스턴스가 장애 나자, Aurora가 새 인스턴스를 만드는 약 10분 동안 클러스터를 쓸 수 없었습니다.\n장애 조치 시간을 가장 크게 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Backtrack",
          "ko": "역추적을 켠다"
        },
        {
          "k": "B",
          "en": "Increase the writer instance size",
          "ko": "쓰기 인스턴스 크기를 늘린다"
        },
        {
          "k": "C",
          "en": "Enable automated backups",
          "ko": "자동 백업을 켠다"
        },
        {
          "k": "D",
          "en": "Add an Aurora Replica in a different AZ so Aurora can promote it during failover",
          "ko": "장애 조치 때 승격할 수 있도록 다른 AZ에 Aurora 복제본을 추가한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "With an **Aurora Replica** in another AZ, failover promotes the replica, typically in **under a minute**. Without one, Aurora must create a new instance, which takes much longer.",
        "ko": "다른 AZ에 **Aurora 복제본**이 있으면 장애 조치 때 복제본이 승격되어 보통 **1분 안에** 끝납니다. 없으면 Aurora가 새 인스턴스를 만들어야 해 훨씬 오래 걸립니다."
      },
      "why_wrong": {
        "A": {
          "en": "Rewinds data; not for instance failure.",
          "ko": "데이터를 되감을 뿐 인스턴스 장애용이 아닙니다."
        },
        "B": {
          "en": "Does not provide a failover target.",
          "ko": "장애 조치 대상이 생기지 않습니다."
        },
        "C": {
          "en": "Backups do not speed failover.",
          "ko": "백업은 장애 조치를 빠르게 하지 않습니다."
        }
      }
    },
    {
      "id": "real8-2",
      "number": 2,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "Cross-Account Access",
        "SSE-KMS Objects"
      ],
      "question": {
        "en": "Account B has been granted s3:GetObject on a bucket in account A through a bucket policy. Account B's role also allows s3:GetObject. Reading objects still fails with AccessDenied, and the objects are encrypted with a customer managed KMS key in account A.\nWhat is missing?",
        "ko": "계정 B는 버킷 정책으로 계정 A 버킷의 s3:GetObject 권한을 받았고, 계정 B의 역할도 s3:GetObject를 허용합니다. 그래도 객체를 읽으면 AccessDenied가 나며, 객체는 계정 A의 고객 관리형 KMS 키로 암호화되어 있습니다.\n무엇이 빠졌습니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "An S3 ACL granting READ",
          "ko": "READ를 주는 S3 ACL"
        },
        {
          "k": "B",
          "en": "kms:Decrypt permission for account B's role in both the key policy and the role's IAM policy",
          "ko": "키 정책과 역할의 IAM 정책 양쪽에서 계정 B 역할에 대한 kms:Decrypt 권한"
        },
        {
          "k": "C",
          "en": "A VPC endpoint in account B",
          "ko": "계정 B의 VPC 엔드포인트"
        },
        {
          "k": "D",
          "en": "S3 Object Lock",
          "ko": "S3 Object Lock"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Reading SSE-KMS objects also requires **kms:Decrypt**. Cross-account, the **key policy** in account A must allow it and account B's **IAM policy** must also allow it.",
        "ko": "SSE-KMS 객체를 읽으려면 **kms:Decrypt**도 필요합니다. 계정 간에는 계정 A의 **키 정책**이 허용하고, 계정 B의 **IAM 정책**도 허용해야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "ACLs do not grant KMS permissions.",
          "ko": "ACL은 KMS 권한을 주지 않습니다."
        },
        "C": {
          "en": "Not required for access.",
          "ko": "접근에 필요하지 않습니다."
        },
        "D": {
          "en": "Retention feature; unrelated.",
          "ko": "보존 기능이라 무관합니다."
        }
      }
    },
    {
      "id": "real8-3",
      "number": 3,
      "domain": "cost",
      "tags": [
        "Choose two",
        "Amazon ECS",
        "Fargate Spot",
        "Compute Savings Plans"
      ],
      "question": {
        "en": "A company runs containers on AWS Fargate. About 60% of usage is a steady 24/7 baseline of customer-facing services, and 40% is interruptible background processing that varies daily.\nWhich actions will reduce cost the MOST? (Choose two.)",
        "ko": "회사는 AWS Fargate에서 컨테이너를 실행합니다. 사용량의 약 60%는 24시간 꾸준한 고객용 서비스 기준선이고, 40%는 매일 변하는 중단 가능한 백그라운드 처리입니다.\n비용을 가장 많이 줄이는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Buy EC2 Reserved Instances",
          "ko": "EC2 예약 인스턴스를 구매한다"
        },
        {
          "k": "B",
          "en": "Run the interruptible background tasks on Fargate Spot",
          "ko": "중단 가능한 백그라운드 작업을 Fargate Spot에서 실행한다"
        },
        {
          "k": "C",
          "en": "Purchase a Compute Savings Plan sized to the steady baseline",
          "ko": "꾸준한 기준선에 맞춘 Compute Savings Plan을 구매한다"
        },
        {
          "k": "D",
          "en": "Over-provision task CPU and memory",
          "ko": "작업 CPU와 메모리를 넉넉히 할당한다"
        },
        {
          "k": "E",
          "en": "Run the customer-facing services on Fargate Spot",
          "ko": "고객용 서비스를 Fargate Spot에서 실행한다"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": {
        "en": "**Compute Savings Plans** discount steady Fargate usage, and **Fargate Spot** offers deep discounts for interruptible tasks.",
        "ko": "**Compute Savings Plans**는 꾸준한 Fargate 사용량을 할인하고, **Fargate Spot**은 중단 가능한 작업에 큰 할인을 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "EC2 RIs do not apply to Fargate.",
          "ko": "EC2 RI는 Fargate에 적용되지 않습니다."
        },
        "D": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        },
        "E": {
          "en": "Interruptions would affect customers.",
          "ko": "중단이 고객에게 영향을 줍니다."
        }
      }
    },
    {
      "id": "real8-4",
      "number": 4,
      "domain": "performance",
      "tags": [
        "Amazon Aurora",
        "MySQL Compatibility",
        "Throughput"
      ],
      "question": {
        "en": "An RDS for MySQL database is reaching its write throughput limits, and the 5 read replicas show replica lag of several minutes. The application must stay MySQL-compatible with minimal code changes.\nWhich solution improves performance the MOST?",
        "ko": "RDS for MySQL DB가 쓰기 처리량 한계에 다다르고 있고, 읽기 전용 복제본 5개에 몇 분의 복제 지연이 있습니다. 애플리케이션은 코드 변경을 최소로 하면서 MySQL 호환을 유지해야 합니다.\n성능을 가장 크게 높이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move to DynamoDB",
          "ko": "DynamoDB로 옮긴다"
        },
        {
          "k": "B",
          "en": "Enable Multi-AZ",
          "ko": "다중 AZ를 켠다"
        },
        {
          "k": "C",
          "en": "Migrate to Amazon Aurora MySQL, whose replicas share the cluster storage volume and typically lag by milliseconds",
          "ko": "복제본이 클러스터 스토리지 볼륨을 공유해 지연이 보통 밀리초 수준인 Amazon Aurora MySQL로 마이그레이션한다"
        },
        {
          "k": "D",
          "en": "Add 10 more read replicas",
          "ko": "읽기 전용 복제본을 10개 더 추가한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Aurora MySQL** offers higher throughput than standard MySQL, and its up to 15 replicas read from the **shared storage volume**, so replica lag is usually under 100 ms.",
        "ko": "**Aurora MySQL**은 일반 MySQL보다 처리량이 높고, 최대 15개 복제본이 **공유 스토리지 볼륨**에서 읽으므로 복제 지연이 보통 100ms 미만입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Requires a major rewrite.",
          "ko": "대규모 재작성이 필요합니다."
        },
        "B": {
          "en": "Availability, not performance.",
          "ko": "가용성이지 성능이 아닙니다."
        },
        "D": {
          "en": "Adds replication load and lag; does not help writes.",
          "ko": "복제 부하와 지연이 늘고 쓰기에도 도움이 안 됩니다."
        }
      }
    },
    {
      "id": "real8-5",
      "number": 5,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Amazon SQS",
        "Amazon SNS",
        "Encrypted Queue"
      ],
      "question": {
        "en": "An SQS queue subscribed to an SNS topic must be encrypted at rest. After the team enabled SSE-KMS with the AWS managed key aws/sqs, messages from SNS stopped arriving.\nWhich actions will fix the problem while keeping the queue encrypted? (Choose two.)",
        "ko": "SNS 주제를 구독한 SQS 대기열은 저장 시 암호화되어야 합니다. 팀이 AWS 관리형 키 aws/sqs로 SSE-KMS를 켠 뒤 SNS 메시지가 더는 도착하지 않습니다.\n대기열 암호화를 유지하면서 문제를 해결하는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Disable encryption on the queue",
          "ko": "대기열 암호화를 끈다"
        },
        {
          "k": "B",
          "en": "Switch the queue to FIFO",
          "ko": "대기열을 FIFO로 바꾼다"
        },
        {
          "k": "C",
          "en": "Encrypt the queue with a customer managed KMS key instead of aws/sqs",
          "ko": "aws/sqs 대신 고객 관리형 KMS 키로 대기열을 암호화한다"
        },
        {
          "k": "D",
          "en": "Allow the sns.amazonaws.com service principal to use kms:GenerateDataKey* and kms:Decrypt in that key's policy",
          "ko": "그 키 정책에서 sns.amazonaws.com 서비스 보안 주체가 kms:GenerateDataKey*와 kms:Decrypt를 쓰도록 허용한다"
        },
        {
          "k": "E",
          "en": "Increase the queue's message retention period",
          "ko": "대기열 메시지 보존 기간을 늘린다"
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": {
        "en": "SNS must use the queue's KMS key to send messages, and the **aws/sqs** key policy cannot be changed. Use a **customer managed key** whose policy allows the **SNS service principal**.",
        "ko": "SNS가 메시지를 보내려면 대기열의 KMS 키를 써야 하는데, **aws/sqs** 키 정책은 바꿀 수 없습니다. **SNS 서비스 보안 주체**를 허용하는 **고객 관리형 키**를 써야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Violates the encryption requirement.",
          "ko": "암호화 요구 사항을 어깁니다."
        },
        "B": {
          "en": "Unrelated to KMS permissions.",
          "ko": "KMS 권한과 무관합니다."
        },
        "E": {
          "en": "Unrelated.",
          "ko": "무관합니다."
        }
      }
    },
    {
      "id": "real8-6",
      "number": 6,
      "domain": "performance",
      "tags": [
        "Application Load Balancer",
        "Path-Based Routing",
        "Microservices"
      ],
      "question": {
        "en": "A company splits a monolith into /orders, /users and /search services, each running in its own ECS service with different scaling needs. All must be reachable through a single domain.\nWhich solution meets these requirements with the LEAST complexity?",
        "ko": "회사는 모놀리스를 /orders, /users, /search 서비스로 나누고, 각각 확장 요구가 다른 자체 ECS 서비스로 실행합니다. 모두 하나의 도메인으로 접근 가능해야 합니다.\n가장 덜 복잡하게 이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A single Application Load Balancer with path-based listener rules forwarding to a target group per service",
          "ko": "서비스별 대상 그룹으로 전달하는 경로 기반 리스너 규칙을 둔 ALB 하나"
        },
        {
          "k": "B",
          "en": "A reverse proxy on one EC2 instance",
          "ko": "EC2 인스턴스 하나의 역방향 프록시"
        },
        {
          "k": "C",
          "en": "Route 53 weighted records",
          "ko": "Route 53 가중치 레코드"
        },
        {
          "k": "D",
          "en": "One NLB per service with separate domains",
          "ko": "서비스마다 NLB 하나와 별도 도메인"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "An **ALB** routes requests by **path** (and host) to separate **target groups**, so each ECS service scales independently behind one endpoint.",
        "ko": "**ALB**는 **경로**(와 호스트)로 요청을 서로 다른 **대상 그룹**에 보내므로, ECS 서비스마다 엔드포인트 하나 뒤에서 독립적으로 확장됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Single point of failure and bottleneck.",
          "ko": "단일 장애 지점이자 병목입니다."
        },
        "C": {
          "en": "DNS cannot route by URL path.",
          "ko": "DNS는 URL 경로로 라우팅할 수 없습니다."
        },
        "D": {
          "en": "More cost and complexity, and NLBs cannot route by path.",
          "ko": "비용과 복잡도가 늘고 NLB는 경로로 라우팅할 수 없습니다."
        }
      }
    },
    {
      "id": "real8-7",
      "number": 7,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "DNS Endpoint",
        "Multi-AZ Failover"
      ],
      "question": {
        "en": "After an RDS Multi-AZ failover, one application kept failing until it was restarted, while others recovered within a minute or two. Investigation shows that this application connects using the database's IP address, which it resolved once at deployment.\nWhat should be changed?",
        "ko": "RDS 다중 AZ 장애 조치 뒤, 다른 애플리케이션은 1~2분 안에 복구되었는데 한 애플리케이션은 재시작할 때까지 계속 실패했습니다. 조사해 보니 이 애플리케이션은 배포 때 한 번 확인한 DB IP 주소로 연결합니다.\n무엇을 바꿔야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Hardcode the standby's IP as a fallback",
          "ko": "대기 인스턴스 IP를 예비로 하드코딩한다"
        },
        {
          "k": "B",
          "en": "Use an Elastic IP for the database",
          "ko": "DB에 탄력적 IP를 쓴다"
        },
        {
          "k": "C",
          "en": "Disable Multi-AZ",
          "ko": "다중 AZ를 끈다"
        },
        {
          "k": "D",
          "en": "Connect using the RDS endpoint DNS name and avoid caching the resolved IP for long",
          "ko": "RDS 엔드포인트 DNS 이름으로 연결하고, 확인된 IP를 오래 캐시하지 않는다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "During failover, RDS updates the **endpoint's DNS record** to point to the new primary. Applications must connect by **DNS name** and respect a short TTL.",
        "ko": "장애 조치 때 RDS는 **엔드포인트 DNS 레코드**가 새 기본 인스턴스를 가리키도록 바꿉니다. 애플리케이션은 **DNS 이름**으로 연결하고 짧은 TTL을 지켜야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "IPs change and are not guaranteed.",
          "ko": "IP는 바뀌며 보장되지 않습니다."
        },
        "B": {
          "en": "RDS does not support Elastic IPs.",
          "ko": "RDS는 탄력적 IP를 지원하지 않습니다."
        },
        "C": {
          "en": "Removes high availability.",
          "ko": "고가용성이 사라집니다."
        }
      }
    },
    {
      "id": "real8-8",
      "number": 8,
      "domain": "secure",
      "tags": [
        "Amazon CloudFront",
        "Origin Protocol Policy",
        "End-to-End HTTPS"
      ],
      "question": {
        "en": "Viewers connect to a CloudFront distribution over HTTPS, but traffic from CloudFront to the custom origin (an EC2 web server) is sent over HTTP. Compliance requires encryption in transit all the way to the origin.\nWhat should be configured?",
        "ko": "뷰어는 HTTPS로 CloudFront 배포에 연결하지만, CloudFront에서 사용자 지정 원본(EC2 웹 서버)으로 가는 트래픽은 HTTP로 전송됩니다. 규정상 원본까지 전 구간 전송 중 암호화가 필요합니다.\n무엇을 구성해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Set the viewer protocol policy to Redirect HTTP to HTTPS only",
          "ko": "뷰어 프로토콜 정책만 HTTP를 HTTPS로 리디렉션으로 설정한다"
        },
        {
          "k": "B",
          "en": "Enable field-level encryption",
          "ko": "필드 수준 암호화를 켠다"
        },
        {
          "k": "C",
          "en": "Set the origin protocol policy to HTTPS only and install a valid certificate (trusted CA) on the origin",
          "ko": "원본 프로토콜 정책을 HTTPS 전용으로 설정하고 원본에 (신뢰할 수 있는 CA의) 유효한 인증서를 설치한다"
        },
        {
          "k": "D",
          "en": "Use an S3 origin instead",
          "ko": "대신 S3 원본을 쓴다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "The **origin protocol policy** controls CloudFront-to-origin traffic. **HTTPS only** with a certificate from a trusted CA on the origin encrypts the second leg.",
        "ko": "**원본 프로토콜 정책**이 CloudFront와 원본 사이 트래픽을 정합니다. 원본에 신뢰할 수 있는 CA의 인증서를 두고 **HTTPS 전용**으로 하면 두 번째 구간도 암호화됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Affects only viewer-to-CloudFront traffic.",
          "ko": "뷰어와 CloudFront 사이 트래픽에만 영향을 줍니다."
        },
        "B": {
          "en": "Encrypts specific fields; does not change origin transport.",
          "ko": "특정 필드만 암호화할 뿐 원본 전송 방식은 그대로입니다."
        },
        "D": {
          "en": "Changes the architecture; the origin is a dynamic web server.",
          "ko": "아키텍처가 바뀌며 원본은 동적 웹 서버입니다."
        }
      }
    },
    {
      "id": "real8-9",
      "number": 9,
      "domain": "cost",
      "tags": [
        "Zonal Reserved Instances",
        "Capacity Reservation",
        "Steady Workload"
      ],
      "question": {
        "en": "A company runs a steady fleet of m7i.2xlarge instances in one specific AZ for the next 3 years. It needs both a significant discount and assurance that capacity will be available in that AZ when instances are relaunched.\nWhich purchase option meets both needs?",
        "ko": "회사는 향후 3년간 특정 AZ 하나에서 m7i.2xlarge 인스턴스 집합을 꾸준히 운영합니다. 큰 할인과 함께, 인스턴스를 다시 띄울 때 그 AZ에 용량이 있다는 보장이 모두 필요합니다.\n두 요구를 모두 충족하는 구매 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Zonal Reserved Instances in that AZ",
          "ko": "그 AZ의 영역 예약 인스턴스"
        },
        {
          "k": "B",
          "en": "Regional Reserved Instances",
          "ko": "리전 예약 인스턴스"
        },
        {
          "k": "C",
          "en": "Compute Savings Plans alone",
          "ko": "Compute Savings Plans만"
        },
        {
          "k": "D",
          "en": "Spot Instances",
          "ko": "스팟 인스턴스"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Zonal RIs** provide a discount **and a capacity reservation** in the specified AZ. Regional RIs and Savings Plans give discounts only (capacity can be added with On-Demand Capacity Reservations).",
        "ko": "**영역 RI**는 지정한 AZ에서 할인**과 용량 예약**을 함께 줍니다. 리전 RI와 Savings Plans는 할인만 줍니다(용량은 온디맨드 용량 예약으로 따로 확보 가능)."
      },
      "why_wrong": {
        "B": {
          "en": "No capacity reservation.",
          "ko": "용량 예약이 없습니다."
        },
        "C": {
          "en": "Discount only.",
          "ko": "할인만 됩니다."
        },
        "D": {
          "en": "No capacity guarantee and can be interrupted.",
          "ko": "용량 보장이 없고 중단될 수 있습니다."
        }
      }
    },
    {
      "id": "real8-10",
      "number": 10,
      "domain": "performance",
      "tags": [
        "Amazon DynamoDB",
        "Key-Value at Scale",
        "Database Selection"
      ],
      "question": {
        "en": "A gaming company needs to store player profiles and session state, read and written by key at up to 500,000 requests per second with single-digit millisecond latency. Traffic varies widely, and the team wants no servers or database instances to manage.\nWhich database is the BEST fit?",
        "ko": "게임 회사는 플레이어 프로필과 세션 상태를 저장해야 하며, 키로 초당 최대 50만 건을 한 자릿수 밀리초 지연으로 읽고 써야 합니다. 트래픽 변동이 크고, 팀은 관리할 서버나 DB 인스턴스를 원하지 않습니다.\n가장 적합한 데이터베이스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon RDS for PostgreSQL",
          "ko": "Amazon RDS for PostgreSQL"
        },
        {
          "k": "B",
          "en": "Amazon DynamoDB",
          "ko": "Amazon DynamoDB"
        },
        {
          "k": "C",
          "en": "Amazon Neptune",
          "ko": "Amazon Neptune"
        },
        {
          "k": "D",
          "en": "Amazon Redshift",
          "ko": "Amazon Redshift"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**DynamoDB** is a serverless key-value database that delivers single-digit millisecond performance at virtually any scale, with on-demand capacity for variable traffic.",
        "ko": "**DynamoDB**는 사실상 어떤 규모에서도 한 자릿수 밀리초 성능을 내는 서버리스 키-값 DB이며, 변동 트래픽에는 온디맨드 용량을 쓸 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Instance-based and hard to scale to this write rate.",
          "ko": "인스턴스 기반이라 이 쓰기 속도로 확장하기 어렵습니다."
        },
        "C": {
          "en": "Graph database.",
          "ko": "그래프 DB입니다."
        },
        "D": {
          "en": "Analytics warehouse, not low-latency key-value access.",
          "ko": "분석 웨어하우스이지 저지연 키-값 접근용이 아닙니다."
        }
      }
    },
    {
      "id": "real8-11",
      "number": 11,
      "domain": "resilient",
      "tags": [
        "Application Load Balancer",
        "DNS Round Robin",
        "Health-Based Routing"
      ],
      "question": {
        "en": "A company publishes the IP addresses of four web servers in a Route 53 record using simple routing. When a server fails, some users keep getting errors until DNS caches expire.\nWhich change improves availability the MOST?",
        "ko": "회사는 단순 라우팅으로 웹 서버 4대의 IP 주소를 Route 53 레코드에 게시합니다. 서버가 장애 나면 일부 사용자는 DNS 캐시가 만료될 때까지 계속 오류를 받습니다.\n가용성을 가장 크게 높이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use geolocation routing",
          "ko": "지리적 위치 라우팅을 쓴다"
        },
        {
          "k": "B",
          "en": "Put the servers behind an Application Load Balancer with health checks and point an alias record to it",
          "ko": "서버를 상태 확인이 있는 Application Load Balancer 뒤에 두고 별칭 레코드로 ALB를 가리킨다"
        },
        {
          "k": "C",
          "en": "Lower the TTL to 1 second",
          "ko": "TTL을 1초로 낮춘다"
        },
        {
          "k": "D",
          "en": "Add more IP addresses to the record",
          "ko": "레코드에 IP 주소를 더 추가한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "An **ALB** health-checks targets and stops routing to failed ones immediately, independent of client DNS caching.",
        "ko": "**ALB**는 대상을 상태 확인하고, 클라이언트 DNS 캐시와 관계없이 장애 대상으로의 라우팅을 즉시 멈춥니다."
      },
      "why_wrong": {
        "A": {
          "en": "Routes by location; no failure handling.",
          "ko": "위치로 라우팅할 뿐 장애 처리가 없습니다."
        },
        "C": {
          "en": "Many resolvers ignore very low TTLs, and it increases query costs.",
          "ko": "많은 리졸버가 너무 낮은 TTL을 무시하고 쿼리 비용도 늘어납니다."
        },
        "D": {
          "en": "Still no health checking.",
          "ko": "여전히 상태 확인이 없습니다."
        }
      }
    },
    {
      "id": "real8-12",
      "number": 12,
      "domain": "secure",
      "tags": [
        "Amazon CloudFront",
        "Signed URLs",
        "Premium Content"
      ],
      "question": {
        "en": "A training company sells individual course videos. Each purchased video must be downloadable through CloudFront only by the buyer, for 24 hours, and direct access to the S3 origin must be blocked.\nWhich solution meets these requirements?",
        "ko": "교육 회사는 강의 동영상을 개별 판매합니다. 구매한 동영상은 구매자만 CloudFront로 24시간 동안 내려받을 수 있어야 하고, S3 원본 직접 접근은 막아야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use AWS WAF rate-based rules",
          "ko": "AWS WAF 속도 기반 규칙을 쓴다"
        },
        {
          "k": "B",
          "en": "Make the bucket public and use long random file names",
          "ko": "버킷을 공개하고 긴 무작위 파일 이름을 쓴다"
        },
        {
          "k": "C",
          "en": "Use CloudFront geo restriction",
          "ko": "CloudFront 지리적 제한을 쓴다"
        },
        {
          "k": "D",
          "en": "Use CloudFront signed URLs with a 24-hour expiration generated by the application, with OAC restricting the bucket to CloudFront",
          "ko": "애플리케이션이 만든 24시간 만료 CloudFront 서명된 URL을 쓰고, OAC로 버킷을 CloudFront 전용으로 제한한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**CloudFront signed URLs** grant time-limited access to a specific file, and **origin access control** ensures the bucket can only be read through CloudFront.",
        "ko": "**CloudFront 서명된 URL**은 특정 파일에 시간 제한 접근을 주고, **원본 액세스 제어**는 버킷을 CloudFront를 통해서만 읽게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Limits request rates, not authorization.",
          "ko": "요청 속도만 제한할 뿐 권한 부여가 아닙니다."
        },
        "B": {
          "en": "Anyone with the link could download.",
          "ko": "링크만 있으면 누구나 내려받습니다."
        },
        "C": {
          "en": "Restricts by country, not by buyer.",
          "ko": "구매자가 아니라 국가로 제한합니다."
        }
      }
    },
    {
      "id": "real8-13",
      "number": 13,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Public and Private Subnets",
        "Application Load Balancer",
        "Attack Surface"
      ],
      "question": {
        "en": "A web application runs on EC2 instances in public subnets with public IPs, and security groups allow port 80 from 0.0.0.0/0. The company wants to reduce the attack surface while keeping the site publicly available.\nWhich actions should be taken? (Choose two.)",
        "ko": "웹 애플리케이션이 퍼블릭 IP를 가진 퍼블릭 서브넷의 EC2 인스턴스에서 실행되고, 보안 그룹은 0.0.0.0/0의 80번 포트를 허용합니다. 회사는 사이트를 계속 공개하면서 공격 표면을 줄이려 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Place an internet-facing Application Load Balancer in public subnets",
          "ko": "퍼블릭 서브넷에 인터넷용 Application Load Balancer를 둔다"
        },
        {
          "k": "B",
          "en": "Remove the security groups",
          "ko": "보안 그룹을 제거한다"
        },
        {
          "k": "C",
          "en": "Attach Elastic IPs to the instances",
          "ko": "인스턴스에 탄력적 IP를 붙인다"
        },
        {
          "k": "D",
          "en": "Move the instances to private subnets without public IPs and allow traffic only from the ALB security group",
          "ko": "인스턴스를 퍼블릭 IP 없는 프라이빗 서브넷으로 옮기고 ALB 보안 그룹에서 오는 트래픽만 허용한다"
        },
        {
          "k": "E",
          "en": "Open port 22 to troubleshoot faster",
          "ko": "더 빨리 문제를 해결하려고 22번 포트를 연다"
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "Only the **ALB** is exposed to the internet, and instances in **private subnets** accept traffic solely from the ALB's security group.",
        "ko": "인터넷에는 **ALB**만 노출하고, **프라이빗 서브넷**의 인스턴스는 ALB 보안 그룹에서 오는 트래픽만 받습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Every instance must have a security group; removing rules is not the goal.",
          "ko": "모든 인스턴스에는 보안 그룹이 있어야 하며, 규칙 제거가 목표가 아닙니다."
        },
        "C": {
          "en": "Keeps instances publicly addressable.",
          "ko": "인스턴스가 계속 공개 주소를 가집니다."
        },
        "E": {
          "en": "Increases the attack surface.",
          "ko": "공격 표면이 늘어납니다."
        }
      }
    },
    {
      "id": "real8-14",
      "number": 14,
      "domain": "cost",
      "tags": [
        "Amazon API Gateway",
        "Response Caching",
        "Backend Invocations"
      ],
      "question": {
        "en": "A public REST API in API Gateway returns exchange rates that change every 5 minutes. Each request invokes a Lambda function that queries DynamoDB, and the API receives 50 million requests per day, mostly for the same few currencies.\nWhich change reduces backend cost the MOST?",
        "ko": "API Gateway의 공개 REST API가 5분마다 바뀌는 환율을 반환합니다. 요청마다 DynamoDB를 조회하는 Lambda 함수가 호출되며, API는 하루 5천만 건을 받는데 대부분 같은 몇 개 통화에 대한 요청입니다.\n백엔드 비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase Lambda memory",
          "ko": "Lambda 메모리를 늘린다"
        },
        {
          "k": "B",
          "en": "Switch DynamoDB to provisioned capacity",
          "ko": "DynamoDB를 프로비저닝된 용량으로 바꾼다"
        },
        {
          "k": "C",
          "en": "Enable API Gateway stage caching with a TTL of up to 300 seconds, keyed by currency",
          "ko": "통화를 키로 TTL 최대 300초의 API Gateway 스테이지 캐싱을 켠다"
        },
        {
          "k": "D",
          "en": "Add DAX",
          "ko": "DAX를 추가한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "With **API caching**, repeated requests within the TTL are answered from the cache, eliminating most Lambda invocations and DynamoDB reads.",
        "ko": "**API 캐싱**을 쓰면 TTL 안의 반복 요청은 캐시에서 응답하므로, Lambda 호출과 DynamoDB 읽기 대부분이 사라집니다."
      },
      "why_wrong": {
        "A": {
          "en": "Raises Lambda cost.",
          "ko": "Lambda 비용이 늘어납니다."
        },
        "B": {
          "en": "Does not reduce invocations.",
          "ko": "호출 수가 줄지 않습니다."
        },
        "D": {
          "en": "Adds node cost and Lambda still runs for every request.",
          "ko": "노드 비용이 늘고 Lambda는 여전히 요청마다 실행됩니다."
        }
      }
    },
    {
      "id": "real8-15",
      "number": 15,
      "domain": "resilient",
      "tags": [
        "Amazon RDS Multi-AZ",
        "Self-Managed Database",
        "Operational Overhead"
      ],
      "question": {
        "en": "A company runs MySQL on a single EC2 instance with nightly backups scripted by an administrator. Management wants automatic failover to another AZ and automated backups while reducing administrative work.\nWhich solution meets these requirements?",
        "ko": "회사는 관리자가 스크립트로 야간 백업을 하는 EC2 인스턴스 하나에서 MySQL을 운영합니다. 경영진은 관리 작업을 줄이면서 다른 AZ로의 자동 장애 조치와 자동 백업을 원합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a larger EC2 instance",
          "ko": "더 큰 EC2 인스턴스를 쓴다"
        },
        {
          "k": "B",
          "en": "Take hourly EBS snapshots",
          "ko": "매시간 EBS 스냅샷을 만든다"
        },
        {
          "k": "C",
          "en": "Add a second EC2 instance with MySQL replication managed by the administrator",
          "ko": "관리자가 관리하는 MySQL 복제를 둔 두 번째 EC2 인스턴스를 추가한다"
        },
        {
          "k": "D",
          "en": "Migrate to Amazon RDS for MySQL with a Multi-AZ deployment and automated backups",
          "ko": "다중 AZ 배포와 자동 백업을 쓰는 Amazon RDS for MySQL로 마이그레이션한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**RDS Multi-AZ** provides a synchronous standby with **automatic failover**, plus managed **automated backups** and patching, removing most administrative work.",
        "ko": "**RDS 다중 AZ**는 **자동 장애 조치**되는 동기식 대기 인스턴스와 함께, 관리형 **자동 백업**과 패치를 제공해 관리 작업 대부분을 없앱니다."
      },
      "why_wrong": {
        "A": {
          "en": "Still a single point of failure.",
          "ko": "여전히 단일 장애 지점입니다."
        },
        "B": {
          "en": "Backups only; no failover.",
          "ko": "백업일 뿐 장애 조치가 없습니다."
        },
        "C": {
          "en": "More administration and no automatic failover.",
          "ko": "관리가 늘고 자동 장애 조치도 없습니다."
        }
      }
    },
    {
      "id": "real8-16",
      "number": 16,
      "domain": "cost",
      "tags": [
        "Amazon DynamoDB",
        "Eventually Consistent Reads",
        "Read Capacity"
      ],
      "question": {
        "en": "A read-heavy DynamoDB table uses strongly consistent reads for a product listing page, although listings can be a second or two out of date. Read capacity is the largest cost.\nWhich change reduces read cost by about half?",
        "ko": "읽기 위주 DynamoDB 테이블이 상품 목록 페이지에 강력한 일관성 읽기를 씁니다. 목록은 1~2초 늦어도 괜찮습니다. 읽기 용량이 비용의 가장 큰 부분입니다.\n읽기 비용을 약 절반으로 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a GSI",
          "ko": "GSI를 추가한다"
        },
        {
          "k": "B",
          "en": "Enable DynamoDB Streams",
          "ko": "DynamoDB Streams를 켠다"
        },
        {
          "k": "C",
          "en": "Use eventually consistent reads",
          "ko": "최종적 일관성 읽기를 쓴다"
        },
        {
          "k": "D",
          "en": "Use transactional reads",
          "ko": "트랜잭션 읽기를 쓴다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **eventually consistent read** consumes **half** the read capacity of a strongly consistent read of the same size.",
        "ko": "**최종적 일관성 읽기**는 같은 크기의 강력한 일관성 읽기보다 읽기 용량을 **절반**만 씁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds storage and write cost.",
          "ko": "스토리지와 쓰기 비용이 늘어납니다."
        },
        "B": {
          "en": "Adds cost; unrelated.",
          "ko": "비용만 늘고 무관합니다."
        },
        "D": {
          "en": "Cost twice as much as strongly consistent reads.",
          "ko": "강력한 일관성 읽기의 두 배 비용입니다."
        }
      }
    },
    {
      "id": "real8-17",
      "number": 17,
      "domain": "resilient",
      "tags": [
        "Amazon DynamoDB",
        "Auto Scaling",
        "Predictable Ramps"
      ],
      "question": {
        "en": "A DynamoDB table in provisioned mode is sized for nighttime traffic. Every morning, traffic ramps up gradually over an hour to 5 times the night level, and requests are throttled because capacity is fixed.\nWhich solution resolves throttling cost-effectively?",
        "ko": "프로비저닝 모드 DynamoDB 테이블이 야간 트래픽에 맞춰져 있습니다. 매일 아침 트래픽이 1시간에 걸쳐 서서히 야간의 5배로 오르고, 용량이 고정되어 있어 요청이 스로틀링됩니다.\n비용 효율적으로 스로틀링을 해결하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Provision capacity for peak 24/7",
          "ko": "피크에 맞춰 24시간 용량을 프로비저닝한다"
        },
        {
          "k": "B",
          "en": "Enable DynamoDB auto scaling with target utilization on read and write capacity",
          "ko": "읽기·쓰기 용량에 목표 사용률을 둔 DynamoDB Auto Scaling을 켠다"
        },
        {
          "k": "C",
          "en": "Use strongly consistent reads",
          "ko": "강력한 일관성 읽기를 쓴다"
        },
        {
          "k": "D",
          "en": "Add a global table replica",
          "ko": "글로벌 테이블 복제본을 추가한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**DynamoDB auto scaling** adjusts provisioned capacity in response to gradual changes in traffic, avoiding throttling while not paying for peak capacity all day.",
        "ko": "**DynamoDB Auto Scaling**은 트래픽이 서서히 변할 때 프로비저닝된 용량을 조정해, 하루 종일 피크 용량에 비용을 내지 않으면서 스로틀링을 피합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Pays for peak capacity all night.",
          "ko": "밤새 피크 용량에 비용을 냅니다."
        },
        "C": {
          "en": "Consumes more capacity.",
          "ko": "용량을 더 씁니다."
        },
        "D": {
          "en": "Adds a Region; does not raise capacity in the primary table.",
          "ko": "리전만 늘 뿐 기본 테이블 용량은 그대로입니다."
        }
      }
    },
    {
      "id": "real8-18",
      "number": 18,
      "domain": "performance",
      "tags": [
        "Amazon ElastiCache",
        "Read Replicas",
        "Read Scaling"
      ],
      "question": {
        "en": "An ElastiCache (Redis OSS) cluster with cluster mode disabled serves a read-heavy product catalog. The primary node's CPU is saturated by reads, while memory usage is only 30%.\nWhich change scales read throughput with the LEAST effort?",
        "ko": "클러스터 모드가 꺼진 ElastiCache(Redis OSS) 클러스터가 읽기 위주 상품 카탈로그를 제공합니다. 기본 노드 CPU가 읽기로 포화되었고, 메모리 사용률은 30%뿐입니다.\n가장 적은 노력으로 읽기 처리량을 늘리는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add read replicas and direct reads to the reader endpoint",
          "ko": "읽기 전용 복제본을 추가하고 읽기를 리더 엔드포인트로 보낸다"
        },
        {
          "k": "B",
          "en": "Move the cache to DynamoDB",
          "ko": "캐시를 DynamoDB로 옮긴다"
        },
        {
          "k": "C",
          "en": "Enable cluster mode and reshard",
          "ko": "클러스터 모드를 켜고 리샤딩한다"
        },
        {
          "k": "D",
          "en": "Increase the TTL of all keys",
          "ko": "모든 키의 TTL을 늘린다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Up to five **read replicas** can serve reads, and the **reader endpoint** spreads read connections across them. Sharding is unnecessary when memory is not the constraint.",
        "ko": "**읽기 전용 복제본**을 최대 5개까지 두어 읽기를 처리하고, **리더 엔드포인트**가 읽기 연결을 복제본들에 분산합니다. 메모리가 제약이 아니면 샤딩은 필요 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "A redesign with higher latency.",
          "ko": "지연이 더 큰 재설계입니다."
        },
        "C": {
          "en": "More effort than needed for a read-only bottleneck.",
          "ko": "읽기 병목에 비해 필요 이상으로 손이 많이 갑니다."
        },
        "D": {
          "en": "Does not reduce read load on the primary.",
          "ko": "기본 노드의 읽기 부하가 줄지 않습니다."
        }
      }
    },
    {
      "id": "real8-19",
      "number": 19,
      "domain": "secure",
      "tags": [
        "Amazon Redshift",
        "Enhanced VPC Routing",
        "Data Exfiltration"
      ],
      "question": {
        "en": "Security requires that all COPY and UNLOAD traffic between an Amazon Redshift cluster and S3 stay inside the VPC so that it can be controlled with VPC endpoints, endpoint policies and flow logs.\nWhich feature should be enabled?",
        "ko": "보안 요구 사항상 Amazon Redshift 클러스터와 S3 사이의 모든 COPY·UNLOAD 트래픽은 VPC 안에 머물러, VPC 엔드포인트, 엔드포인트 정책, 흐름 로그로 통제할 수 있어야 합니다.\n어떤 기능을 켜야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Automated snapshots",
          "ko": "자동 스냅샷"
        },
        {
          "k": "B",
          "en": "Redshift enhanced VPC routing",
          "ko": "Redshift 향상된 VPC 라우팅"
        },
        {
          "k": "C",
          "en": "Redshift Spectrum",
          "ko": "Redshift Spectrum"
        },
        {
          "k": "D",
          "en": "Concurrency scaling",
          "ko": "동시성 확장"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Enhanced VPC routing** forces Redshift COPY/UNLOAD traffic through the VPC, so it can use S3 gateway endpoints with policies and be captured by VPC flow logs.",
        "ko": "**향상된 VPC 라우팅**은 Redshift COPY/UNLOAD 트래픽을 VPC로 강제해, 정책이 있는 S3 게이트웨이 엔드포인트를 쓰고 VPC 흐름 로그로 기록되게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Backups; unrelated.",
          "ko": "백업이라 무관합니다."
        },
        "C": {
          "en": "Queries S3 data; does not change routing.",
          "ko": "S3 데이터를 쿼리할 뿐 라우팅을 바꾸지 않습니다."
        },
        "D": {
          "en": "Performance feature.",
          "ko": "성능 기능입니다."
        }
      }
    },
    {
      "id": "real8-20",
      "number": 20,
      "domain": "performance",
      "tags": [
        "Amazon SageMaker",
        "Endpoint Auto Scaling",
        "Variable Inference Load"
      ],
      "question": {
        "en": "A SageMaker real-time inference endpoint runs on 2 instances. During business hours, latency rises sharply as requests increase, and at night the instances are mostly idle.\nWhich solution keeps latency low while matching capacity to demand?",
        "ko": "SageMaker 실시간 추론 엔드포인트가 인스턴스 2대에서 실행됩니다. 업무 시간에는 요청이 늘며 지연이 크게 오르고, 밤에는 인스턴스가 대부분 놉니다.\n지연을 낮게 유지하면서 용량을 수요에 맞추는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use one larger instance",
          "ko": "더 큰 인스턴스 하나를 쓴다"
        },
        {
          "k": "B",
          "en": "Configure auto scaling for the endpoint variant with target tracking on InvocationsPerInstance",
          "ko": "InvocationsPerInstance에 대한 목표 추적으로 엔드포인트 변형에 자동 확장을 구성한다"
        },
        {
          "k": "C",
          "en": "Switch to batch transform",
          "ko": "배치 변환으로 바꾼다"
        },
        {
          "k": "D",
          "en": "Retrain the model nightly",
          "ko": "매일 밤 모델을 다시 학습시킨다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "SageMaker endpoints integrate with **Application Auto Scaling**; target tracking on **InvocationsPerInstance** adds instances as load rises and removes them when idle.",
        "ko": "SageMaker 엔드포인트는 **Application Auto Scaling**과 통합되며, **InvocationsPerInstance** 목표 추적은 부하가 오르면 인스턴스를 늘리고 유휴 시 줄입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Fixed capacity; same problem.",
          "ko": "고정 용량이라 같은 문제가 있습니다."
        },
        "C": {
          "en": "Offline processing, not real-time inference.",
          "ko": "오프라인 처리이지 실시간 추론이 아닙니다."
        },
        "D": {
          "en": "Unrelated to capacity.",
          "ko": "용량과 무관합니다."
        }
      }
    },
    {
      "id": "real8-21",
      "number": 21,
      "domain": "cost",
      "tags": [
        "S3 Lifecycle",
        "Storage Class Transitions",
        "Expiration"
      ],
      "question": {
        "en": "Application logs are written to S3. They are analyzed frequently for 30 days, read a few times during the next 60 days, must be kept for one year for audits (retrieval within 12 hours is fine), and then deleted.\nWhich lifecycle configuration is MOST cost-effective?",
        "ko": "애플리케이션 로그가 S3에 쓰입니다. 30일 동안 자주 분석되고, 다음 60일 동안 몇 번 읽히며, 감사를 위해 1년간 보관해야 하고(12시간 안 검색이면 충분), 그 뒤 삭제합니다.\n가장 비용 효율적인 수명 주기 구성은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Standard → Standard-IA after 30 days → Glacier Deep Archive after 90 days → expire after 365 days",
          "ko": "S3 Standard → 30일 후 Standard-IA → 90일 후 Glacier Deep Archive → 365일 후 만료"
        },
        {
          "k": "B",
          "en": "S3 One Zone-IA for one year",
          "ko": "1년 동안 S3 One Zone-IA"
        },
        {
          "k": "C",
          "en": "Glacier Deep Archive from day 1",
          "ko": "첫날부터 Glacier Deep Archive"
        },
        {
          "k": "D",
          "en": "Keep everything in S3 Standard for one year, then delete",
          "ko": "1년 동안 모두 S3 Standard에 두고 삭제한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Match each phase: **Standard** for frequent access, **Standard-IA** for occasional reads, **Deep Archive** for retained-but-unused data (12-hour retrieval), and an **expiration** action to delete after a year.",
        "ko": "단계마다 맞춥니다. 자주 접근할 땐 **Standard**, 가끔 읽을 땐 **Standard-IA**, 보관만 할 땐 **Deep Archive**(12시간 검색), 1년 뒤에는 **만료** 작업으로 삭제합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Not the cheapest for archived data and less resilient.",
          "ko": "보관 데이터에는 가장 싸지 않고 복원력도 낮습니다."
        },
        "C": {
          "en": "Frequent analysis in the first 30 days would be impractical and expensive.",
          "ko": "처음 30일의 잦은 분석이 비현실적이고 비쌉니다."
        },
        "D": {
          "en": "Pays Standard prices for data that is rarely used.",
          "ko": "거의 쓰지 않는 데이터에 Standard 요금을 냅니다."
        }
      }
    },
    {
      "id": "real8-22",
      "number": 22,
      "domain": "resilient",
      "tags": [
        "Amazon EventBridge",
        "Event-Driven Architecture",
        "Loose Coupling"
      ],
      "question": {
        "en": "An order service calls the billing, shipping, analytics and email services synchronously. When any downstream service is slow or down, order placement fails. New consumers are added often.\nWhich design reduces coupling the MOST?",
        "ko": "주문 서비스가 결제, 배송, 분석, 이메일 서비스를 동기식으로 호출합니다. 하위 서비스 하나라도 느리거나 다운되면 주문이 실패합니다. 새 소비자도 자주 추가됩니다.\n결합도를 가장 크게 줄이는 설계는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Combine all services into one application",
          "ko": "모든 서비스를 애플리케이션 하나로 합친다"
        },
        {
          "k": "B",
          "en": "Use larger instances for downstream services",
          "ko": "하위 서비스에 더 큰 인스턴스를 쓴다"
        },
        {
          "k": "C",
          "en": "Add retries to every synchronous call",
          "ko": "모든 동기 호출에 재시도를 추가한다"
        },
        {
          "k": "D",
          "en": "Have the order service publish an OrderPlaced event to an Amazon EventBridge event bus, with rules routing it to each consumer",
          "ko": "주문 서비스가 OrderPlaced 이벤트를 Amazon EventBridge 이벤트 버스에 게시하고, 규칙이 각 소비자로 보낸다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Publishing events to **EventBridge** decouples the producer from consumers: the order succeeds once the event is accepted, and each consumer is a separate rule target that can fail or be added independently.",
        "ko": "**EventBridge**에 이벤트를 게시하면 생산자와 소비자가 분리됩니다. 이벤트가 접수되면 주문은 성공하고, 소비자는 각자 독립적으로 실패하거나 추가될 수 있는 규칙 대상입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Increases coupling.",
          "ko": "결합도가 커집니다."
        },
        "B": {
          "en": "Does not remove the synchronous dependency.",
          "ko": "동기 의존성은 그대로입니다."
        },
        "C": {
          "en": "Still fails when a service is down, and adds latency.",
          "ko": "서비스가 다운되면 여전히 실패하고 지연이 늘어납니다."
        }
      }
    },
    {
      "id": "real8-23",
      "number": 23,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Customer Managed Key",
        "Cross-Account Sharing"
      ],
      "question": {
        "en": "A team encrypted RDS snapshots with the default AWS managed key (aws/rds) and now needs to share them with a DR account. The share fails.\nWhat must be done?",
        "ko": "팀이 기본 AWS 관리형 키(aws/rds)로 RDS 스냅샷을 암호화했는데, 이제 DR 계정과 공유해야 합니다. 공유가 실패합니다.\n무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Copy the snapshot re-encrypting it with a customer managed key, grant the DR account access to that key, and share the copy",
          "ko": "스냅샷을 고객 관리형 키로 다시 암호화해 복사하고, DR 계정에 그 키 접근을 허용한 뒤 사본을 공유한다"
        },
        {
          "k": "B",
          "en": "Make the snapshot public",
          "ko": "스냅샷을 공개한다"
        },
        {
          "k": "C",
          "en": "Export the snapshot to S3 unencrypted",
          "ko": "스냅샷을 암호화 없이 S3로 내보낸다"
        },
        {
          "k": "D",
          "en": "Edit the key policy of aws/rds to allow the DR account",
          "ko": "aws/rds의 키 정책을 편집해 DR 계정을 허용한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**AWS managed keys** cannot have their key policies changed, so resources encrypted with them cannot be shared across accounts. Re-encrypt with a **customer managed key** and grant access.",
        "ko": "**AWS 관리형 키**는 키 정책을 바꿀 수 없어 그 키로 암호화한 리소스는 계정 간 공유가 안 됩니다. **고객 관리형 키**로 다시 암호화하고 접근 권한을 줘야 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Encrypted snapshots cannot be public, and it is insecure.",
          "ko": "암호화된 스냅샷은 공개할 수 없고 안전하지도 않습니다."
        },
        "C": {
          "en": "Removes protection.",
          "ko": "보호를 없앱니다."
        },
        "D": {
          "en": "AWS managed key policies cannot be edited.",
          "ko": "AWS 관리형 키 정책은 편집할 수 없습니다."
        }
      }
    },
    {
      "id": "real8-24",
      "number": 24,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon DynamoDB",
        "Export to S3",
        "Amazon Athena"
      ],
      "question": {
        "en": "Analysts want to run complex ad hoc SQL queries over a 5 TB DynamoDB table every day. Running scans against the table consumed so much capacity that production requests were throttled.\nWhich actions will support the analytics without affecting production? (Choose two.)",
        "ko": "분석가는 매일 5TB DynamoDB 테이블에 복잡한 임의 SQL 쿼리를 실행하려 합니다. 테이블을 스캔하자 용량을 너무 많이 써서 운영 요청이 스로틀링되었습니다.\n운영에 영향을 주지 않고 분석을 지원하는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a GSI for every analyst query",
          "ko": "분석 쿼리마다 GSI를 추가한다"
        },
        {
          "k": "B",
          "en": "Use strongly consistent reads for analytics",
          "ko": "분석에 강력한 일관성 읽기를 쓴다"
        },
        {
          "k": "C",
          "en": "Run parallel scans during business hours",
          "ko": "업무 시간에 병렬 스캔을 실행한다"
        },
        {
          "k": "D",
          "en": "Use DynamoDB export to S3 (based on point-in-time recovery), which does not consume table read capacity",
          "ko": "테이블 읽기 용량을 쓰지 않는 (특정 시점 복구 기반) DynamoDB S3 내보내기를 쓴다"
        },
        {
          "k": "E",
          "en": "Query the exported data in S3 with Amazon Athena",
          "ko": "S3로 내보낸 데이터를 Amazon Athena로 쿼리한다"
        }
      ],
      "answer": [
        "D",
        "E"
      ],
      "explanation": {
        "en": "**Export to S3** reads from continuous backups, so it uses **no table capacity**, and **Athena** runs SQL directly over the exported files.",
        "ko": "**S3 내보내기**는 연속 백업에서 읽으므로 **테이블 용량을 쓰지 않고**, **Athena**가 내보낸 파일에 SQL을 바로 실행합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Expensive and cannot support arbitrary SQL.",
          "ko": "비싸고 임의 SQL을 지원하지 못합니다."
        },
        "B": {
          "en": "Consumes double the read capacity.",
          "ko": "읽기 용량을 두 배로 씁니다."
        },
        "C": {
          "en": "Consumes even more capacity at once.",
          "ko": "한꺼번에 더 많은 용량을 씁니다."
        }
      }
    },
    {
      "id": "real8-25",
      "number": 25,
      "domain": "secure",
      "tags": [
        "Amazon Kinesis Data Streams",
        "Server-Side Encryption",
        "Data at Rest"
      ],
      "question": {
        "en": "A healthcare company streams patient monitoring data through Kinesis Data Streams. Compliance requires that data at rest in the stream be encrypted with a key the company controls and can audit.\nWhich solution meets this requirement with the LEAST effort?",
        "ko": "의료 회사가 Kinesis Data Streams로 환자 모니터링 데이터를 스트리밍합니다. 규정상 스트림의 저장 데이터는 회사가 통제하고 감사할 수 있는 키로 암호화되어야 합니다.\n가장 적은 노력으로 이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable server-side encryption on the stream with a customer managed KMS key",
          "ko": "고객 관리형 KMS 키로 스트림에 서버 측 암호화를 켠다"
        },
        {
          "k": "B",
          "en": "Use TLS only",
          "ko": "TLS만 쓴다"
        },
        {
          "k": "C",
          "en": "Store the data in S3 instead",
          "ko": "대신 S3에 데이터를 저장한다"
        },
        {
          "k": "D",
          "en": "Encrypt each record in the producer application with custom code",
          "ko": "생산자 애플리케이션에서 사용자 지정 코드로 레코드마다 암호화한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Kinesis **server-side encryption** encrypts records with a KMS key as they enter the stream; a **customer managed key** provides control and CloudTrail auditing of key use.",
        "ko": "Kinesis **서버 측 암호화**는 레코드가 스트림에 들어올 때 KMS 키로 암호화하며, **고객 관리형 키**를 쓰면 키 사용을 통제하고 CloudTrail로 감사할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Protects data in transit only.",
          "ko": "전송 중 데이터만 보호합니다."
        },
        "C": {
          "en": "Changes the architecture.",
          "ko": "아키텍처가 바뀝니다."
        },
        "D": {
          "en": "More effort and key management.",
          "ko": "노력과 키 관리가 더 듭니다."
        }
      }
    },
    {
      "id": "real8-26",
      "number": 26,
      "domain": "resilient",
      "tags": [
        "Amazon RDS Proxy",
        "Failover",
        "Connection Management"
      ],
      "question": {
        "en": "An application on EC2 with hundreds of connections to an RDS for MySQL Multi-AZ database experiences several minutes of errors during each failover, because clients cache DNS and reconnect slowly.\nWhich solution reduces the impact of failovers with the LEAST application change?",
        "ko": "RDS for MySQL 다중 AZ DB에 수백 개 연결을 맺은 EC2 애플리케이션이 장애 조치 때마다 몇 분씩 오류를 겪습니다. 클라이언트가 DNS를 캐시하고 느리게 재연결하기 때문입니다.\n애플리케이션 변경을 가장 적게 하면서 장애 조치의 영향을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Connect through Amazon RDS Proxy",
          "ko": "Amazon RDS Proxy를 통해 연결한다"
        },
        {
          "k": "B",
          "en": "Use the standby instance's IP address directly",
          "ko": "대기 인스턴스 IP 주소를 직접 쓴다"
        },
        {
          "k": "C",
          "en": "Disable Multi-AZ",
          "ko": "다중 AZ를 끈다"
        },
        {
          "k": "D",
          "en": "Increase the instance size",
          "ko": "인스턴스 크기를 늘린다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**RDS Proxy** keeps client connections open and routes them to the new primary during failover, bypassing DNS propagation delays and reducing failover times significantly.",
        "ko": "**RDS Proxy**는 클라이언트 연결을 유지한 채 장애 조치 때 새 기본 인스턴스로 보내므로, DNS 전파 지연을 피하고 장애 조치 시간을 크게 줄입니다."
      },
      "why_wrong": {
        "B": {
          "en": "The standby IP changes and is not accessible.",
          "ko": "대기 인스턴스 IP는 바뀌며 접근할 수 없습니다."
        },
        "C": {
          "en": "Removes high availability.",
          "ko": "고가용성이 사라집니다."
        },
        "D": {
          "en": "Does not change failover behavior.",
          "ko": "장애 조치 동작은 그대로입니다."
        }
      }
    },
    {
      "id": "real8-27",
      "number": 27,
      "domain": "cost",
      "tags": [
        "EC2 Auto Scaling",
        "Dynamic Scaling",
        "Overprovisioning"
      ],
      "question": {
        "en": "A web application runs on a fixed fleet of 40 instances sized for the daily peak. At night, traffic falls to 10% of peak, and CPU on all instances drops below 5%.\nWhich change reduces cost the MOST without hurting performance?",
        "ko": "웹 애플리케이션이 일일 피크에 맞춘 고정 인스턴스 40대에서 실행됩니다. 밤에는 트래픽이 피크의 10%로 떨어지고 모든 인스턴스 CPU가 5% 아래로 내려갑니다.\n성능을 해치지 않고 비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use larger instances",
          "ko": "더 큰 인스턴스를 쓴다"
        },
        {
          "k": "B",
          "en": "Use Dedicated Instances",
          "ko": "전용 인스턴스를 쓴다"
        },
        {
          "k": "C",
          "en": "Use an Auto Scaling group with a target tracking policy so the fleet scales in at night and out during the day",
          "ko": "목표 추적 정책을 둔 Auto Scaling 그룹을 써서 밤에는 축소하고 낮에는 확장한다"
        },
        {
          "k": "D",
          "en": "Buy Reserved Instances for 40 instances",
          "ko": "40대분 예약 인스턴스를 구매한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Dynamic scaling** matches capacity to demand, so you stop paying for instances that are idle at night.",
        "ko": "**동적 조정**은 용량을 수요에 맞춰, 밤에 노는 인스턴스에 비용을 내지 않게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        },
        "B": {
          "en": "More expensive.",
          "ko": "더 비쌉니다."
        },
        "D": {
          "en": "Commits to paying for idle capacity.",
          "ko": "노는 용량에 비용을 내기로 약정합니다."
        }
      }
    },
    {
      "id": "real8-28",
      "number": 28,
      "domain": "secure",
      "tags": [
        "Amazon SNS",
        "KMS Key Policy",
        "CloudWatch Alarms"
      ],
      "question": {
        "en": "After the team enabled SSE on an SNS topic with a customer managed KMS key, CloudWatch alarms no longer deliver notifications to the topic, even though the topic policy allows CloudWatch to publish.\nWhat is the MOST likely fix?",
        "ko": "팀이 고객 관리형 KMS 키로 SNS 주제에 SSE를 켠 뒤, 주제 정책이 CloudWatch 게시를 허용하는데도 CloudWatch 경보가 주제로 알림을 보내지 못합니다.\n가장 가능성 높은 해결책은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use the AWS managed key aws/sns",
          "ko": "AWS 관리형 키 aws/sns를 쓴다"
        },
        {
          "k": "B",
          "en": "Add a statement to the KMS key policy allowing cloudwatch.amazonaws.com to use kms:GenerateDataKey* and kms:Decrypt",
          "ko": "KMS 키 정책에 cloudwatch.amazonaws.com이 kms:GenerateDataKey*와 kms:Decrypt를 쓰도록 허용하는 문을 추가한다"
        },
        {
          "k": "C",
          "en": "Recreate the alarms",
          "ko": "경보를 다시 만든다"
        },
        {
          "k": "D",
          "en": "Disable the topic policy",
          "ko": "주제 정책을 끈다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Services publishing to an encrypted topic need permission to **use the KMS key**. The key policy must allow the publishing service principal; the AWS managed key's policy cannot be changed for this.",
        "ko": "암호화된 주제에 게시하는 서비스는 **KMS 키를 쓸 권한**이 필요합니다. 키 정책이 게시 서비스 보안 주체를 허용해야 하며, AWS 관리형 키 정책은 이를 위해 바꿀 수 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Its policy cannot grant access to CloudWatch.",
          "ko": "그 키의 정책으로는 CloudWatch에 접근을 줄 수 없습니다."
        },
        "C": {
          "en": "Permissions are still missing.",
          "ko": "권한이 여전히 없습니다."
        },
        "D": {
          "en": "Would break authorization without fixing KMS.",
          "ko": "KMS는 그대로인 채 권한 부여만 깨집니다."
        }
      }
    },
    {
      "id": "real8-29",
      "number": 29,
      "domain": "performance",
      "tags": [
        "Golden AMI",
        "Scale-Out Speed",
        "EC2 Auto Scaling"
      ],
      "question": {
        "en": "New instances in an Auto Scaling group run a user data script that installs packages and dependencies for 15 minutes before the application starts. Scale-out is too slow for traffic spikes.\nWhich change reduces launch time the MOST?",
        "ko": "Auto Scaling 그룹의 새 인스턴스는 애플리케이션이 시작되기 전 15분 동안 패키지와 의존성을 설치하는 사용자 데이터 스크립트를 실행합니다. 트래픽 급증에 비해 확장이 너무 느립니다.\n시작 시간을 가장 크게 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a lower scaling cooldown",
          "ko": "조정 휴지 기간을 줄인다"
        },
        {
          "k": "B",
          "en": "Use a larger instance type",
          "ko": "더 큰 인스턴스 유형을 쓴다"
        },
        {
          "k": "C",
          "en": "Bake the packages and dependencies into a custom (golden) AMI used by the launch template",
          "ko": "패키지와 의존성을 시작 템플릿이 쓰는 사용자 지정(골든) AMI에 미리 넣어 둔다"
        },
        {
          "k": "D",
          "en": "Increase the health check grace period",
          "ko": "상태 확인 유예 기간을 늘린다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **golden AMI** with software pre-installed removes the installation work from boot, so instances become ready in a fraction of the time.",
        "ko": "소프트웨어를 미리 설치한 **골든 AMI**를 쓰면 부팅 중 설치 작업이 사라져 인스턴스가 훨씬 빨리 준비됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Each instance is still slow to become ready.",
          "ko": "인스턴스마다 준비가 여전히 느립니다."
        },
        "B": {
          "en": "Installation still takes most of the time.",
          "ko": "설치가 여전히 대부분의 시간을 차지합니다."
        },
        "D": {
          "en": "Does not speed up the instance.",
          "ko": "인스턴스가 빨라지지 않습니다."
        }
      }
    },
    {
      "id": "real8-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "Instance Store",
        "Ephemeral Storage",
        "Data Durability"
      ],
      "question": {
        "en": "An application writes uploaded customer files to an instance store volume for speed. After the instance was stopped for maintenance and started again, all the files were gone.\nWhat should be changed to keep the files durably?",
        "ko": "애플리케이션이 속도를 위해 업로드된 고객 파일을 인스턴스 스토어 볼륨에 씁니다. 유지 관리로 인스턴스를 중지했다가 다시 시작하자 파일이 모두 사라졌습니다.\n파일을 내구성 있게 유지하려면 무엇을 바꿔야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the files on EBS or, better, in Amazon S3; use instance store only for temporary data such as caches",
          "ko": "파일을 EBS나, 더 좋게는 Amazon S3에 저장하고, 인스턴스 스토어는 캐시 같은 임시 데이터에만 쓴다"
        },
        {
          "k": "B",
          "en": "Take snapshots of the instance store",
          "ko": "인스턴스 스토어 스냅샷을 만든다"
        },
        {
          "k": "C",
          "en": "Reboot instead of stopping in the future",
          "ko": "앞으로는 중지 대신 재부팅한다"
        },
        {
          "k": "D",
          "en": "Use a larger instance store",
          "ko": "더 큰 인스턴스 스토어를 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Instance store data is **lost when the instance stops, terminates or the host fails**. Durable data belongs on **EBS** or in **S3**.",
        "ko": "인스턴스 스토어 데이터는 **인스턴스가 중지·종료되거나 호스트가 장애 나면 사라집니다**. 내구성이 필요한 데이터는 **EBS**나 **S3**에 둬야 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Instance store volumes cannot be snapshotted.",
          "ko": "인스턴스 스토어 볼륨은 스냅샷을 만들 수 없습니다."
        },
        "C": {
          "en": "Data still disappears on host failure or termination.",
          "ko": "호스트 장애나 종료 때는 여전히 사라집니다."
        },
        "D": {
          "en": "Still ephemeral.",
          "ko": "여전히 임시 스토리지입니다."
        }
      }
    },
    {
      "id": "real8-31",
      "number": 31,
      "domain": "secure",
      "tags": [
        "AWS Organizations",
        "SCP",
        "S3 Block Public Access"
      ],
      "question": {
        "en": "The security team enabled S3 Block Public Access at the account level in every member account. It must be impossible for anyone in those accounts, including administrators, to turn it off.\nWhich solution meets this requirement?",
        "ko": "보안팀이 모든 멤버 계정에서 계정 수준 S3 퍼블릭 액세스 차단을 켰습니다. 관리자를 포함해 그 계정의 누구도 이를 끌 수 없어야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "An SCP that denies s3:PutAccountPublicAccessBlock for all principals in the member accounts",
          "ko": "멤버 계정의 모든 보안 주체에 s3:PutAccountPublicAccessBlock을 거부하는 SCP"
        },
        {
          "k": "B",
          "en": "Amazon Macie",
          "ko": "Amazon Macie"
        },
        {
          "k": "C",
          "en": "An IAM policy in each account",
          "ko": "계정마다 IAM 정책"
        },
        {
          "k": "D",
          "en": "An AWS Config rule",
          "ko": "AWS Config 규칙"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "An **SCP** applies to everyone in member accounts, including administrators and the root user, so denying the action that changes Block Public Access settings locks them in place.",
        "ko": "**SCP**는 관리자와 루트 사용자를 포함해 멤버 계정의 모두에게 적용되므로, 퍼블릭 액세스 차단 설정을 바꾸는 작업을 거부하면 설정이 고정됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Discovers sensitive data.",
          "ko": "민감 데이터를 찾습니다."
        },
        "C": {
          "en": "Administrators can modify IAM policies.",
          "ko": "관리자가 IAM 정책을 바꿀 수 있습니다."
        },
        "D": {
          "en": "Detects changes after they happen.",
          "ko": "변경이 일어난 뒤 감지할 뿐입니다."
        }
      }
    },
    {
      "id": "real8-32",
      "number": 32,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon CloudFront",
        "Cache Key",
        "Cache Hit Ratio"
      ],
      "question": {
        "en": "A CloudFront distribution for product pages has a cache hit ratio of 15%. Analysis shows the cache key includes all cookies, all headers and all query strings, although pages vary only by the lang query string.\nWhich actions will improve the cache hit ratio? (Choose two.)",
        "ko": "상품 페이지용 CloudFront 배포의 캐시 적중률이 15%입니다. 분석 결과 페이지는 lang 쿼리 문자열로만 달라지는데, 캐시 키에 모든 쿠키, 헤더, 쿼리 문자열이 들어가 있습니다.\n캐시 적중률을 높이는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a cache policy that includes only the lang query string in the cache key and excludes cookies and unnecessary headers",
          "ko": "캐시 키에 lang 쿼리 문자열만 넣고 쿠키와 불필요한 헤더는 빼는 캐시 정책을 만든다"
        },
        {
          "k": "B",
          "en": "Add more origins",
          "ko": "원본을 더 추가한다"
        },
        {
          "k": "C",
          "en": "Use an origin request policy to forward any values the origin still needs without adding them to the cache key",
          "ko": "원본에 여전히 필요한 값은 캐시 키에 넣지 않고 원본 요청 정책으로 전달한다"
        },
        {
          "k": "D",
          "en": "Set the default TTL to 0",
          "ko": "기본 TTL을 0으로 설정한다"
        },
        {
          "k": "E",
          "en": "Disable compression",
          "ko": "압축을 끈다"
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "Every value in the **cache key** splits the cache. A **cache policy** limited to `lang` maximizes reuse, and an **origin request policy** still passes required values to the origin.",
        "ko": "**캐시 키**에 들어간 값마다 캐시가 쪼개집니다. `lang`만 넣은 **캐시 정책**으로 재사용을 최대화하고, **원본 요청 정책**으로 필요한 값은 여전히 원본에 넘깁니다."
      },
      "why_wrong": {
        "B": {
          "en": "Does not affect hit ratio.",
          "ko": "적중률과 무관합니다."
        },
        "D": {
          "en": "Disables caching.",
          "ko": "캐싱이 꺼집니다."
        },
        "E": {
          "en": "Unrelated to the cache key.",
          "ko": "캐시 키와 무관합니다."
        }
      }
    },
    {
      "id": "real8-33",
      "number": 33,
      "domain": "resilient",
      "tags": [
        "Amazon SQS",
        "Load Leveling",
        "Flash Sales"
      ],
      "question": {
        "en": "During flash sales, an online store's web tier receives 20 times its normal order volume. The order database can process only a steady rate of writes, so orders time out and are lost during spikes. Orders may be processed a few minutes late.\nWhich solution prevents order loss?",
        "ko": "반짝 세일 때 온라인 상점 웹 계층에 평소의 20배 주문이 들어옵니다. 주문 DB는 일정한 속도의 쓰기만 처리할 수 있어, 급증 때 주문이 시간 초과로 유실됩니다. 주문은 몇 분 늦게 처리되어도 됩니다.\n주문 유실을 막는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the database timeout",
          "ko": "DB 제한 시간을 늘린다"
        },
        {
          "k": "B",
          "en": "Scale the web tier faster",
          "ko": "웹 계층을 더 빨리 확장한다"
        },
        {
          "k": "C",
          "en": "Write orders to an Amazon SQS queue and have workers process them at a rate the database can sustain",
          "ko": "주문을 Amazon SQS 대기열에 쓰고, 워커가 DB가 감당할 수 있는 속도로 처리하게 한다"
        },
        {
          "k": "D",
          "en": "Cache orders in ElastiCache",
          "ko": "주문을 ElastiCache에 캐시한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **SQS queue** absorbs bursts durably (**load leveling**), and consumers drain it at a steady pace, so no orders are lost even when the database is the bottleneck.",
        "ko": "**SQS 대기열**은 급증을 내구성 있게 흡수하고(**부하 평준화**) 소비자가 일정한 속도로 비우므로, DB가 병목이어도 주문이 유실되지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Requests still pile up and fail.",
          "ko": "요청이 계속 쌓여 실패합니다."
        },
        "B": {
          "en": "Sends even more load to the database.",
          "ko": "DB에 더 많은 부하가 갑니다."
        },
        "D": {
          "en": "A cache is not a durable order buffer.",
          "ko": "캐시는 내구성 있는 주문 버퍼가 아닙니다."
        }
      }
    },
    {
      "id": "real8-34",
      "number": 34,
      "domain": "cost",
      "tags": [
        "Amazon Athena",
        "Columnar Formats",
        "Data Scanned"
      ],
      "question": {
        "en": "Analysts query 50 TB of gzip-compressed JSON logs in S3 with Athena, usually selecting 3 of 60 fields. The Athena bill is high because each query scans most of the data.\nWhich change reduces query cost the MOST?",
        "ko": "분석가들이 S3의 gzip 압축 JSON 로그 50TB를 Athena로 쿼리하며, 보통 필드 60개 중 3개만 고릅니다. 쿼리마다 데이터 대부분을 스캔해 Athena 요금이 높습니다.\n쿼리 비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move the data to S3 Standard-IA",
          "ko": "데이터를 S3 Standard-IA로 옮긴다"
        },
        {
          "k": "B",
          "en": "Use more Athena workgroups",
          "ko": "Athena 작업 그룹을 더 쓴다"
        },
        {
          "k": "C",
          "en": "Decompress the JSON files",
          "ko": "JSON 파일 압축을 푼다"
        },
        {
          "k": "D",
          "en": "Convert the data to a compressed columnar format such as Parquet (for example with a Glue job or Athena CTAS)",
          "ko": "데이터를 Parquet 같은 압축 컬럼형 형식으로 변환한다(예: Glue 작업이나 Athena CTAS)"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Athena charges **per byte scanned**. **Columnar formats** let queries read only the selected columns, often reducing scanned data (and cost) by 90% or more.",
        "ko": "Athena는 **스캔한 바이트당** 과금합니다. **컬럼형 형식**이면 쿼리가 고른 열만 읽어 스캔량(과 비용)을 90% 이상 줄이는 경우가 많습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds retrieval charges; scanning is unchanged.",
          "ko": "검색 요금이 붙고 스캔량은 그대로입니다."
        },
        "B": {
          "en": "Do not reduce scanned bytes.",
          "ko": "스캔 바이트가 줄지 않습니다."
        },
        "C": {
          "en": "Increases data scanned.",
          "ko": "스캔량이 늘어납니다."
        }
      }
    },
    {
      "id": "real8-35",
      "number": 35,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Amazon SQS",
        "Message Processing",
        "Dead-Letter Queue"
      ],
      "question": {
        "en": "Workers read messages from an SQS queue. Some workers delete each message immediately after receiving it, so messages are lost when a worker crashes mid-processing. A few malformed messages also fail forever.\nWhich actions should be taken? (Choose two.)",
        "ko": "워커가 SQS 대기열에서 메시지를 읽습니다. 일부 워커가 메시지를 받자마자 삭제해서, 처리 중 워커가 죽으면 메시지가 유실됩니다. 잘못된 형식의 메시지 몇 개는 계속 실패하기도 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure a dead-letter queue with a maxReceiveCount so repeatedly failing messages are moved aside",
          "ko": "maxReceiveCount를 둔 배달 못한 편지 대기열을 구성해 반복 실패 메시지를 따로 옮긴다"
        },
        {
          "k": "B",
          "en": "Use short polling",
          "ko": "짧은 폴링을 쓴다"
        },
        {
          "k": "C",
          "en": "Delete the queue and recreate it daily",
          "ko": "매일 대기열을 지우고 다시 만든다"
        },
        {
          "k": "D",
          "en": "Set the visibility timeout to 0",
          "ko": "가시성 제한 시간을 0으로 설정한다"
        },
        {
          "k": "E",
          "en": "Delete each message only after it has been processed successfully, with a visibility timeout longer than the processing time",
          "ko": "처리 시간보다 긴 가시성 제한 시간을 두고, 메시지를 성공적으로 처리한 뒤에만 삭제한다"
        }
      ],
      "answer": [
        "A",
        "E"
      ],
      "explanation": {
        "en": "If a worker crashes before deleting a message, it becomes visible again after the **visibility timeout** and is retried. A **DLQ** isolates poison messages after `maxReceiveCount` attempts.",
        "ko": "워커가 메시지를 지우기 전에 죽으면 **가시성 제한 시간** 뒤 메시지가 다시 보여 재시도됩니다. **DLQ**는 `maxReceiveCount`번 시도 후 독 메시지를 따로 떼어 둡니다."
      },
      "why_wrong": {
        "B": {
          "en": "Affects empty responses, not reliability.",
          "ko": "빈 응답에 관한 설정이지 신뢰성과 무관합니다."
        },
        "C": {
          "en": "Loses messages.",
          "ko": "메시지를 잃습니다."
        },
        "D": {
          "en": "Other workers would receive the message concurrently.",
          "ko": "다른 워커가 동시에 같은 메시지를 받습니다."
        }
      }
    },
    {
      "id": "real8-36",
      "number": 36,
      "domain": "secure",
      "tags": [
        "Amazon EKS",
        "Secrets Encryption",
        "KMS Envelope Encryption"
      ],
      "question": {
        "en": "An Amazon EKS cluster stores database passwords as Kubernetes Secrets. Security requires an additional layer of encryption for Secrets using a customer managed key, so that etcd data alone cannot reveal them.\nWhich solution meets this requirement?",
        "ko": "Amazon EKS 클러스터가 DB 암호를 Kubernetes Secret으로 저장합니다. 보안팀은 etcd 데이터만으로는 Secret이 드러나지 않도록 고객 관리형 키로 한 겹 더 암호화하기를 요구합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Base64-encode the Secrets",
          "ko": "Secret을 Base64로 인코딩한다"
        },
        {
          "k": "B",
          "en": "Use network policies",
          "ko": "네트워크 정책을 쓴다"
        },
        {
          "k": "C",
          "en": "Use EBS encryption on worker nodes",
          "ko": "워커 노드에 EBS 암호화를 쓴다"
        },
        {
          "k": "D",
          "en": "Enable EKS envelope encryption of Kubernetes Secrets with a customer managed KMS key",
          "ko": "고객 관리형 KMS 키로 Kubernetes Secret의 EKS 봉투 암호화를 켠다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "EKS **envelope encryption** encrypts Secrets with data keys protected by a **KMS key** before they are stored in etcd (enabled by default on newer versions, with the option of a customer managed key).",
        "ko": "EKS **봉투 암호화**는 Secret을 etcd에 저장하기 전에 **KMS 키**로 보호되는 데이터 키로 암호화합니다(최신 버전은 기본 활성화, 고객 관리형 키 선택 가능)."
      },
      "why_wrong": {
        "A": {
          "en": "Encoding is not encryption.",
          "ko": "인코딩은 암호화가 아닙니다."
        },
        "B": {
          "en": "Controls pod traffic, not data at rest.",
          "ko": "파드 트래픽을 통제할 뿐 저장 데이터와 무관합니다."
        },
        "C": {
          "en": "Does not encrypt etcd on the control plane.",
          "ko": "컨트롤 플레인의 etcd를 암호화하지 않습니다."
        }
      }
    },
    {
      "id": "real8-37",
      "number": 37,
      "domain": "performance",
      "tags": [
        "Amazon CloudFront",
        "Amazon S3",
        "Global Downloads"
      ],
      "question": {
        "en": "A software company hosts 2 GB installers in an S3 bucket in us-east-1. Customers in Asia and Europe report very slow downloads, and the number of downloads is growing quickly.\nWhich solution improves download speed for these customers the MOST?",
        "ko": "소프트웨어 회사는 2GB 설치 파일을 us-east-1의 S3 버킷에 둡니다. 아시아와 유럽 고객은 다운로드가 매우 느리다고 하고, 다운로드 수는 빠르게 늘고 있습니다.\n이 고객들의 다운로드 속도를 가장 크게 높이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a larger S3 storage class",
          "ko": "더 큰 S3 스토리지 클래스를 쓴다"
        },
        {
          "k": "B",
          "en": "Serve the files through an Amazon CloudFront distribution with the bucket as the origin",
          "ko": "버킷을 원본으로 하는 Amazon CloudFront 배포로 파일을 제공한다"
        },
        {
          "k": "C",
          "en": "Move the bucket to a Region in Asia",
          "ko": "버킷을 아시아 리전으로 옮긴다"
        },
        {
          "k": "D",
          "en": "Enable S3 Transfer Acceleration for downloads only",
          "ko": "다운로드용으로만 S3 Transfer Acceleration을 켠다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**CloudFront** caches the installers at edge locations worldwide, so repeated downloads are served from nearby edges over optimized connections.",
        "ko": "**CloudFront**는 설치 파일을 전 세계 엣지 로케이션에 캐싱하므로, 반복 다운로드를 최적화된 연결로 가까운 엣지에서 제공합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Storage classes do not change speed this way.",
          "ko": "스토리지 클래스로는 이렇게 속도가 바뀌지 않습니다."
        },
        "C": {
          "en": "Helps Asia but hurts Europe and the US.",
          "ko": "아시아는 나아지지만 유럽과 미국은 나빠집니다."
        },
        "D": {
          "en": "Helps transfers over long distances but has no caching; CloudFront is the standard choice for popular downloads.",
          "ko": "장거리 전송에는 도움이 되지만 캐싱이 없으며, 인기 다운로드에는 CloudFront가 표준 선택입니다."
        }
      }
    },
    {
      "id": "real8-38",
      "number": 38,
      "domain": "cost",
      "tags": [
        "AWS Systems Manager Session Manager",
        "Bastion Hosts",
        "Infrastructure Reduction"
      ],
      "question": {
        "en": "Each of a company's 25 VPCs has a bastion host running 24/7 with an Elastic IP, used only a few times a week by administrators for SSH access to private instances.\nWhich change reduces cost while keeping secure administrative access?",
        "ko": "회사의 VPC 25개마다, 관리자가 프라이빗 인스턴스에 SSH 접근하려고 일주일에 몇 번 쓰는 탄력적 IP가 붙은 배스천 호스트가 24시간 실행됩니다.\n안전한 관리 접근을 유지하면서 비용을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Spot Instances for the bastion hosts",
          "ko": "배스천 호스트에 스팟 인스턴스를 쓴다"
        },
        {
          "k": "B",
          "en": "Remove the bastion hosts and use Systems Manager Session Manager",
          "ko": "배스천 호스트를 없애고 Systems Manager Session Manager를 쓴다"
        },
        {
          "k": "C",
          "en": "Use larger bastion hosts in fewer VPCs",
          "ko": "더 적은 VPC에 더 큰 배스천 호스트를 둔다"
        },
        {
          "k": "D",
          "en": "Open SSH on the private instances to the internet",
          "ko": "프라이빗 인스턴스의 SSH를 인터넷에 연다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Session Manager** provides audited shell access without bastion hosts, inbound ports or public IPs, removing 25 instances and their IPv4 charges.",
        "ko": "**Session Manager**는 배스천 호스트, 인바운드 포트, 퍼블릭 IP 없이 감사 기록이 남는 셸 접근을 제공하므로, 인스턴스 25대와 IPv4 요금이 사라집니다."
      },
      "why_wrong": {
        "A": {
          "en": "Interruptible and still pays for IPs.",
          "ko": "중단될 수 있고 IP 요금도 그대로입니다."
        },
        "C": {
          "en": "Still pays for always-on hosts.",
          "ko": "여전히 상시 호스트 비용을 냅니다."
        },
        "D": {
          "en": "Insecure.",
          "ko": "안전하지 않습니다."
        }
      }
    },
    {
      "id": "real8-39",
      "number": 39,
      "domain": "secure",
      "tags": [
        "Security Groups",
        "Stateful Filtering",
        "Return Traffic"
      ],
      "question": {
        "en": "A security group for a web server allows inbound TCP 443 from 0.0.0.0/0 and has no outbound rules. A new engineer says HTTPS responses to clients will be blocked because there is no outbound rule.\nWhat is correct?",
        "ko": "웹 서버 보안 그룹은 0.0.0.0/0의 인바운드 TCP 443을 허용하고 아웃바운드 규칙은 없습니다. 신입 엔지니어는 아웃바운드 규칙이 없어 클라이언트로 가는 HTTPS 응답이 막힌다고 말합니다.\n올바른 설명은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Responses are allowed only if the network ACL is stateful",
          "ko": "네트워크 ACL이 상태 저장형일 때만 응답이 허용된다"
        },
        {
          "k": "B",
          "en": "Responses are allowed because security groups are stateful; outbound rules matter only for connections the server initiates",
          "ko": "보안 그룹은 상태 저장형이라 응답은 허용되며, 아웃바운드 규칙은 서버가 시작하는 연결에만 해당한다"
        },
        {
          "k": "C",
          "en": "The engineer is right; an outbound rule for ephemeral ports is required",
          "ko": "엔지니어 말이 맞으며, 임시 포트용 아웃바운드 규칙이 필요하다"
        },
        {
          "k": "D",
          "en": "Security groups cannot have zero outbound rules",
          "ko": "보안 그룹은 아웃바운드 규칙이 0개일 수 없다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Security groups are stateful**: return traffic for an allowed inbound connection is automatically allowed. **Network ACLs are stateless** and need explicit rules both ways.",
        "ko": "**보안 그룹은 상태 저장형**이라 허용된 인바운드 연결의 응답 트래픽은 자동으로 허용됩니다. **네트워크 ACL은 상태 비저장형**이라 양방향 규칙이 모두 필요합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Network ACLs are always stateless.",
          "ko": "네트워크 ACL은 항상 상태 비저장형입니다."
        },
        "C": {
          "en": "That applies to network ACLs, not security groups.",
          "ko": "그건 네트워크 ACL 얘기이지 보안 그룹이 아닙니다."
        },
        "D": {
          "en": "Removing all outbound rules is allowed.",
          "ko": "아웃바운드 규칙을 모두 지울 수 있습니다."
        }
      }
    },
    {
      "id": "real8-40",
      "number": 40,
      "domain": "resilient",
      "tags": [
        "EC2 Spot",
        "Checkpointing",
        "Interruptible Batch Jobs"
      ],
      "question": {
        "en": "A 6-hour simulation runs on Spot Instances to save money. When an instance is interrupted near the end, the whole job restarts from the beginning and often misses its deadline.\nWhich change makes the job resilient to interruptions?",
        "ko": "6시간짜리 시뮬레이션이 비용 절감을 위해 스팟 인스턴스에서 실행됩니다. 끝날 무렵 인스턴스가 중단되면 작업 전체가 처음부터 다시 시작되어 마감을 자주 놓칩니다.\n작업을 중단에 강하게 만드는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a larger Spot Instance",
          "ko": "더 큰 스팟 인스턴스를 쓴다"
        },
        {
          "k": "B",
          "en": "Run on a single On-Demand instance with no changes",
          "ko": "변경 없이 온디맨드 인스턴스 하나에서 실행한다"
        },
        {
          "k": "C",
          "en": "Set a higher maximum Spot price",
          "ko": "최대 스팟 가격을 높인다"
        },
        {
          "k": "D",
          "en": "Save progress checkpoints to S3 periodically (and on the 2-minute interruption notice) so a replacement instance resumes from the last checkpoint",
          "ko": "진행 상태 체크포인트를 주기적으로(그리고 2분 중단 알림 때) S3에 저장해, 교체 인스턴스가 마지막 체크포인트부터 재개하게 한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Checkpointing** to durable storage plus handling the **2-minute Spot interruption notice** lets work resume rather than restart, keeping Spot savings.",
        "ko": "내구성 스토리지로의 **체크포인트**와 **2분 스팟 중단 알림** 처리를 하면 처음부터가 아니라 이어서 작업할 수 있어 스팟 절감 효과도 유지됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Still restarts from scratch when interrupted.",
          "ko": "중단되면 여전히 처음부터 시작합니다."
        },
        "B": {
          "en": "Loses the savings and is still a single point of failure.",
          "ko": "절감 효과를 잃고 여전히 단일 장애 지점입니다."
        },
        "C": {
          "en": "Interruptions also happen due to capacity, not just price.",
          "ko": "중단은 가격만이 아니라 용량 때문에도 생깁니다."
        }
      }
    },
    {
      "id": "real8-41",
      "number": 41,
      "domain": "performance",
      "tags": [
        "AWS Lambda",
        "15-Minute Limit",
        "AWS Fargate"
      ],
      "question": {
        "en": "A data conversion job triggered when a file arrives in S3 takes between 5 and 45 minutes depending on file size. It currently runs in Lambda and fails on large files.\nWhich solution handles all files with the LEAST operational overhead?",
        "ko": "S3에 파일이 도착하면 실행되는 데이터 변환 작업이 파일 크기에 따라 5~45분 걸립니다. 지금은 Lambda에서 실행되어 큰 파일에서 실패합니다.\n가장 적은 운영 부담으로 모든 파일을 처리하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use an EventBridge rule on the S3 event to start an ECS task on AWS Fargate (for example through Step Functions)",
          "ko": "S3 이벤트에 대한 EventBridge 규칙으로 AWS Fargate의 ECS 작업을 시작한다(예: Step Functions를 통해)"
        },
        {
          "k": "B",
          "en": "Run a cron job on an EC2 instance",
          "ko": "EC2 인스턴스에서 cron 작업을 실행한다"
        },
        {
          "k": "C",
          "en": "Increase the Lambda timeout to 60 minutes",
          "ko": "Lambda 제한 시간을 60분으로 늘린다"
        },
        {
          "k": "D",
          "en": "Split the job across many Lambda functions without changing logic",
          "ko": "로직을 바꾸지 않고 작업을 여러 Lambda 함수로 나눈다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Lambda has a **15-minute maximum**. A **Fargate** task has no such limit and is still serverless, and EventBridge or Step Functions can start it on each S3 event.",
        "ko": "Lambda는 **최대 15분**입니다. **Fargate** 작업은 그런 한도가 없고 여전히 서버리스이며, S3 이벤트마다 EventBridge나 Step Functions로 시작할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Servers to manage and polling delays.",
          "ko": "관리할 서버가 생기고 폴링 지연이 있습니다."
        },
        "C": {
          "en": "Lambda cannot run longer than 15 minutes.",
          "ko": "Lambda는 15분보다 오래 실행될 수 없습니다."
        },
        "D": {
          "en": "Requires redesigning the job.",
          "ko": "작업을 재설계해야 합니다."
        }
      }
    },
    {
      "id": "real8-42",
      "number": 42,
      "domain": "secure",
      "tags": [
        "Multi-Account Strategy",
        "Log Archive Account",
        "Security Tooling Account"
      ],
      "question": {
        "en": "A company is designing a multi-account environment. Security wants logs that application teams cannot alter, and a central place for security tools such as GuardDuty and Security Hub administration.\nWhich account structure follows AWS best practices?",
        "ko": "회사가 멀티 계정 환경을 설계합니다. 보안팀은 애플리케이션팀이 바꿀 수 없는 로그와, GuardDuty·Security Hub 관리 같은 보안 도구를 위한 중앙 장소를 원합니다.\nAWS 모범 사례를 따르는 계정 구조는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use one shared account for all workloads and logs",
          "ko": "모든 워크로드와 로그에 공유 계정 하나를 쓴다"
        },
        {
          "k": "B",
          "en": "Use the management account for all security tools and logs",
          "ko": "모든 보안 도구와 로그에 관리 계정을 쓴다"
        },
        {
          "k": "C",
          "en": "Store logs in each workload account",
          "ko": "로그를 각 워크로드 계정에 저장한다"
        },
        {
          "k": "D",
          "en": "A dedicated Log Archive account for centralized logs and a dedicated Security Tooling (Audit) account as delegated administrator for security services, in a Security OU",
          "ko": "Security OU 안에, 중앙 로그용 전용 Log Archive 계정과 보안 서비스 위임 관리자 역할의 전용 Security Tooling(Audit) 계정을 둔다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "AWS recommends a **Security OU** containing a **Log Archive** account (immutable central logs) and a **Security Tooling** account delegated to administer security services, keeping the management account minimal.",
        "ko": "AWS는 **Log Archive** 계정(변경 불가 중앙 로그)과 보안 서비스를 위임 관리하는 **Security Tooling** 계정을 담은 **Security OU**를 권장하며, 관리 계정은 최소한으로 씁니다."
      },
      "why_wrong": {
        "A": {
          "en": "No isolation.",
          "ko": "격리가 없습니다."
        },
        "B": {
          "en": "The management account should run as little as possible.",
          "ko": "관리 계정에서는 최대한 적게 실행해야 합니다."
        },
        "C": {
          "en": "Workload admins could tamper with logs.",
          "ko": "워크로드 관리자가 로그를 조작할 수 있습니다."
        }
      }
    },
    {
      "id": "real8-43",
      "number": 43,
      "domain": "cost",
      "tags": [
        "Amazon Data Firehose",
        "Streaming to S3",
        "Managed Delivery"
      ],
      "question": {
        "en": "A company runs Kinesis Data Streams plus three always-on EC2 consumer instances whose only job is to batch incoming records and write them to S3 as files every few minutes. There is no other processing.\nWhich change reduces cost and operational effort?",
        "ko": "회사는 Kinesis Data Streams와 함께, 들어오는 레코드를 묶어 몇 분마다 S3에 파일로 쓰는 일만 하는 상시 EC2 소비자 인스턴스 3대를 운영합니다. 다른 처리는 없습니다.\n비용과 운영 노력을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Amazon Data Firehose to deliver the data directly to S3 with buffering",
          "ko": "버퍼링을 써서 데이터를 S3로 바로 전달하는 Amazon Data Firehose를 쓴다"
        },
        {
          "k": "B",
          "en": "Use larger EC2 consumer instances",
          "ko": "더 큰 EC2 소비자 인스턴스를 쓴다"
        },
        {
          "k": "C",
          "en": "Replace S3 with EBS",
          "ko": "S3를 EBS로 바꾼다"
        },
        {
          "k": "D",
          "en": "Add more shards",
          "ko": "샤드를 늘린다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Data Firehose** is a fully managed delivery service that buffers records by size or time and writes them to S3 (optionally converting formats), eliminating the consumer fleet.",
        "ko": "**Data Firehose**는 크기나 시간으로 레코드를 버퍼링해 S3에 쓰는(형식 변환도 가능한) 완전 관리형 전달 서비스로, 소비자 인스턴스 집합이 필요 없어집니다."
      },
      "why_wrong": {
        "B": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        },
        "C": {
          "en": "More expensive and not shared storage.",
          "ko": "더 비싸고 공유 스토리지도 아닙니다."
        },
        "D": {
          "en": "Increases cost; not the issue.",
          "ko": "비용이 늘고 문제와 무관합니다."
        }
      }
    },
    {
      "id": "real8-44",
      "number": 44,
      "domain": "resilient",
      "tags": [
        "S3 One Zone-IA",
        "Durability",
        "AZ Failure"
      ],
      "question": {
        "en": "A company stores the only copy of signed customer contracts in S3 One Zone-IA to save money. A solutions architect is asked about the risk.\nWhat is the key risk?",
        "ko": "회사는 비용 절감을 위해 서명된 고객 계약서의 유일한 사본을 S3 One Zone-IA에 저장합니다. 솔루션스 아키텍트에게 위험에 대해 묻습니다.\n핵심 위험은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Data is stored in a single AZ, so it can be lost if that AZ is destroyed; irreplaceable data should use a multi-AZ class such as Standard-IA",
          "ko": "데이터가 단일 AZ에 저장되어 그 AZ가 파괴되면 잃을 수 있으므로, 대체할 수 없는 데이터는 Standard-IA 같은 다중 AZ 클래스를 써야 한다"
        },
        {
          "k": "B",
          "en": "One Zone-IA cannot be encrypted",
          "ko": "One Zone-IA는 암호화할 수 없다"
        },
        {
          "k": "C",
          "en": "One Zone-IA objects expire after 30 days",
          "ko": "One Zone-IA 객체는 30일 후 만료된다"
        },
        {
          "k": "D",
          "en": "One Zone-IA has lower durability within the AZ than Standard",
          "ko": "One Zone-IA는 AZ 안에서 Standard보다 내구성이 낮다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**One Zone-IA** has the same 11 nines of durability **within one AZ**, but data is lost if that AZ is destroyed. It suits re-creatable data, not sole copies of critical records.",
        "ko": "**One Zone-IA**는 **한 AZ 안에서는** 같은 11 nines 내구성을 갖지만, 그 AZ가 파괴되면 데이터를 잃습니다. 재생성 가능한 데이터에 맞고, 중요한 기록의 유일한 사본에는 맞지 않습니다."
      },
      "why_wrong": {
        "B": {
          "en": "It supports encryption.",
          "ko": "암호화를 지원합니다."
        },
        "C": {
          "en": "No automatic expiration.",
          "ko": "자동 만료는 없습니다."
        },
        "D": {
          "en": "Durability within the AZ is designed to be the same.",
          "ko": "AZ 안 내구성은 같게 설계되었습니다."
        }
      }
    },
    {
      "id": "real8-45",
      "number": 45,
      "domain": "performance",
      "tags": [
        "Amazon Kinesis Data Streams",
        "Partition Key Design",
        "Hot Shards"
      ],
      "question": {
        "en": "A Kinesis data stream with 20 shards throttles writes, yet CloudWatch shows that one shard receives most of the traffic while others are almost idle. Producers use the device type (only three values) as the partition key.\nWhat should be changed?",
        "ko": "샤드 20개짜리 Kinesis 데이터 스트림에서 쓰기가 스로틀링되는데, CloudWatch를 보면 샤드 하나가 트래픽 대부분을 받고 나머지는 거의 놉니다. 생산자는 값이 세 가지뿐인 기기 유형을 파티션 키로 씁니다.\n무엇을 바꿔야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable enhanced fan-out",
          "ko": "향상된 팬아웃을 켠다"
        },
        {
          "k": "B",
          "en": "Use a high-cardinality partition key such as the device ID",
          "ko": "기기 ID 같은 카디널리티 높은 파티션 키를 쓴다"
        },
        {
          "k": "C",
          "en": "Add 20 more shards",
          "ko": "샤드를 20개 더 추가한다"
        },
        {
          "k": "D",
          "en": "Increase the retention period",
          "ko": "보존 기간을 늘린다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Records with the same **partition key** go to the same shard. A **high-cardinality key** spreads writes evenly across all shards.",
        "ko": "같은 **파티션 키**의 레코드는 같은 샤드로 갑니다. **카디널리티 높은 키**를 쓰면 쓰기가 모든 샤드에 고르게 퍼집니다."
      },
      "why_wrong": {
        "A": {
          "en": "Improves reads, not writes.",
          "ko": "읽기를 개선할 뿐 쓰기와 무관합니다."
        },
        "C": {
          "en": "Three key values still map to at most three shards.",
          "ko": "키 값이 세 개라 여전히 최대 샤드 세 개에만 갑니다."
        },
        "D": {
          "en": "Unrelated to write throughput.",
          "ko": "쓰기 처리량과 무관합니다."
        }
      }
    },
    {
      "id": "real8-46",
      "number": 46,
      "domain": "secure",
      "tags": [
        "Encrypted AMIs",
        "Cross-Account Sharing",
        "AWS KMS"
      ],
      "question": {
        "en": "A central account builds golden AMIs whose EBS snapshots are encrypted with a customer managed KMS key. Workload accounts can see the shared AMIs but fail to launch instances from them.\nWhat must be done?",
        "ko": "중앙 계정이 EBS 스냅샷을 고객 관리형 KMS 키로 암호화한 골든 AMI를 만듭니다. 워크로드 계정은 공유된 AMI를 볼 수는 있지만 인스턴스를 띄우지 못합니다.\n무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Make the AMIs public",
          "ko": "AMI를 공개한다"
        },
        {
          "k": "B",
          "en": "Copy the AMI to each Region",
          "ko": "AMI를 리전마다 복사한다"
        },
        {
          "k": "C",
          "en": "Share the KMS key with the workload accounts through the key policy (and grant their roles permission to use it)",
          "ko": "키 정책으로 워크로드 계정과 KMS 키를 공유한다(그리고 그 역할들이 키를 쓰도록 권한을 준다)"
        },
        {
          "k": "D",
          "en": "Use the AWS managed aws/ebs key",
          "ko": "AWS 관리형 aws/ebs 키를 쓴다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Launching from an encrypted shared AMI requires access to the **KMS key** that encrypts its snapshots. The key owner must allow the target accounts in the key policy.",
        "ko": "암호화된 공유 AMI로 시작하려면 스냅샷을 암호화한 **KMS 키**에 접근할 수 있어야 합니다. 키 소유자가 키 정책에서 대상 계정을 허용해야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Encrypted AMIs cannot be public, and it is insecure.",
          "ko": "암호화된 AMI는 공개할 수 없고 안전하지도 않습니다."
        },
        "B": {
          "en": "Region is not the problem.",
          "ko": "리전은 문제가 아닙니다."
        },
        "D": {
          "en": "AMIs encrypted with an AWS managed key cannot be shared.",
          "ko": "AWS 관리형 키로 암호화한 AMI는 공유할 수 없습니다."
        }
      }
    },
    {
      "id": "real8-47",
      "number": 47,
      "domain": "secure",
      "tags": [
        "NAT Gateway",
        "Private Subnets",
        "Outbound Internet"
      ],
      "question": {
        "en": "Application servers in private subnets must download OS updates from the internet. They must not be reachable from the internet, and the solution should be highly available with minimal management.\nWhich solution meets these requirements?",
        "ko": "프라이빗 서브넷의 애플리케이션 서버가 인터넷에서 OS 업데이트를 내려받아야 합니다. 서버는 인터넷에서 접근할 수 없어야 하고, 솔루션은 관리가 최소인 고가용 구성이어야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Attach an internet gateway and give the servers public IPs",
          "ko": "인터넷 게이트웨이를 붙이고 서버에 퍼블릭 IP를 준다"
        },
        {
          "k": "B",
          "en": "Create a NAT instance in a private subnet",
          "ko": "프라이빗 서브넷에 NAT 인스턴스를 만든다"
        },
        {
          "k": "C",
          "en": "Create NAT gateways in public subnets in each AZ and route the private subnets' 0.0.0.0/0 traffic to the NAT gateway in the same AZ",
          "ko": "AZ마다 퍼블릭 서브넷에 NAT 게이트웨이를 만들고, 프라이빗 서브넷의 0.0.0.0/0 트래픽을 같은 AZ의 NAT 게이트웨이로 보낸다"
        },
        {
          "k": "D",
          "en": "Create an egress-only internet gateway for IPv4",
          "ko": "IPv4용 송신 전용 인터넷 게이트웨이를 만든다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **NAT gateway** in a public subnet lets private instances initiate outbound connections while blocking inbound ones. One per AZ avoids cross-AZ dependency.",
        "ko": "퍼블릭 서브넷의 **NAT 게이트웨이**는 프라이빗 인스턴스가 바깥으로 연결을 시작하게 하면서 들어오는 연결은 막습니다. AZ마다 하나씩 두면 AZ 간 의존이 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Makes the servers reachable from the internet.",
          "ko": "서버가 인터넷에서 접근 가능해집니다."
        },
        "B": {
          "en": "A NAT device must be in a public subnet, and instances add management.",
          "ko": "NAT 장치는 퍼블릭 서브넷에 있어야 하고, 인스턴스는 관리 부담이 큽니다."
        },
        "D": {
          "en": "Egress-only internet gateways work only for IPv6.",
          "ko": "송신 전용 인터넷 게이트웨이는 IPv6 전용입니다."
        }
      }
    },
    {
      "id": "real8-48",
      "number": 48,
      "domain": "cost",
      "tags": [
        "Amazon ElastiCache",
        "Database Offload",
        "Rightsizing"
      ],
      "question": {
        "en": "An RDS for MySQL database runs on a large, expensive instance class only because of heavy repeated read queries for the same product data. Writes are light, and data can be up to a minute stale.\nWhich solution reduces cost the MOST?",
        "ko": "RDS for MySQL DB가 같은 상품 데이터에 대한 반복 읽기 쿼리가 많다는 이유만으로 크고 비싼 인스턴스 클래스에서 실행됩니다. 쓰기는 적고, 데이터는 최대 1분까지 오래되어도 됩니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add five read replicas of the same size",
          "ko": "같은 크기의 읽기 전용 복제본 5개를 추가한다"
        },
        {
          "k": "B",
          "en": "Cache query results in Amazon ElastiCache with a 60-second TTL and downsize the database instance",
          "ko": "쿼리 결과를 60초 TTL로 Amazon ElastiCache에 캐시하고 DB 인스턴스 크기를 줄인다"
        },
        {
          "k": "C",
          "en": "Upgrade to Provisioned IOPS storage",
          "ko": "프로비저닝된 IOPS 스토리지로 올린다"
        },
        {
          "k": "D",
          "en": "Enable Multi-AZ",
          "ko": "다중 AZ를 켠다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A small **cache** absorbs repeated reads cheaply, so the database can be **downsized** to fit the real write and miss load.",
        "ko": "작은 **캐시**가 반복 읽기를 싸게 흡수하므로, DB를 실제 쓰기와 캐시 미스 부하에 맞게 **줄일** 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds cost instead of reducing it.",
          "ko": "비용을 줄이기는커녕 늘립니다."
        },
        "C": {
          "en": "Adds cost; storage is not the issue.",
          "ko": "비용이 늘고 스토리지는 문제가 아닙니다."
        },
        "D": {
          "en": "Doubles the instance cost.",
          "ko": "인스턴스 비용이 두 배가 됩니다."
        }
      }
    },
    {
      "id": "real8-49",
      "number": 49,
      "domain": "resilient",
      "tags": [
        "AWS CodeDeploy",
        "Blue/Green Deployment",
        "EC2 Auto Scaling"
      ],
      "question": {
        "en": "An application on an EC2 Auto Scaling group behind an ALB must be released with zero downtime. The new version must be fully provisioned and tested before traffic shifts, and traffic must be able to return to the old instances immediately if problems appear.\nWhich solution meets these requirements?",
        "ko": "ALB 뒤 EC2 Auto Scaling 그룹의 애플리케이션을 중단 없이 배포해야 합니다. 새 버전은 트래픽을 옮기기 전에 완전히 준비·테스트되어야 하고, 문제가 생기면 즉시 옛 인스턴스로 트래픽을 되돌릴 수 있어야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "CodeDeploy in-place deployment",
          "ko": "CodeDeploy 제자리 배포"
        },
        {
          "k": "B",
          "en": "Manually update instances over SSH",
          "ko": "SSH로 인스턴스를 수동 업데이트한다"
        },
        {
          "k": "C",
          "en": "CodeDeploy blue/green deployment that creates a replacement Auto Scaling group and reroutes ALB traffic, keeping the original instances for rollback",
          "ko": "교체 Auto Scaling 그룹을 만들어 ALB 트래픽을 다시 라우팅하고, 롤백용으로 원래 인스턴스를 남기는 CodeDeploy 블루/그린 배포"
        },
        {
          "k": "D",
          "en": "Terminate all instances and let Auto Scaling replace them",
          "ko": "모든 인스턴스를 종료하고 Auto Scaling이 교체하게 한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Blue/green** with CodeDeploy provisions a new (green) fleet, shifts ALB traffic once it is healthy, and keeps the blue fleet available for an immediate rollback.",
        "ko": "CodeDeploy **블루/그린**은 새(그린) 집합을 준비하고 정상이 되면 ALB 트래픽을 옮기며, 즉시 롤백할 수 있도록 블루 집합을 유지합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Updates running instances; rollback requires redeploying.",
          "ko": "실행 중인 인스턴스를 바꾸므로 롤백하려면 다시 배포해야 합니다."
        },
        "B": {
          "en": "Manual and risky.",
          "ko": "수작업이고 위험합니다."
        },
        "D": {
          "en": "Causes an outage.",
          "ko": "중단이 생깁니다."
        }
      }
    },
    {
      "id": "real8-50",
      "number": 50,
      "domain": "secure",
      "tags": [
        "Amazon Cognito",
        "Social Identity Providers",
        "User Sign-In"
      ],
      "question": {
        "en": "A consumer mobile app needs sign-up and sign-in with email/password and also \"Sign in with Google\" and \"Sign in with Apple\". The company wants managed user directories, password policies and token issuance.\nWhich solution meets these requirements?",
        "ko": "소비자용 모바일 앱에 이메일·암호 가입·로그인과 함께 \"Google로 로그인\", \"Apple로 로그인\"이 필요합니다. 회사는 관리형 사용자 디렉터리, 암호 정책, 토큰 발급을 원합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS IAM Identity Center",
          "ko": "AWS IAM Identity Center"
        },
        {
          "k": "B",
          "en": "IAM users for each customer",
          "ko": "고객마다 IAM 사용자"
        },
        {
          "k": "C",
          "en": "AWS Directory Service",
          "ko": "AWS Directory Service"
        },
        {
          "k": "D",
          "en": "An Amazon Cognito user pool with Google and Apple configured as social identity providers",
          "ko": "Google과 Apple을 소셜 자격 증명 공급자로 구성한 Amazon Cognito 사용자 풀"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **Cognito user pool** is a managed user directory that supports native accounts and federation with **social IdPs**, issuing standard JWT tokens to the app.",
        "ko": "**Cognito 사용자 풀**은 자체 계정과 **소셜 IdP** 페더레이션을 지원하는 관리형 사용자 디렉터리로, 앱에 표준 JWT 토큰을 발급합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Workforce access, not consumer apps.",
          "ko": "직원 접근용이지 소비자 앱용이 아닙니다."
        },
        "B": {
          "en": "Not for app end users and do not scale.",
          "ko": "앱 최종 사용자용이 아니고 확장되지 않습니다."
        },
        "C": {
          "en": "Active Directory for workloads, not consumer sign-in.",
          "ko": "워크로드용 Active Directory이지 소비자 로그인용이 아닙니다."
        }
      }
    },
    {
      "id": "real8-51",
      "number": 51,
      "domain": "resilient",
      "tags": [
        "Amazon CloudFront",
        "Custom Error Pages",
        "Graceful Degradation"
      ],
      "question": {
        "en": "When the dynamic origin behind a CloudFront distribution fails, users see raw 502 and 503 errors. The company wants users to see a friendly maintenance page stored in S3 instead, and wants CloudFront to retry the origin soon after it recovers.\nWhich solution meets these requirements?",
        "ko": "CloudFront 배포 뒤의 동적 원본이 장애 나면 사용자에게 날것의 502·503 오류가 보입니다. 회사는 대신 S3에 둔 친절한 점검 페이지를 보여 주고, 원본이 복구되면 CloudFront가 곧 다시 원본을 시도하기를 원합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Disable caching",
          "ko": "캐싱을 끈다"
        },
        {
          "k": "B",
          "en": "Use geo restriction",
          "ko": "지리적 제한을 쓴다"
        },
        {
          "k": "C",
          "en": "Configure CloudFront custom error responses for 502/503 that return the S3-hosted maintenance page, with a short error caching minimum TTL",
          "ko": "502/503에 대해 S3에 있는 점검 페이지를 반환하는 CloudFront 사용자 지정 오류 응답을 구성하고, 오류 캐싱 최소 TTL을 짧게 둔다"
        },
        {
          "k": "D",
          "en": "Increase the origin timeout",
          "ko": "원본 제한 시간을 늘린다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Custom error responses** replace origin errors with a chosen page, and the **error caching minimum TTL** controls how long CloudFront caches the error before trying the origin again.",
        "ko": "**사용자 지정 오류 응답**은 원본 오류를 지정한 페이지로 바꾸고, **오류 캐싱 최소 TTL**은 CloudFront가 원본을 다시 시도하기 전에 오류를 캐시하는 시간을 정합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Increases origin load.",
          "ko": "원본 부하가 늘어납니다."
        },
        "B": {
          "en": "Unrelated.",
          "ko": "무관합니다."
        },
        "D": {
          "en": "Users still see errors.",
          "ko": "사용자는 여전히 오류를 봅니다."
        }
      }
    },
    {
      "id": "real8-52",
      "number": 52,
      "domain": "performance",
      "tags": [
        "S3 Glacier Flexible Retrieval",
        "Expedited Retrieval",
        "Provisioned Capacity"
      ],
      "question": {
        "en": "Legal staff occasionally need a specific archived document from S3 Glacier Flexible Retrieval within 5 minutes during court hearings, and retrievals must not fail because of high demand.\nWhich solution meets these requirements?",
        "ko": "법무팀은 재판 중 가끔 S3 Glacier Flexible Retrieval에 보관된 특정 문서를 5분 안에 받아야 하며, 수요가 많다는 이유로 검색이 실패하면 안 됩니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Standard retrievals",
          "ko": "표준 검색"
        },
        {
          "k": "B",
          "en": "Bulk retrievals",
          "ko": "대량 검색"
        },
        {
          "k": "C",
          "en": "Expedited retrievals with purchased provisioned retrieval capacity",
          "ko": "구매한 프로비저닝된 검색 용량과 함께 쓰는 신속 검색"
        },
        {
          "k": "D",
          "en": "S3 Select",
          "ko": "S3 Select"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Expedited retrievals** typically complete in 1–5 minutes, and **provisioned capacity** guarantees that expedited requests are accepted when needed.",
        "ko": "**신속 검색**은 보통 1~5분 안에 끝나고, **프로비저닝된 용량**은 필요할 때 신속 요청이 받아들여지도록 보장합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Takes 3–5 hours.",
          "ko": "3~5시간이 걸립니다."
        },
        "B": {
          "en": "Takes 5–12 hours.",
          "ko": "5~12시간이 걸립니다."
        },
        "D": {
          "en": "Not a retrieval tier.",
          "ko": "검색 등급이 아닙니다."
        }
      }
    },
    {
      "id": "real8-53",
      "number": 53,
      "domain": "performance",
      "tags": [
        "Amazon Aurora",
        "Fast Database Cloning",
        "Test Environments"
      ],
      "question": {
        "en": "QA teams need a full copy of a 10 TB Aurora production database several times a week for testing. Restoring snapshots takes hours and doubles storage costs.\nWhich solution provides copies the fastest with the least extra storage?",
        "ko": "QA팀은 테스트를 위해 주에 여러 번 10TB Aurora 운영 DB의 전체 사본이 필요합니다. 스냅샷 복원은 몇 시간이 걸리고 스토리지 비용이 두 배가 됩니다.\n추가 스토리지를 가장 적게 쓰면서 가장 빠르게 사본을 제공하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use mysqldump",
          "ko": "mysqldump를 쓴다"
        },
        {
          "k": "B",
          "en": "Add read replicas for QA to write to",
          "ko": "QA가 쓸 읽기 전용 복제본을 추가한다"
        },
        {
          "k": "C",
          "en": "Restore from the latest snapshot each time",
          "ko": "매번 최신 스냅샷에서 복원한다"
        },
        {
          "k": "D",
          "en": "Create Aurora clones, which use copy-on-write and share unchanged pages with the source",
          "ko": "기록 중 복사를 써서 바뀌지 않은 페이지를 원본과 공유하는 Aurora 클론을 만든다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Aurora cloning** creates a new cluster in minutes using a **copy-on-write** protocol; storage is consumed only for pages that change after cloning.",
        "ko": "**Aurora 클론**은 **기록 중 복사** 방식으로 몇 분 만에 새 클러스터를 만들며, 클론 이후 바뀐 페이지만큼만 스토리지를 씁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Very slow for 10 TB.",
          "ko": "10TB에는 매우 느립니다."
        },
        "B": {
          "en": "Replicas are read-only and share production load.",
          "ko": "복제본은 읽기 전용이고 운영 부하를 나눠 씁니다."
        },
        "C": {
          "en": "Slow and doubles storage.",
          "ko": "느리고 스토리지가 두 배가 됩니다."
        }
      }
    },
    {
      "id": "real8-54",
      "number": 54,
      "domain": "cost",
      "tags": [
        "EC2 Spot",
        "Workload Suitability",
        "Purchase Options"
      ],
      "question": {
        "en": "A company wants to use Spot Instances to cut costs. It runs four workloads.\nWhich workload is the BEST candidate for Spot Instances?",
        "ko": "회사는 비용을 줄이려고 스팟 인스턴스를 쓰려 합니다. 워크로드는 네 가지입니다.\n스팟 인스턴스에 가장 적합한 워크로드는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A stateless image-rendering job queue whose workers can be interrupted and retried",
          "ko": "워커가 중단되고 재시도되어도 되는 상태 비저장 이미지 렌더링 작업 대기열"
        },
        {
          "k": "B",
          "en": "A single-instance primary database that cannot tolerate interruption",
          "ko": "중단을 견딜 수 없는 단일 인스턴스 기본 DB"
        },
        {
          "k": "C",
          "en": "A payment-processing service with strict latency SLAs on one instance",
          "ko": "인스턴스 하나에서 엄격한 지연 SLA로 도는 결제 처리 서비스"
        },
        {
          "k": "D",
          "en": "A long-running license server for engineering tools",
          "ko": "엔지니어링 도구용 상시 라이선스 서버"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Spot suits **stateless, fault-tolerant, flexible** workloads such as queue-based batch processing, where interrupted work can simply be retried.",
        "ko": "스팟은 대기열 기반 배치 처리처럼 **상태 비저장이고 내결함성이 있으며 유연한** 워크로드, 즉 중단된 작업을 그냥 다시 하면 되는 경우에 맞습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Interruptions would cause outages and data risk.",
          "ko": "중단되면 장애와 데이터 위험이 생깁니다."
        },
        "C": {
          "en": "Interruptions would break the SLA.",
          "ko": "중단되면 SLA를 어깁니다."
        },
        "D": {
          "en": "Must run continuously.",
          "ko": "계속 실행되어야 합니다."
        }
      }
    },
    {
      "id": "real8-55",
      "number": 55,
      "domain": "secure",
      "tags": [
        "AWS Directory Service",
        "Forest Trust",
        "Windows Authentication"
      ],
      "question": {
        "en": "A company runs Amazon RDS for SQL Server and wants employees to log in with their existing on-premises Active Directory credentials using Windows Authentication.\nWhich solution meets this requirement?",
        "ko": "회사는 Amazon RDS for SQL Server를 운영하며, 직원이 Windows 인증으로 기존 온프레미스 Active Directory 자격 증명을 써서 로그인하기를 원합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create database users with the same names",
          "ko": "같은 이름의 DB 사용자를 만든다"
        },
        {
          "k": "B",
          "en": "Use Amazon Cognito",
          "ko": "Amazon Cognito를 쓴다"
        },
        {
          "k": "C",
          "en": "Use IAM database authentication",
          "ko": "IAM DB 인증을 쓴다"
        },
        {
          "k": "D",
          "en": "Join the RDS instance to an AWS Managed Microsoft AD directory that has a trust relationship with the on-premises AD",
          "ko": "온프레미스 AD와 신뢰 관계를 맺은 AWS Managed Microsoft AD 디렉터리에 RDS 인스턴스를 가입시킨다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "RDS for SQL Server supports Windows Authentication through **AWS Managed Microsoft AD**; a **forest trust** with the on-premises AD lets existing corporate users sign in.",
        "ko": "RDS for SQL Server는 **AWS Managed Microsoft AD**를 통한 Windows 인증을 지원하며, 온프레미스 AD와 **포리스트 신뢰**를 맺으면 기존 회사 사용자가 로그인할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Separate passwords, not AD authentication.",
          "ko": "별도 암호일 뿐 AD 인증이 아닙니다."
        },
        "B": {
          "en": "For app users, not Windows Authentication.",
          "ko": "앱 사용자용이지 Windows 인증이 아닙니다."
        },
        "C": {
          "en": "Not supported for SQL Server and not AD credentials.",
          "ko": "SQL Server에서 지원되지 않고 AD 자격 증명도 아닙니다."
        }
      }
    },
    {
      "id": "real8-56",
      "number": 56,
      "domain": "resilient",
      "tags": [
        "AWS Step Functions",
        "Saga Pattern",
        "Compensating Transactions"
      ],
      "question": {
        "en": "A travel booking workflow reserves a flight, a hotel and a rental car through three different services. If the car reservation fails, the flight and hotel reservations must be canceled automatically.\nWhich solution implements this reliably?",
        "ko": "여행 예약 워크플로가 서로 다른 서비스 세 개로 항공편, 호텔, 렌터카를 예약합니다. 렌터카 예약이 실패하면 항공편과 호텔 예약을 자동으로 취소해야 합니다.\n이를 안정적으로 구현하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A Step Functions workflow that uses Catch on each step to run compensating cancel steps (saga pattern)",
          "ko": "단계마다 Catch로 보상 취소 단계를 실행하는 Step Functions 워크플로(사가 패턴)"
        },
        {
          "k": "B",
          "en": "Amazon SNS fan-out to the three services",
          "ko": "세 서비스로의 Amazon SNS 팬아웃"
        },
        {
          "k": "C",
          "en": "Three independent SQS queues",
          "ko": "독립적인 SQS 대기열 세 개"
        },
        {
          "k": "D",
          "en": "A single Lambda function that calls all three services",
          "ko": "세 서비스를 모두 호출하는 Lambda 함수 하나"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "The **saga pattern** in **Step Functions** uses `Catch` blocks to trigger compensating actions (cancel flight, cancel hotel) when a later step fails, with built-in state tracking and retries.",
        "ko": "**Step Functions**의 **사가 패턴**은 뒤 단계가 실패하면 `Catch` 블록으로 보상 작업(항공 취소, 호텔 취소)을 실행하며, 상태 추적과 재시도도 기본 제공합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Parallel delivery with no rollback logic.",
          "ko": "롤백 로직 없이 병렬로 전달할 뿐입니다."
        },
        "C": {
          "en": "No coordination or compensation.",
          "ko": "조율이나 보상이 없습니다."
        },
        "D": {
          "en": "Partial failures and timeouts are hard to handle reliably.",
          "ko": "부분 실패와 시간 초과를 안정적으로 다루기 어렵습니다."
        }
      }
    },
    {
      "id": "real8-57",
      "number": 57,
      "domain": "secure",
      "tags": [
        "Amazon ECS",
        "Task Role",
        "Task Execution Role"
      ],
      "question": {
        "en": "An ECS task on Fargate pulls a private image from Amazon ECR and sends logs to CloudWatch, and the application code inside the container must read items from a DynamoDB table.\nWhere should the DynamoDB read permission be granted?",
        "ko": "Fargate의 ECS 작업이 Amazon ECR에서 비공개 이미지를 받고 CloudWatch로 로그를 보내며, 컨테이너 안의 애플리케이션 코드는 DynamoDB 테이블의 항목을 읽어야 합니다.\nDynamoDB 읽기 권한은 어디에 부여해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "The task role",
          "ko": "작업 역할"
        },
        {
          "k": "B",
          "en": "The ECS service-linked role",
          "ko": "ECS 서비스 연결 역할"
        },
        {
          "k": "C",
          "en": "The task execution role",
          "ko": "작업 실행 역할"
        },
        {
          "k": "D",
          "en": "An IAM user whose keys are passed as environment variables",
          "ko": "키를 환경 변수로 넘기는 IAM 사용자"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "The **task role** provides credentials to the application code in the container. The **task execution role** is used by the ECS agent to pull images, fetch secrets and write logs.",
        "ko": "**작업 역할**은 컨테이너 안 애플리케이션 코드에 자격 증명을 줍니다. **작업 실행 역할**은 ECS 에이전트가 이미지를 받고, 비밀을 가져오고, 로그를 쓰는 데 씁니다."
      },
      "why_wrong": {
        "B": {
          "en": "Lets ECS manage resources on your behalf.",
          "ko": "ECS가 대신 리소스를 관리하는 데 씁니다."
        },
        "C": {
          "en": "Used by ECS itself, not by the application code.",
          "ko": "ECS 자체가 쓰는 역할이지 애플리케이션 코드용이 아닙니다."
        },
        "D": {
          "en": "Long-term keys are insecure.",
          "ko": "장기 키는 안전하지 않습니다."
        }
      }
    },
    {
      "id": "real8-58",
      "number": 58,
      "domain": "performance",
      "tags": [
        "Amazon API Gateway",
        "Direct Service Integration",
        "Latency Reduction"
      ],
      "question": {
        "en": "An API Gateway REST API uses a Lambda function that only takes the request body and writes it as an item to a DynamoDB table, with no other logic. The team wants to reduce latency and the number of components.\nWhich change meets this goal?",
        "ko": "API Gateway REST API가 요청 본문을 받아 DynamoDB 테이블에 항목으로 쓰기만 하고 다른 로직은 없는 Lambda 함수를 씁니다. 팀은 지연과 구성 요소 수를 줄이고 싶어 합니다.\n이 목표를 충족하는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add DAX",
          "ko": "DAX를 추가한다"
        },
        {
          "k": "B",
          "en": "Put an SQS queue between Lambda and DynamoDB",
          "ko": "Lambda와 DynamoDB 사이에 SQS 대기열을 둔다"
        },
        {
          "k": "C",
          "en": "Use an API Gateway AWS service integration that calls DynamoDB PutItem directly with a mapping template",
          "ko": "매핑 템플릿으로 DynamoDB PutItem을 직접 호출하는 API Gateway AWS 서비스 통합을 쓴다"
        },
        {
          "k": "D",
          "en": "Increase Lambda memory",
          "ko": "Lambda 메모리를 늘린다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "API Gateway can call many AWS services **directly** through service integrations; removing a pass-through Lambda cuts invocation latency, cold starts and cost.",
        "ko": "API Gateway는 서비스 통합으로 많은 AWS 서비스를 **직접** 호출할 수 있습니다. 단순 전달용 Lambda를 없애면 호출 지연, 콜드 스타트, 비용이 줄어듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Speeds reads, not writes.",
          "ko": "읽기를 빠르게 할 뿐 쓰기와 무관합니다."
        },
        "B": {
          "en": "Adds another component.",
          "ko": "구성 요소가 하나 더 늘어납니다."
        },
        "D": {
          "en": "Still an extra hop.",
          "ko": "여전히 한 단계가 더 있습니다."
        }
      }
    },
    {
      "id": "real8-59",
      "number": 59,
      "domain": "cost",
      "tags": [
        "Data Transfer",
        "Inter-Region Charges",
        "Co-location"
      ],
      "question": {
        "en": "A nightly job on EC2 in us-west-2 reads 30 TB from an S3 bucket in eu-west-1, processes it and writes results back to the same bucket. Data transfer charges dominate the bill.\nWhich change reduces cost the MOST?",
        "ko": "us-west-2의 EC2에서 매일 밤 실행되는 작업이 eu-west-1의 S3 버킷에서 30TB를 읽어 처리하고 같은 버킷에 결과를 다시 씁니다. 데이터 전송 요금이 비용 대부분입니다.\n비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a NAT gateway",
          "ko": "NAT 게이트웨이를 쓴다"
        },
        {
          "k": "B",
          "en": "Compress the data after transfer",
          "ko": "전송 후 데이터를 압축한다"
        },
        {
          "k": "C",
          "en": "Run the processing in eu-west-1, the same Region as the bucket",
          "ko": "버킷과 같은 리전인 eu-west-1에서 처리한다"
        },
        {
          "k": "D",
          "en": "Enable S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration을 켠다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Data transfer between S3 and EC2 **in the same Region** is free, while cross-Region transfer is charged per GB. Moving compute next to the data removes those charges.",
        "ko": "**같은 리전** 안의 S3와 EC2 간 데이터 전송은 무료이고, 리전 간 전송은 GB당 과금됩니다. 컴퓨팅을 데이터 옆으로 옮기면 그 요금이 사라집니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds processing charges.",
          "ko": "처리 요금이 추가됩니다."
        },
        "B": {
          "en": "The transfer still happens uncompressed.",
          "ko": "전송은 여전히 압축 없이 일어납니다."
        },
        "D": {
          "en": "Adds charges on top of transfer costs.",
          "ko": "전송 비용에 요금이 더 붙습니다."
        }
      }
    },
    {
      "id": "real8-60",
      "number": 60,
      "domain": "secure",
      "tags": [
        "AWS Shield Standard",
        "DDoS Protection",
        "Default Protection"
      ],
      "question": {
        "en": "A startup with a small budget asks what protection it has against common network and transport layer DDoS attacks (such as SYN floods and UDP reflection) for its CloudFront distribution and Route 53 hosted zone, without buying anything extra.\nWhat is correct?",
        "ko": "예산이 적은 스타트업이 추가로 아무것도 사지 않을 때, CloudFront 배포와 Route 53 호스팅 영역이 흔한 네트워크·전송 계층 DDoS 공격(SYN 플러드, UDP 반사 등)에 대해 어떤 보호를 받는지 묻습니다.\n올바른 설명은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS WAF must be enabled to get any DDoS protection",
          "ko": "DDoS 보호를 받으려면 AWS WAF를 켜야 한다"
        },
        {
          "k": "B",
          "en": "No protection exists without Shield Advanced",
          "ko": "Shield Advanced 없이는 보호가 없다"
        },
        {
          "k": "C",
          "en": "Amazon GuardDuty blocks DDoS attacks",
          "ko": "Amazon GuardDuty가 DDoS 공격을 막는다"
        },
        {
          "k": "D",
          "en": "AWS Shield Standard automatically protects them at no additional cost",
          "ko": "AWS Shield Standard가 추가 비용 없이 자동으로 보호한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Shield Standard** is included for all AWS customers and protects against the most common layer 3/4 DDoS attacks, especially for CloudFront and Route 53. **Shield Advanced** adds response team support, cost protection and more.",
        "ko": "**Shield Standard**는 모든 AWS 고객에게 포함되며, 특히 CloudFront와 Route 53에서 가장 흔한 3·4계층 DDoS 공격을 막습니다. **Shield Advanced**는 대응팀 지원, 비용 보호 등을 더합니다."
      },
      "why_wrong": {
        "A": {
          "en": "WAF handles layer 7 rules; layer 3/4 protection is automatic.",
          "ko": "WAF는 7계층 규칙용이고, 3·4계층 보호는 자동입니다."
        },
        "B": {
          "en": "Shield Standard is always on.",
          "ko": "Shield Standard는 항상 켜져 있습니다."
        },
        "C": {
          "en": "GuardDuty detects threats but does not block DDoS.",
          "ko": "GuardDuty는 위협을 탐지할 뿐 DDoS를 막지 않습니다."
        }
      }
    },
    {
      "id": "real8-61",
      "number": 61,
      "domain": "resilient",
      "tags": [
        "AWS Elastic Beanstalk",
        "Immutable Deployments",
        "Fast Rollback"
      ],
      "question": {
        "en": "A team deploys to an Elastic Beanstalk environment. A failed deployment last month left some instances on the new version and some on the old one, and rollback took an hour. They want each deployment on fresh instances, with quick, clean rollback if health checks fail.\nWhich deployment policy should be used?",
        "ko": "팀이 Elastic Beanstalk 환경에 배포합니다. 지난달 실패한 배포로 일부 인스턴스는 새 버전, 일부는 옛 버전에 남았고 롤백에 1시간이 걸렸습니다. 배포마다 새 인스턴스를 쓰고, 상태 확인이 실패하면 빠르고 깔끔하게 롤백하고 싶습니다.\n어떤 배포 정책을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "All at once",
          "ko": "한꺼번에(All at once)"
        },
        {
          "k": "B",
          "en": "Immutable",
          "ko": "변경 불가(Immutable)"
        },
        {
          "k": "C",
          "en": "Rolling with additional batch",
          "ko": "추가 배치를 사용한 롤링"
        },
        {
          "k": "D",
          "en": "Rolling",
          "ko": "롤링(Rolling)"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Immutable** deployments launch a full set of new instances in a temporary Auto Scaling group; if they fail health checks, they are simply terminated, leaving the original instances untouched.",
        "ko": "**변경 불가** 배포는 임시 Auto Scaling 그룹에 새 인스턴스 전체를 띄우고, 상태 확인에 실패하면 그 인스턴스만 종료하므로 원래 인스턴스는 그대로 남습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Downtime and in-place changes.",
          "ko": "중단이 생기고 제자리에서 바뀝니다."
        },
        "C": {
          "en": "Still updates existing instances in place.",
          "ko": "여전히 기존 인스턴스를 제자리에서 바꿉니다."
        },
        "D": {
          "en": "Updates existing instances in place; mixed versions on failure.",
          "ko": "기존 인스턴스를 제자리에서 바꾸므로 실패하면 버전이 섞입니다."
        }
      }
    },
    {
      "id": "real8-62",
      "number": 62,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "Presigned URL Expiration",
        "Temporary Credentials"
      ],
      "question": {
        "en": "An application running on EC2 with an instance role generates S3 presigned URLs valid for 7 days. Users report that links stop working after a few hours.\nWhat is the cause?",
        "ko": "인스턴스 역할을 쓰는 EC2 애플리케이션이 7일 동안 유효한 S3 미리 서명된 URL을 만듭니다. 사용자는 몇 시간 뒤 링크가 동작하지 않는다고 말합니다.\n원인은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 limits presigned URLs to 1 hour",
          "ko": "S3는 미리 서명된 URL을 1시간으로 제한한다"
        },
        {
          "k": "B",
          "en": "A presigned URL stops working when the temporary credentials used to sign it expire, regardless of the requested expiration",
          "ko": "미리 서명된 URL은 요청한 만료와 관계없이 서명에 쓴 임시 자격 증명이 만료되면 동작을 멈춘다"
        },
        {
          "k": "C",
          "en": "CloudFront cached an error",
          "ko": "CloudFront가 오류를 캐시했다"
        },
        {
          "k": "D",
          "en": "The bucket has versioning enabled",
          "ko": "버킷에 버전 관리가 켜져 있다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A presigned URL is valid only while the **signing credentials** are valid. Role session credentials last hours, so for long-lived links use an identity with longer-lived credentials or issue links on demand.",
        "ko": "미리 서명된 URL은 **서명한 자격 증명**이 유효한 동안만 유효합니다. 역할 세션 자격 증명은 몇 시간짜리이므로, 오래가는 링크가 필요하면 더 오래 유효한 자격 증명을 쓰거나 필요할 때마다 링크를 발급해야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Up to 7 days is allowed with SigV4.",
          "ko": "SigV4로 최대 7일까지 가능합니다."
        },
        "C": {
          "en": "No CloudFront is involved.",
          "ko": "CloudFront는 관여하지 않습니다."
        },
        "D": {
          "en": "Unrelated.",
          "ko": "무관합니다."
        }
      }
    },
    {
      "id": "real8-63",
      "number": 63,
      "domain": "performance",
      "tags": [
        "AWS Snowball Edge",
        "Large Data Transfer",
        "Transfer Time"
      ],
      "question": {
        "en": "A company must move 400 TB from its data center to S3 within three weeks. Its internet connection is 1 Gbps and is already about 50% used by business traffic.\nWhich solution meets the deadline?",
        "ko": "회사는 데이터 센터에서 S3로 400TB를 3주 안에 옮겨야 합니다. 인터넷 연결은 1Gbps이고, 이미 업무 트래픽이 약 50%를 쓰고 있습니다.\n마감을 맞추는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Upload over the internet with multipart uploads",
          "ko": "멀티파트 업로드로 인터넷으로 올린다"
        },
        {
          "k": "B",
          "en": "Use multiple AWS Snowball Edge Storage Optimized devices",
          "ko": "AWS Snowball Edge Storage Optimized 장치 여러 대를 쓴다"
        },
        {
          "k": "C",
          "en": "Order a new 10 Gbps Direct Connect connection",
          "ko": "새 10Gbps Direct Connect 연결을 주문한다"
        },
        {
          "k": "D",
          "en": "Use S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration을 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "At about 500 Mbps available, 400 TB would take roughly **75 days** online. **Snowball Edge** devices move the data physically within the deadline.",
        "ko": "쓸 수 있는 대역폭이 약 500Mbps라 온라인으로는 400TB에 대략 **75일**이 걸립니다. **Snowball Edge** 장치는 데이터를 물리적으로 옮겨 마감 안에 끝냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Bandwidth is the limit; far too slow.",
          "ko": "대역폭이 한계라 너무 느립니다."
        },
        "C": {
          "en": "Provisioning often takes weeks to months.",
          "ko": "구축에 몇 주에서 몇 달이 걸리는 경우가 많습니다."
        },
        "D": {
          "en": "Cannot exceed the local link's capacity.",
          "ko": "로컬 회선 용량을 넘을 수 없습니다."
        }
      }
    },
    {
      "id": "real8-64",
      "number": 64,
      "domain": "cost",
      "tags": [
        "Amazon S3",
        "Shared Reference Data",
        "EBS Duplication"
      ],
      "question": {
        "en": "Thirty EC2 instances each keep their own copy of a 5 TB read-only reference dataset on a gp3 volume. The dataset is updated monthly, and the application can read objects through the AWS SDK.\nWhich change reduces storage cost the MOST?",
        "ko": "EC2 인스턴스 30대가 각자 gp3 볼륨에 5TB 읽기 전용 참조 데이터 세트 사본을 둡니다. 데이터 세트는 매월 갱신되며, 애플리케이션은 AWS SDK로 객체를 읽을 수 있습니다.\n스토리지 비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use io2 volumes",
          "ko": "io2 볼륨을 쓴다"
        },
        {
          "k": "B",
          "en": "Use larger gp3 volumes",
          "ko": "더 큰 gp3 볼륨을 쓴다"
        },
        {
          "k": "C",
          "en": "Take daily snapshots",
          "ko": "매일 스냅샷을 만든다"
        },
        {
          "k": "D",
          "en": "Store one copy in Amazon S3 and have all instances read from it",
          "ko": "Amazon S3에 사본 하나만 두고 모든 인스턴스가 거기서 읽게 한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Thirty copies on EBS mean paying for 150 TB of block storage. **One copy in S3**, at a lower per-GB price, serves all instances.",
        "ko": "EBS에 사본 30개면 150TB의 블록 스토리지 비용을 냅니다. GB당 더 싼 **S3에 사본 하나**를 두면 모든 인스턴스가 함께 씁니다."
      },
      "why_wrong": {
        "A": {
          "en": "More expensive.",
          "ko": "더 비쌉니다."
        },
        "B": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        },
        "C": {
          "en": "Adds snapshot cost.",
          "ko": "스냅샷 비용이 늘어납니다."
        }
      }
    },
    {
      "id": "real8-65",
      "number": 65,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "WordPress",
        "Amazon EFS",
        "RDS Multi-AZ"
      ],
      "question": {
        "en": "A WordPress site runs on one EC2 instance with MySQL on the same instance and uploaded media on the local disk. The company wants to run multiple web instances across AZs and survive an AZ failure.\nWhich actions should be taken? (Choose two.)",
        "ko": "WordPress 사이트가 EC2 인스턴스 하나에서 실행되며, MySQL도 같은 인스턴스에 있고 업로드된 미디어는 로컬 디스크에 있습니다. 회사는 여러 AZ에 웹 인스턴스를 여러 대 두고 AZ 장애를 견디고 싶습니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the shared wp-content media on Amazon EFS mounted by all web instances",
          "ko": "공유 wp-content 미디어를 모든 웹 인스턴스가 마운트하는 Amazon EFS에 둔다"
        },
        {
          "k": "B",
          "en": "Use instance store for media",
          "ko": "미디어에 인스턴스 스토어를 쓴다"
        },
        {
          "k": "C",
          "en": "Copy media to each instance's EBS volume nightly",
          "ko": "매일 밤 미디어를 인스턴스마다의 EBS 볼륨에 복사한다"
        },
        {
          "k": "D",
          "en": "Move the database to Amazon RDS for MySQL (or Aurora) with Multi-AZ",
          "ko": "DB를 다중 AZ의 Amazon RDS for MySQL(또는 Aurora)로 옮긴다"
        },
        {
          "k": "E",
          "en": "Keep MySQL on each web instance",
          "ko": "웹 인스턴스마다 MySQL을 둔다"
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "Externalizing state is the key: a **Multi-AZ managed database** and **EFS** shared file storage let any number of web instances across AZs serve the same site.",
        "ko": "핵심은 상태를 밖으로 빼는 것입니다. **다중 AZ 관리형 DB**와 **EFS** 공유 파일 스토리지를 쓰면 여러 AZ의 웹 인스턴스가 몇 대든 같은 사이트를 제공할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Ephemeral and not shared.",
          "ko": "임시 스토리지이고 공유되지 않습니다."
        },
        "C": {
          "en": "Data diverges between instances.",
          "ko": "인스턴스마다 데이터가 달라집니다."
        },
        "E": {
          "en": "Separate databases would be inconsistent.",
          "ko": "DB가 따로 놀아 일관성이 깨집니다."
        }
      }
    }
  ]
});

/* 같은 문제를 실전 시험 세트 목록에도 노출한다 (mock-exams.js 다음에 로드되어야 함). */
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "real8",
  title: "실전 모의고사 19",
  note: "실전 난이도 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
