/* 실전 모의고사 19
 * 실제 SAA-C03 출제 범위·난이도 분포를 따라 새로 만든 실전형 세트 (오답 통계와 무관하게 전 범위를 고르게 출제).
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 * 2026-12 개편: 덤프처럼 상황·제약을 주고 고르게 하며, 오답도 실제로 쓰이는 그럴듯한 해법(조건 하나를 못 맞춤)으로 구성.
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
      "id": "real8-v2-1",
      "number": 1,
      "domain": "resilient",
      "tags": [
        "Amazon Aurora",
        "Aurora Replicas",
        "Failover Time"
      ],
      "question": {
        "en": "An Aurora MySQL cluster has only a writer instance. When the writer failed, Aurora took about 10 minutes to create a new instance, and the application was down the whole time. The company wants failover in about 30 seconds.\nWhich solution will meet these requirements?",
        "ko": "Aurora MySQL 클러스터에 쓰기 인스턴스 하나만 있습니다. 쓰기 인스턴스가 장애 나자 Aurora가 새 인스턴스를 만드는 데 약 10분이 걸렸고, 그동안 애플리케이션이 내내 다운되었습니다. 회사는 약 30초 안의 장애 조치를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Backtrack on the cluster with a 24-hour window.",
          "ko": "24시간 창으로 클러스터에 Backtrack을 켠다."
        },
        {
          "k": "B",
          "en": "Increase the backup retention period of the cluster to 35 days.",
          "ko": "클러스터의 백업 보존 기간을 35일로 늘린다."
        },
        {
          "k": "C",
          "en": "Add an Aurora Replica in a different Availability Zone.",
          "ko": "다른 가용 영역에 Aurora 복제본을 추가한다."
        },
        {
          "k": "D",
          "en": "Create a cross-Region read replica of the cluster.",
          "ko": "클러스터의 리전 간 읽기 전용 복제본을 만든다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "With an **Aurora Replica** in another AZ, Aurora **promotes the replica** during a failure, usually in about 30 seconds, instead of creating a new writer from scratch.",
        "ko": "다른 AZ에 **Aurora 복제본**이 있으면 Aurora가 장애 시 새 쓰기 인스턴스를 처음부터 만들지 않고 **복제본을 승격**하며, 보통 약 30초 걸립니다."
      },
      "why_wrong": {
        "A": {
          "en": "Backtrack rewinds data; it does not provide a standby instance.",
          "ko": "Backtrack은 데이터를 되감을 뿐 대기 인스턴스를 제공하지 않습니다."
        },
        "B": {
          "en": "Backups help recovery from data loss, not fast failover.",
          "ko": "백업은 데이터 손실 복구에 도움이 될 뿐 빠른 장애 조치와는 무관합니다."
        },
        "D": {
          "en": "Promoting a cross-Region replica is a manual, slower DR step, not in-Region failover.",
          "ko": "리전 간 복제본 승격은 수동이고 느린 DR 단계이지, 리전 안의 장애 조치가 아닙니다."
        }
      }
    },
    {
      "id": "real8-v2-2",
      "number": 2,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "Cross-Account Access",
        "SSE-KMS Objects"
      ],
      "question": {
        "en": "Account B was granted s3:GetObject on a bucket in account A through a bucket policy, and a role in account B also allows s3:GetObject. Downloads still fail with Access Denied. The objects are encrypted with a customer managed KMS key in account A.\nWhich change will fix the problem?",
        "ko": "계정 B는 버킷 정책으로 계정 A 버킷의 s3:GetObject 권한을 받았고, 계정 B의 역할도 s3:GetObject를 허용합니다. 그래도 다운로드가 Access Denied로 실패합니다. 객체는 계정 A의 고객 관리형 KMS 키로 암호화되어 있습니다.\n어떤 변경이 문제를 해결합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change the bucket's Object Ownership setting to bucket owner enforced.",
          "ko": "버킷의 객체 소유권 설정을 버킷 소유자 강제로 바꾼다."
        },
        {
          "k": "B",
          "en": "Grant the role kms:Decrypt in both the key policy and IAM.",
          "ko": "키 정책과 IAM 모두에서 역할에 kms:Decrypt를 준다."
        },
        {
          "k": "C",
          "en": "Turn off S3 Block Public Access settings on the bucket in account A.",
          "ko": "계정 A 버킷의 S3 퍼블릭 액세스 차단 설정을 끈다."
        },
        {
          "k": "D",
          "en": "Add the role in account B to the bucket ACL with READ permission.",
          "ko": "계정 B의 역할을 READ 권한으로 버킷 ACL에 추가한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Reading an SSE-KMS object also requires **kms:Decrypt** on the key. For cross-account use, the **key policy** in account A must allow account B, and the role's **IAM policy** must also allow kms:Decrypt.",
        "ko": "SSE-KMS 객체를 읽으려면 키에 대한 **kms:Decrypt**도 필요합니다. 교차 계정에서는 계정 A의 **키 정책**이 계정 B를 허용하고, 역할의 **IAM 정책**도 kms:Decrypt를 허용해야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Ownership settings affect ACLs and who owns new objects, not KMS permissions.",
          "ko": "소유권 설정은 ACL과 새 객체 소유자에 영향을 줄 뿐 KMS 권한과는 무관합니다."
        },
        "C": {
          "en": "Block Public Access does not block access granted to a specific account.",
          "ko": "퍼블릭 액세스 차단은 특정 계정에 준 접근을 막지 않습니다."
        },
        "D": {
          "en": "The S3 permission is already granted; the missing permission is on the KMS key.",
          "ko": "S3 권한은 이미 있고, 빠진 권한은 KMS 키에 대한 것입니다."
        }
      }
    },
    {
      "id": "real8-v2-3",
      "number": 3,
      "domain": "cost",
      "tags": [
        "Choose two",
        "Amazon ECS",
        "Fargate Spot",
        "Compute Savings Plans"
      ],
      "question": {
        "en": "A company runs containers on AWS Fargate. About 60% of usage is customer-facing services that run steadily 24/7, and 40% is interruptible batch jobs with variable volume. The company plans to stay on Fargate for at least 3 years.\nWhich combination of actions will reduce costs the MOST? (Choose two.)",
        "ko": "회사는 AWS Fargate에서 컨테이너를 실행합니다. 사용량의 약 60%는 24시간 꾸준한 고객용 서비스이고, 40%는 양이 변하는 중단 가능한 배치 작업입니다. 회사는 최소 3년간 Fargate에 머물 계획입니다.\n비용을 가장 많이 줄이는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Purchase EC2 Instance Savings Plans for the Fargate usage.",
          "ko": "Fargate 사용량에 대해 EC2 Instance Savings Plans를 구매한다."
        },
        {
          "k": "B",
          "en": "Run the batch jobs on Fargate Spot capacity.",
          "ko": "배치 작업을 Fargate Spot 용량에서 실행한다."
        },
        {
          "k": "C",
          "en": "Run the customer-facing services on Fargate Spot capacity.",
          "ko": "고객용 서비스를 Fargate Spot 용량에서 실행한다."
        },
        {
          "k": "D",
          "en": "Purchase Reserved Instances to cover the Fargate tasks.",
          "ko": "Fargate 작업을 감당하도록 예약 인스턴스를 구매한다."
        },
        {
          "k": "E",
          "en": "Purchase a 3-year Compute Savings Plan for the steady usage.",
          "ko": "꾸준한 사용량에 대해 3년 Compute Savings Plan을 구매한다."
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "**Compute Savings Plans** apply to Fargate and discount the steady 60%. **Fargate Spot** gives large discounts for interruptible batch jobs.",
        "ko": "**Compute Savings Plans**는 Fargate에 적용되어 꾸준한 60%를 할인합니다. **Fargate Spot**은 중단 가능한 배치 작업에 큰 할인을 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "EC2 Instance Savings Plans apply only to EC2 instances, not Fargate.",
          "ko": "EC2 Instance Savings Plans는 EC2 인스턴스에만 적용되고 Fargate에는 적용되지 않습니다."
        },
        "C": {
          "en": "Customer-facing services cannot tolerate Spot interruptions.",
          "ko": "고객용 서비스는 스팟 중단을 견딜 수 없습니다."
        },
        "D": {
          "en": "Reserved Instances do not apply to Fargate.",
          "ko": "예약 인스턴스는 Fargate에 적용되지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-4",
      "number": 4,
      "domain": "performance",
      "tags": [
        "Amazon Aurora",
        "MySQL Compatibility",
        "Throughput"
      ],
      "question": {
        "en": "An RDS for MySQL database is reaching its write throughput limits, and its five read replicas have several minutes of replication lag. The application must stay MySQL compatible, and the company wants higher throughput and lower replica lag with minimal code changes.\nWhich solution will meet these requirements?",
        "ko": "RDS for MySQL 데이터베이스가 쓰기 처리량 한계에 다다르고 있고, 읽기 전용 복제본 5개에 몇 분의 복제 지연이 있습니다. 애플리케이션은 MySQL과 호환되어야 하고, 회사는 최소한의 코드 변경으로 더 높은 처리량과 더 낮은 복제 지연을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Migrate to Amazon Aurora MySQL with Aurora Replicas.",
          "ko": "Aurora 복제본을 둔 Amazon Aurora MySQL로 마이그레이션한다."
        },
        {
          "k": "B",
          "en": "Add five more RDS read replicas to spread the reads.",
          "ko": "읽기를 분산하도록 RDS 읽기 전용 복제본 5개를 더 추가한다."
        },
        {
          "k": "C",
          "en": "Migrate to Amazon DynamoDB with on-demand capacity.",
          "ko": "온디맨드 용량의 Amazon DynamoDB로 마이그레이션한다."
        },
        {
          "k": "D",
          "en": "Enable Multi-AZ on the primary RDS for MySQL instance.",
          "ko": "기본 RDS for MySQL 인스턴스에 다중 AZ를 켠다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Aurora MySQL** is MySQL compatible, provides higher throughput than standard MySQL, and its replicas share the cluster storage, so **replica lag is usually under 100 ms**.",
        "ko": "**Aurora MySQL**은 MySQL과 호환되고 표준 MySQL보다 처리량이 높으며, 복제본이 클러스터 스토리지를 공유해 **복제 지연이 보통 100ms 미만**입니다."
      },
      "why_wrong": {
        "B": {
          "en": "More replicas do not raise write throughput and add more replication load.",
          "ko": "복제본을 늘려도 쓰기 처리량은 오르지 않고 복제 부하만 늘어납니다."
        },
        "C": {
          "en": "DynamoDB is not MySQL compatible and requires a rewrite.",
          "ko": "DynamoDB는 MySQL과 호환되지 않아 재작성이 필요합니다."
        },
        "D": {
          "en": "Multi-AZ adds availability, not write throughput or replica speed.",
          "ko": "다중 AZ는 가용성을 더할 뿐 쓰기 처리량이나 복제 속도와는 무관합니다."
        }
      }
    },
    {
      "id": "real8-v2-5",
      "number": 5,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Amazon SQS",
        "Amazon SNS",
        "Encrypted Queue"
      ],
      "question": {
        "en": "An SQS queue subscribed to an SNS topic must be encrypted at rest. After the team enabled SSE with the AWS managed key aws/sqs, SNS could no longer deliver messages to the queue.\nWhich combination of steps will fix the problem? (Choose two.)",
        "ko": "SNS 주제를 구독한 SQS 대기열은 저장 시 암호화되어야 합니다. 팀이 AWS 관리형 키 aws/sqs로 SSE를 켠 뒤, SNS가 더 이상 대기열에 메시지를 전달하지 못합니다.\n문제를 해결하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Encrypt the queue with a customer managed KMS key instead of aws/sqs.",
          "ko": "aws/sqs 대신 고객 관리형 KMS 키로 대기열을 암호화한다."
        },
        {
          "k": "B",
          "en": "Disable SSE on the queue, and enable encryption on the SNS topic only.",
          "ko": "대기열의 SSE를 끄고, SNS 주제에서만 암호화를 켠다."
        },
        {
          "k": "C",
          "en": "Add sqs:SendMessage for SNS to the AWS managed key policy.",
          "ko": "AWS 관리형 키 정책에 SNS용 sqs:SendMessage를 추가한다."
        },
        {
          "k": "D",
          "en": "Allow sns.amazonaws.com to use kms:GenerateDataKey and kms:Decrypt in the key policy.",
          "ko": "키 정책에서 sns.amazonaws.com이 kms:GenerateDataKey와 kms:Decrypt를 쓰도록 허용한다."
        },
        {
          "k": "E",
          "en": "Change the queue to a FIFO queue.",
          "ko": "대기열을 FIFO 대기열로 바꾼다."
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "The policy of an AWS managed key cannot be edited, so SNS cannot be allowed to use aws/sqs. Use a **customer managed key** whose **key policy** allows **sns.amazonaws.com** to call kms:GenerateDataKey and kms:Decrypt.",
        "ko": "AWS 관리형 키의 정책은 수정할 수 없어 SNS가 aws/sqs를 쓰도록 허용할 수 없습니다. **sns.amazonaws.com**이 kms:GenerateDataKey와 kms:Decrypt를 호출하도록 **키 정책**에서 허용한 **고객 관리형 키**를 써야 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "The queue must be encrypted at rest, so SSE cannot be turned off.",
          "ko": "대기열은 저장 시 암호화되어야 하므로 SSE를 끌 수 없습니다."
        },
        "C": {
          "en": "AWS managed key policies cannot be edited, and sqs:SendMessage is not a KMS permission.",
          "ko": "AWS 관리형 키 정책은 수정할 수 없고, sqs:SendMessage는 KMS 권한이 아닙니다."
        },
        "E": {
          "en": "Queue type does not affect KMS permissions.",
          "ko": "대기열 유형은 KMS 권한에 영향을 주지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-6",
      "number": 6,
      "domain": "performance",
      "tags": [
        "Application Load Balancer",
        "Path-Based Routing",
        "Microservices"
      ],
      "question": {
        "en": "A company is splitting a monolith into /orders, /users, and /search services, each in its own Auto Scaling group with different scaling needs. All services must be reachable under the same domain name with one TLS certificate.\nWhich solution will meet these requirements?",
        "ko": "회사는 모놀리스를 /orders, /users, /search 서비스로 나누고, 각각 확장 요구가 다른 자체 Auto Scaling 그룹에 둡니다. 모든 서비스는 TLS 인증서 하나로 같은 도메인 이름 아래에서 접근할 수 있어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a Network Load Balancer for each service with its own DNS name.",
          "ko": "서비스마다 자체 DNS 이름이 있는 Network Load Balancer를 만든다."
        },
        {
          "k": "B",
          "en": "Use Route 53 weighted records to split traffic among the three groups.",
          "ko": "Route 53 가중치 기반 레코드로 세 그룹에 트래픽을 나눈다."
        },
        {
          "k": "C",
          "en": "Register all instances in one target group behind one ALB listener.",
          "ko": "모든 인스턴스를 ALB 리스너 하나 뒤의 대상 그룹 하나에 등록한다."
        },
        {
          "k": "D",
          "en": "Use one ALB with path-based rules and separate target groups.",
          "ko": "경로 기반 규칙과 별도 대상 그룹이 있는 ALB 하나를 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "An **ALB** with **path-based routing** rules sends /orders, /users, and /search to **separate target groups**, so each service scales independently behind one domain and certificate.",
        "ko": "**경로 기반 라우팅** 규칙이 있는 **ALB**는 /orders, /users, /search를 **별도 대상 그룹**으로 보내므로, 각 서비스가 도메인과 인증서 하나 뒤에서 독립적으로 확장됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Separate NLBs mean separate DNS names, and NLBs cannot route by path.",
          "ko": "NLB를 따로 두면 DNS 이름이 달라지고, NLB는 경로로 라우팅할 수 없습니다."
        },
        "B": {
          "en": "DNS weights cannot route by URL path.",
          "ko": "DNS 가중치는 URL 경로로 라우팅할 수 없습니다."
        },
        "C": {
          "en": "One target group sends every path to every instance, so services cannot scale separately.",
          "ko": "대상 그룹 하나는 모든 경로를 모든 인스턴스로 보내 서비스를 따로 확장할 수 없습니다."
        }
      }
    },
    {
      "id": "real8-v2-7",
      "number": 7,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "DNS Endpoint",
        "Multi-AZ Failover"
      ],
      "question": {
        "en": "After an RDS Multi-AZ failover, other applications recovered within 1 to 2 minutes, but one application kept failing until it was restarted. Its configuration file contains the IP address of the database instead of the endpoint name.\nWhat should a solutions architect recommend?",
        "ko": "RDS 다중 AZ 장애 조치 뒤, 다른 애플리케이션은 1~2분 안에 복구되었는데 한 애플리케이션은 재시작할 때까지 계속 실패했습니다. 그 애플리케이션의 구성 파일에는 엔드포인트 이름이 아니라 데이터베이스 IP 주소가 들어 있습니다.\n솔루션스 아키텍트는 무엇을 권장해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Assign an Elastic IP address to the RDS instance.",
          "ko": "RDS 인스턴스에 탄력적 IP 주소를 할당한다."
        },
        {
          "k": "B",
          "en": "Connect by the RDS endpoint name with short DNS caching.",
          "ko": "짧은 DNS 캐시와 함께 RDS 엔드포인트 이름으로 연결한다."
        },
        {
          "k": "C",
          "en": "Disable Multi-AZ so that the IP address never changes.",
          "ko": "IP 주소가 절대 바뀌지 않도록 다중 AZ를 끈다."
        },
        {
          "k": "D",
          "en": "Add a read replica, and use its IP address as a fallback.",
          "ko": "읽기 전용 복제본을 추가하고, 그 IP 주소를 대체용으로 쓴다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "During a Multi-AZ failover, RDS updates the **endpoint's DNS record** to point to the new primary. Applications must connect by **DNS name** and avoid long DNS caching so that they follow the change.",
        "ko": "다중 AZ 장애 조치 중 RDS는 **엔드포인트 DNS 레코드**를 새 기본 인스턴스로 바꿉니다. 애플리케이션은 **DNS 이름**으로 연결하고 DNS를 오래 캐시하지 않아야 이 변경을 따라갑니다."
      },
      "why_wrong": {
        "A": {
          "en": "RDS instances do not support Elastic IP addresses.",
          "ko": "RDS 인스턴스는 탄력적 IP 주소를 지원하지 않습니다."
        },
        "C": {
          "en": "Removing Multi-AZ lowers availability, which is the opposite of the goal.",
          "ko": "다중 AZ를 없애면 가용성이 낮아져 목표와 정반대입니다."
        },
        "D": {
          "en": "Replica IPs can also change, and a replica is read-only.",
          "ko": "복제본 IP도 바뀔 수 있고, 복제본은 읽기 전용입니다."
        }
      }
    },
    {
      "id": "real8-v2-8",
      "number": 8,
      "domain": "secure",
      "tags": [
        "Amazon CloudFront",
        "Origin Protocol Policy",
        "End-to-End HTTPS"
      ],
      "question": {
        "en": "Viewers connect to a CloudFront distribution over HTTPS, but traffic from CloudFront to the custom origin (an ALB) uses HTTP. A new compliance rule requires encryption on every network hop.\nWhich solution will meet these requirements?",
        "ko": "뷰어는 HTTPS로 CloudFront 배포에 연결하지만, CloudFront에서 사용자 지정 원본(ALB)으로 가는 트래픽은 HTTP를 씁니다. 새 규정 준수 규칙은 모든 네트워크 구간의 암호화를 요구합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Set the viewer protocol policy to Redirect HTTP to HTTPS.",
          "ko": "뷰어 프로토콜 정책을 HTTP를 HTTPS로 리디렉션으로 설정한다."
        },
        {
          "k": "B",
          "en": "Enable field-level encryption for the request body.",
          "ko": "요청 본문에 필드 수준 암호화를 켠다."
        },
        {
          "k": "C",
          "en": "Use an HTTPS listener on the ALB with an HTTPS-only origin policy.",
          "ko": "ALB에 HTTPS 리스너를 두고 원본 정책을 HTTPS만으로 한다."
        },
        {
          "k": "D",
          "en": "Restrict the ALB security group to the CloudFront managed prefix list.",
          "ko": "ALB 보안 그룹을 CloudFront 관리형 접두사 목록으로 제한한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "The **origin protocol policy** controls the CloudFront-to-origin connection. With an **HTTPS listener** on the ALB and **HTTPS only**, both hops are encrypted.",
        "ko": "**원본 프로토콜 정책**은 CloudFront와 원본 사이의 연결을 정합니다. ALB에 **HTTPS 리스너**를 두고 **HTTPS만**으로 설정하면 두 구간이 모두 암호화됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "The viewer policy affects only the viewer-to-CloudFront hop.",
          "ko": "뷰어 정책은 뷰어와 CloudFront 사이 구간에만 영향을 줍니다."
        },
        "B": {
          "en": "Field-level encryption protects specific fields, not the whole origin connection.",
          "ko": "필드 수준 암호화는 특정 필드만 보호할 뿐 원본 연결 전체를 보호하지 않습니다."
        },
        "D": {
          "en": "Limiting sources improves access control but does not encrypt the traffic.",
          "ko": "출처를 제한하면 접근 통제는 나아지지만 트래픽은 암호화되지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-9",
      "number": 9,
      "domain": "cost",
      "tags": [
        "Zonal Reserved Instances",
        "Capacity Reservation",
        "Steady Workload"
      ],
      "question": {
        "en": "A company will run a steady fleet of m7i.2xlarge instances in one specific Availability Zone for the next 3 years. It wants a large discount and also a guarantee that the capacity will be available in that AZ.\nWhich purchase option will meet these requirements?",
        "ko": "회사는 향후 3년간 특정 AZ 하나에서 m7i.2xlarge 인스턴스 집합을 꾸준히 운영합니다. 큰 할인과 함께, 그 AZ에서 용량을 쓸 수 있다는 보장도 원합니다.\n어떤 구매 옵션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "3-year zonal Reserved Instances for that AZ",
          "ko": "그 AZ에 대한 3년 영역 예약 인스턴스"
        },
        {
          "k": "B",
          "en": "3-year Regional Reserved Instances for the Region",
          "ko": "그 리전에 대한 3년 리전 예약 인스턴스"
        },
        {
          "k": "C",
          "en": "A 3-year Compute Savings Plan for the fleet",
          "ko": "집합에 대한 3년 Compute Savings Plan"
        },
        {
          "k": "D",
          "en": "On-Demand Capacity Reservations with no other discount",
          "ko": "다른 할인 없는 온디맨드 용량 예약"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Zonal Reserved Instances** give the RI discount and also **reserve capacity** in the chosen AZ. Regional RIs and Savings Plans give discounts but no capacity reservation.",
        "ko": "**영역 예약 인스턴스**는 RI 할인과 함께 선택한 AZ에 **용량을 예약**합니다. 리전 RI와 Savings Plans는 할인은 주지만 용량은 예약하지 않습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Regional RIs are flexible across AZs but do not reserve capacity.",
          "ko": "리전 RI는 AZ 간에 유연하지만 용량을 예약하지 않습니다."
        },
        "C": {
          "en": "Savings Plans discount usage but do not reserve capacity.",
          "ko": "Savings Plans는 사용량을 할인할 뿐 용량을 예약하지 않습니다."
        },
        "D": {
          "en": "Capacity Reservations alone are billed at On-Demand rates, with no discount.",
          "ko": "용량 예약만으로는 온디맨드 요금으로 과금되고 할인이 없습니다."
        }
      }
    },
    {
      "id": "real8-v2-10",
      "number": 10,
      "domain": "performance",
      "tags": [
        "Amazon DynamoDB",
        "Key-Value at Scale",
        "Database Selection"
      ],
      "question": {
        "en": "A gaming company must store player profiles and session state, accessed by key at up to 500,000 requests per second with single-digit millisecond latency. Traffic varies widely during the day, and the company does not want to manage servers or sharding.\nWhich database will meet these requirements?",
        "ko": "게임 회사는 플레이어 프로필과 세션 상태를 저장해야 하며, 키로 초당 최대 50만 건을 한 자릿수 밀리초 지연으로 읽고 씁니다. 하루 중 트래픽 변동이 크고, 회사는 서버나 샤딩을 관리하고 싶지 않습니다.\n어떤 데이터베이스가 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon RDS for MySQL with read replicas",
          "ko": "읽기 전용 복제본이 있는 Amazon RDS for MySQL"
        },
        {
          "k": "B",
          "en": "Amazon Redshift Serverless",
          "ko": "Amazon Redshift Serverless"
        },
        {
          "k": "C",
          "en": "Amazon Neptune with read replicas",
          "ko": "읽기 전용 복제본이 있는 Amazon Neptune"
        },
        {
          "k": "D",
          "en": "Amazon DynamoDB",
          "ko": "Amazon DynamoDB"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Amazon DynamoDB** is a serverless key-value database that delivers single-digit millisecond latency at virtually any scale, with automatic partitioning and on-demand or auto-scaled capacity.",
        "ko": "**Amazon DynamoDB**는 서버리스 키-값 데이터베이스로, 자동 파티셔닝과 온디맨드 또는 자동 확장 용량으로 거의 모든 규모에서 한 자릿수 밀리초 지연을 제공합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A single MySQL writer cannot handle 500,000 writes per second without manual sharding.",
          "ko": "MySQL 쓰기 인스턴스 하나는 수동 샤딩 없이 초당 50만 건 쓰기를 감당하지 못합니다."
        },
        "B": {
          "en": "Redshift is a data warehouse for analytics, not low-latency key lookups.",
          "ko": "Redshift는 분석용 데이터 웨어하우스이지 지연이 낮은 키 조회용이 아닙니다."
        },
        "C": {
          "en": "Neptune is a graph database for relationship queries, not simple key access at this scale.",
          "ko": "Neptune은 관계 쿼리용 그래프 데이터베이스이지 이 규모의 단순 키 접근용이 아닙니다."
        }
      }
    },
    {
      "id": "real8-v2-11",
      "number": 11,
      "domain": "resilient",
      "tags": [
        "Application Load Balancer",
        "DNS Round Robin",
        "Health-Based Routing"
      ],
      "question": {
        "en": "A company publishes the IP addresses of four web servers in a Route 53 record with simple routing. When a server fails, about 25% of users get errors until someone removes the IP address manually.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "회사는 단순 라우팅으로 웹 서버 4대의 IP 주소를 Route 53 레코드에 게시합니다. 서버가 장애 나면 누군가 IP 주소를 수동으로 뺄 때까지 사용자의 약 25%가 오류를 겪습니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Lower the TTL of the record to 5 seconds.",
          "ko": "레코드의 TTL을 5초로 낮춘다."
        },
        {
          "k": "B",
          "en": "Create a CloudWatch alarm that emails the team when a server fails.",
          "ko": "서버가 장애 나면 팀에 메일을 보내는 CloudWatch 경보를 만든다."
        },
        {
          "k": "C",
          "en": "Put the servers behind an ALB, and alias the record to it.",
          "ko": "서버를 ALB 뒤에 두고, 레코드를 ALB 별칭으로 바꾼다."
        },
        {
          "k": "D",
          "en": "Use a multivalue answer record without health checks.",
          "ko": "상태 확인 없는 다중 값 응답 레코드를 쓴다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **ALB** runs **health checks** and stops sending traffic to failed targets automatically, and an **alias record** points the domain at the ALB.",
        "ko": "**ALB**는 **상태 확인**을 해서 장애 난 대상으로 트래픽을 자동으로 보내지 않고, **별칭 레코드**가 도메인을 ALB로 향하게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A low TTL helps only after someone removes the failed IP, and clients may still cache it.",
          "ko": "낮은 TTL은 누군가 장애 IP를 뺀 뒤에만 도움이 되고, 클라이언트는 여전히 캐시할 수 있습니다."
        },
        "B": {
          "en": "An email still requires a manual change.",
          "ko": "메일은 여전히 수동 변경이 필요합니다."
        },
        "D": {
          "en": "Without health checks, multivalue answers still return failed IP addresses.",
          "ko": "상태 확인이 없으면 다중 값 응답도 장애 IP를 계속 반환합니다."
        }
      }
    },
    {
      "id": "real8-v2-12",
      "number": 12,
      "domain": "secure",
      "tags": [
        "Amazon CloudFront",
        "Signed URLs",
        "Premium Content"
      ],
      "question": {
        "en": "An education company sells individual lecture videos. Each purchased video must be downloadable through CloudFront only by the buyer, for 24 hours. The S3 origin must not be reachable directly.\nWhich solution will meet these requirements?",
        "ko": "교육 회사는 강의 동영상을 개별 판매합니다. 구매한 동영상은 구매자만 CloudFront로 24시간 동안 내려받을 수 있어야 합니다. S3 원본은 직접 접근할 수 없어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Make the bucket public, and give buyers the S3 object URLs.",
          "ko": "버킷을 공개하고, 구매자에게 S3 객체 URL을 준다."
        },
        {
          "k": "B",
          "en": "Use 24-hour CloudFront signed URLs, with OAC on the origin.",
          "ko": "24시간 CloudFront 서명된 URL을 쓰고, 원본에 OAC를 쓴다."
        },
        {
          "k": "C",
          "en": "Use CloudFront geo restriction to allow only buyers' countries.",
          "ko": "CloudFront 지리적 제한으로 구매자 국가만 허용한다."
        },
        {
          "k": "D",
          "en": "Require an API key in a custom header for each request.",
          "ko": "요청마다 사용자 지정 헤더에 API 키를 요구한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**CloudFront signed URLs** grant access to one object until an expiration time, and **origin access control (OAC)** makes the bucket reachable only through CloudFront.",
        "ko": "**CloudFront 서명된 URL**은 만료 시각까지 객체 하나에 대한 접근을 주고, **원본 액세스 제어(OAC)**는 버킷을 CloudFront를 통해서만 접근할 수 있게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A public bucket lets anyone download any video at any time.",
          "ko": "공개 버킷은 누구나 언제든 어떤 동영상이든 내려받게 합니다."
        },
        "C": {
          "en": "Geo restriction allows whole countries, not individual buyers.",
          "ko": "지리적 제한은 국가 전체를 허용할 뿐 개별 구매자를 구분하지 않습니다."
        },
        "D": {
          "en": "A shared API key does not expire per purchase and can be passed to others.",
          "ko": "공유 API 키는 구매마다 만료되지 않고 다른 사람에게 넘겨줄 수 있습니다."
        }
      }
    },
    {
      "id": "real8-v2-13",
      "number": 13,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Public and Private Subnets",
        "Application Load Balancer",
        "Attack Surface"
      ],
      "question": {
        "en": "A web application runs on EC2 instances in public subnets with public IP addresses, and their security group allows HTTP from 0.0.0.0/0. The company wants to reduce the attack surface without reducing availability.\nWhich combination of changes will meet these requirements? (Choose two.)",
        "ko": "웹 애플리케이션이 퍼블릭 IP를 가진 퍼블릭 서브넷의 EC2 인스턴스에서 실행되고, 보안 그룹은 0.0.0.0/0의 HTTP를 허용합니다. 회사는 가용성을 낮추지 않고 공격 표면을 줄이려 합니다.\n이 요구 사항을 충족하는 변경 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Keep the instances in public subnets, and allow HTTP only from the office IP range.",
          "ko": "인스턴스는 퍼블릭 서브넷에 두고, 사무실 IP 범위의 HTTP만 허용한다."
        },
        {
          "k": "B",
          "en": "Move the instances to private subnets in multiple AZs, without public IPs.",
          "ko": "인스턴스를 퍼블릭 IP 없이 여러 AZ의 프라이빗 서브넷으로 옮긴다."
        },
        {
          "k": "C",
          "en": "Put an internet-facing ALB in public subnets, and allow the instances only from the ALB security group.",
          "ko": "퍼블릭 서브넷에 인터넷용 ALB를 두고, 인스턴스는 ALB 보안 그룹에서만 허용한다."
        },
        {
          "k": "D",
          "en": "Move all instances to one private subnet in a single AZ.",
          "ko": "모든 인스턴스를 단일 AZ의 프라이빗 서브넷 하나로 옮긴다."
        },
        {
          "k": "E",
          "en": "Replace the security group rules with network ACL rules.",
          "ko": "보안 그룹 규칙을 네트워크 ACL 규칙으로 바꾼다."
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": {
        "en": "Placing instances in **private subnets** removes direct internet exposure. An **internet-facing ALB** in public subnets receives traffic, and the instance security group allows only the **ALB security group**.",
        "ko": "인스턴스를 **프라이빗 서브넷**에 두면 인터넷에 직접 노출되지 않습니다. 퍼블릭 서브넷의 **인터넷용 ALB**가 트래픽을 받고, 인스턴스 보안 그룹은 **ALB 보안 그룹**만 허용합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Public users could no longer reach the site, and the instances stay exposed.",
          "ko": "일반 사용자가 사이트에 닿지 못하고, 인스턴스는 여전히 노출됩니다."
        },
        "D": {
          "en": "A single AZ reduces availability.",
          "ko": "단일 AZ는 가용성을 낮춥니다."
        },
        "E": {
          "en": "NACLs are stateless and do not reduce exposure compared with security groups.",
          "ko": "NACL은 상태 비저장이고, 보안 그룹보다 노출을 줄여 주지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-14",
      "number": 14,
      "domain": "cost",
      "tags": [
        "Amazon API Gateway",
        "Response Caching",
        "Backend Invocations"
      ],
      "question": {
        "en": "A public REST API on API Gateway returns exchange rates that change every 5 minutes. Every request invokes a Lambda function that queries DynamoDB, and the API receives 3,000 requests per second. All users receive the same response.\nWhich solution will reduce costs the MOST?",
        "ko": "API Gateway의 공개 REST API가 5분마다 바뀌는 환율을 반환합니다. 요청마다 DynamoDB를 조회하는 Lambda 함수가 호출되고, API는 초당 3,000건의 요청을 받습니다. 모든 사용자가 같은 응답을 받습니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable API Gateway caching with a TTL of up to 5 minutes.",
          "ko": "최대 5분 TTL로 API Gateway 캐싱을 켠다."
        },
        {
          "k": "B",
          "en": "Increase the Lambda function's memory to make each call faster.",
          "ko": "호출마다 빨라지도록 Lambda 함수의 메모리를 늘린다."
        },
        {
          "k": "C",
          "en": "Add a DAX cluster in front of the DynamoDB table.",
          "ko": "DynamoDB 테이블 앞에 DAX 클러스터를 추가한다."
        },
        {
          "k": "D",
          "en": "Configure provisioned concurrency for the Lambda function.",
          "ko": "Lambda 함수에 프로비저닝된 동시성을 구성한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**API Gateway caching** returns the stored response for repeated identical requests until the TTL expires, so Lambda and DynamoDB are invoked only once per cache period instead of 3,000 times per second.",
        "ko": "**API Gateway 캐싱**은 TTL이 끝날 때까지 같은 요청에 저장된 응답을 돌려주므로, Lambda와 DynamoDB가 초당 3,000번이 아니라 캐시 기간마다 한 번만 호출됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Each request still invokes Lambda and DynamoDB.",
          "ko": "요청마다 여전히 Lambda와 DynamoDB가 호출됩니다."
        },
        "C": {
          "en": "DAX reduces DynamoDB reads but still invokes Lambda for every request and adds a cluster.",
          "ko": "DAX는 DynamoDB 읽기를 줄이지만 여전히 요청마다 Lambda를 호출하고 클러스터가 늘어납니다."
        },
        "D": {
          "en": "Provisioned concurrency adds cost and does not reduce invocations.",
          "ko": "프로비저닝된 동시성은 비용을 더할 뿐 호출 수를 줄이지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-15",
      "number": 15,
      "domain": "resilient",
      "tags": [
        "Amazon RDS Multi-AZ",
        "Self-Managed Database",
        "Operational Overhead"
      ],
      "question": {
        "en": "A company runs MySQL on a single EC2 instance, where an administrator takes nightly backups with scripts. Management wants automatic failover to another AZ, automated backups, and patching handled by AWS, with minimal changes to the application.\nWhich solution will meet these requirements?",
        "ko": "회사는 관리자가 스크립트로 야간 백업을 하는 EC2 인스턴스 하나에서 MySQL을 운영합니다. 경영진은 다른 AZ로의 자동 장애 조치, 자동 백업, AWS가 처리하는 패치를 애플리케이션 변경을 최소화하면서 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a second EC2 instance with MySQL replication and a failover script.",
          "ko": "MySQL 복제와 장애 조치 스크립트가 있는 두 번째 EC2 인스턴스를 추가한다."
        },
        {
          "k": "B",
          "en": "Take hourly EBS snapshots of the instance with Data Lifecycle Manager.",
          "ko": "Data Lifecycle Manager로 인스턴스의 EBS 스냅샷을 매시간 만든다."
        },
        {
          "k": "C",
          "en": "Run the instance in an Auto Scaling group with a size of one.",
          "ko": "크기가 1인 Auto Scaling 그룹에서 인스턴스를 실행한다."
        },
        {
          "k": "D",
          "en": "Migrate the database to Amazon RDS for MySQL with Multi-AZ.",
          "ko": "데이터베이스를 다중 AZ의 Amazon RDS for MySQL로 마이그레이션한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**RDS for MySQL Multi-AZ** provides automatic failover to a standby in another AZ, automated backups, and managed patching, and the application keeps using MySQL.",
        "ko": "**RDS for MySQL 다중 AZ**는 다른 AZ의 대기 인스턴스로의 자동 장애 조치, 자동 백업, 관리형 패치를 제공하며, 애플리케이션은 계속 MySQL을 씁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Replication and failover scripts are more self-managed work, not less.",
          "ko": "복제와 장애 조치 스크립트는 직접 관리할 일을 줄이지 않고 오히려 늘립니다."
        },
        "B": {
          "en": "Snapshots help backups but provide no failover or patching.",
          "ko": "스냅샷은 백업에 도움이 될 뿐 장애 조치나 패치는 제공하지 않습니다."
        },
        "C": {
          "en": "A replacement instance starts empty or from an old image, and data on the old volume is not attached automatically.",
          "ko": "대체 인스턴스는 비어 있거나 오래된 이미지로 시작하고, 이전 볼륨의 데이터는 자동으로 연결되지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-16",
      "number": 16,
      "domain": "cost",
      "tags": [
        "Amazon DynamoDB",
        "Eventually Consistent Reads",
        "Read Capacity"
      ],
      "question": {
        "en": "A read-heavy DynamoDB table uses strongly consistent reads for its product listing pages. The listings can be 1 to 2 seconds out of date without any problem. The table uses provisioned capacity, and read costs are high.\nWhich change will reduce read costs the MOST?",
        "ko": "읽기 위주 DynamoDB 테이블이 상품 목록 페이지에 강력한 일관성 읽기를 씁니다. 목록은 1~2초 늦어도 아무 문제가 없습니다. 테이블은 프로비저닝된 용량을 쓰며, 읽기 비용이 높습니다.\n읽기 비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Switch the table to on-demand capacity mode.",
          "ko": "테이블을 온디맨드 용량 모드로 바꾼다."
        },
        {
          "k": "B",
          "en": "Use eventually consistent reads for the listing pages.",
          "ko": "목록 페이지에 최종 일관성 읽기를 쓴다."
        },
        {
          "k": "C",
          "en": "Change the table class to Standard-IA.",
          "ko": "테이블 클래스를 Standard-IA로 바꾼다."
        },
        {
          "k": "D",
          "en": "Create a global table replica in a second Region for reads.",
          "ko": "읽기용으로 두 번째 리전에 글로벌 테이블 복제본을 만든다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "An **eventually consistent read** consumes **half the read capacity** of a strongly consistent read, so the same traffic needs about half the RCUs.",
        "ko": "**최종 일관성 읽기**는 강력한 일관성 읽기의 **절반의 읽기 용량**을 쓰므로, 같은 트래픽에 RCU가 약 절반만 필요합니다."
      },
      "why_wrong": {
        "A": {
          "en": "On-demand is usually more expensive for steady, heavy reads.",
          "ko": "꾸준하고 많은 읽기에는 보통 온디맨드가 더 비쌉니다."
        },
        "C": {
          "en": "Standard-IA lowers storage cost but raises read and write prices.",
          "ko": "Standard-IA는 스토리지 비용을 낮추지만 읽기·쓰기 가격을 올립니다."
        },
        "D": {
          "en": "A replica adds write replication and storage costs.",
          "ko": "복제본은 쓰기 복제와 스토리지 비용을 더합니다."
        }
      }
    },
    {
      "id": "real8-v2-17",
      "number": 17,
      "domain": "resilient",
      "tags": [
        "Amazon DynamoDB",
        "Auto Scaling",
        "Predictable Ramps"
      ],
      "question": {
        "en": "A provisioned-mode DynamoDB table is sized for overnight traffic. Every morning, traffic ramps up 8 times over one hour, and requests are throttled because capacity is fixed. The ramp is gradual, and costs must stay low the rest of the day.\nWhich solution will meet these requirements?",
        "ko": "프로비저닝 모드 DynamoDB 테이블이 야간 트래픽에 맞춰져 있습니다. 매일 아침 트래픽이 1시간에 걸쳐 8배로 오르고, 용량이 고정되어 요청이 제한됩니다. 증가는 점진적이며, 나머지 시간의 비용은 낮게 유지해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Set the provisioned capacity to the morning peak for the whole day.",
          "ko": "하루 종일 프로비저닝 용량을 아침 피크로 설정한다."
        },
        {
          "k": "B",
          "en": "Add a DAX cluster to absorb the extra write traffic.",
          "ko": "추가 쓰기 트래픽을 흡수하도록 DAX 클러스터를 추가한다."
        },
        {
          "k": "C",
          "en": "Add a global secondary index to spread the read traffic.",
          "ko": "읽기 트래픽을 분산하도록 글로벌 보조 인덱스를 추가한다."
        },
        {
          "k": "D",
          "en": "Enable DynamoDB auto scaling with target utilization on the table.",
          "ko": "목표 사용률로 테이블에 DynamoDB 자동 확장을 켠다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**DynamoDB auto scaling** adjusts provisioned capacity to keep utilization near a target, which handles gradual ramps and scales back down when traffic falls.",
        "ko": "**DynamoDB 자동 확장**은 사용률을 목표 근처로 유지하도록 프로비저닝 용량을 조정해, 점진적 증가를 처리하고 트래픽이 줄면 다시 축소합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Peak capacity all day wastes money for most of the day.",
          "ko": "하루 종일 피크 용량이면 대부분의 시간에 돈을 낭비합니다."
        },
        "B": {
          "en": "DAX caches reads; it does not help with writes.",
          "ko": "DAX는 읽기를 캐시할 뿐 쓰기에는 도움이 되지 않습니다."
        },
        "C": {
          "en": "A GSI adds its own capacity costs and does not raise the base table's capacity.",
          "ko": "GSI는 자체 용량 비용을 더할 뿐 기본 테이블 용량을 늘리지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-18",
      "number": 18,
      "domain": "performance",
      "tags": [
        "Amazon ElastiCache",
        "Read Replicas",
        "Read Scaling"
      ],
      "question": {
        "en": "An ElastiCache (Redis OSS) cluster with cluster mode disabled serves a read-heavy product catalog. The single primary node's CPU is saturated by GET requests, while memory use is only 30%. Writes are rare.\nWhich solution will improve read performance with the LEAST change?",
        "ko": "클러스터 모드가 꺼진 ElastiCache(Redis OSS) 클러스터가 읽기 위주 상품 카탈로그를 제공합니다. 기본 노드 하나의 CPU가 GET 요청으로 포화되었지만, 메모리 사용량은 30%뿐입니다. 쓰기는 드뭅니다.\n가장 적은 변경으로 읽기 성능을 개선하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add read replicas, and send reads to the reader endpoint.",
          "ko": "읽기 전용 복제본을 추가하고, 읽기를 리더 엔드포인트로 보낸다."
        },
        {
          "k": "B",
          "en": "Migrate to cluster mode enabled with ten shards.",
          "ko": "샤드 10개의 클러스터 모드 활성화로 마이그레이션한다."
        },
        {
          "k": "C",
          "en": "Change the node type to one with twice as much memory.",
          "ko": "노드 유형을 메모리가 두 배인 것으로 바꾼다."
        },
        {
          "k": "D",
          "en": "Increase the TTL of the cached keys to one day.",
          "ko": "캐시된 키의 TTL을 하루로 늘린다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Read replicas** serve reads in parallel, and the **reader endpoint** spreads read traffic across them, relieving the primary's CPU without resharding.",
        "ko": "**읽기 전용 복제본**은 읽기를 병렬로 처리하고, **리더 엔드포인트**가 읽기 트래픽을 복제본에 분산해 리샤딩 없이 기본 노드의 CPU 부담을 덜어 줍니다."
      },
      "why_wrong": {
        "B": {
          "en": "Sharding is a larger change, and the problem is read CPU, not memory or writes.",
          "ko": "샤딩은 더 큰 변경이고, 문제는 메모리나 쓰기가 아니라 읽기 CPU입니다."
        },
        "C": {
          "en": "More memory does not help a CPU bottleneck.",
          "ko": "메모리를 늘려도 CPU 병목에는 도움이 되지 않습니다."
        },
        "D": {
          "en": "A longer TTL does not reduce how many GET requests hit the node.",
          "ko": "TTL을 늘려도 노드에 닿는 GET 요청 수는 줄지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-19",
      "number": 19,
      "domain": "secure",
      "tags": [
        "Amazon Redshift",
        "Enhanced VPC Routing",
        "Data Exfiltration"
      ],
      "question": {
        "en": "Security requirements state that all COPY and UNLOAD traffic between an Amazon Redshift cluster and Amazon S3 must flow through the VPC, so that it can be controlled with VPC endpoint policies and monitored with VPC Flow Logs.\nWhich solution will meet these requirements?",
        "ko": "보안 요구 사항상 Amazon Redshift 클러스터와 Amazon S3 사이의 모든 COPY·UNLOAD 트래픽은 VPC를 통과해야 하며, VPC 엔드포인트 정책으로 통제하고 VPC 흐름 로그로 모니터링할 수 있어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable audit logging on the cluster, and send it to S3.",
          "ko": "클러스터에 감사 로깅을 켜고, S3로 보낸다."
        },
        {
          "k": "B",
          "en": "Turn off the cluster's public accessibility setting.",
          "ko": "클러스터의 퍼블릭 접근 가능 설정을 끈다."
        },
        {
          "k": "C",
          "en": "Enable enhanced VPC routing on the cluster, with an S3 gateway endpoint.",
          "ko": "S3 게이트웨이 엔드포인트와 함께 클러스터에 향상된 VPC 라우팅을 켠다."
        },
        {
          "k": "D",
          "en": "Encrypt the cluster with a customer managed KMS key.",
          "ko": "고객 관리형 KMS 키로 클러스터를 암호화한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Enhanced VPC routing** forces COPY and UNLOAD traffic through the VPC, so **VPC endpoint policies**, security groups, and **Flow Logs** apply to it.",
        "ko": "**향상된 VPC 라우팅**은 COPY와 UNLOAD 트래픽이 VPC를 거치게 하므로, **VPC 엔드포인트 정책**, 보안 그룹, **흐름 로그**가 적용됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Audit logs record queries and connections, not the network path of S3 traffic.",
          "ko": "감사 로그는 쿼리와 연결을 기록할 뿐 S3 트래픽의 네트워크 경로는 기록하지 않습니다."
        },
        "B": {
          "en": "Public accessibility affects client connections, not how Redshift reaches S3.",
          "ko": "퍼블릭 접근 가능 여부는 클라이언트 연결에 영향을 줄 뿐 Redshift가 S3에 닿는 경로와는 무관합니다."
        },
        "D": {
          "en": "Encryption protects stored data but does not change the network path.",
          "ko": "암호화는 저장 데이터를 보호할 뿐 네트워크 경로를 바꾸지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-20",
      "number": 20,
      "domain": "performance",
      "tags": [
        "Amazon SageMaker",
        "Endpoint Auto Scaling",
        "Variable Inference Load"
      ],
      "question": {
        "en": "A SageMaker real-time inference endpoint runs on two instances. During business hours, requests increase and latency rises sharply. At night, traffic is very low, and the two instances are mostly idle.\nWhich solution will meet these requirements most cost-effectively?",
        "ko": "SageMaker 실시간 추론 엔드포인트가 인스턴스 2대에서 실행됩니다. 업무 시간에는 요청이 늘며 지연이 크게 오릅니다. 밤에는 트래픽이 매우 적고 인스턴스 2대가 대부분 놉니다.\n가장 비용 효율적으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the instance count of the endpoint to the daytime peak.",
          "ko": "엔드포인트 인스턴스 수를 낮 피크로 늘린다."
        },
        {
          "k": "B",
          "en": "Auto scale the endpoint on InvocationsPerInstance.",
          "ko": "InvocationsPerInstance로 엔드포인트를 자동 확장한다."
        },
        {
          "k": "C",
          "en": "Change the endpoint to a batch transform job every hour.",
          "ko": "엔드포인트를 매시간 배치 변환 작업으로 바꾼다."
        },
        {
          "k": "D",
          "en": "Change the endpoint instances to a larger GPU instance type.",
          "ko": "엔드포인트 인스턴스를 더 큰 GPU 인스턴스 유형으로 바꾼다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**SageMaker endpoint auto scaling** with target tracking on **InvocationsPerInstance** adds instances when traffic rises and removes them when it falls.",
        "ko": "**InvocationsPerInstance**에 대한 목표 추적을 쓰는 **SageMaker 엔드포인트 자동 확장**은 트래픽이 늘면 인스턴스를 추가하고 줄면 제거합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Peak capacity all day wastes money at night.",
          "ko": "하루 종일 피크 용량이면 밤에 돈을 낭비합니다."
        },
        "C": {
          "en": "Hourly batch jobs cannot serve real-time requests.",
          "ko": "매시간 배치 작업은 실시간 요청을 처리할 수 없습니다."
        },
        "D": {
          "en": "Bigger instances cost more at night and may still saturate at peak.",
          "ko": "큰 인스턴스는 밤에 더 비싸고, 피크에는 여전히 포화될 수 있습니다."
        }
      }
    },
    {
      "id": "real8-v2-21",
      "number": 21,
      "domain": "cost",
      "tags": [
        "S3 Lifecycle",
        "Storage Class Transitions",
        "Expiration"
      ],
      "question": {
        "en": "Application logs are written to S3. They are analyzed often for 30 days, read a few times during the next 60 days, and then must be kept for 7 years for audits, during which a retrieval time of 12 hours is acceptable. After 7 years, they must be deleted.\nWhich lifecycle configuration is the MOST cost-effective?",
        "ko": "애플리케이션 로그가 S3에 쓰입니다. 30일 동안 자주 분석되고, 다음 60일 동안 몇 번 읽히며, 그 뒤 감사를 위해 7년간 보관해야 하고 그동안 검색에 12시간이 걸려도 됩니다. 7년이 지나면 삭제해야 합니다.\n가장 비용 효율적인 수명 주기 구성은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Standard, then Glacier Instant Retrieval after 30 days, then delete after 7 years",
          "ko": "Standard, 30일 후 Glacier Instant Retrieval, 7년 후 삭제"
        },
        {
          "k": "B",
          "en": "Standard, then One Zone-IA after 30 days, then Glacier Flexible Retrieval after 90 days",
          "ko": "Standard, 30일 후 One Zone-IA, 90일 후 Glacier Flexible Retrieval"
        },
        {
          "k": "C",
          "en": "Standard → Standard-IA (30 d) → Deep Archive (90 d) → delete (7 y)",
          "ko": "Standard → Standard-IA(30일) → Deep Archive(90일) → 삭제(7년)"
        },
        {
          "k": "D",
          "en": "Standard for 90 days, then Glacier Flexible Retrieval, with no expiration",
          "ko": "90일간 Standard, 그 뒤 Glacier Flexible Retrieval, 만료 없음"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Standard-IA** suits occasional reads in days 30 to 90, **Glacier Deep Archive** is the cheapest class for long retention with retrieval within 12 hours, and an **expiration** action deletes the logs after 7 years.",
        "ko": "30~90일의 가끔 읽기에는 **Standard-IA**가 맞고, **Glacier Deep Archive**는 12시간 안 검색의 장기 보관에 가장 싼 클래스이며, **만료** 작업이 7년 후 로그를 삭제합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Glacier Instant Retrieval costs much more than Deep Archive for 7 years of rarely read data.",
          "ko": "거의 읽지 않는 데이터를 7년간 둘 때 Glacier Instant Retrieval은 Deep Archive보다 훨씬 비쌉니다."
        },
        "B": {
          "en": "Flexible Retrieval costs more than Deep Archive, and there is no deletion after 7 years.",
          "ko": "Flexible Retrieval은 Deep Archive보다 비싸고, 7년 후 삭제가 없습니다."
        },
        "D": {
          "en": "90 days in Standard costs more, and there is no deletion after 7 years.",
          "ko": "Standard에 90일 두면 더 비싸고, 7년 후 삭제가 없습니다."
        }
      }
    },
    {
      "id": "real8-v2-22",
      "number": 22,
      "domain": "resilient",
      "tags": [
        "Amazon EventBridge",
        "Event-Driven Architecture",
        "Loose Coupling"
      ],
      "question": {
        "en": "An order service calls the payment, shipping, analytics, and email services synchronously. If any downstream service is slow or down, orders fail. New consumers are added often, and each one requires changes to the order service.\nWhich solution will meet these requirements?",
        "ko": "주문 서비스가 결제, 배송, 분석, 이메일 서비스를 동기식으로 호출합니다. 하위 서비스 하나라도 느리거나 다운되면 주문이 실패합니다. 새 소비자가 자주 추가되고, 그때마다 주문 서비스를 바꿔야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Publish OrderPlaced events to EventBridge with a rule per consumer.",
          "ko": "OrderPlaced 이벤트를 EventBridge에 게시하고 소비자마다 규칙을 둔다."
        },
        {
          "k": "B",
          "en": "Add retries with exponential backoff to each synchronous call.",
          "ko": "동기식 호출마다 지수 백오프 재시도를 추가한다."
        },
        {
          "k": "C",
          "en": "Put an ALB in front of each downstream service.",
          "ko": "하위 서비스마다 앞에 ALB를 둔다."
        },
        {
          "k": "D",
          "en": "Increase the timeouts of the synchronous calls to 60 seconds.",
          "ko": "동기식 호출의 제한 시간을 60초로 늘린다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Publishing an event to **EventBridge** decouples the order service from consumers. Each consumer subscribes with its own **rule**, so failures are isolated and new consumers need no changes to the order service.",
        "ko": "**EventBridge**에 이벤트를 게시하면 주문 서비스가 소비자와 분리됩니다. 소비자마다 자체 **규칙**으로 구독하므로 장애가 격리되고, 새 소비자를 위해 주문 서비스를 바꿀 필요가 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Retries help with brief errors, but orders still depend on every service, and new consumers still need code changes.",
          "ko": "재시도는 짧은 오류에 도움이 될 뿐, 주문은 여전히 모든 서비스에 의존하고 새 소비자에는 여전히 코드 변경이 필요합니다."
        },
        "C": {
          "en": "Load balancers add capacity but keep the synchronous coupling.",
          "ko": "로드 밸런서는 용량을 늘릴 뿐 동기식 결합은 그대로입니다."
        },
        "D": {
          "en": "Longer timeouts make orders slower and still fail when a service is down.",
          "ko": "제한 시간을 늘리면 주문이 더 느려지고, 서비스가 다운되면 여전히 실패합니다."
        }
      }
    },
    {
      "id": "real8-v2-23",
      "number": 23,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Customer Managed Key",
        "Cross-Account Sharing"
      ],
      "question": {
        "en": "A team encrypted RDS snapshots with the default AWS managed key (aws/rds) and now needs to share them with a disaster recovery account. The share fails.\nWhich solution will meet these requirements?",
        "ko": "팀이 기본 AWS 관리형 키(aws/rds)로 RDS 스냅샷을 암호화했는데, 이제 재해 복구 계정과 공유해야 합니다. 공유가 실패합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Edit the aws/rds key policy to allow the DR account.",
          "ko": "aws/rds 키 정책을 수정해 DR 계정을 허용한다."
        },
        {
          "k": "B",
          "en": "Make the snapshot public, and then restrict it with an SCP.",
          "ko": "스냅샷을 공개한 뒤, SCP로 제한한다."
        },
        {
          "k": "C",
          "en": "Restore the snapshot without encryption, and share the new snapshot.",
          "ko": "스냅샷을 암호화 없이 복원하고, 새 스냅샷을 공유한다."
        },
        {
          "k": "D",
          "en": "Copy it with a customer managed key, and share the key and copy.",
          "ko": "고객 관리형 키로 복사하고, 키와 사본을 공유한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Snapshots encrypted with an **AWS managed key** cannot be shared, because that key's policy cannot be changed. **Copy** the snapshot with a **customer managed key**, allow the DR account in the key policy, and share the copy.",
        "ko": "**AWS 관리형 키**로 암호화된 스냅샷은 그 키의 정책을 바꿀 수 없어 공유할 수 없습니다. **고객 관리형 키**로 스냅샷을 **복사**하고, 키 정책에서 DR 계정을 허용한 뒤 사본을 공유해야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "AWS managed key policies cannot be edited.",
          "ko": "AWS 관리형 키 정책은 수정할 수 없습니다."
        },
        "B": {
          "en": "Encrypted snapshots cannot be made public, and public sharing would be unsafe anyway.",
          "ko": "암호화된 스냅샷은 공개할 수 없고, 공개 공유는 어차피 안전하지 않습니다."
        },
        "C": {
          "en": "Removing encryption violates data protection requirements.",
          "ko": "암호화를 없애는 것은 데이터 보호 요구 사항에 어긋납니다."
        }
      }
    },
    {
      "id": "real8-v2-24",
      "number": 24,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon DynamoDB",
        "Export to S3",
        "Amazon Athena"
      ],
      "question": {
        "en": "Analysts want to run complex ad hoc SQL queries every day on a 5 TB DynamoDB table. Running Scans against the table consumed production read capacity and slowed the application.\nWhich combination of steps will meet these requirements with the LEAST impact on the table? (Choose two.)",
        "ko": "분석가는 매일 5TB DynamoDB 테이블에 복잡한 임의 SQL 쿼리를 실행하려 합니다. 테이블을 스캔하자 운영 읽기 용량을 써서 애플리케이션이 느려졌습니다.\n테이블에 영향을 가장 적게 주면서 이 요구 사항을 충족하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Run parallel Scans at night with a rate limiter.",
          "ko": "밤에 속도 제한기로 병렬 Scan을 실행한다."
        },
        {
          "k": "B",
          "en": "Enable point-in-time recovery, and use the export to S3 feature daily.",
          "ko": "특정 시점 복구를 켜고, 매일 S3로 내보내기 기능을 쓴다."
        },
        {
          "k": "C",
          "en": "Add a GSI for every column that analysts filter on.",
          "ko": "분석가가 거르는 모든 열에 GSI를 추가한다."
        },
        {
          "k": "D",
          "en": "Add a DAX cluster for the analysts' queries.",
          "ko": "분석가 쿼리용으로 DAX 클러스터를 추가한다."
        },
        {
          "k": "E",
          "en": "Query the exported data in S3 with Amazon Athena.",
          "ko": "S3로 내보낸 데이터를 Amazon Athena로 쿼리한다."
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "**DynamoDB export to S3** uses PITR data and **consumes no read capacity**. **Athena** then runs SQL on the exported files without touching the table.",
        "ko": "**DynamoDB의 S3 내보내기**는 PITR 데이터를 써서 **읽기 용량을 전혀 쓰지 않습니다**. 그다음 **Athena**가 테이블을 건드리지 않고 내보낸 파일에 SQL을 실행합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Scans still consume table read capacity and are slow for 5 TB.",
          "ko": "Scan은 여전히 테이블 읽기 용량을 쓰고 5TB에는 느립니다."
        },
        "C": {
          "en": "GSIs add write and storage costs and do not enable arbitrary SQL.",
          "ko": "GSI는 쓰기와 스토리지 비용을 더할 뿐 임의 SQL을 가능하게 하지 않습니다."
        },
        "D": {
          "en": "DAX caches key lookups; it does not run SQL analytics.",
          "ko": "DAX는 키 조회를 캐시할 뿐 SQL 분석을 실행하지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-25",
      "number": 25,
      "domain": "secure",
      "tags": [
        "Amazon Kinesis Data Streams",
        "Server-Side Encryption",
        "Data at Rest"
      ],
      "question": {
        "en": "A healthcare company streams patient monitoring data through Kinesis Data Streams. Regulations require the data in the stream to be encrypted at rest with a key whose use is logged and controlled by the company. Producers and consumers must not be changed.\nWhich solution will meet these requirements?",
        "ko": "의료 회사가 Kinesis Data Streams로 환자 모니터링 데이터를 스트리밍합니다. 규정상 스트림의 데이터는 회사가 사용을 기록하고 통제하는 키로 저장 시 암호화되어야 합니다. 생산자와 소비자는 바꾸면 안 됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable stream SSE with a customer managed KMS key.",
          "ko": "고객 관리형 KMS 키로 스트림 SSE를 켠다."
        },
        {
          "k": "B",
          "en": "Encrypt each record in the producers before sending it.",
          "ko": "생산자에서 레코드마다 보내기 전에 암호화한다."
        },
        {
          "k": "C",
          "en": "Use TLS for all connections to the Kinesis endpoint.",
          "ko": "Kinesis 엔드포인트로의 모든 연결에 TLS를 쓴다."
        },
        {
          "k": "D",
          "en": "Send the data through an interface VPC endpoint for Kinesis.",
          "ko": "Kinesis용 인터페이스 VPC 엔드포인트로 데이터를 보낸다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Kinesis **server-side encryption** with a **customer managed KMS key** encrypts records at rest transparently, and key use is controlled by the key policy and logged in CloudTrail.",
        "ko": "**고객 관리형 KMS 키**를 쓰는 Kinesis **서버 측 암호화**는 레코드를 투명하게 저장 시 암호화하며, 키 사용은 키 정책으로 통제되고 CloudTrail에 기록됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Client-side encryption requires changing the producers and consumers.",
          "ko": "클라이언트 측 암호화는 생산자와 소비자를 바꿔야 합니다."
        },
        "C": {
          "en": "TLS protects data in transit, not at rest.",
          "ko": "TLS는 전송 중 데이터를 보호할 뿐 저장 데이터는 아닙니다."
        },
        "D": {
          "en": "A VPC endpoint keeps traffic private but does not encrypt stored data.",
          "ko": "VPC 엔드포인트는 트래픽을 비공개로 둘 뿐 저장 데이터를 암호화하지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-26",
      "number": 26,
      "domain": "resilient",
      "tags": [
        "Amazon RDS Proxy",
        "Failover",
        "Connection Management"
      ],
      "question": {
        "en": "An application on EC2 opens hundreds of connections to an RDS for MySQL Multi-AZ database. During each failover, the application has errors for several minutes while it reconnects. The company wants faster recovery without changing the application code.\nWhich solution will meet these requirements?",
        "ko": "EC2의 애플리케이션이 RDS for MySQL 다중 AZ 데이터베이스에 수백 개의 연결을 맺습니다. 장애 조치 때마다 애플리케이션이 다시 연결하는 동안 몇 분간 오류가 납니다. 회사는 애플리케이션 코드를 바꾸지 않고 더 빨리 복구하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a read replica, and send writes to it during failover.",
          "ko": "읽기 전용 복제본을 추가하고, 장애 조치 중 쓰기를 그쪽으로 보낸다."
        },
        {
          "k": "B",
          "en": "Increase the max_connections parameter of the database.",
          "ko": "데이터베이스의 max_connections 파라미터를 늘린다."
        },
        {
          "k": "C",
          "en": "Connect through Amazon RDS Proxy in front of the database.",
          "ko": "데이터베이스 앞의 Amazon RDS Proxy를 통해 연결한다."
        },
        {
          "k": "D",
          "en": "Move the application to a larger EC2 instance type.",
          "ko": "애플리케이션을 더 큰 EC2 인스턴스 유형으로 옮긴다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**RDS Proxy** keeps client connections open and reconnects to the new primary itself during failover, which can reduce failover impact by up to 66%, without code changes beyond the endpoint.",
        "ko": "**RDS Proxy**는 장애 조치 중 클라이언트 연결을 유지한 채 스스로 새 기본 인스턴스에 다시 연결해, 엔드포인트 외의 코드 변경 없이 장애 조치 영향을 최대 66%까지 줄일 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Read replicas cannot accept writes.",
          "ko": "읽기 전용 복제본은 쓰기를 받을 수 없습니다."
        },
        "B": {
          "en": "More connections do not make reconnection after failover faster.",
          "ko": "연결 수를 늘려도 장애 조치 후 재연결이 빨라지지 않습니다."
        },
        "D": {
          "en": "Instance size does not affect how quickly connections recover.",
          "ko": "인스턴스 크기는 연결 복구 속도에 영향을 주지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-27",
      "number": 27,
      "domain": "cost",
      "tags": [
        "EC2 Auto Scaling",
        "Dynamic Scaling",
        "Overprovisioning"
      ],
      "question": {
        "en": "A web application runs on a fixed fleet of 40 instances sized for the daily peak. At night, traffic drops to 10% of the peak. The application is stateless and starts quickly.\nWhich solution will reduce costs the MOST while handling the peak?",
        "ko": "웹 애플리케이션이 일일 피크에 맞춘 고정 인스턴스 40대에서 실행됩니다. 밤에는 트래픽이 피크의 10%로 떨어집니다. 애플리케이션은 상태 비저장이고 빨리 시작됩니다.\n피크를 처리하면서 비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Purchase Reserved Instances for all 40 instances.",
          "ko": "40대 전부에 대해 예약 인스턴스를 구매한다."
        },
        {
          "k": "B",
          "en": "Change all 40 instances to a smaller instance type.",
          "ko": "40대 모두를 더 작은 인스턴스 유형으로 바꾼다."
        },
        {
          "k": "C",
          "en": "Stop half of the instances manually every night.",
          "ko": "매일 밤 인스턴스 절반을 수동으로 중지한다."
        },
        {
          "k": "D",
          "en": "Use an Auto Scaling group with a target tracking policy.",
          "ko": "목표 추적 정책이 있는 Auto Scaling 그룹을 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "An **Auto Scaling group** with **target tracking** matches capacity to demand, running about 4 instances at night and scaling out for the daily peak.",
        "ko": "**목표 추적**을 쓰는 **Auto Scaling 그룹**은 용량을 수요에 맞춰, 밤에는 약 4대만 실행하고 일일 피크에는 확장합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Reservations discount instances that are idle most of the night.",
          "ko": "예약은 밤 대부분 놀고 있는 인스턴스를 할인할 뿐입니다."
        },
        "B": {
          "en": "Smaller instances may not handle the peak, and the fleet stays at peak size all night.",
          "ko": "작은 인스턴스는 피크를 못 감당할 수 있고, 집합은 밤새 피크 크기로 남습니다."
        },
        "C": {
          "en": "Manual steps are error-prone and still leave 20 instances at 10% load.",
          "ko": "수동 단계는 실수가 잦고, 여전히 10% 부하에 인스턴스 20대가 남습니다."
        }
      }
    },
    {
      "id": "real8-v2-28",
      "number": 28,
      "domain": "secure",
      "tags": [
        "Amazon SNS",
        "KMS Key Policy",
        "CloudWatch Alarms"
      ],
      "question": {
        "en": "After a team enabled SSE on an SNS topic with a customer managed KMS key, CloudWatch alarms stopped sending notifications to the topic, even though the topic policy allows CloudWatch to publish.\nWhich change will fix the problem?",
        "ko": "팀이 고객 관리형 KMS 키로 SNS 주제에 SSE를 켠 뒤, 주제 정책이 CloudWatch 게시를 허용하는데도 CloudWatch 경보가 주제로 알림을 보내지 않습니다.\n어떤 변경이 문제를 해결합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Switch the topic's encryption to the AWS managed key aws/sns.",
          "ko": "주제 암호화를 AWS 관리형 키 aws/sns로 바꾼다."
        },
        {
          "k": "B",
          "en": "Allow CloudWatch to use the key in the key policy.",
          "ko": "키 정책에서 CloudWatch가 키를 쓰도록 허용한다."
        },
        {
          "k": "C",
          "en": "Add sns:Publish for CloudWatch to the KMS key policy.",
          "ko": "KMS 키 정책에 CloudWatch용 sns:Publish를 추가한다."
        },
        {
          "k": "D",
          "en": "Recreate the alarms so that they pick up the new topic settings.",
          "ko": "새 주제 설정을 반영하도록 경보를 다시 만든다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "To publish to an encrypted topic, the publishing service needs **KMS permissions** on the key. The **key policy** must allow **cloudwatch.amazonaws.com** to use kms:GenerateDataKey* and kms:Decrypt.",
        "ko": "암호화된 주제에 게시하려면 게시하는 서비스에 키에 대한 **KMS 권한**이 필요합니다. **키 정책**이 **cloudwatch.amazonaws.com**에게 kms:GenerateDataKey*와 kms:Decrypt를 허용해야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "The aws/sns key policy cannot be changed to allow CloudWatch, so alarms still fail.",
          "ko": "aws/sns 키 정책은 CloudWatch를 허용하도록 바꿀 수 없어 경보가 여전히 실패합니다."
        },
        "C": {
          "en": "sns:Publish is not a KMS permission; the topic policy already allows it.",
          "ko": "sns:Publish는 KMS 권한이 아니며, 주제 정책이 이미 허용합니다."
        },
        "D": {
          "en": "The missing permission remains after the alarms are recreated.",
          "ko": "경보를 다시 만들어도 빠진 권한은 그대로입니다."
        }
      }
    },
    {
      "id": "real8-v2-29",
      "number": 29,
      "domain": "performance",
      "tags": [
        "Golden AMI",
        "Scale-Out Speed",
        "EC2 Auto Scaling"
      ],
      "question": {
        "en": "New instances in an Auto Scaling group spend 15 minutes installing packages and dependencies from the internet before the application starts. During traffic spikes, new capacity arrives too late, and installs sometimes fail when a package repository is down.\nWhich solution will improve performance and reliability?",
        "ko": "Auto Scaling 그룹의 새 인스턴스는 애플리케이션이 시작되기 전 15분 동안 인터넷에서 패키지와 의존성을 설치합니다. 트래픽 급증 때 새 용량이 너무 늦게 들어오고, 패키지 저장소가 다운되면 설치가 가끔 실패합니다.\n성능과 안정성을 개선하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the health check grace period to 20 minutes.",
          "ko": "상태 확인 유예 기간을 20분으로 늘린다."
        },
        {
          "k": "B",
          "en": "Move the install script from user data into a cron job.",
          "ko": "설치 스크립트를 사용자 데이터에서 cron 작업으로 옮긴다."
        },
        {
          "k": "C",
          "en": "Use larger instance types so that the install runs faster.",
          "ko": "설치가 빨라지도록 더 큰 인스턴스 유형을 쓴다."
        },
        {
          "k": "D",
          "en": "Launch from a golden AMI with dependencies preinstalled.",
          "ko": "의존성이 미리 설치된 골든 AMI로 시작한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **golden AMI** that already contains the packages and dependencies lets new instances start the application within minutes and removes the dependency on external repositories at launch.",
        "ko": "패키지와 의존성이 이미 들어 있는 **골든 AMI**는 새 인스턴스가 몇 분 안에 애플리케이션을 시작하게 하고, 시작 시 외부 저장소에 의존하지 않게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A longer grace period does not make instances ready sooner.",
          "ko": "유예 기간을 늘려도 인스턴스가 더 빨리 준비되지 않습니다."
        },
        "B": {
          "en": "The install still runs on each new instance and can still fail.",
          "ko": "설치는 여전히 새 인스턴스마다 실행되고 여전히 실패할 수 있습니다."
        },
        "C": {
          "en": "Download time and repository outages are not solved by more CPU.",
          "ko": "다운로드 시간과 저장소 장애는 CPU를 늘려도 해결되지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "Instance Store",
        "Ephemeral Storage",
        "Data Durability"
      ],
      "question": {
        "en": "For speed, an application writes uploaded customer files to an instance store volume. After the instance was stopped for maintenance, all files were lost. The company needs durable storage that several instances can share.\nWhich solution will meet these requirements?",
        "ko": "애플리케이션이 속도를 위해 업로드된 고객 파일을 인스턴스 스토어 볼륨에 씁니다. 유지 관리로 인스턴스를 중지한 뒤 파일이 모두 사라졌습니다. 회사는 여러 인스턴스가 공유할 수 있는 내구성 있는 스토리지가 필요합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the uploaded files in Amazon S3.",
          "ko": "업로드된 파일을 Amazon S3에 저장한다."
        },
        {
          "k": "B",
          "en": "Take an AMI of the instance every night to capture the files.",
          "ko": "파일을 담도록 매일 밤 인스턴스의 AMI를 만든다."
        },
        {
          "k": "C",
          "en": "Copy the files to a second instance store volume on the same instance.",
          "ko": "같은 인스턴스의 두 번째 인스턴스 스토어 볼륨에 파일을 복사한다."
        },
        {
          "k": "D",
          "en": "Hibernate the instance instead of stopping it for maintenance.",
          "ko": "유지 관리 때 인스턴스를 중지하지 말고 최대 절전 모드로 둔다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Instance store data is lost when an instance stops or fails. **Amazon S3** provides durable storage that many instances can read and write.",
        "ko": "인스턴스 스토어 데이터는 인스턴스가 중지되거나 장애 나면 사라집니다. **Amazon S3**는 여러 인스턴스가 읽고 쓸 수 있는 내구성 있는 스토리지를 제공합니다."
      },
      "why_wrong": {
        "B": {
          "en": "AMIs do not include instance store data written after launch.",
          "ko": "AMI에는 시작 후 쓴 인스턴스 스토어 데이터가 포함되지 않습니다."
        },
        "C": {
          "en": "Both volumes are lost together when the instance stops.",
          "ko": "인스턴스가 중지되면 두 볼륨이 함께 사라집니다."
        },
        "D": {
          "en": "Hibernation is not supported with instance store data, and the files would still not be shared.",
          "ko": "최대 절전 모드는 인스턴스 스토어 데이터를 지원하지 않고, 파일도 여전히 공유되지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-31",
      "number": 31,
      "domain": "secure",
      "tags": [
        "AWS Organizations",
        "SCP",
        "S3 Block Public Access"
      ],
      "question": {
        "en": "The security team turned on account-level S3 Block Public Access in every member account. It must ensure that no one in those accounts, including administrators, can turn the setting off.\nWhich solution will meet these requirements?",
        "ko": "보안팀이 모든 멤버 계정에서 계정 수준 S3 퍼블릭 액세스 차단을 켰습니다. 관리자를 포함해 그 계정의 누구도 이 설정을 끌 수 없게 해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable an AWS Config rule that turns the setting back on when it changes.",
          "ko": "설정이 바뀌면 다시 켜는 AWS Config 규칙을 켠다."
        },
        {
          "k": "B",
          "en": "Remove s3:* from the administrators' IAM policies in each account.",
          "ko": "계정마다 관리자 IAM 정책에서 s3:*를 제거한다."
        },
        {
          "k": "C",
          "en": "Attach an SCP that denies s3:PutAccountPublicAccessBlock.",
          "ko": "s3:PutAccountPublicAccessBlock을 거부하는 SCP를 연결한다."
        },
        {
          "k": "D",
          "en": "Enable S3 Object Lock on every bucket in the accounts.",
          "ko": "계정의 모든 버킷에 S3 Object Lock을 켠다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **SCP** that denies **s3:PutAccountPublicAccessBlock** prevents every principal in member accounts, including administrators, from changing the account-level setting.",
        "ko": "**s3:PutAccountPublicAccessBlock**을 거부하는 **SCP**는 관리자를 포함한 멤버 계정의 모든 주체가 계정 수준 설정을 바꾸지 못하게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Config reacts after the setting has already been turned off.",
          "ko": "Config는 설정이 이미 꺼진 뒤에 대응합니다."
        },
        "B": {
          "en": "Administrators can grant themselves the permission again, and other S3 work breaks.",
          "ko": "관리자는 스스로 권한을 다시 줄 수 있고, 다른 S3 작업이 깨집니다."
        },
        "D": {
          "en": "Object Lock protects object versions, not the account setting.",
          "ko": "Object Lock은 객체 버전을 보호할 뿐 계정 설정은 보호하지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-32",
      "number": 32,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon CloudFront",
        "Cache Key",
        "Cache Hit Ratio"
      ],
      "question": {
        "en": "A CloudFront distribution for product pages has a cache hit ratio of 15%. Analysis shows that the pages vary only by the lang query string, but the cache policy forwards all query strings, all cookies, and the User-Agent header.\nWhich combination of changes will increase the cache hit ratio? (Choose two.)",
        "ko": "상품 페이지용 CloudFront 배포의 캐시 적중률이 15%입니다. 분석 결과 페이지는 lang 쿼리 문자열에 따라서만 달라지지만, 캐시 정책이 모든 쿼리 문자열, 모든 쿠키, User-Agent 헤더를 전달합니다.\n캐시 적중률을 높이는 변경 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Include only the lang query string in the cache key.",
          "ko": "캐시 키에 lang 쿼리 문자열만 포함한다."
        },
        {
          "k": "B",
          "en": "Lower the default TTL to 60 seconds.",
          "ko": "기본 TTL을 60초로 낮춘다."
        },
        {
          "k": "C",
          "en": "Remove cookies and the User-Agent header from the cache key.",
          "ko": "캐시 키에서 쿠키와 User-Agent 헤더를 제거한다."
        },
        {
          "k": "D",
          "en": "Add a second origin for the product pages.",
          "ko": "상품 페이지용 두 번째 원본을 추가한다."
        },
        {
          "k": "E",
          "en": "Enable Origin Shield in a Region far from the origin.",
          "ko": "원본에서 먼 리전에 Origin Shield를 켠다."
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "Every value in the **cache key** creates a separate cache entry. Keeping only **lang** and removing **cookies** and **User-Agent**, which the pages do not depend on, lets many more requests share cached objects.",
        "ko": "**캐시 키**의 값마다 별도 캐시 항목이 생깁니다. **lang**만 남기고 페이지가 의존하지 않는 **쿠키**와 **User-Agent**를 빼면 훨씬 많은 요청이 캐시된 객체를 공유합니다."
      },
      "why_wrong": {
        "B": {
          "en": "A shorter TTL makes objects expire sooner, which lowers the hit ratio.",
          "ko": "TTL을 줄이면 객체가 더 빨리 만료되어 적중률이 낮아집니다."
        },
        "D": {
          "en": "Another origin does not change how the cache key splits requests.",
          "ko": "원본을 추가해도 캐시 키가 요청을 나누는 방식은 바뀌지 않습니다."
        },
        "E": {
          "en": "Origin Shield should be close to the origin, and it does not fix the fragmented cache key.",
          "ko": "Origin Shield는 원본 가까이 둬야 하고, 쪼개진 캐시 키를 고치지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-33",
      "number": 33,
      "domain": "resilient",
      "tags": [
        "Amazon SQS",
        "Load Leveling",
        "Flash Sales"
      ],
      "question": {
        "en": "During flash sales, an online store's web tier receives 20 times the usual number of orders. The order database can handle only a steady write rate, and it crashed during the last sale. Orders can be confirmed to customers a few minutes later.\nWhich solution will meet these requirements?",
        "ko": "반짝 세일 때 온라인 상점 웹 계층에 평소의 20배 주문이 들어옵니다. 주문 데이터베이스는 일정한 속도의 쓰기만 처리할 수 있고, 지난 세일에서 다운되었습니다. 주문은 몇 분 뒤에 고객에게 확인되어도 됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add read replicas to the order database before each sale.",
          "ko": "세일 전마다 주문 데이터베이스에 읽기 전용 복제본을 추가한다."
        },
        {
          "k": "B",
          "en": "Queue orders in SQS, and write them at a steady rate.",
          "ko": "주문을 SQS에 넣고, 일정한 속도로 쓴다."
        },
        {
          "k": "C",
          "en": "Scale the web tier to 20 times its normal size before each sale.",
          "ko": "세일 전마다 웹 계층을 평소의 20배로 확장한다."
        },
        {
          "k": "D",
          "en": "Enable Multi-AZ on the order database.",
          "ko": "주문 데이터베이스에 다중 AZ를 켠다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "An **SQS queue** absorbs the burst, and a limited number of workers write to the database at a rate it can handle. This **load leveling** protects the database.",
        "ko": "**SQS 대기열**이 급증을 흡수하고, 제한된 수의 워커가 데이터베이스가 감당할 수 있는 속도로 씁니다. 이런 **부하 평준화**가 데이터베이스를 보호합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Replicas add read capacity, not write capacity.",
          "ko": "복제본은 읽기 용량을 늘릴 뿐 쓰기 용량은 늘리지 않습니다."
        },
        "C": {
          "en": "A larger web tier sends even more writes to the database at once.",
          "ko": "웹 계층을 키우면 데이터베이스로 한꺼번에 더 많은 쓰기가 갑니다."
        },
        "D": {
          "en": "Multi-AZ adds a standby but no extra write capacity.",
          "ko": "다중 AZ는 대기 인스턴스를 더할 뿐 쓰기 용량을 늘리지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-34",
      "number": 34,
      "domain": "cost",
      "tags": [
        "Amazon Athena",
        "Columnar Formats",
        "Data Scanned"
      ],
      "question": {
        "en": "Analysts use Athena to query 50 TB of gzip-compressed JSON logs in S3, usually selecting 3 of 60 fields and filtering by date. Athena costs are high because each query scans most of the data.\nWhich solution will reduce costs the MOST?",
        "ko": "분석가들이 S3의 gzip 압축 JSON 로그 50TB를 Athena로 쿼리하며, 보통 필드 60개 중 3개를 고르고 날짜로 거릅니다. 쿼리마다 데이터 대부분을 스캔해 Athena 비용이 높습니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move the log files to S3 Standard-IA.",
          "ko": "로그 파일을 S3 Standard-IA로 옮긴다."
        },
        {
          "k": "B",
          "en": "Increase the gzip compression level of the JSON files.",
          "ko": "JSON 파일의 gzip 압축 수준을 높인다."
        },
        {
          "k": "C",
          "en": "Create an Athena workgroup with a per-query data limit.",
          "ko": "쿼리별 데이터 한도가 있는 Athena 워크그룹을 만든다."
        },
        {
          "k": "D",
          "en": "Convert the logs to Parquet partitioned by date.",
          "ko": "로그를 날짜로 파티션된 Parquet로 변환한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Parquet** is columnar, so Athena reads only the 3 selected columns, and **date partitions** let it skip data outside the filter. Both greatly reduce the data scanned.",
        "ko": "**Parquet**는 열 형식이라 Athena가 선택한 3개 열만 읽고, **날짜 파티션**으로 필터 밖의 데이터를 건너뜁니다. 둘 다 스캔하는 데이터를 크게 줄입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Storage class does not change how much data Athena scans, and IA adds retrieval charges.",
          "ko": "스토리지 클래스는 Athena 스캔량을 바꾸지 않고, IA는 검색 요금을 더합니다."
        },
        "B": {
          "en": "Better compression helps a little, but Athena still reads every field of every row.",
          "ko": "압축을 높이면 조금 도움이 되지만 Athena는 여전히 모든 행의 모든 필드를 읽습니다."
        },
        "C": {
          "en": "A limit cancels large queries but does not make the analysts' queries cheaper.",
          "ko": "한도는 큰 쿼리를 취소할 뿐 분석가의 쿼리를 더 싸게 만들지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-35",
      "number": 35,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Amazon SQS",
        "Message Processing",
        "Dead-Letter Queue"
      ],
      "question": {
        "en": "Workers read messages from an SQS queue. Some workers delete each message as soon as they receive it, so when a worker crashes during processing, the message is lost. A few malformed messages also fail repeatedly forever.\nWhich combination of changes will meet these requirements? (Choose two.)",
        "ko": "워커가 SQS 대기열에서 메시지를 읽습니다. 일부 워커가 메시지를 받자마자 삭제해서, 처리 중 워커가 죽으면 메시지가 사라집니다. 몇몇 잘못된 메시지는 끝없이 실패를 반복하기도 합니다.\n이 요구 사항을 충족하는 변경 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Change the queue to a FIFO queue.",
          "ko": "대기열을 FIFO 대기열로 바꾼다."
        },
        {
          "k": "B",
          "en": "Delete each message only after processing succeeds.",
          "ko": "처리가 성공한 뒤에만 메시지를 삭제한다."
        },
        {
          "k": "C",
          "en": "Set the visibility timeout to 0 seconds.",
          "ko": "표시 제한 시간을 0초로 설정한다."
        },
        {
          "k": "D",
          "en": "Reduce the message retention period to 1 minute.",
          "ko": "메시지 보존 기간을 1분으로 줄인다."
        },
        {
          "k": "E",
          "en": "Add a dead-letter queue with a redrive policy and a maxReceiveCount.",
          "ko": "maxReceiveCount가 있는 재드라이브 정책과 배달 못한 편지 대기열을 추가한다."
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "If a worker crashes, the message becomes visible again after the visibility timeout, but only if it was **deleted after success**. A **dead-letter queue** with **maxReceiveCount** moves messages that keep failing out of the main queue.",
        "ko": "워커가 죽으면 표시 제한 시간 뒤 메시지가 다시 보이지만, 그것은 **성공한 뒤에 삭제한** 경우에만 그렇습니다. **maxReceiveCount**가 있는 **배달 못한 편지 대기열**은 계속 실패하는 메시지를 기본 대기열에서 빼냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "FIFO adds ordering but does not stop early deletes or poison messages.",
          "ko": "FIFO는 순서를 더할 뿐 이른 삭제나 독성 메시지를 막지 않습니다."
        },
        "C": {
          "en": "A zero visibility timeout lets other workers process the same message at once.",
          "ko": "표시 제한 시간 0은 다른 워커가 같은 메시지를 동시에 처리하게 합니다."
        },
        "D": {
          "en": "A very short retention period deletes unprocessed messages.",
          "ko": "보존 기간을 아주 짧게 하면 처리되지 않은 메시지가 삭제됩니다."
        }
      }
    },
    {
      "id": "real8-v2-36",
      "number": 36,
      "domain": "secure",
      "tags": [
        "Amazon EKS",
        "Secrets Encryption",
        "KMS Envelope Encryption"
      ],
      "question": {
        "en": "An Amazon EKS cluster stores database passwords as Kubernetes Secrets. The security team requires the Secrets in etcd to be encrypted with a key that the company controls and can audit, in addition to the default encryption.\nWhich solution will meet these requirements?",
        "ko": "Amazon EKS 클러스터가 데이터베이스 암호를 Kubernetes Secret으로 저장합니다. 보안팀은 기본 암호화에 더해, etcd의 Secret이 회사가 통제하고 감사할 수 있는 키로 암호화되기를 요구합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Base64-encode the Secret values before creating them.",
          "ko": "Secret 값을 만들기 전에 Base64로 인코딩한다."
        },
        {
          "k": "B",
          "en": "Encrypt the EBS volumes of the worker nodes with KMS.",
          "ko": "워커 노드의 EBS 볼륨을 KMS로 암호화한다."
        },
        {
          "k": "C",
          "en": "Store the Secrets in a ConfigMap with restricted RBAC.",
          "ko": "제한된 RBAC를 쓰는 ConfigMap에 Secret을 저장한다."
        },
        {
          "k": "D",
          "en": "Enable EKS Secrets encryption with a customer managed key.",
          "ko": "고객 관리형 키로 EKS Secret 암호화를 켠다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "EKS **envelope encryption** for Kubernetes Secrets uses a **customer managed KMS key** to encrypt the data keys that protect Secrets in etcd. Key use is controlled by the key policy and logged in CloudTrail.",
        "ko": "Kubernetes Secret에 대한 EKS **봉투 암호화**는 **고객 관리형 KMS 키**로 etcd의 Secret을 보호하는 데이터 키를 암호화합니다. 키 사용은 키 정책으로 통제되고 CloudTrail에 기록됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Base64 is encoding, not encryption.",
          "ko": "Base64는 인코딩이지 암호화가 아닙니다."
        },
        "B": {
          "en": "etcd runs in the EKS control plane, not on the worker node volumes.",
          "ko": "etcd는 워커 노드 볼륨이 아니라 EKS 컨트롤 플레인에서 실행됩니다."
        },
        "C": {
          "en": "ConfigMaps are not encrypted, which is worse than Secrets.",
          "ko": "ConfigMap은 암호화되지 않아 Secret보다 나쁩니다."
        }
      }
    },
    {
      "id": "real8-v2-37",
      "number": 37,
      "domain": "performance",
      "tags": [
        "Amazon CloudFront",
        "Amazon S3",
        "Global Downloads"
      ],
      "question": {
        "en": "A software company stores 2 GB installer files in an S3 bucket in us-east-1. Customers in Asia and Europe see slow downloads, and the same files are downloaded thousands of times each day.\nWhich solution will improve download performance the MOST?",
        "ko": "소프트웨어 회사는 2GB 설치 파일을 us-east-1의 S3 버킷에 둡니다. 아시아와 유럽 고객은 다운로드가 느리고, 같은 파일이 매일 수천 번 다운로드됩니다.\n다운로드 성능을 가장 많이 개선하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Transfer Acceleration, and share the accelerate endpoint.",
          "ko": "S3 Transfer Acceleration을 켜고, 가속 엔드포인트를 공유한다."
        },
        {
          "k": "B",
          "en": "Serve the files through Amazon CloudFront with the bucket as the origin.",
          "ko": "버킷을 원본으로 하는 Amazon CloudFront로 파일을 제공한다."
        },
        {
          "k": "C",
          "en": "Replicate the bucket to eu-west-1 with Cross-Region Replication.",
          "ko": "교차 리전 복제로 버킷을 eu-west-1에 복제한다."
        },
        {
          "k": "D",
          "en": "Split each installer into smaller files of 100 MB.",
          "ko": "설치 파일마다 100MB짜리 작은 파일로 나눈다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**CloudFront** caches the popular installers at edge locations near customers, so repeated downloads are served locally instead of crossing oceans from us-east-1.",
        "ko": "**CloudFront**는 인기 있는 설치 파일을 고객 가까운 엣지 로케이션에 캐시하므로, 반복 다운로드가 us-east-1에서 바다를 건너오지 않고 현지에서 제공됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Transfer Acceleration speeds each transfer but does not cache, so every download still comes from us-east-1.",
          "ko": "Transfer Acceleration은 전송마다 빠르게 하지만 캐시하지 않아, 모든 다운로드가 여전히 us-east-1에서 옵니다."
        },
        "C": {
          "en": "One extra Region helps Europe only and adds storage and replication costs.",
          "ko": "리전 하나 추가는 유럽에만 도움이 되고 스토리지와 복제 비용이 늡니다."
        },
        "D": {
          "en": "Splitting files makes installation harder and does not shorten the distance.",
          "ko": "파일을 나누면 설치가 번거로워지고 거리는 줄지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-38",
      "number": 38,
      "domain": "cost",
      "tags": [
        "AWS Systems Manager Session Manager",
        "Bastion Hosts",
        "Infrastructure Reduction"
      ],
      "question": {
        "en": "In each of its 25 VPCs, a company runs a bastion host with an Elastic IP address that administrators use a few times a week for SSH access to private instances. The company wants to reduce cost and remove open SSH ports.\nWhich solution will meet these requirements?",
        "ko": "회사의 VPC 25개마다, 관리자가 프라이빗 인스턴스에 SSH로 접근하려고 일주일에 몇 번 쓰는 탄력적 IP가 있는 배스천 호스트가 있습니다. 회사는 비용을 줄이고 열린 SSH 포트를 없애려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Replace the bastion hosts with Systems Manager Session Manager.",
          "ko": "배스천 호스트를 Systems Manager Session Manager로 바꾼다."
        },
        {
          "k": "B",
          "en": "Change the bastion hosts to smaller instance types.",
          "ko": "배스천 호스트를 더 작은 인스턴스 유형으로 바꾼다."
        },
        {
          "k": "C",
          "en": "Use one shared bastion host connected to all 25 VPCs through peering.",
          "ko": "피어링으로 25개 VPC에 연결된 공유 배스천 호스트 하나를 쓴다."
        },
        {
          "k": "D",
          "en": "Stop the bastion hosts when they are not in use.",
          "ko": "쓰지 않을 때 배스천 호스트를 중지한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Session Manager** provides shell access through the SSM Agent without bastion hosts, inbound ports, or SSH keys, and sessions are logged.",
        "ko": "**Session Manager**는 배스천 호스트, 인바운드 포트, SSH 키 없이 SSM Agent를 통해 셸 접근을 제공하고, 세션이 기록됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Smaller bastions still cost money and still need open SSH ports.",
          "ko": "작은 배스천도 여전히 비용이 들고 SSH 포트를 열어야 합니다."
        },
        "C": {
          "en": "One bastion still has an open SSH port, and 25 peering connections add complexity.",
          "ko": "배스천 하나도 여전히 SSH 포트가 열려 있고, 피어링 25개는 복잡도를 늘립니다."
        },
        "D": {
          "en": "Stopped bastions still pay for EBS and Elastic IPs, and SSH ports stay open.",
          "ko": "중지된 배스천도 EBS와 탄력적 IP 비용을 내고, SSH 포트는 열린 채입니다."
        }
      }
    },
    {
      "id": "real8-v2-39",
      "number": 39,
      "domain": "secure",
      "tags": [
        "Security Groups",
        "Stateful Filtering",
        "Return Traffic"
      ],
      "question": {
        "en": "A web server's security group allows inbound TCP 443 from 0.0.0.0/0 and has no outbound rules. A new engineer says that responses to clients will be blocked and wants to add an outbound rule for ports 1024–65535 to 0.0.0.0/0.\nWhat should a solutions architect advise?",
        "ko": "웹 서버 보안 그룹은 0.0.0.0/0의 인바운드 TCP 443을 허용하고 아웃바운드 규칙은 없습니다. 신입 엔지니어가 클라이언트에 대한 응답이 막힐 것이라며 0.0.0.0/0으로 1024–65535 포트 아웃바운드 규칙을 추가하려 합니다.\n솔루션스 아키텍트는 무엇을 조언해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add the outbound rule, because security groups are stateless.",
          "ko": "보안 그룹은 상태 비저장이므로 아웃바운드 규칙을 추가한다."
        },
        {
          "k": "B",
          "en": "Add the rule to the subnet's network ACL instead of the security group.",
          "ko": "보안 그룹 대신 서브넷의 네트워크 ACL에 규칙을 추가한다."
        },
        {
          "k": "C",
          "en": "Do not add it; responses are allowed automatically.",
          "ko": "추가하지 않는다. 응답은 자동으로 허용된다."
        },
        {
          "k": "D",
          "en": "Allow outbound TCP 443 to 0.0.0.0/0 instead.",
          "ko": "대신 0.0.0.0/0으로 아웃바운드 TCP 443을 허용한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Security groups are stateful**: responses to allowed inbound requests are allowed automatically, regardless of outbound rules. Adding wide outbound rules only increases exposure.",
        "ko": "**보안 그룹은 상태 저장**입니다. 허용된 인바운드 요청에 대한 응답은 아웃바운드 규칙과 관계없이 자동으로 허용됩니다. 넓은 아웃바운드 규칙을 더하면 노출만 커집니다."
      },
      "why_wrong": {
        "A": {
          "en": "Security groups are stateful, not stateless.",
          "ko": "보안 그룹은 상태 비저장이 아니라 상태 저장입니다."
        },
        "B": {
          "en": "The default network ACL already allows the traffic, and NACL changes are not needed here.",
          "ko": "기본 네트워크 ACL이 이미 트래픽을 허용하며, 여기서는 NACL 변경이 필요 없습니다."
        },
        "D": {
          "en": "Responses go to the clients' ephemeral ports, and no outbound rule is needed at all.",
          "ko": "응답은 클라이언트의 임시 포트로 가며, 아웃바운드 규칙은 전혀 필요 없습니다."
        }
      }
    },
    {
      "id": "real8-v2-40",
      "number": 40,
      "domain": "resilient",
      "tags": [
        "EC2 Spot",
        "Checkpointing",
        "Interruptible Batch Jobs"
      ],
      "question": {
        "en": "A 6-hour simulation runs on Spot Instances to save money. When an instance is interrupted near the end, the job restarts from the beginning, and some jobs never finish. The company wants to keep using Spot.\nWhich solution will meet these requirements?",
        "ko": "6시간짜리 시뮬레이션이 비용 절감을 위해 스팟 인스턴스에서 실행됩니다. 끝날 무렵 인스턴스가 중단되면 작업이 처음부터 다시 시작되고, 일부 작업은 끝나지 않습니다. 회사는 계속 스팟을 쓰려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Checkpoint to S3, including on the interruption notice.",
          "ko": "중단 알림 때를 포함해 S3에 체크포인트를 저장한다."
        },
        {
          "k": "B",
          "en": "Set a maximum Spot price equal to the On-Demand price.",
          "ko": "최대 스팟 가격을 온디맨드 가격과 같게 설정한다."
        },
        {
          "k": "C",
          "en": "Use a single Spot pool with the lowest-price allocation strategy.",
          "ko": "lowest-price 할당 전략으로 스팟 풀 하나를 쓴다."
        },
        {
          "k": "D",
          "en": "Use Spot blocks with a 6-hour duration.",
          "ko": "6시간 기간의 스팟 블록을 쓴다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Checkpointing** to durable storage such as S3, including when the **2-minute interruption notice** arrives, lets a replacement instance resume the job instead of starting over.",
        "ko": "S3 같은 내구성 스토리지에 **체크포인트**를 저장하고 **2분 중단 알림**이 올 때도 저장하면, 대체 인스턴스가 처음부터가 아니라 그 지점부터 작업을 재개합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Interruptions also happen for capacity reasons, regardless of the maximum price.",
          "ko": "중단은 최대 가격과 관계없이 용량 때문에도 일어납니다."
        },
        "C": {
          "en": "One pool increases the chance of interruption.",
          "ko": "풀 하나는 중단 가능성을 키웁니다."
        },
        "D": {
          "en": "Spot blocks are no longer offered.",
          "ko": "스팟 블록은 더 이상 제공되지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-41",
      "number": 41,
      "domain": "performance",
      "tags": [
        "AWS Lambda",
        "15-Minute Limit",
        "AWS Fargate"
      ],
      "question": {
        "en": "A data transformation job runs when a file arrives in S3 and takes 5 to 45 minutes, depending on file size. It runs in Lambda today, and large files fail at 15 minutes. The company wants a serverless option with minimal changes to the containerized code.\nWhich solution will meet these requirements?",
        "ko": "S3에 파일이 도착하면 실행되는 데이터 변환 작업이 파일 크기에 따라 5~45분 걸립니다. 지금은 Lambda에서 실행되며, 큰 파일은 15분에서 실패합니다. 회사는 컨테이너화된 코드를 최소한으로 바꾸는 서버리스 옵션을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the Lambda function's timeout to 60 minutes.",
          "ko": "Lambda 함수의 제한 시간을 60분으로 늘린다."
        },
        {
          "k": "B",
          "en": "Increase the Lambda function's memory to the maximum.",
          "ko": "Lambda 함수의 메모리를 최대로 늘린다."
        },
        {
          "k": "C",
          "en": "Run the job as a Fargate task from an EventBridge rule.",
          "ko": "EventBridge 규칙으로 Fargate 작업을 실행한다."
        },
        {
          "k": "D",
          "en": "Split each file into many parts, and chain Lambda functions.",
          "ko": "파일마다 여러 부분으로 나누고, Lambda 함수를 연결한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Lambda has a **15-minute maximum**. An **ECS task on Fargate**, started from an S3 event through **EventBridge**, runs the same container without a time limit and without servers to manage.",
        "ko": "Lambda는 **최대 15분**입니다. **EventBridge**를 통해 S3 이벤트로 시작되는 **Fargate의 ECS 작업**은 시간 제한 없이, 관리할 서버 없이 같은 컨테이너를 실행합니다."
      },
      "why_wrong": {
        "A": {
          "en": "The Lambda timeout cannot exceed 15 minutes.",
          "ko": "Lambda 제한 시간은 15분을 넘을 수 없습니다."
        },
        "B": {
          "en": "More memory speeds up the function a little, but 45-minute jobs still exceed the limit.",
          "ko": "메모리를 늘리면 조금 빨라지지만 45분 작업은 여전히 한도를 넘습니다."
        },
        "D": {
          "en": "Splitting and chaining is a large code change and complex to coordinate.",
          "ko": "나누고 연결하는 것은 큰 코드 변경이고 조율이 복잡합니다."
        }
      }
    },
    {
      "id": "real8-v2-42",
      "number": 42,
      "domain": "secure",
      "tags": [
        "Multi-Account Strategy",
        "Log Archive Account",
        "Security Tooling Account"
      ],
      "question": {
        "en": "A company is designing a multi-account environment. The security team wants logs that application teams cannot change, and a central place to operate GuardDuty and Security Hub for all accounts, without using the management account for daily work.\nWhich solution will meet these requirements?",
        "ko": "회사가 멀티 계정 환경을 설계합니다. 보안팀은 애플리케이션팀이 바꿀 수 없는 로그와, 모든 계정의 GuardDuty와 Security Hub를 운영할 중앙 위치를 원하며, 일상 업무에 관리 계정을 쓰지 않으려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store logs in each application account, and run security tools from the management account.",
          "ko": "로그는 애플리케이션 계정마다 저장하고, 보안 도구는 관리 계정에서 실행한다."
        },
        {
          "k": "B",
          "en": "Put all workloads and logs into one large account with IAM boundaries.",
          "ko": "모든 워크로드와 로그를 IAM 경계가 있는 큰 계정 하나에 둔다."
        },
        {
          "k": "C",
          "en": "Store logs and run security tools in the management account.",
          "ko": "로그 저장과 보안 도구 실행을 관리 계정에서 한다."
        },
        {
          "k": "D",
          "en": "Use a log archive account and a security tooling account as delegated admin.",
          "ko": "로그 아카이브 계정과, 위임된 관리자로 보안 도구 계정을 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A dedicated **log archive account** stores logs where application teams have no access, and a **security tooling account** acts as the **delegated administrator** for GuardDuty and Security Hub.",
        "ko": "전용 **로그 아카이브 계정**은 애플리케이션팀이 접근할 수 없는 곳에 로그를 저장하고, **보안 도구 계정**은 GuardDuty와 Security Hub의 **위임된 관리자** 역할을 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Application teams could change their own logs, and the management account is used daily.",
          "ko": "애플리케이션팀이 자기 로그를 바꿀 수 있고, 관리 계정을 일상적으로 씁니다."
        },
        "B": {
          "en": "One account removes the isolation that separate accounts provide.",
          "ko": "계정 하나는 별도 계정이 주는 격리를 없앱니다."
        },
        "C": {
          "en": "This uses the management account for daily work, which should be avoided.",
          "ko": "관리 계정을 일상 업무에 쓰는 것이라 피해야 합니다."
        }
      }
    },
    {
      "id": "real8-v2-43",
      "number": 43,
      "domain": "cost",
      "tags": [
        "Amazon Data Firehose",
        "Streaming to S3",
        "Managed Delivery"
      ],
      "question": {
        "en": "Along with Kinesis Data Streams, a company runs a fleet of EC2 instances whose only job is to batch incoming records and write them to S3 as files every few minutes. Managing the fleet costs time and money.\nWhich solution will reduce costs and operational overhead?",
        "ko": "회사는 Kinesis Data Streams와 함께, 들어오는 레코드를 묶어 몇 분마다 S3에 파일로 쓰는 일만 하는 EC2 인스턴스 집합을 운영합니다. 집합 관리에 시간과 비용이 듭니다.\n비용과 운영 오버헤드를 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Replace the instances with Spot Instances in an Auto Scaling group.",
          "ko": "인스턴스를 Auto Scaling 그룹의 스팟 인스턴스로 바꾼다."
        },
        {
          "k": "B",
          "en": "Use Amazon Data Firehose to deliver the stream to Amazon S3.",
          "ko": "Amazon Data Firehose로 스트림을 Amazon S3에 전달한다."
        },
        {
          "k": "C",
          "en": "Write a Lambda function that writes each record to S3 as a separate object.",
          "ko": "레코드마다 별도 객체로 S3에 쓰는 Lambda 함수를 작성한다."
        },
        {
          "k": "D",
          "en": "Increase the stream's retention period so that the instances can run less often.",
          "ko": "인스턴스가 덜 자주 실행되도록 스트림 보존 기간을 늘린다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Amazon Data Firehose** reads from a Kinesis data stream, **buffers** records by size or time, optionally converts formats, and delivers files to S3 with no servers to manage.",
        "ko": "**Amazon Data Firehose**는 Kinesis 데이터 스트림에서 읽어 레코드를 크기나 시간으로 **버퍼링**하고, 필요하면 형식을 변환해 관리할 서버 없이 S3로 파일을 전달합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Spot lowers instance cost but the fleet still has to be managed.",
          "ko": "스팟은 인스턴스 비용을 낮추지만 집합은 여전히 관리해야 합니다."
        },
        "C": {
          "en": "One object per record creates huge numbers of tiny objects and high request costs.",
          "ko": "레코드마다 객체 하나면 아주 작은 객체가 엄청나게 생기고 요청 비용이 높아집니다."
        },
        "D": {
          "en": "Retention increases stream cost and does not remove the fleet.",
          "ko": "보존 기간은 스트림 비용을 늘리고 집합을 없애지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-44",
      "number": 44,
      "domain": "resilient",
      "tags": [
        "S3 One Zone-IA",
        "Durability",
        "AZ Failure"
      ],
      "question": {
        "en": "To save money, a company stores the only copy of signed customer contracts in S3 One Zone-IA. A solutions architect is reviewing the design. The contracts must survive the loss of an entire Availability Zone.\nWhat should the solutions architect recommend?",
        "ko": "회사는 비용 절감을 위해 서명된 고객 계약서의 유일한 사본을 S3 One Zone-IA에 저장합니다. 솔루션스 아키텍트가 설계를 검토하고 있습니다. 계약서는 가용 영역 하나 전체를 잃어도 살아남아야 합니다.\n솔루션스 아키텍트는 무엇을 권장해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the contracts in S3 Standard-IA, which spans multiple AZs.",
          "ko": "여러 AZ에 걸친 S3 Standard-IA에 계약서를 저장한다."
        },
        {
          "k": "B",
          "en": "Keep One Zone-IA, and enable S3 Versioning on the bucket.",
          "ko": "One Zone-IA를 유지하고, 버킷에 S3 버전 관리를 켠다."
        },
        {
          "k": "C",
          "en": "Keep One Zone-IA, and enable S3 Object Lock in compliance mode.",
          "ko": "One Zone-IA를 유지하고, 규정 준수 모드 S3 Object Lock을 켠다."
        },
        {
          "k": "D",
          "en": "Keep One Zone-IA, and turn on default encryption with SSE-KMS.",
          "ko": "One Zone-IA를 유지하고, SSE-KMS 기본 암호화를 켠다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**One Zone-IA** stores data in a single AZ, so it is lost if that AZ is destroyed. **Standard-IA** stores data across multiple AZs at a modest extra cost.",
        "ko": "**One Zone-IA**는 데이터를 단일 AZ에 저장해 그 AZ가 파괴되면 사라집니다. **Standard-IA**는 약간의 추가 비용으로 여러 AZ에 데이터를 저장합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Versions are stored in the same single AZ.",
          "ko": "버전도 같은 단일 AZ에 저장됩니다."
        },
        "C": {
          "en": "Object Lock prevents deletion but does not protect against AZ loss.",
          "ko": "Object Lock은 삭제를 막을 뿐 AZ 손실로부터 보호하지 않습니다."
        },
        "D": {
          "en": "Encryption protects confidentiality, not availability.",
          "ko": "암호화는 기밀성을 보호할 뿐 가용성과는 무관합니다."
        }
      }
    },
    {
      "id": "real8-v2-45",
      "number": 45,
      "domain": "performance",
      "tags": [
        "Amazon Kinesis Data Streams",
        "Partition Key Design",
        "Hot Shards"
      ],
      "question": {
        "en": "Writes to a 20-shard Kinesis data stream are throttled, but CloudWatch shows that one shard receives 90% of the traffic while the others are mostly idle. The producer uses the device type as the partition key, and most devices are the same type.\nWhich solution will improve write performance?",
        "ko": "샤드 20개짜리 Kinesis 데이터 스트림에서 쓰기가 제한되는데, CloudWatch를 보면 샤드 하나가 트래픽의 90%를 받고 나머지는 대부분 놉니다. 생산자는 기기 유형을 파티션 키로 쓰고, 기기 대부분이 같은 유형입니다.\n쓰기 성능을 개선하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Double the number of shards in the stream.",
          "ko": "스트림의 샤드 수를 두 배로 늘린다."
        },
        {
          "k": "B",
          "en": "Enable enhanced fan-out for the consumers.",
          "ko": "소비자에 향상된 팬아웃을 켠다."
        },
        {
          "k": "C",
          "en": "Increase the retention period of the stream.",
          "ko": "스트림의 보존 기간을 늘린다."
        },
        {
          "k": "D",
          "en": "Use a high-cardinality partition key, such as the device ID.",
          "ko": "기기 ID처럼 카디널리티가 높은 파티션 키를 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Records with the same **partition key** go to the same shard. A **high-cardinality key** such as the device ID spreads writes evenly across all shards.",
        "ko": "같은 **파티션 키**의 레코드는 같은 샤드로 갑니다. 기기 ID처럼 **카디널리티가 높은 키**는 쓰기를 모든 샤드에 고르게 분산합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Same-key records still land on one shard, which stays hot.",
          "ko": "같은 키의 레코드는 여전히 샤드 하나로 가서 그 샤드가 계속 뜨겁습니다."
        },
        "B": {
          "en": "Enhanced fan-out improves reads, not writes.",
          "ko": "향상된 팬아웃은 읽기를 개선할 뿐 쓰기와는 무관합니다."
        },
        "C": {
          "en": "Retention does not affect write throughput.",
          "ko": "보존 기간은 쓰기 처리량에 영향을 주지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-46",
      "number": 46,
      "domain": "secure",
      "tags": [
        "Encrypted AMIs",
        "Cross-Account Sharing",
        "AWS KMS"
      ],
      "question": {
        "en": "A central account builds golden AMIs whose EBS snapshots are encrypted with a customer managed KMS key. Workload accounts can see the shared AMIs, but instance launches fail immediately.\nWhich change will fix the problem?",
        "ko": "중앙 계정이 EBS 스냅샷을 고객 관리형 KMS 키로 암호화한 골든 AMI를 만듭니다. 워크로드 계정은 공유된 AMI를 볼 수 있지만, 인스턴스 시작이 즉시 실패합니다.\n어떤 변경이 문제를 해결합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Make the AMIs public so that every account can launch them.",
          "ko": "모든 계정이 시작할 수 있도록 AMI를 공개한다."
        },
        {
          "k": "B",
          "en": "Allow the workload accounts to use the key in its key policy.",
          "ko": "키 정책에서 워크로드 계정이 키를 쓰도록 허용한다."
        },
        {
          "k": "C",
          "en": "Copy the AMIs in the central account without encryption.",
          "ko": "중앙 계정에서 AMI를 암호화 없이 복사한다."
        },
        {
          "k": "D",
          "en": "Enable EBS encryption by default in the workload accounts.",
          "ko": "워크로드 계정에서 EBS 기본 암호화를 켠다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Launching from an AMI with encrypted snapshots requires permission to use the KMS key. The **key policy** must allow the workload accounts (and their users or roles) to use the key.",
        "ko": "암호화된 스냅샷이 있는 AMI로 시작하려면 KMS 키 사용 권한이 필요합니다. **키 정책**이 워크로드 계정(그리고 그 사용자나 역할)에게 키 사용을 허용해야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "AMIs with encrypted snapshots cannot be made public, and public AMIs are unsafe.",
          "ko": "암호화된 스냅샷이 있는 AMI는 공개할 수 없고, 공개 AMI는 안전하지 않습니다."
        },
        "C": {
          "en": "Removing encryption weakens security.",
          "ko": "암호화를 없애면 보안이 약해집니다."
        },
        "D": {
          "en": "Default encryption in the target account does not grant use of the source key.",
          "ko": "대상 계정의 기본 암호화는 원본 키 사용 권한을 주지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-47",
      "number": 47,
      "domain": "secure",
      "tags": [
        "NAT Gateway",
        "Private Subnets",
        "Outbound Internet"
      ],
      "question": {
        "en": "Application servers in private subnets must download OS updates from the internet. The servers must not be reachable from the internet, and the solution must be highly available and require no maintenance.\nWhich solution will meet these requirements?",
        "ko": "프라이빗 서브넷의 애플리케이션 서버가 인터넷에서 OS 업데이트를 내려받아야 합니다. 서버는 인터넷에서 접근할 수 없어야 하고, 솔루션은 고가용성이며 유지 관리가 필요 없어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Attach an internet gateway, and assign public IP addresses to the servers.",
          "ko": "인터넷 게이트웨이를 연결하고, 서버에 퍼블릭 IP 주소를 할당한다."
        },
        {
          "k": "B",
          "en": "Run a NAT instance in one public subnet.",
          "ko": "퍼블릭 서브넷 하나에서 NAT 인스턴스를 실행한다."
        },
        {
          "k": "C",
          "en": "Use a NAT gateway in each AZ for the private subnets.",
          "ko": "프라이빗 서브넷에 AZ마다 NAT 게이트웨이를 쓴다."
        },
        {
          "k": "D",
          "en": "Create a gateway VPC endpoint for internet access.",
          "ko": "인터넷 접근용 게이트웨이 VPC 엔드포인트를 만든다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **NAT gateway** allows outbound connections only and is managed by AWS. One **in each AZ**, with each private subnet routed to its local gateway, keeps internet access working if one AZ fails.",
        "ko": "**NAT 게이트웨이**는 아웃바운드 연결만 허용하고 AWS가 관리합니다. **AZ마다 하나**를 두고 프라이빗 서브넷마다 로컬 게이트웨이로 라우팅하면, AZ 하나가 장애 나도 인터넷 접근이 유지됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Public IPs make the servers reachable from the internet.",
          "ko": "퍼블릭 IP를 주면 인터넷에서 서버에 접근할 수 있습니다."
        },
        "B": {
          "en": "A NAT instance needs maintenance and is a single point of failure.",
          "ko": "NAT 인스턴스는 유지 관리가 필요하고 단일 장애 지점입니다."
        },
        "D": {
          "en": "Gateway endpoints exist only for S3 and DynamoDB, not the internet.",
          "ko": "게이트웨이 엔드포인트는 S3와 DynamoDB용일 뿐 인터넷용이 아닙니다."
        }
      }
    },
    {
      "id": "real8-v2-48",
      "number": 48,
      "domain": "cost",
      "tags": [
        "Amazon ElastiCache",
        "Database Offload",
        "Rightsizing"
      ],
      "question": {
        "en": "An RDS for MySQL database runs on a large, expensive instance only because of many repeated read queries for the same product data. The data changes a few times per hour, and a few seconds of staleness is acceptable.\nWhich solution will reduce costs the MOST?",
        "ko": "RDS for MySQL 데이터베이스가 같은 상품 데이터에 대한 반복 읽기 쿼리가 많다는 이유만으로 크고 비싼 인스턴스에서 실행됩니다. 데이터는 시간당 몇 번 바뀌고, 몇 초 늦은 데이터는 괜찮습니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add three read replicas, and keep the large primary instance.",
          "ko": "읽기 전용 복제본 세 개를 추가하고, 큰 기본 인스턴스를 유지한다."
        },
        {
          "k": "B",
          "en": "Purchase a Reserved Instance for the large instance.",
          "ko": "큰 인스턴스에 대해 예약 인스턴스를 구매한다."
        },
        {
          "k": "C",
          "en": "Move the database to Aurora with the same instance size.",
          "ko": "같은 인스턴스 크기로 데이터베이스를 Aurora로 옮긴다."
        },
        {
          "k": "D",
          "en": "Cache reads in ElastiCache, and downsize the database.",
          "ko": "읽기를 ElastiCache에 캐시하고, 데이터베이스를 줄인다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "An **ElastiCache** cache serves repeated reads from memory, so the database handles far fewer queries and can be **downsized** to a cheaper instance.",
        "ko": "**ElastiCache** 캐시는 반복 읽기를 메모리에서 처리하므로, 데이터베이스가 받는 쿼리가 크게 줄어 더 싼 인스턴스로 **크기를 줄일** 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Replicas add more instances and cost while the large primary stays.",
          "ko": "복제본은 큰 기본 인스턴스를 둔 채 인스턴스와 비용만 늘립니다."
        },
        "B": {
          "en": "A reservation discounts the oversized instance instead of removing the need for it.",
          "ko": "예약은 필요 이상으로 큰 인스턴스를 할인할 뿐 그 필요를 없애지 않습니다."
        },
        "C": {
          "en": "Same size on Aurora keeps the cost and does not reduce the repeated reads.",
          "ko": "Aurora에서 같은 크기면 비용이 그대로이고 반복 읽기도 줄지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-49",
      "number": 49,
      "domain": "resilient",
      "tags": [
        "AWS CodeDeploy",
        "Blue/Green Deployment",
        "EC2 Auto Scaling"
      ],
      "question": {
        "en": "An application in an EC2 Auto Scaling group behind an ALB must be deployed without downtime. The new version must be tested on its own instances before traffic moves, and the previous version must stay available for fast rollback.\nWhich solution will meet these requirements?",
        "ko": "ALB 뒤 EC2 Auto Scaling 그룹의 애플리케이션을 중단 없이 배포해야 합니다. 새 버전은 트래픽이 옮겨지기 전에 자체 인스턴스에서 테스트되어야 하고, 빠른 롤백을 위해 이전 버전은 계속 남아 있어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a CodeDeploy in-place deployment with the AllAtOnce configuration.",
          "ko": "AllAtOnce 구성의 CodeDeploy 현재 위치 배포를 쓴다."
        },
        {
          "k": "B",
          "en": "Use a CodeDeploy blue/green deployment with a replacement group.",
          "ko": "대체 그룹을 쓰는 CodeDeploy 블루/그린 배포를 쓴다."
        },
        {
          "k": "C",
          "en": "Update the launch template, and terminate the old instances manually.",
          "ko": "시작 템플릿을 갱신하고, 기존 인스턴스를 수동으로 종료한다."
        },
        {
          "k": "D",
          "en": "Use a CodeDeploy in-place deployment with the OneAtATime configuration.",
          "ko": "OneAtATime 구성의 CodeDeploy 현재 위치 배포를 쓴다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **CodeDeploy blue/green** deployment creates a **replacement group** with the new version, lets it be tested, shifts ALB traffic, and keeps the original instances for **fast rollback**.",
        "ko": "**CodeDeploy 블루/그린** 배포는 새 버전으로 **대체 그룹**을 만들어 테스트하게 한 뒤 ALB 트래픽을 옮기고, **빠른 롤백**을 위해 원래 인스턴스를 남겨 둡니다."
      },
      "why_wrong": {
        "A": {
          "en": "AllAtOnce updates every instance at the same time, which can cause downtime.",
          "ko": "AllAtOnce는 모든 인스턴스를 동시에 갱신해 중단을 일으킬 수 있습니다."
        },
        "C": {
          "en": "Manual steps risk downtime and give no tested environment or fast rollback.",
          "ko": "수동 단계는 중단 위험이 있고, 테스트된 환경이나 빠른 롤백이 없습니다."
        },
        "D": {
          "en": "In-place updates replace the old version on the same instances, so there is no separate environment to test or roll back to.",
          "ko": "현재 위치 갱신은 같은 인스턴스의 이전 버전을 덮어써서, 테스트하거나 롤백할 별도 환경이 없습니다."
        }
      }
    },
    {
      "id": "real8-v2-50",
      "number": 50,
      "domain": "secure",
      "tags": [
        "Amazon Cognito",
        "Social Identity Providers",
        "User Sign-In"
      ],
      "question": {
        "en": "A consumer mobile app needs email and password sign-up and sign-in, plus \"Sign in with Google\" and \"Sign in with Apple.\" The company does not want to build or operate its own user directory or token service.\nWhich solution will meet these requirements?",
        "ko": "소비자용 모바일 앱에 이메일·암호 가입과 로그인, 그리고 \"Google로 로그인\", \"Apple로 로그인\"이 필요합니다. 회사는 자체 사용자 디렉터리나 토큰 서비스를 만들거나 운영하고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an IAM user for each app user.",
          "ko": "앱 사용자마다 IAM 사용자를 만든다."
        },
        {
          "k": "B",
          "en": "Use AWS IAM Identity Center with Google as the identity source.",
          "ko": "Google을 자격 증명 소스로 하는 AWS IAM Identity Center를 쓴다."
        },
        {
          "k": "C",
          "en": "Store users and password hashes in a DynamoDB table.",
          "ko": "사용자와 암호 해시를 DynamoDB 테이블에 저장한다."
        },
        {
          "k": "D",
          "en": "Use a Cognito user pool with Google and Apple federation.",
          "ko": "Google·Apple 페더레이션이 있는 Cognito 사용자 풀을 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **Cognito user pool** provides a managed user directory with sign-up and sign-in, and it federates with **social identity providers** such as Google and Apple, issuing standard tokens to the app.",
        "ko": "**Cognito 사용자 풀**은 가입·로그인이 있는 관리형 사용자 디렉터리를 제공하고, Google과 Apple 같은 **소셜 자격 증명 공급자**와 페더레이션해 앱에 표준 토큰을 발급합니다."
      },
      "why_wrong": {
        "A": {
          "en": "IAM users are for AWS access, not millions of app users.",
          "ko": "IAM 사용자는 AWS 접근용이지 수백만 앱 사용자용이 아닙니다."
        },
        "B": {
          "en": "Identity Center is for workforce access to AWS accounts and apps, not consumer sign-up.",
          "ko": "Identity Center는 AWS 계정과 앱에 대한 직원 접근용이지 소비자 가입용이 아닙니다."
        },
        "C": {
          "en": "A custom user store means building password handling and tokens yourself.",
          "ko": "직접 사용자 저장소를 만들면 암호 처리와 토큰을 스스로 구축해야 합니다."
        }
      }
    },
    {
      "id": "real8-v2-51",
      "number": 51,
      "domain": "resilient",
      "tags": [
        "Amazon CloudFront",
        "Custom Error Pages",
        "Graceful Degradation"
      ],
      "question": {
        "en": "When the dynamic origin behind a CloudFront distribution fails, users see raw 502 and 503 errors. The company wants users to see a friendly maintenance page stored in S3 during origin outages, without changing the origin.\nWhich solution will meet these requirements?",
        "ko": "CloudFront 배포 뒤의 동적 원본이 장애 나면 사용자에게 날것의 502·503 오류가 보입니다. 회사는 원본을 바꾸지 않고, 원본 장애 중 S3에 저장된 친절한 점검 페이지를 사용자가 보게 하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add custom error responses that serve a page from S3.",
          "ko": "S3의 페이지를 제공하는 사용자 지정 오류 응답을 추가한다."
        },
        {
          "k": "B",
          "en": "Increase the origin response timeout to 60 seconds.",
          "ko": "원본 응답 제한 시간을 60초로 늘린다."
        },
        {
          "k": "C",
          "en": "Add an AWS WAF rule that blocks requests when the origin fails.",
          "ko": "원본이 장애 나면 요청을 차단하는 AWS WAF 규칙을 추가한다."
        },
        {
          "k": "D",
          "en": "Enable Origin Shield for the dynamic origin.",
          "ko": "동적 원본에 Origin Shield를 켠다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "CloudFront **custom error responses** map origin error codes such as 502 and 503 to a custom page, which can be served from an **S3 origin** through a separate cache behavior.",
        "ko": "CloudFront **사용자 지정 오류 응답**은 502, 503 같은 원본 오류 코드를 사용자 지정 페이지로 매핑하며, 그 페이지는 별도 캐시 동작으로 **S3 원본**에서 제공할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "A longer timeout delays errors; it does not replace them with a friendly page.",
          "ko": "제한 시간을 늘리면 오류가 늦게 날 뿐 친절한 페이지로 바뀌지 않습니다."
        },
        "C": {
          "en": "WAF filters requests; it cannot detect origin failures or serve pages.",
          "ko": "WAF는 요청을 거를 뿐 원본 장애를 탐지하거나 페이지를 제공하지 않습니다."
        },
        "D": {
          "en": "Origin Shield reduces origin load but does not handle errors.",
          "ko": "Origin Shield는 원본 부하를 줄일 뿐 오류를 처리하지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-52",
      "number": 52,
      "domain": "performance",
      "tags": [
        "S3 Glacier Flexible Retrieval",
        "Expedited Retrieval",
        "Provisioned Capacity"
      ],
      "question": {
        "en": "During trials, the legal team sometimes needs specific documents archived in S3 Glacier Flexible Retrieval within 5 minutes. Last month, an expedited request was rejected during a period of high demand.\nWhich solution will guarantee fast retrieval when needed?",
        "ko": "법무팀은 재판 중 가끔 S3 Glacier Flexible Retrieval에 보관된 특정 문서를 5분 안에 받아야 합니다. 지난달 수요가 많은 시기에 신속 검색 요청이 거부되었습니다.\n필요할 때 빠른 검색을 보장하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Standard retrievals with a higher request rate.",
          "ko": "요청 빈도를 높여 표준 검색을 쓴다."
        },
        {
          "k": "B",
          "en": "Use Bulk retrievals for the documents.",
          "ko": "문서에 대량 검색을 쓴다."
        },
        {
          "k": "C",
          "en": "Purchase provisioned retrieval capacity, and use Expedited retrievals.",
          "ko": "프로비저닝된 검색 용량을 구매하고, 신속 검색을 쓴다."
        },
        {
          "k": "D",
          "en": "Enable S3 Transfer Acceleration on the bucket.",
          "ko": "버킷에 S3 Transfer Acceleration을 켠다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Expedited retrievals usually finish in 1 to 5 minutes but can be rejected under high demand. **Provisioned capacity** guarantees that **Expedited** retrievals are available when needed.",
        "ko": "신속 검색은 보통 1~5분 안에 끝나지만 수요가 많으면 거부될 수 있습니다. **프로비저닝된 용량**은 필요할 때 **신속** 검색을 쓸 수 있도록 보장합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Standard retrievals take 3 to 5 hours.",
          "ko": "표준 검색은 3~5시간 걸립니다."
        },
        "B": {
          "en": "Bulk retrievals take 5 to 12 hours.",
          "ko": "대량 검색은 5~12시간 걸립니다."
        },
        "D": {
          "en": "Transfer Acceleration speeds network transfer, not the restore from Glacier.",
          "ko": "Transfer Acceleration은 네트워크 전송을 빠르게 할 뿐 Glacier 복원과는 무관합니다."
        }
      }
    },
    {
      "id": "real8-v2-53",
      "number": 53,
      "domain": "performance",
      "tags": [
        "Amazon Aurora",
        "Fast Database Cloning",
        "Test Environments"
      ],
      "question": {
        "en": "The QA team needs a full copy of a 10 TB Aurora production database several times a week for testing. Restoring from snapshots takes hours and doubles storage costs. Testing must not affect production performance.\nWhich solution will meet these requirements?",
        "ko": "QA팀은 테스트를 위해 주에 여러 번 10TB Aurora 운영 데이터베이스의 전체 사본이 필요합니다. 스냅샷 복원은 몇 시간이 걸리고 스토리지 비용이 두 배가 됩니다. 테스트가 운영 성능에 영향을 주면 안 됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Let the QA team run tests against an Aurora Replica in the production cluster.",
          "ko": "QA팀이 운영 클러스터의 Aurora 복제본에서 테스트하게 한다."
        },
        {
          "k": "B",
          "en": "Export the database to S3 every night, and import it into a test cluster.",
          "ko": "매일 밤 데이터베이스를 S3로 내보내고, 테스트 클러스터로 가져온다."
        },
        {
          "k": "C",
          "en": "Use AWS DMS to keep a full copy in a test cluster at all times.",
          "ko": "AWS DMS로 테스트 클러스터에 전체 사본을 항상 유지한다."
        },
        {
          "k": "D",
          "en": "Create Aurora clones of the production cluster for each test cycle.",
          "ko": "테스트 주기마다 운영 클러스터의 Aurora 클론을 만든다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Aurora cloning** uses a **copy-on-write** protocol, so a clone is created in minutes and shares unchanged storage pages with the source. Only changed pages cost extra, and the clone has its own compute.",
        "ko": "**Aurora 복제(클론)**는 **쓰기 시 복사** 프로토콜을 써서 몇 분 만에 만들어지고, 바뀌지 않은 스토리지 페이지를 원본과 공유합니다. 바뀐 페이지만 추가 비용이 들고, 클론은 자체 컴퓨팅을 씁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Replicas are read-only, and test load would affect production storage and reads.",
          "ko": "복제본은 읽기 전용이고, 테스트 부하가 운영 스토리지와 읽기에 영향을 줍니다."
        },
        "B": {
          "en": "A full export and import of 10 TB takes hours and stores a full copy.",
          "ko": "10TB 전체 내보내기와 가져오기는 몇 시간이 걸리고 전체 사본을 저장합니다."
        },
        "C": {
          "en": "A permanent full copy doubles storage and adds replication cost.",
          "ko": "영구 전체 사본은 스토리지를 두 배로 늘리고 복제 비용을 더합니다."
        }
      }
    },
    {
      "id": "real8-v2-54",
      "number": 54,
      "domain": "cost",
      "tags": [
        "EC2 Spot",
        "Workload Suitability",
        "Purchase Options"
      ],
      "question": {
        "en": "A company wants to use Spot Instances to reduce costs. It has four workloads.\nWhich workload is the BEST fit for Spot Instances?",
        "ko": "회사는 비용을 줄이려고 스팟 인스턴스를 쓰려 합니다. 워크로드는 네 가지입니다.\n스팟 인스턴스에 가장 적합한 워크로드는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A stateless image rendering job that checkpoints work and can retry failed frames",
          "ko": "작업을 체크포인트하고 실패한 프레임을 재시도할 수 있는 상태 비저장 이미지 렌더링 작업"
        },
        {
          "k": "B",
          "en": "A single-instance relational database for the order system that must run 24/7",
          "ko": "24시간 실행되어야 하는 주문 시스템용 단일 인스턴스 관계형 데이터베이스"
        },
        {
          "k": "C",
          "en": "A stateful legacy application server that loses sessions when it stops",
          "ko": "중지되면 세션을 잃는 상태 저장 레거시 애플리케이션 서버"
        },
        {
          "k": "D",
          "en": "A license server that other systems call every minute and that must not restart",
          "ko": "다른 시스템이 매분 호출하고 다시 시작되면 안 되는 라이선스 서버"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Spot Instances can be interrupted with 2 minutes of notice, so they fit **fault-tolerant, stateless, flexible** workloads such as rendering jobs that **checkpoint and retry**.",
        "ko": "스팟 인스턴스는 2분 알림으로 중단될 수 있어, **체크포인트하고 재시도**하는 렌더링 작업처럼 **내결함성 있고 상태 비저장이며 유연한** 워크로드에 맞습니다."
      },
      "why_wrong": {
        "B": {
          "en": "An interruption would take the order database down.",
          "ko": "중단되면 주문 데이터베이스가 다운됩니다."
        },
        "C": {
          "en": "Interruptions would lose user sessions.",
          "ko": "중단되면 사용자 세션을 잃습니다."
        },
        "D": {
          "en": "A license server that must not restart cannot tolerate interruptions.",
          "ko": "다시 시작되면 안 되는 라이선스 서버는 중단을 견딜 수 없습니다."
        }
      }
    },
    {
      "id": "real8-v2-55",
      "number": 55,
      "domain": "secure",
      "tags": [
        "AWS Directory Service",
        "Forest Trust",
        "Windows Authentication"
      ],
      "question": {
        "en": "A company runs Amazon RDS for SQL Server, and employees must sign in with Windows authentication by using their existing on-premises Active Directory accounts. The company does not want to copy user accounts to AWS.\nWhich solution will meet these requirements?",
        "ko": "회사는 Amazon RDS for SQL Server를 운영하며, 직원은 기존 온프레미스 Active Directory 계정으로 Windows 인증을 통해 로그인해야 합니다. 회사는 사용자 계정을 AWS로 복사하고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create SQL Server logins in RDS for every employee.",
          "ko": "직원마다 RDS에 SQL Server 로그인을 만든다."
        },
        {
          "k": "B",
          "en": "Use AWS Managed Microsoft AD with a trust to on-premises AD.",
          "ko": "온프레미스 AD와 신뢰를 맺은 AWS Managed Microsoft AD를 쓴다."
        },
        {
          "k": "C",
          "en": "Use AD Connector, and join the RDS instance to it directly.",
          "ko": "AD Connector를 쓰고, RDS 인스턴스를 그것에 직접 조인한다."
        },
        {
          "k": "D",
          "en": "Use IAM database authentication for SQL Server.",
          "ko": "SQL Server에 IAM 데이터베이스 인증을 쓴다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "RDS for SQL Server joins an **AWS Managed Microsoft AD** domain. A **forest trust** with the on-premises AD lets employees use their existing accounts without copying them.",
        "ko": "RDS for SQL Server는 **AWS Managed Microsoft AD** 도메인에 조인합니다. 온프레미스 AD와의 **포리스트 신뢰**로 직원이 계정을 복사하지 않고 기존 계정을 씁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Separate SQL logins are not Windows authentication and duplicate accounts.",
          "ko": "별도 SQL 로그인은 Windows 인증이 아니고 계정이 중복됩니다."
        },
        "C": {
          "en": "RDS cannot join a domain through AD Connector.",
          "ko": "RDS는 AD Connector를 통해 도메인에 조인할 수 없습니다."
        },
        "D": {
          "en": "IAM database authentication is not supported for SQL Server.",
          "ko": "IAM 데이터베이스 인증은 SQL Server를 지원하지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-56",
      "number": 56,
      "domain": "resilient",
      "tags": [
        "AWS Step Functions",
        "Saga Pattern",
        "Compensating Transactions"
      ],
      "question": {
        "en": "A travel booking workflow reserves a flight, a hotel, and a rental car through three separate services. If the car reservation fails, the flight and hotel must be canceled so that the customer is not charged for a partial trip. Each step can fail independently.\nWhich solution will meet these requirements?",
        "ko": "여행 예약 워크플로가 서로 다른 서비스 세 개로 항공편, 호텔, 렌터카를 예약합니다. 렌터카 예약이 실패하면 고객이 일부 여행에 대해 청구받지 않도록 항공편과 호텔을 취소해야 합니다. 단계마다 독립적으로 실패할 수 있습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run the three reservations in parallel, and ignore the failures.",
          "ko": "예약 세 개를 병렬로 실행하고, 실패는 무시한다."
        },
        {
          "k": "B",
          "en": "Wrap the three service calls in a single DynamoDB transaction.",
          "ko": "서비스 호출 세 개를 DynamoDB 트랜잭션 하나로 감싼다."
        },
        {
          "k": "C",
          "en": "Use Step Functions with Catch-based cancellation steps.",
          "ko": "Catch 기반 취소 단계가 있는 Step Functions를 쓴다."
        },
        {
          "k": "D",
          "en": "Retry the failed car reservation forever until it succeeds.",
          "ko": "실패한 렌터카 예약을 성공할 때까지 계속 재시도한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "The **saga pattern** uses **compensating transactions**. A Step Functions workflow catches failures with **Catch** blocks and runs steps that cancel the earlier reservations.",
        "ko": "**사가 패턴**은 **보상 트랜잭션**을 씁니다. Step Functions 워크플로가 **Catch** 블록으로 실패를 잡고, 앞선 예약을 취소하는 단계를 실행합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Ignoring failures leaves partial bookings.",
          "ko": "실패를 무시하면 일부만 예약된 상태가 남습니다."
        },
        "B": {
          "en": "DynamoDB transactions cover DynamoDB items, not calls to external services.",
          "ko": "DynamoDB 트랜잭션은 DynamoDB 항목에만 해당하고 외부 서비스 호출에는 해당하지 않습니다."
        },
        "D": {
          "en": "Endless retries can block the workflow forever if no cars are available.",
          "ko": "차가 없으면 끝없는 재시도가 워크플로를 영원히 막을 수 있습니다."
        }
      }
    },
    {
      "id": "real8-v2-57",
      "number": 57,
      "domain": "secure",
      "tags": [
        "Amazon ECS",
        "Task Role",
        "Task Execution Role"
      ],
      "question": {
        "en": "An ECS task on Fargate must pull a private image from Amazon ECR and send logs to CloudWatch. The application code inside the container must read objects from one S3 bucket. The company wants least privilege.\nWhich IAM configuration will meet these requirements?",
        "ko": "Fargate의 ECS 작업이 Amazon ECR에서 비공개 이미지를 받고 CloudWatch로 로그를 보내야 합니다. 컨테이너 안의 애플리케이션 코드는 S3 버킷 하나에서 객체를 읽어야 합니다. 회사는 최소 권한을 원합니다.\n어떤 IAM 구성이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Split ECR/logs (execution role) and S3 (task role).",
          "ko": "ECR·로그는 실행 역할, S3는 작업 역할로 나눈다."
        },
        {
          "k": "B",
          "en": "Put all permissions in the task execution role.",
          "ko": "모든 권한을 작업 실행 역할에 둔다."
        },
        {
          "k": "C",
          "en": "Put all permissions in the task role.",
          "ko": "모든 권한을 작업 역할에 둔다."
        },
        {
          "k": "D",
          "en": "Store an IAM user's access keys as environment variables in the task definition.",
          "ko": "작업 정의의 환경 변수에 IAM 사용자 액세스 키를 저장한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "The **task execution role** is used by the ECS agent to pull images and write logs. The **task role** is assumed by the application code. Splitting permissions this way gives each only what it needs.",
        "ko": "**작업 실행 역할**은 ECS 에이전트가 이미지를 받고 로그를 쓰는 데 씁니다. **작업 역할**은 애플리케이션 코드가 맡습니다. 이렇게 권한을 나누면 각자 필요한 것만 갖습니다."
      },
      "why_wrong": {
        "B": {
          "en": "The application cannot use the execution role, and it would hold extra permissions.",
          "ko": "애플리케이션은 실행 역할을 쓸 수 없고, 실행 역할이 불필요한 권한을 갖게 됩니다."
        },
        "C": {
          "en": "ECS uses the execution role, not the task role, to pull images and send logs.",
          "ko": "ECS는 이미지를 받고 로그를 보낼 때 작업 역할이 아니라 실행 역할을 씁니다."
        },
        "D": {
          "en": "Long-term keys in environment variables are insecure.",
          "ko": "환경 변수의 장기 키는 안전하지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-58",
      "number": 58,
      "domain": "performance",
      "tags": [
        "Amazon API Gateway",
        "Direct Service Integration",
        "Latency Reduction"
      ],
      "question": {
        "en": "An API Gateway REST API receives a request body and only writes it as an item to a DynamoDB table, with no other logic. Today, a Lambda function sits between API Gateway and DynamoDB, adding latency and cold starts.\nWhich solution will reduce latency the MOST?",
        "ko": "API Gateway REST API가 요청 본문을 받아 DynamoDB 테이블에 항목으로 쓰기만 하고 다른 로직은 없습니다. 지금은 API Gateway와 DynamoDB 사이에 Lambda 함수가 있어 지연과 콜드 스타트가 생깁니다.\n지연을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure provisioned concurrency for the Lambda function.",
          "ko": "Lambda 함수에 프로비저닝된 동시성을 구성한다."
        },
        {
          "k": "B",
          "en": "Integrate API Gateway directly with DynamoDB PutItem.",
          "ko": "API Gateway를 DynamoDB PutItem과 직접 통합한다."
        },
        {
          "k": "C",
          "en": "Increase the Lambda function's memory to the maximum.",
          "ko": "Lambda 함수의 메모리를 최대로 늘린다."
        },
        {
          "k": "D",
          "en": "Put a DAX cluster in front of the table.",
          "ko": "테이블 앞에 DAX 클러스터를 둔다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "An **AWS service integration** with a mapping template lets API Gateway call **DynamoDB PutItem** directly, removing the Lambda hop, its latency, and cold starts.",
        "ko": "매핑 템플릿을 쓰는 **AWS 서비스 통합**으로 API Gateway가 **DynamoDB PutItem**을 직접 호출하면, Lambda 단계와 그 지연, 콜드 스타트가 사라집니다."
      },
      "why_wrong": {
        "A": {
          "en": "Provisioned concurrency removes cold starts but keeps the extra hop and adds cost.",
          "ko": "프로비저닝된 동시성은 콜드 스타트를 없애지만 추가 단계는 남고 비용이 늡니다."
        },
        "C": {
          "en": "More memory speeds up the function a little but keeps the hop and cold starts.",
          "ko": "메모리를 늘리면 조금 빨라지지만 단계와 콜드 스타트는 그대로입니다."
        },
        "D": {
          "en": "DAX speeds up reads; it does not reduce write latency here.",
          "ko": "DAX는 읽기를 빠르게 할 뿐 여기서 쓰기 지연을 줄이지 않습니다."
        }
      }
    },
    {
      "id": "real8-v2-59",
      "number": 59,
      "domain": "cost",
      "tags": [
        "Data Transfer",
        "Inter-Region Charges",
        "Co-location"
      ],
      "question": {
        "en": "A nightly job on EC2 in us-west-2 reads 30 TB from an S3 bucket in eu-west-1, processes it, and writes the results back to the same bucket. Inter-Region data transfer charges are the largest part of the bill.\nWhich solution will reduce costs the MOST?",
        "ko": "us-west-2의 EC2에서 매일 밤 실행되는 작업이 eu-west-1의 S3 버킷에서 30TB를 읽어 처리하고, 결과를 같은 버킷에 다시 씁니다. 리전 간 데이터 전송 요금이 청구서의 가장 큰 부분입니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Transfer Acceleration on the bucket.",
          "ko": "버킷에 S3 Transfer Acceleration을 켠다."
        },
        {
          "k": "B",
          "en": "Route the traffic through a NAT gateway in us-west-2.",
          "ko": "us-west-2의 NAT 게이트웨이를 통해 트래픽을 라우팅한다."
        },
        {
          "k": "C",
          "en": "Run the job on EC2 in eu-west-1, the same Region as the bucket.",
          "ko": "버킷과 같은 리전인 eu-west-1의 EC2에서 작업을 실행한다."
        },
        {
          "k": "D",
          "en": "Replicate the bucket to us-west-2 every night before the job.",
          "ko": "작업 전에 매일 밤 버킷을 us-west-2로 복제한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Data transfer between S3 and EC2 in the **same Region** is free. Moving the compute to **eu-west-1** removes the inter-Region charges.",
        "ko": "**같은 리전**의 S3와 EC2 사이 데이터 전송은 무료입니다. 컴퓨팅을 **eu-west-1**로 옮기면 리전 간 요금이 사라집니다."
      },
      "why_wrong": {
        "A": {
          "en": "Transfer Acceleration adds a per-GB charge on top of the transfer.",
          "ko": "Transfer Acceleration은 전송 위에 GB당 요금을 더합니다."
        },
        "B": {
          "en": "A NAT gateway adds processing charges and does not avoid inter-Region transfer.",
          "ko": "NAT 게이트웨이는 처리 요금을 더할 뿐 리전 간 전송을 피하지 못합니다."
        },
        "D": {
          "en": "Replication still transfers 30 TB across Regions every night and adds storage.",
          "ko": "복제도 매일 밤 30TB를 리전 간에 전송하고 스토리지를 더합니다."
        }
      }
    },
    {
      "id": "real8-v2-60",
      "number": 60,
      "domain": "secure",
      "tags": [
        "AWS Shield Standard",
        "DDoS Protection",
        "Default Protection"
      ],
      "question": {
        "en": "A startup with a small budget wants to know what DDoS protection its CloudFront distribution and Route 53 hosted zone have if it buys nothing extra.\nWhich statement is correct?",
        "ko": "예산이 적은 스타트업이 추가로 아무것도 사지 않을 때, CloudFront 배포와 Route 53 호스팅 영역에 어떤 DDoS 보호가 있는지 알고 싶어 합니다.\n어떤 설명이 맞습니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "There is no DDoS protection until AWS Shield Advanced is purchased.",
          "ko": "AWS Shield Advanced를 구매하기 전까지는 DDoS 보호가 없다."
        },
        {
          "k": "B",
          "en": "AWS WAF automatically blocks all layer 7 attacks at no cost.",
          "ko": "AWS WAF가 모든 7계층 공격을 무료로 자동 차단한다."
        },
        {
          "k": "C",
          "en": "The Shield Response Team is available 24/7 at no charge.",
          "ko": "Shield 대응팀을 24시간 무료로 이용할 수 있다."
        },
        {
          "k": "D",
          "en": "Shield Standard covers common layer 3/4 attacks at no cost.",
          "ko": "Shield Standard가 흔한 3·4계층 공격을 무료로 막는다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**AWS Shield Standard** is automatically included at no extra cost and protects against the most common **network and transport layer (layer 3 and 4)** DDoS attacks, especially for CloudFront and Route 53.",
        "ko": "**AWS Shield Standard**는 추가 비용 없이 자동 포함되며, 특히 CloudFront와 Route 53에 대해 가장 흔한 **네트워크·전송 계층(3·4계층)** DDoS 공격을 막습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Shield Standard is included by default without purchase.",
          "ko": "Shield Standard는 구매 없이 기본으로 포함됩니다."
        },
        "B": {
          "en": "WAF must be configured with rules and is billed separately.",
          "ko": "WAF는 규칙을 구성해야 하고 별도로 과금됩니다."
        },
        "C": {
          "en": "The Shield Response Team is available only with Shield Advanced.",
          "ko": "Shield 대응팀은 Shield Advanced에서만 이용할 수 있습니다."
        }
      }
    },
    {
      "id": "real8-v2-61",
      "number": 61,
      "domain": "resilient",
      "tags": [
        "AWS Elastic Beanstalk",
        "Immutable Deployments",
        "Fast Rollback"
      ],
      "question": {
        "en": "A team deploys to an Elastic Beanstalk environment. Last month, a failed deployment left some instances on the new version and some on the old one, and recovery took an hour. The team wants failed deployments to leave the existing instances untouched.\nWhich deployment policy will meet these requirements?",
        "ko": "팀이 Elastic Beanstalk 환경에 배포합니다. 지난달 실패한 배포로 일부 인스턴스는 새 버전, 일부는 이전 버전에 남았고, 복구에 한 시간이 걸렸습니다. 팀은 배포가 실패해도 기존 인스턴스는 그대로 남기를 원합니다.\n어떤 배포 정책이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "All at once",
          "ko": "All at once"
        },
        {
          "k": "B",
          "en": "Immutable",
          "ko": "Immutable"
        },
        {
          "k": "C",
          "en": "Rolling",
          "ko": "Rolling"
        },
        {
          "k": "D",
          "en": "Rolling with additional batch",
          "ko": "Rolling with additional batch"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "An **immutable** deployment launches new instances in a temporary Auto Scaling group. If they fail health checks, they are terminated, and the **original instances are never changed**.",
        "ko": "**Immutable** 배포는 임시 Auto Scaling 그룹에서 새 인스턴스를 띄웁니다. 상태 확인에 실패하면 그 인스턴스만 종료되고, **원래 인스턴스는 전혀 바뀌지 않습니다**."
      },
      "why_wrong": {
        "A": {
          "en": "All at once updates every existing instance and causes downtime when it fails.",
          "ko": "All at once는 기존 인스턴스를 모두 갱신해 실패하면 중단이 생깁니다."
        },
        "C": {
          "en": "Rolling updates existing instances in batches, which can leave mixed versions.",
          "ko": "Rolling은 기존 인스턴스를 배치로 갱신해 버전이 섞일 수 있습니다."
        },
        "D": {
          "en": "This keeps capacity, but it still updates existing instances and can leave mixed versions.",
          "ko": "용량은 유지되지만 여전히 기존 인스턴스를 갱신해 버전이 섞일 수 있습니다."
        }
      }
    },
    {
      "id": "real8-v2-62",
      "number": 62,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "Presigned URL Expiration",
        "Temporary Credentials"
      ],
      "question": {
        "en": "An EC2 application that uses an instance role creates S3 presigned URLs that should be valid for 7 days. Users report that the links stop working after a few hours.\nWhat is the cause, and how should it be fixed?",
        "ko": "인스턴스 역할을 쓰는 EC2 애플리케이션이 7일 동안 유효한 S3 미리 서명된 URL을 만듭니다. 사용자는 링크가 몇 시간 뒤 동작하지 않는다고 보고합니다.\n원인은 무엇이고, 어떻게 고쳐야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "The bucket policy limits URL lifetimes; remove the condition from the policy.",
          "ko": "버킷 정책이 URL 수명을 제한하므로, 정책에서 그 조건을 제거한다."
        },
        {
          "k": "B",
          "en": "Object Lock expires the URLs; turn off Object Lock on the bucket.",
          "ko": "Object Lock이 URL을 만료시키므로, 버킷의 Object Lock을 끈다."
        },
        {
          "k": "C",
          "en": "The role's temporary credentials expired; use longer-lived signing credentials.",
          "ko": "역할 임시 자격 증명이 만료되었으므로, 수명이 긴 서명 자격 증명을 쓴다."
        },
        {
          "k": "D",
          "en": "Presigned URLs are limited to 1 hour; generate a new URL every hour.",
          "ko": "미리 서명된 URL은 1시간으로 제한되므로, 매시간 새 URL을 만든다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A presigned URL stops working when the **credentials that signed it expire**. Instance role credentials are temporary and rotate every few hours, so a 7-day URL needs long-lived credentials or another approach, such as CloudFront signed URLs.",
        "ko": "미리 서명된 URL은 **서명한 자격 증명이 만료되면** 동작하지 않습니다. 인스턴스 역할 자격 증명은 임시라 몇 시간마다 교체되므로, 7일짜리 URL에는 수명이 긴 자격 증명이나 CloudFront 서명된 URL 같은 다른 방식이 필요합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Nothing in the scenario points to a bucket policy condition.",
          "ko": "시나리오에는 버킷 정책 조건을 가리키는 것이 없습니다."
        },
        "B": {
          "en": "Object Lock protects objects and has nothing to do with URL expiry.",
          "ko": "Object Lock은 객체를 보호할 뿐 URL 만료와는 무관합니다."
        },
        "D": {
          "en": "SigV4 presigned URLs can be valid for up to 7 days with suitable credentials.",
          "ko": "SigV4 미리 서명된 URL은 적절한 자격 증명이면 최대 7일까지 유효합니다."
        }
      }
    },
    {
      "id": "real8-v2-63",
      "number": 63,
      "domain": "performance",
      "tags": [
        "AWS Snowball Edge",
        "Large Data Transfer",
        "Transfer Time"
      ],
      "question": {
        "en": "A company must move 400 TB from its data center to Amazon S3 within 3 weeks. The internet connection is 1 Gbps and is already about 60% used by business traffic.\nWhich solution will meet these requirements?",
        "ko": "회사는 데이터 센터에서 Amazon S3로 400TB를 3주 안에 옮겨야 합니다. 인터넷 연결은 1Gbps이고, 이미 업무 트래픽이 약 60%를 쓰고 있습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Order several AWS Snowball Edge Storage Optimized devices.",
          "ko": "AWS Snowball Edge Storage Optimized 디바이스 여러 대를 주문한다."
        },
        {
          "k": "B",
          "en": "Use AWS DataSync over the existing internet connection.",
          "ko": "기존 인터넷 연결로 AWS DataSync를 쓴다."
        },
        {
          "k": "C",
          "en": "Enable S3 Transfer Acceleration, and upload with multipart uploads.",
          "ko": "S3 Transfer Acceleration을 켜고, 멀티파트 업로드로 올린다."
        },
        {
          "k": "D",
          "en": "Set up a Site-to-Site VPN, and copy the data over it.",
          "ko": "Site-to-Site VPN을 설정하고, 그 위로 데이터를 복사한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "About 400 Mbps of free bandwidth would need roughly 90 days for 400 TB. **Snowball Edge** devices move the data physically and finish within weeks without using the network.",
        "ko": "남는 대역폭 약 400Mbps로는 400TB에 대략 90일이 걸립니다. **Snowball Edge** 디바이스는 데이터를 물리적으로 옮겨 네트워크를 쓰지 않고 몇 주 안에 끝냅니다."
      },
      "why_wrong": {
        "B": {
          "en": "DataSync is still limited by the roughly 400 Mbps of free bandwidth.",
          "ko": "DataSync도 여전히 약 400Mbps의 남는 대역폭에 묶입니다."
        },
        "C": {
          "en": "Acceleration does not add bandwidth to the company's 1 Gbps link.",
          "ko": "가속은 회사의 1Gbps 링크에 대역폭을 더하지 않습니다."
        },
        "D": {
          "en": "A VPN runs over the same internet link and adds overhead.",
          "ko": "VPN은 같은 인터넷 링크 위에서 실행되고 오버헤드를 더합니다."
        }
      }
    },
    {
      "id": "real8-v2-64",
      "number": 64,
      "domain": "cost",
      "tags": [
        "Amazon S3",
        "Shared Reference Data",
        "EBS Duplication"
      ],
      "question": {
        "en": "Thirty EC2 instances each keep a copy of a 5 TB read-only reference dataset on their own gp3 volume. The dataset is updated once a month, and the applications read it with standard file or object APIs.\nWhich solution will reduce storage costs the MOST?",
        "ko": "EC2 인스턴스 30대가 각자 gp3 볼륨에 5TB 읽기 전용 참조 데이터 세트 사본을 둡니다. 데이터 세트는 한 달에 한 번 갱신되고, 애플리케이션은 표준 파일이나 객체 API로 읽습니다.\n스토리지 비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change each gp3 volume to sc1.",
          "ko": "gp3 볼륨마다 sc1로 바꾼다."
        },
        {
          "k": "B",
          "en": "Compress the dataset on each volume.",
          "ko": "볼륨마다 데이터 세트를 압축한다."
        },
        {
          "k": "C",
          "en": "Attach one io2 volume to all 30 instances with Multi-Attach.",
          "ko": "Multi-Attach로 io2 볼륨 하나를 30대 모두에 연결한다."
        },
        {
          "k": "D",
          "en": "Keep one shared copy of the dataset in Amazon S3.",
          "ko": "데이터 세트의 공유 사본 하나를 Amazon S3에 둔다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Thirty copies on EBS mean paying for 150 TB of block storage. **One copy in Amazon S3**, shared by all instances, costs a fraction of that.",
        "ko": "EBS에 사본 30개면 블록 스토리지 150TB 비용을 냅니다. 모든 인스턴스가 공유하는 **Amazon S3의 사본 하나**는 그 일부 비용만 듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "sc1 is cheaper per GB, but there are still 30 copies, and sc1 has much lower performance.",
          "ko": "sc1은 GB당 싸지만 여전히 사본이 30개이고, 성능이 훨씬 낮습니다."
        },
        "B": {
          "en": "Compression helps a little but keeps 30 copies.",
          "ko": "압축은 조금 도움이 되지만 사본 30개는 그대로입니다."
        },
        "C": {
          "en": "Multi-Attach supports up to 16 instances in one AZ, and io2 is expensive.",
          "ko": "Multi-Attach는 한 AZ에서 최대 16대만 지원하고, io2는 비쌉니다."
        }
      }
    },
    {
      "id": "real8-v2-65",
      "number": 65,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "WordPress",
        "Amazon EFS",
        "RDS Multi-AZ"
      ],
      "question": {
        "en": "A WordPress site runs on a single EC2 instance, with MySQL on the same instance and uploaded media on the local disk. The company wants the site to survive the failure of an instance or an Availability Zone.\nWhich combination of steps will meet these requirements? (Choose two.)",
        "ko": "WordPress 사이트가 EC2 인스턴스 하나에서 실행되며, MySQL도 같은 인스턴스에 있고 업로드된 미디어는 로컬 디스크에 있습니다. 회사는 사이트가 인스턴스나 가용 영역 장애를 견디기를 원합니다.\n이 요구 사항을 충족하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Take daily AMIs of the instance, and restore one when the instance fails.",
          "ko": "매일 인스턴스의 AMI를 만들고, 인스턴스가 장애 나면 복원한다."
        },
        {
          "k": "B",
          "en": "Move the database to Amazon RDS for MySQL with Multi-AZ.",
          "ko": "데이터베이스를 다중 AZ의 Amazon RDS for MySQL로 옮긴다."
        },
        {
          "k": "C",
          "en": "Put media on EFS, and run a multi-AZ Auto Scaling group behind an ALB.",
          "ko": "미디어를 EFS에 두고, ALB 뒤 다중 AZ Auto Scaling 그룹을 실행한다."
        },
        {
          "k": "D",
          "en": "Use a larger instance type with more EBS storage.",
          "ko": "EBS 스토리지가 더 큰 인스턴스 유형을 쓴다."
        },
        {
          "k": "E",
          "en": "Move the database to the instance store for faster I/O.",
          "ko": "더 빠른 I/O를 위해 데이터베이스를 인스턴스 스토어로 옮긴다."
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": {
        "en": "**RDS Multi-AZ** removes the database from the web server and fails over across AZs. **EFS** lets multiple web instances share uploaded media, so an **Auto Scaling group across AZs behind an ALB** can replace failed instances.",
        "ko": "**RDS 다중 AZ**는 데이터베이스를 웹 서버에서 떼어 내 AZ 간 장애 조치를 합니다. **EFS**로 여러 웹 인스턴스가 업로드 미디어를 공유하므로, **ALB 뒤 여러 AZ의 Auto Scaling 그룹**이 장애 인스턴스를 대체할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Restoring from a daily AMI loses up to a day of data and is manual and slow.",
          "ko": "일일 AMI로 복원하면 최대 하루치 데이터를 잃고, 수동이며 느립니다."
        },
        "D": {
          "en": "A larger single instance is still a single point of failure.",
          "ko": "더 큰 인스턴스 하나도 여전히 단일 장애 지점입니다."
        },
        "E": {
          "en": "Instance store data is lost when the instance stops or fails.",
          "ko": "인스턴스 스토어 데이터는 인스턴스가 중지되거나 장애 나면 사라집니다."
        }
      }
    }
  ]
});

// 실전 시험 세트로도 등록 (문항 순서 그대로)
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "real8",
  title: "실전 모의고사 19",
  note: "실전 난이도 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
