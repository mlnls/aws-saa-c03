/* 실전 모의고사 20
 * 실제 SAA-C03 출제 범위·난이도 분포를 따라 새로 만든 실전형 세트 (오답 통계와 무관하게 전 범위를 고르게 출제).
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 *
 * 파일 이름이 exam*.js 가 아니므로 scripts/build-mock-exams.js 의 원본 풀에 섞이지 않는다
 * (기존 실전 모의고사 배치와 응시 기록이 그대로 유지됨). index.html 에서 mock-exams.js 다음에 로드한다.
 */
window.SAA_EXAMS = window.SAA_EXAMS || [];
window.SAA_EXAMS.push({
  "id": "real9",
  "title": "실전 모의고사 20",
  "note": "실전 난이도 · 65문항",
  "questions": [
    {
      "id": "real9-1",
      "number": 1,
      "domain": "secure",
      "tags": [
        "AWS Certificate Manager",
        "Public Certificates",
        "TLS Termination"
      ],
      "question": {
        "en": "A team wants to use a free public certificate from AWS Certificate Manager on an Apache web server running directly on EC2 instances, but cannot find a way to export the private key.\nWhat should the solutions architect recommend?",
        "ko": "팀은 EC2 인스턴스에서 직접 실행되는 Apache 웹 서버에 AWS Certificate Manager의 무료 퍼블릭 인증서를 쓰려 하지만, 개인 키를 내보낼 방법을 찾지 못합니다.\n솔루션스 아키텍트는 무엇을 권장해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Copy the certificate from the console",
          "ko": "콘솔에서 인증서를 복사한다"
        },
        {
          "k": "B",
          "en": "Open a support case to export the private key",
          "ko": "지원 사례를 열어 개인 키를 내보낸다"
        },
        {
          "k": "C",
          "en": "Use a self-signed certificate for public users",
          "ko": "공개 사용자에게 자체 서명 인증서를 쓴다"
        },
        {
          "k": "D",
          "en": "Terminate TLS on an integrated service such as an ALB or CloudFront that uses the ACM certificate, in front of the instances",
          "ko": "인스턴스 앞에서 ACM 인증서를 쓰는 ALB나 CloudFront 같은 통합 서비스로 TLS를 종단한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Standard ACM public certificates cannot have their private keys exported; they are deployed on **integrated services** like ELB, CloudFront and API Gateway, which terminate TLS.",
        "ko": "일반 ACM 퍼블릭 인증서는 개인 키를 내보낼 수 없고, TLS를 종단하는 ELB, CloudFront, API Gateway 같은 **통합 서비스**에 배포해 씁니다."
      },
      "why_wrong": {
        "A": {
          "en": "The private key is not available.",
          "ko": "개인 키를 얻을 수 없습니다."
        },
        "B": {
          "en": "AWS does not export these keys.",
          "ko": "AWS는 이 키를 내보내 주지 않습니다."
        },
        "C": {
          "en": "Browsers will show security warnings.",
          "ko": "브라우저에 보안 경고가 뜹니다."
        }
      }
    },
    {
      "id": "real9-2",
      "number": 2,
      "domain": "performance",
      "tags": [
        "AWS Inferentia",
        "Inf2 Instances",
        "ML Inference"
      ],
      "question": {
        "en": "A company serves a large transformer model for real-time inference on GPU instances and wants higher throughput per dollar and lower latency for inference only (no training).\nWhich EC2 instance family is designed for this?",
        "ko": "회사는 GPU 인스턴스에서 대형 트랜스포머 모델로 실시간 추론을 제공하며, 추론에 한해(학습 없음) 달러당 처리량을 높이고 지연을 낮추고 싶어 합니다.\n이를 위해 설계된 EC2 인스턴스 패밀리는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "T4g burstable instances",
          "ko": "T4g 버스트 가능 인스턴스"
        },
        {
          "k": "B",
          "en": "I4i storage optimized instances",
          "ko": "I4i 스토리지 최적화 인스턴스"
        },
        {
          "k": "C",
          "en": "R7g memory optimized instances",
          "ko": "R7g 메모리 최적화 인스턴스"
        },
        {
          "k": "D",
          "en": "Inf2 instances with AWS Inferentia2 chips",
          "ko": "AWS Inferentia2 칩을 쓰는 Inf2 인스턴스"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Inf2** instances use **AWS Inferentia2** accelerators built for deep learning inference, offering high throughput and low latency at lower cost than comparable GPU instances.",
        "ko": "**Inf2** 인스턴스는 딥러닝 추론용으로 만든 **AWS Inferentia2** 가속기를 써서, 비슷한 GPU 인스턴스보다 낮은 비용으로 높은 처리량과 낮은 지연을 냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Burstable general purpose; no ML accelerators.",
          "ko": "버스트형 범용이라 ML 가속기가 없습니다."
        },
        "B": {
          "en": "Optimized for local storage I/O.",
          "ko": "로컬 스토리지 I/O에 최적화되었습니다."
        },
        "C": {
          "en": "Memory optimized; no ML accelerators.",
          "ko": "메모리 최적화이고 ML 가속기가 없습니다."
        }
      }
    },
    {
      "id": "real9-3",
      "number": 3,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Multi-AZ vs Read Replicas",
        "Automatic Failover"
      ],
      "question": {
        "en": "A team added an RDS for PostgreSQL read replica in another AZ and believes the database is now highly available. When the primary failed, the application stayed down until someone promoted the replica manually.\nWhich change provides automatic failover?",
        "ko": "팀은 다른 AZ에 RDS for PostgreSQL 읽기 전용 복제본을 추가하고 이제 DB가 고가용성이라고 믿었습니다. 기본 인스턴스가 장애 나자 누군가 복제본을 수동 승격할 때까지 애플리케이션이 멈춰 있었습니다.\n자동 장애 조치를 제공하는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Multi-AZ on the primary DB instance",
          "ko": "기본 DB 인스턴스에 다중 AZ를 켠다"
        },
        {
          "k": "B",
          "en": "Move the replica to the same AZ",
          "ko": "복제본을 같은 AZ로 옮긴다"
        },
        {
          "k": "C",
          "en": "Add a second read replica",
          "ko": "두 번째 읽기 전용 복제본을 추가한다"
        },
        {
          "k": "D",
          "en": "Increase the backup retention period",
          "ko": "백업 보존 기간을 늘린다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Read replicas** use asynchronous replication for read scaling and require manual promotion. **Multi-AZ** maintains a synchronous standby with **automatic failover** behind the same endpoint.",
        "ko": "**읽기 전용 복제본**은 읽기 확장용 비동기 복제이며 수동 승격이 필요합니다. **다중 AZ**는 같은 엔드포인트 뒤에서 **자동 장애 조치**되는 동기식 대기 인스턴스를 유지합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Reduces resilience and still no automatic failover.",
          "ko": "복원력이 낮아지고 여전히 자동 장애 조치가 없습니다."
        },
        "C": {
          "en": "Replicas still require manual promotion.",
          "ko": "복제본은 여전히 수동 승격이 필요합니다."
        },
        "D": {
          "en": "Backups do not provide failover.",
          "ko": "백업은 장애 조치를 제공하지 않습니다."
        }
      }
    },
    {
      "id": "real9-4",
      "number": 4,
      "domain": "cost",
      "tags": [
        "AWS Lambda",
        "Provisioned Concurrency",
        "Scheduled Scaling"
      ],
      "question": {
        "en": "A Lambda function has 200 units of provisioned concurrency to avoid cold starts during business hours (8:00–20:00). Outside those hours, traffic is near zero, but provisioned concurrency is still billed.\nWhich change reduces cost with the LEAST effort?",
        "ko": "Lambda 함수는 업무 시간(8:00~20:00) 콜드 스타트를 피하려고 프로비저닝된 동시성 200을 둡니다. 그 외 시간은 트래픽이 거의 없지만 프로비저닝된 동시성은 계속 과금됩니다.\n가장 적은 노력으로 비용을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Delete and recreate the function daily",
          "ko": "매일 함수를 지웠다가 다시 만든다"
        },
        {
          "k": "B",
          "en": "Increase the function memory",
          "ko": "함수 메모리를 늘린다"
        },
        {
          "k": "C",
          "en": "Use Application Auto Scaling scheduled actions to raise provisioned concurrency at 8:00 and lower it to zero at 20:00",
          "ko": "Application Auto Scaling 예약 작업으로 8시에 프로비저닝된 동시성을 올리고 20시에 0으로 내린다"
        },
        {
          "k": "D",
          "en": "Use reserved concurrency instead",
          "ko": "대신 예약된 동시성을 쓴다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Provisioned concurrency integrates with **Application Auto Scaling**, so **scheduled actions** can match it to business hours, avoiding charges when it is not needed.",
        "ko": "프로비저닝된 동시성은 **Application Auto Scaling**과 통합되므로, **예약 작업**으로 업무 시간에 맞춰 필요 없을 때의 요금을 피할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Disruptive and error-prone.",
          "ko": "업무를 방해하고 실수하기 쉽습니다."
        },
        "B": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        },
        "D": {
          "en": "Reserved concurrency does not pre-initialize environments.",
          "ko": "예약된 동시성은 환경을 미리 초기화하지 않습니다."
        }
      }
    },
    {
      "id": "real9-5",
      "number": 5,
      "domain": "secure",
      "tags": [
        "Amazon DynamoDB",
        "Encryption at Rest",
        "Key Options"
      ],
      "question": {
        "en": "A new compliance rule says that all DynamoDB data must be encrypted at rest, and the company must be able to audit and disable the key used for one sensitive table.\nWhat should the solutions architect do?",
        "ko": "새 규정 준수 규칙에 따르면 모든 DynamoDB 데이터는 저장 시 암호화되어야 하고, 민감한 테이블 하나에 쓰는 키는 회사가 감사하고 비활성화할 수 있어야 합니다.\n솔루션스 아키텍트는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Note that all tables are already encrypted at rest by default, and switch the sensitive table to a customer managed KMS key",
          "ko": "모든 테이블은 이미 기본으로 저장 시 암호화되어 있음을 확인하고, 민감한 테이블만 고객 관리형 KMS 키로 바꾼다"
        },
        {
          "k": "B",
          "en": "Move the data to S3",
          "ko": "데이터를 S3로 옮긴다"
        },
        {
          "k": "C",
          "en": "Enable encryption at rest on every table, because it is off by default",
          "ko": "기본으로 꺼져 있으므로 모든 테이블에 저장 시 암호화를 켠다"
        },
        {
          "k": "D",
          "en": "Use client-side encryption for all tables",
          "ko": "모든 테이블에 클라이언트 측 암호화를 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "DynamoDB **always encrypts data at rest** (AWS owned key by default). A **customer managed key** adds control: key policies, CloudTrail auditing and the ability to disable the key.",
        "ko": "DynamoDB는 **항상 저장 데이터를 암호화**합니다(기본은 AWS 소유 키). **고객 관리형 키**를 쓰면 키 정책, CloudTrail 감사, 키 비활성화 같은 통제가 더해집니다."
      },
      "why_wrong": {
        "B": {
          "en": "Unnecessary redesign.",
          "ko": "불필요한 재설계입니다."
        },
        "C": {
          "en": "Encryption at rest cannot be turned off.",
          "ko": "저장 시 암호화는 끌 수 없습니다."
        },
        "D": {
          "en": "Unnecessary effort for all tables.",
          "ko": "모든 테이블에 불필요한 노력입니다."
        }
      }
    },
    {
      "id": "real9-6",
      "number": 6,
      "domain": "cost",
      "tags": [
        "S3 Glacier Deep Archive",
        "Minimum Storage Duration",
        "Early Deletion"
      ],
      "question": {
        "en": "A lifecycle rule moves temporary export files to S3 Glacier Deep Archive after 1 day, and another job deletes them after 30 days. Costs are higher than expected.\nWhat is the cause?",
        "ko": "수명 주기 규칙이 임시 내보내기 파일을 1일 후 S3 Glacier Deep Archive로 옮기고, 다른 작업이 30일 후 삭제합니다. 비용이 예상보다 높습니다.\n원인은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Deep Archive is more expensive than Standard",
          "ko": "Deep Archive가 Standard보다 비싸다"
        },
        {
          "k": "B",
          "en": "Lifecycle rules are billed per day",
          "ko": "수명 주기 규칙은 하루 단위로 과금된다"
        },
        {
          "k": "C",
          "en": "Deep Archive charges for a minimum of 180 days, so deleting after 30 days incurs early deletion charges, plus transition fees",
          "ko": "Deep Archive는 최소 180일분을 과금하므로, 30일 후 삭제하면 조기 삭제 요금이 붙고 전환 요금도 든다"
        },
        {
          "k": "D",
          "en": "Deleting objects from Deep Archive requires a retrieval",
          "ko": "Deep Archive에서 객체를 지우려면 검색이 필요하다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Deep Archive has a 180-day minimum storage duration** (Glacier Flexible Retrieval 90 days, IA classes 30 days). Short-lived data should stay in a class without such minimums or simply expire.",
        "ko": "**Deep Archive는 최소 저장 기간이 180일**입니다(Glacier Flexible Retrieval 90일, IA 클래스 30일). 금방 지울 데이터는 이런 최소 기간이 없는 클래스에 두거나 그냥 만료시켜야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Deep Archive storage is the cheapest.",
          "ko": "Deep Archive 스토리지가 가장 쌉니다."
        },
        "B": {
          "en": "Rules themselves are free.",
          "ko": "규칙 자체는 무료입니다."
        },
        "D": {
          "en": "Deletes do not require retrieval.",
          "ko": "삭제에는 검색이 필요 없습니다."
        }
      }
    },
    {
      "id": "real9-7",
      "number": 7,
      "domain": "resilient",
      "tags": [
        "Amazon SQS FIFO",
        "Dead-Letter Queue",
        "Queue Type Matching"
      ],
      "question": {
        "en": "A team tried to configure a standard SQS queue as the dead-letter queue for a FIFO queue that processes payment events, and the configuration was rejected.\nWhat should they do?",
        "ko": "팀이 결제 이벤트를 처리하는 FIFO 대기열의 배달 못한 편지 대기열로 표준 SQS 대기열을 구성하려 했는데 구성이 거부되었습니다.\n어떻게 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Disable the redrive policy",
          "ko": "재구동 정책을 끈다"
        },
        {
          "k": "B",
          "en": "Use an SNS topic as the DLQ",
          "ko": "SNS 주제를 DLQ로 쓴다"
        },
        {
          "k": "C",
          "en": "Convert the main queue to standard",
          "ko": "주 대기열을 표준으로 바꾼다"
        },
        {
          "k": "D",
          "en": "Create a FIFO queue to use as the DLQ, because a FIFO queue's DLQ must also be FIFO",
          "ko": "FIFO 대기열의 DLQ도 FIFO여야 하므로, DLQ로 쓸 FIFO 대기열을 만든다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "The **dead-letter queue must be the same type** as the source queue: a FIFO queue needs a FIFO DLQ, and a standard queue needs a standard DLQ.",
        "ko": "**배달 못한 편지 대기열은 원본 대기열과 같은 유형**이어야 합니다. FIFO 대기열에는 FIFO DLQ, 표준 대기열에는 표준 DLQ가 필요합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Poison messages would block processing.",
          "ko": "독 메시지가 처리를 막습니다."
        },
        "B": {
          "en": "SNS topics cannot be SQS DLQs.",
          "ko": "SNS 주제는 SQS DLQ가 될 수 없습니다."
        },
        "C": {
          "en": "Loses ordering and exactly-once processing.",
          "ko": "순서와 정확히 한 번 처리를 잃습니다."
        }
      }
    },
    {
      "id": "real9-8",
      "number": 8,
      "domain": "performance",
      "tags": [
        "Cluster Placement Group",
        "Insufficient Capacity",
        "Launch Strategy"
      ],
      "question": {
        "en": "An HPC team adds instances to an existing cluster placement group one at a time over several days and increasingly receives insufficient capacity errors.\nWhat does AWS recommend?",
        "ko": "HPC팀이 기존 클러스터 배치 그룹에 며칠에 걸쳐 인스턴스를 한 대씩 추가하다가 용량 부족 오류를 점점 더 자주 받습니다.\nAWS는 무엇을 권장합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use instances from different families in the group",
          "ko": "그룹에 서로 다른 패밀리의 인스턴스를 쓴다"
        },
        {
          "k": "B",
          "en": "Launch all required instances in a single launch request with the same instance type (and if needed, stop and start all instances to retry)",
          "ko": "필요한 인스턴스를 모두 같은 유형으로 한 번의 시작 요청에 띄운다(필요하면 모든 인스턴스를 중지했다 시작해 재시도)"
        },
        {
          "k": "C",
          "en": "Use a spread placement group instead",
          "ko": "대신 분산 배치 그룹을 쓴다"
        },
        {
          "k": "D",
          "en": "Spread the group across Regions",
          "ko": "그룹을 여러 리전에 걸친다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A cluster placement group packs instances close together. Launching **all instances in one request** with a single instance type maximizes the chance of getting contiguous capacity.",
        "ko": "클러스터 배치 그룹은 인스턴스를 가깝게 모읍니다. **한 번의 요청으로 모든 인스턴스를** 같은 유형으로 띄우면 연속된 용량을 얻을 가능성이 가장 높습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Mixing types reduces the chance of capacity.",
          "ko": "유형을 섞으면 용량 확보 가능성이 줄어듭니다."
        },
        "C": {
          "en": "Loses the low-latency networking that HPC needs.",
          "ko": "HPC에 필요한 저지연 네트워크를 잃습니다."
        },
        "D": {
          "en": "Placement groups are within one AZ.",
          "ko": "배치 그룹은 한 AZ 안에 있습니다."
        }
      }
    },
    {
      "id": "real9-9",
      "number": 9,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Incident Response",
        "Compromised Access Keys",
        "AWS CloudTrail"
      ],
      "question": {
        "en": "GitHub's secret scanning notifies the company that an IAM user's access key was committed to a public repository an hour ago.\nWhich actions should the security team take FIRST? (Choose two.)",
        "ko": "GitHub 비밀 스캔이 1시간 전 IAM 사용자의 액세스 키가 공개 저장소에 커밋되었다고 회사에 알립니다.\n보안팀이 가장 먼저 해야 할 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 versioning on all buckets",
          "ko": "모든 버킷에 S3 버전 관리를 켠다"
        },
        {
          "k": "B",
          "en": "Review CloudTrail for API calls made with the exposed key to find unauthorized activity and resources",
          "ko": "노출된 키로 한 API 호출을 CloudTrail에서 검토해 무단 활동과 리소스를 찾는다"
        },
        {
          "k": "C",
          "en": "Deactivate (then delete) the exposed access key and issue a new one if still needed",
          "ko": "노출된 액세스 키를 비활성화(후 삭제)하고, 필요하면 새 키를 발급한다"
        },
        {
          "k": "D",
          "en": "Wait for AWS to contact the company",
          "ko": "AWS의 연락을 기다린다"
        },
        {
          "k": "E",
          "en": "Delete the AWS account",
          "ko": "AWS 계정을 삭제한다"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": {
        "en": "Contain first by **deactivating the key**, then **investigate with CloudTrail** to find and remediate anything the attacker did (new users, instances, data access).",
        "ko": "먼저 **키를 비활성화**해 차단한 뒤, **CloudTrail로 조사**해 공격자가 한 일(새 사용자, 인스턴스, 데이터 접근)을 찾아 바로잡습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not address the compromise.",
          "ko": "침해에 대응하지 못합니다."
        },
        "D": {
          "en": "Delays containment.",
          "ko": "차단이 늦어집니다."
        },
        "E": {
          "en": "Destructive and unnecessary.",
          "ko": "파괴적이고 불필요합니다."
        }
      }
    },
    {
      "id": "real9-10",
      "number": 10,
      "domain": "resilient",
      "tags": [
        "DynamoDB Global Tables",
        "Conflict Resolution",
        "Multi-Region Writes"
      ],
      "question": {
        "en": "A DynamoDB global table is written in two Regions. If the same item is updated in both Regions at almost the same time, the team wants to know which update survives.\nWhat is correct?",
        "ko": "DynamoDB 글로벌 테이블에 두 리전에서 씁니다. 같은 항목이 두 리전에서 거의 동시에 업데이트되면 어떤 업데이트가 남는지 팀이 알고 싶어 합니다.\n올바른 설명은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "The update in the Region created first always wins",
          "ko": "먼저 만든 리전의 업데이트가 항상 이긴다"
        },
        {
          "k": "B",
          "en": "The write is rejected in both Regions",
          "ko": "두 리전에서 모두 쓰기가 거부된다"
        },
        {
          "k": "C",
          "en": "Both updates are merged field by field",
          "ko": "두 업데이트가 필드 단위로 병합된다"
        },
        {
          "k": "D",
          "en": "Last writer wins: the most recent write (by timestamp) replaces the other for multi-Region eventually consistent tables",
          "ko": "마지막 쓰기 우선: 다중 리전 최종적 일관성 테이블에서는 (타임스탬프상) 가장 최근 쓰기가 다른 쓰기를 대체한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Global tables with eventual consistency resolve concurrent updates with **last writer wins**. Applications that cannot accept this should route writes for an item to one Region or use the strong-consistency mode where available.",
        "ko": "최종적 일관성 글로벌 테이블은 동시 업데이트를 **마지막 쓰기 우선**으로 해결합니다. 이를 받아들일 수 없는 애플리케이션은 항목 쓰기를 한 리전으로 보내거나, 가능한 경우 강력한 일관성 모드를 써야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Region creation order is irrelevant.",
          "ko": "리전 생성 순서와 무관합니다."
        },
        "B": {
          "en": "Writes are accepted locally.",
          "ko": "쓰기는 로컬에서 받아들여집니다."
        },
        "C": {
          "en": "No field-level merging.",
          "ko": "필드 단위 병합은 없습니다."
        }
      }
    },
    {
      "id": "real9-11",
      "number": 11,
      "domain": "performance",
      "tags": [
        "EC2 Auto Scaling",
        "Instance Warmup",
        "Scaling Accuracy"
      ],
      "question": {
        "en": "New instances in an Auto Scaling group take 3 minutes to warm their caches, and during that time they report very high CPU. Target tracking sees this CPU and launches even more instances, overshooting capacity.\nWhat should be configured?",
        "ko": "Auto Scaling 그룹의 새 인스턴스는 캐시를 데우는 데 3분이 걸리고, 그동안 CPU가 매우 높게 보고됩니다. 목표 추적이 이 CPU를 보고 인스턴스를 더 띄워 용량이 과하게 늘어납니다.\n무엇을 구성해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A default instance warmup of about 180 seconds so new instances' metrics are not counted until warmed up",
          "ko": "새 인스턴스가 데워지기 전까지 지표를 반영하지 않도록 약 180초의 기본 인스턴스 워밍업"
        },
        {
          "k": "B",
          "en": "A lower target value",
          "ko": "더 낮은 목표 값"
        },
        {
          "k": "C",
          "en": "A longer health check grace period only",
          "ko": "더 긴 상태 확인 유예 기간만"
        },
        {
          "k": "D",
          "en": "Step scaling with more steps",
          "ko": "단계가 더 많은 단계 조정"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Instance warmup** tells Auto Scaling not to count a new instance's metrics toward the group until the warmup ends, preventing over-scaling caused by startup spikes.",
        "ko": "**인스턴스 워밍업**은 워밍업이 끝날 때까지 새 인스턴스의 지표를 그룹 지표에 반영하지 않게 해, 시작 시 급증으로 인한 과도한 확장을 막습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Causes even more scale-out.",
          "ko": "확장이 더 많아집니다."
        },
        "C": {
          "en": "Affects health checks, not scaling metrics.",
          "ko": "상태 확인에 영향을 줄 뿐 조정 지표와 무관합니다."
        },
        "D": {
          "en": "Still reacts to startup spikes.",
          "ko": "여전히 시작 시 급증에 반응합니다."
        }
      }
    },
    {
      "id": "real9-12",
      "number": 12,
      "domain": "secure",
      "tags": [
        "AWS Nitro Enclaves",
        "Isolated Processing",
        "Sensitive Data"
      ],
      "question": {
        "en": "A fintech company processes decrypted card data on EC2. It wants the processing to run in an isolated environment that even administrators with root access on the parent instance cannot access, with cryptographic attestation for KMS decryption.\nWhich solution meets these requirements?",
        "ko": "핀테크 회사가 EC2에서 복호화된 카드 데이터를 처리합니다. 상위 인스턴스에 루트 권한이 있는 관리자조차 접근할 수 없는 격리 환경에서 처리하고, KMS 복호화에 암호학적 증명을 쓰기를 원합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A separate VPC",
          "ko": "별도 VPC"
        },
        {
          "k": "B",
          "en": "AWS Nitro Enclaves",
          "ko": "AWS Nitro Enclaves"
        },
        {
          "k": "C",
          "en": "Dedicated Hosts",
          "ko": "전용 호스트"
        },
        {
          "k": "D",
          "en": "Encrypted EBS volumes",
          "ko": "암호화된 EBS 볼륨"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Nitro Enclaves** create isolated compute environments with no persistent storage, no interactive access and no external networking, and support **attestation** in KMS key policies.",
        "ko": "**Nitro Enclaves**는 영구 스토리지, 대화형 접근, 외부 네트워크가 없는 격리 컴퓨팅 환경을 만들고, KMS 키 정책에서 **증명**을 지원합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Network isolation only.",
          "ko": "네트워크 격리일 뿐입니다."
        },
        "C": {
          "en": "Physical isolation from other customers, not from your own admins.",
          "ko": "다른 고객과의 물리 격리이지 자체 관리자로부터의 격리가 아닙니다."
        },
        "D": {
          "en": "Data is decrypted in memory where admins can reach it.",
          "ko": "관리자가 접근할 수 있는 메모리에서 데이터가 복호화됩니다."
        }
      }
    },
    {
      "id": "real9-13",
      "number": 13,
      "domain": "cost",
      "tags": [
        "AWS Fargate",
        "Amazon EC2",
        "Large Steady Clusters"
      ],
      "question": {
        "en": "A company runs 600 containers on Fargate around the clock with very stable usage. Tasks are well packed, and the team is comfortable managing EC2 capacity with ECS capacity providers.\nWhich change is MOST likely to reduce compute cost?",
        "ko": "회사는 사용량이 매우 안정적인 컨테이너 600개를 Fargate에서 24시간 실행합니다. 작업은 잘 배치되어 있고, 팀은 ECS 용량 공급자로 EC2 용량을 관리하는 데 익숙합니다.\n컴퓨팅 비용을 줄일 가능성이 가장 높은 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move all tasks to Lambda",
          "ko": "모든 작업을 Lambda로 옮긴다"
        },
        {
          "k": "B",
          "en": "Increase task sizes",
          "ko": "작업 크기를 늘린다"
        },
        {
          "k": "C",
          "en": "Move to the ECS EC2 launch type with right-sized instances (for example Graviton) covered by Savings Plans",
          "ko": "Savings Plans를 적용한 알맞은 크기의 인스턴스(예: Graviton)를 쓰는 ECS EC2 시작 유형으로 옮긴다"
        },
        {
          "k": "D",
          "en": "Use Dedicated Hosts",
          "ko": "전용 호스트를 쓴다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "For large, steady, well-packed workloads, **EC2 capacity** with commitment discounts is usually cheaper per vCPU than Fargate, at the cost of managing instances.",
        "ko": "크고 꾸준하며 잘 배치된 워크로드에서는 약정 할인을 적용한 **EC2 용량**이 Fargate보다 vCPU당 보통 더 쌉니다. 대신 인스턴스를 관리해야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Long-running containers are not a fit for Lambda.",
          "ko": "오래 실행되는 컨테이너는 Lambda에 맞지 않습니다."
        },
        "B": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        },
        "D": {
          "en": "More expensive without licensing needs.",
          "ko": "라이선스 요구가 없으면 더 비쌉니다."
        }
      }
    },
    {
      "id": "real9-14",
      "number": 14,
      "domain": "performance",
      "tags": [
        "Amazon FSx for Lustre",
        "Scratch File Systems",
        "Short-Term Processing"
      ],
      "question": {
        "en": "A genomics team runs 2-day analysis jobs that need hundreds of GB/s of throughput on temporary data. Results are written back to S3 at the end, and the file system is deleted afterward.\nWhich FSx for Lustre deployment type is MOST suitable?",
        "ko": "유전체 분석팀은 임시 데이터에 수백 GB/s 처리량이 필요한 2일짜리 분석 작업을 실행합니다. 결과는 마지막에 S3로 다시 쓰고, 파일 시스템은 그 뒤 삭제합니다.\n가장 적합한 FSx for Lustre 배포 유형은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "FSx for Windows File Server",
          "ko": "FSx for Windows File Server"
        },
        {
          "k": "B",
          "en": "Persistent file system with daily backups",
          "ko": "일일 백업을 둔 영구 파일 시스템"
        },
        {
          "k": "C",
          "en": "Amazon EFS Standard",
          "ko": "Amazon EFS Standard"
        },
        {
          "k": "D",
          "en": "Scratch file system linked to the S3 bucket",
          "ko": "S3 버킷에 연결한 스크래치 파일 시스템"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Scratch** file systems are designed for temporary storage and short-term processing, with high burst throughput and lower cost; data is not replicated, which is fine when results go to S3.",
        "ko": "**스크래치** 파일 시스템은 임시 저장과 단기 처리용으로, 버스트 처리량이 높고 비용이 낮습니다. 데이터가 복제되지 않지만 결과를 S3에 두므로 괜찮습니다."
      },
      "why_wrong": {
        "A": {
          "en": "SMB for Windows workloads.",
          "ko": "Windows 워크로드용 SMB입니다."
        },
        "B": {
          "en": "For longer-term storage; costs more than needed.",
          "ko": "장기 저장용이라 필요 이상으로 비쌉니다."
        },
        "C": {
          "en": "Cannot deliver this HPC throughput.",
          "ko": "이런 HPC 처리량을 낼 수 없습니다."
        }
      }
    },
    {
      "id": "real9-15",
      "number": 15,
      "domain": "resilient",
      "tags": [
        "Service Quotas",
        "Scaling Failures",
        "Proactive Monitoring"
      ],
      "question": {
        "en": "During a major sales event, an Auto Scaling group failed to launch more instances because the account reached its On-Demand vCPU quota, even though scaling policies were working.\nWhich actions prevent this in the future?",
        "ko": "대형 세일 행사 중 조정 정책은 동작했는데도 계정이 온디맨드 vCPU 할당량에 도달해 Auto Scaling 그룹이 인스턴스를 더 띄우지 못했습니다.\n앞으로 이를 막는 작업은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a new account for each event",
          "ko": "행사마다 새 계정을 만든다"
        },
        {
          "k": "B",
          "en": "Request quota increases ahead of expected peaks through Service Quotas and create CloudWatch alarms on quota usage",
          "ko": "예상 피크 전에 Service Quotas로 할당량 증가를 요청하고, 할당량 사용률에 CloudWatch 경보를 만든다"
        },
        {
          "k": "C",
          "en": "Disable scaling policies",
          "ko": "조정 정책을 끈다"
        },
        {
          "k": "D",
          "en": "Use larger instance types",
          "ko": "더 큰 인스턴스 유형을 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Service quotas** cap resources per account and Region. Planning **quota increases** before known peaks and alarming on usage (Service Quotas integrates with CloudWatch) avoids scaling failures.",
        "ko": "**서비스 할당량**은 계정·리전별 리소스 상한입니다. 알려진 피크 전에 **할당량 증가**를 계획하고 사용률에 경보를 두면(Service Quotas는 CloudWatch와 통합) 확장 실패를 피합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Unnecessary complexity.",
          "ko": "불필요하게 복잡합니다."
        },
        "C": {
          "en": "Prevents scaling entirely.",
          "ko": "확장 자체를 막습니다."
        },
        "D": {
          "en": "Consumes vCPU quota even faster.",
          "ko": "vCPU 할당량을 더 빨리 씁니다."
        }
      }
    },
    {
      "id": "real9-16",
      "number": 16,
      "domain": "secure",
      "tags": [
        "Confused Deputy",
        "aws:SourceArn",
        "Service Principals"
      ],
      "question": {
        "en": "A Lambda function's resource policy allows s3.amazonaws.com to invoke it. A security review warns that a bucket in another AWS account could also be configured to invoke the function.\nWhich change prevents this?",
        "ko": "Lambda 함수 리소스 정책이 s3.amazonaws.com의 호출을 허용합니다. 보안 검토에서 다른 AWS 계정의 버킷도 이 함수를 호출하도록 구성될 수 있다고 경고합니다.\n이를 막는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable function URL authentication",
          "ko": "함수 URL 인증을 켠다"
        },
        {
          "k": "B",
          "en": "Remove the resource policy",
          "ko": "리소스 정책을 제거한다"
        },
        {
          "k": "C",
          "en": "Use a larger function timeout",
          "ko": "함수 제한 시간을 늘린다"
        },
        {
          "k": "D",
          "en": "Add aws:SourceArn (the specific bucket ARN) and aws:SourceAccount conditions to the permission",
          "ko": "권한에 aws:SourceArn(특정 버킷 ARN)과 aws:SourceAccount 조건을 추가한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "When granting a **service principal**, add **`aws:SourceArn`** and **`aws:SourceAccount`** conditions so only your specific resource can make the service act on your behalf (**confused deputy** protection).",
        "ko": "**서비스 보안 주체**에 권한을 줄 때 **`aws:SourceArn`**과 **`aws:SourceAccount`** 조건을 넣으면 특정 리소스만 서비스를 통해 호출할 수 있습니다(**혼동된 대리인** 방지)."
      },
      "why_wrong": {
        "A": {
          "en": "Function URLs are a different invocation path.",
          "ko": "함수 URL은 다른 호출 경로입니다."
        },
        "B": {
          "en": "S3 could no longer invoke the function.",
          "ko": "S3가 함수를 호출할 수 없게 됩니다."
        },
        "C": {
          "en": "Unrelated.",
          "ko": "무관합니다."
        }
      }
    },
    {
      "id": "real9-17",
      "number": 17,
      "domain": "cost",
      "tags": [
        "AWS Lambda",
        "Synchronous Chaining",
        "Idle Wait Cost"
      ],
      "question": {
        "en": "A Lambda function synchronously invokes a second Lambda function and waits up to 2 minutes for its result, then invokes a third. All three functions are billed while the first one waits.\nWhich redesign reduces cost?",
        "ko": "Lambda 함수가 두 번째 Lambda 함수를 동기 호출해 최대 2분간 결과를 기다린 뒤 세 번째 함수를 호출합니다. 첫 번째 함수가 기다리는 동안에도 세 함수 모두 과금됩니다.\n비용을 줄이는 재설계는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Combine all three functions into one larger function",
          "ko": "세 함수를 더 큰 함수 하나로 합친다"
        },
        {
          "k": "B",
          "en": "Use provisioned concurrency",
          "ko": "프로비저닝된 동시성을 쓴다"
        },
        {
          "k": "C",
          "en": "Increase memory for all functions",
          "ko": "모든 함수의 메모리를 늘린다"
        },
        {
          "k": "D",
          "en": "Orchestrate the three functions with AWS Step Functions so no function waits for another",
          "ko": "AWS Step Functions로 세 함수를 오케스트레이션해 어떤 함수도 다른 함수를 기다리지 않게 한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Synchronous Lambda-to-Lambda calls make you pay for **idle waiting**. **Step Functions** coordinates the steps, so each function runs only for its own work.",
        "ko": "Lambda 간 동기 호출은 **유휴 대기** 시간까지 비용을 내게 합니다. **Step Functions**가 단계를 조율하면 함수마다 자기 일만큼만 실행됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Still waits and harms maintainability.",
          "ko": "여전히 기다리고 유지 보수성도 나빠집니다."
        },
        "B": {
          "en": "Adds cost.",
          "ko": "비용이 늘어납니다."
        },
        "C": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        }
      }
    },
    {
      "id": "real9-18",
      "number": 18,
      "domain": "performance",
      "tags": [
        "AWS Direct Connect",
        "Link Aggregation Group",
        "Bandwidth"
      ],
      "question": {
        "en": "A company has a 10 Gbps Direct Connect dedicated connection that is saturated during nightly data replication. It wants to treat additional 10 Gbps connections at the same location as a single logical link.\nWhich feature should be used?",
        "ko": "회사의 10Gbps Direct Connect 전용 연결이 야간 데이터 복제 때 포화됩니다. 같은 로케이션의 10Gbps 연결을 추가해 하나의 논리 링크로 다루고 싶습니다.\n어떤 기능을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A hosted virtual interface",
          "ko": "호스팅 가상 인터페이스"
        },
        {
          "k": "B",
          "en": "VPN CloudHub",
          "ko": "VPN CloudHub"
        },
        {
          "k": "C",
          "en": "A Direct Connect gateway",
          "ko": "Direct Connect 게이트웨이"
        },
        {
          "k": "D",
          "en": "A link aggregation group (LAG)",
          "ko": "링크 집계 그룹(LAG)"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **LAG** bundles multiple dedicated connections of the same speed at the same location into one logical connection using LACP, increasing bandwidth.",
        "ko": "**LAG**는 같은 로케이션의 같은 속도 전용 연결 여러 개를 LACP로 하나의 논리 연결로 묶어 대역폭을 늘립니다."
      },
      "why_wrong": {
        "A": {
          "en": "A virtual interface on a hosted connection.",
          "ko": "호스팅 연결의 가상 인터페이스입니다."
        },
        "B": {
          "en": "VPN hub for branches.",
          "ko": "지점용 VPN 허브입니다."
        },
        "C": {
          "en": "Connects to VPCs in multiple Regions; does not add bandwidth.",
          "ko": "여러 리전의 VPC에 연결할 뿐 대역폭을 늘리지 않습니다."
        }
      }
    },
    {
      "id": "real9-19",
      "number": 19,
      "domain": "resilient",
      "tags": [
        "Route 53 ARC",
        "Zonal Shift",
        "AZ Impairment"
      ],
      "question": {
        "en": "An application behind an ALB spans three AZs. During a partial AZ impairment (gray failure), health checks still pass but latency in one AZ is very high. The team wants to move traffic away from that AZ quickly and temporarily.\nWhich feature should be used?",
        "ko": "ALB 뒤 애플리케이션이 세 AZ에 걸쳐 있습니다. 부분적인 AZ 장애(회색 장애) 중 상태 확인은 통과하지만 한 AZ의 지연이 매우 높습니다. 팀은 그 AZ에서 트래픽을 빠르게, 임시로 빼고 싶어 합니다.\n어떤 기능을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Disable cross-zone load balancing",
          "ko": "교차 영역 로드 밸런싱을 끈다"
        },
        {
          "k": "B",
          "en": "Route 53 Application Recovery Controller zonal shift on the load balancer",
          "ko": "로드 밸런서에 Route 53 Application Recovery Controller 영역 이동(zonal shift)을 쓴다"
        },
        {
          "k": "C",
          "en": "Delete the subnets in that AZ",
          "ko": "그 AZ의 서브넷을 삭제한다"
        },
        {
          "k": "D",
          "en": "Increase the ALB idle timeout",
          "ko": "ALB 유휴 제한 시간을 늘린다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Zonal shift** temporarily moves traffic for a supported resource such as an ALB or NLB away from an impaired AZ, with an expiration, and can be reversed at any time.",
        "ko": "**영역 이동**은 ALB나 NLB 같은 지원 리소스의 트래픽을 손상된 AZ에서 일시적으로(만료 시간과 함께) 빼며, 언제든 되돌릴 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not remove the AZ from service.",
          "ko": "그 AZ를 서비스에서 빼지 못합니다."
        },
        "C": {
          "en": "Destructive and slow to undo.",
          "ko": "파괴적이고 되돌리기 느립니다."
        },
        "D": {
          "en": "Unrelated.",
          "ko": "무관합니다."
        }
      }
    },
    {
      "id": "real9-20",
      "number": 20,
      "domain": "secure",
      "tags": [
        "AWS WAF",
        "Bot Control",
        "Scraping"
      ],
      "question": {
        "en": "An e-commerce site is being scraped by automated bots that copy prices, while legitimate search engine crawlers must still be allowed. The site is behind CloudFront.\nWhich solution requires the LEAST effort?",
        "ko": "전자상거래 사이트가 가격을 복사하는 자동화 봇에게 스크래핑당하고 있지만, 정상 검색 엔진 크롤러는 계속 허용해야 합니다. 사이트는 CloudFront 뒤에 있습니다.\n가장 적은 노력이 드는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use CloudFront geo restriction",
          "ko": "CloudFront 지리적 제한을 쓴다"
        },
        {
          "k": "B",
          "en": "Use network ACLs",
          "ko": "네트워크 ACL을 쓴다"
        },
        {
          "k": "C",
          "en": "Add the AWS WAF Bot Control managed rule group to the web ACL on CloudFront",
          "ko": "CloudFront의 웹 ACL에 AWS WAF Bot Control 관리형 규칙 그룹을 추가한다"
        },
        {
          "k": "D",
          "en": "Block all non-browser user agents in the application",
          "ko": "애플리케이션에서 브라우저가 아닌 모든 사용자 에이전트를 막는다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS WAF Bot Control** identifies common and targeted bots, lets verified bots such as search engines through, and can block or challenge scrapers.",
        "ko": "**AWS WAF Bot Control**은 일반·표적 봇을 식별하고, 검색 엔진 같은 검증된 봇은 통과시키며, 스크래퍼는 차단하거나 챌린지를 걸 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Blocks countries, including real customers.",
          "ko": "국가 단위로 막아 실제 고객도 막힙니다."
        },
        "B": {
          "en": "Cannot identify bots; origins see CloudFront IPs.",
          "ko": "봇을 식별하지 못하며 원본에는 CloudFront IP가 보입니다."
        },
        "D": {
          "en": "User agents are trivially spoofed, and it is custom work.",
          "ko": "사용자 에이전트는 쉽게 위조되고 직접 개발해야 합니다."
        }
      }
    },
    {
      "id": "real9-21",
      "number": 21,
      "domain": "secure",
      "tags": [
        "Choose two",
        "AWS Secrets Manager",
        "Cross-Account Secrets",
        "Resource Policy"
      ],
      "question": {
        "en": "An application in account B must read a database secret stored in Secrets Manager in account A. The secret is currently encrypted with the default aws/secretsmanager key.\nWhich actions are required? (Choose two.)",
        "ko": "계정 B의 애플리케이션이 계정 A의 Secrets Manager에 저장된 DB 비밀을 읽어야 합니다. 비밀은 현재 기본 aws/secretsmanager 키로 암호화되어 있습니다.\n어떤 작업이 필요합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Make the secret public",
          "ko": "비밀을 공개한다"
        },
        {
          "k": "B",
          "en": "Use VPC peering between the accounts",
          "ko": "계정 간 VPC 피어링을 쓴다"
        },
        {
          "k": "C",
          "en": "Attach a resource-based policy to the secret that allows account B's role secretsmanager:GetSecretValue (and grant the same in the role's IAM policy)",
          "ko": "비밀에 계정 B 역할의 secretsmanager:GetSecretValue를 허용하는 리소스 기반 정책을 붙인다(역할 IAM 정책에도 같은 권한 부여)"
        },
        {
          "k": "D",
          "en": "Replicate the secret to account B",
          "ko": "비밀을 계정 B로 복제한다"
        },
        {
          "k": "E",
          "en": "Re-encrypt the secret with a customer managed KMS key whose key policy allows account B's role to use kms:Decrypt",
          "ko": "키 정책이 계정 B 역할의 kms:Decrypt를 허용하는 고객 관리형 KMS 키로 비밀을 다시 암호화한다"
        }
      ],
      "answer": [
        "C",
        "E"
      ],
      "explanation": {
        "en": "Cross-account secret access needs a **secret resource policy** and a **customer managed KMS key** shared with the other account; the AWS managed key cannot be shared.",
        "ko": "교차 계정 비밀 접근에는 **비밀 리소스 정책**과 다른 계정에 공유한 **고객 관리형 KMS 키**가 필요합니다. AWS 관리형 키는 공유할 수 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Not possible and insecure.",
          "ko": "불가능하고 안전하지도 않습니다."
        },
        "B": {
          "en": "Network connectivity is not the issue.",
          "ko": "네트워크 연결은 문제가 아닙니다."
        },
        "D": {
          "en": "Replication is across Regions, not accounts.",
          "ko": "복제는 리전 간이지 계정 간이 아닙니다."
        }
      }
    },
    {
      "id": "real9-22",
      "number": 22,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Amazon SQS",
        "Dead-Letter Queue Redrive",
        "Reprocessing"
      ],
      "question": {
        "en": "Orders that fail processing because of a downstream bug end up in a dead-letter queue. After the bug is fixed, the team wants to reprocess those orders through the normal pipeline without writing custom scripts.\nWhich actions should be taken? (Choose two.)",
        "ko": "하위 시스템 버그로 처리에 실패한 주문이 배달 못한 편지 대기열에 쌓입니다. 버그를 고친 뒤 팀은 사용자 지정 스크립트 없이 그 주문을 일반 파이프라인으로 다시 처리하려 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Set the DLQ retention period to 1 minute",
          "ko": "DLQ 보존 기간을 1분으로 설정한다"
        },
        {
          "k": "B",
          "en": "Delete the DLQ and recreate the orders manually",
          "ko": "DLQ를 지우고 주문을 수동으로 다시 만든다"
        },
        {
          "k": "C",
          "en": "Switch the queue to long polling",
          "ko": "대기열을 긴 폴링으로 바꾼다"
        },
        {
          "k": "D",
          "en": "Ensure the source queue has a redrive policy that sends failed messages to the DLQ after maxReceiveCount attempts",
          "ko": "원본 대기열에 maxReceiveCount번 시도 후 실패 메시지를 DLQ로 보내는 재구동 정책이 있게 한다"
        },
        {
          "k": "E",
          "en": "Use SQS dead-letter queue redrive to move the messages from the DLQ back to the source queue",
          "ko": "SQS DLQ 재구동으로 메시지를 DLQ에서 원본 대기열로 다시 옮긴다"
        }
      ],
      "answer": [
        "D",
        "E"
      ],
      "explanation": {
        "en": "A **redrive policy** captures failures in the DLQ, and **DLQ redrive** (in the console or via API) moves messages back to the source queue for reprocessing after the fix.",
        "ko": "**재구동 정책**이 실패를 DLQ에 모으고, 수정 후 **DLQ 재구동**(콘솔이나 API)으로 메시지를 원본 대기열로 옮겨 다시 처리합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Messages would be lost.",
          "ko": "메시지가 사라집니다."
        },
        "B": {
          "en": "Manual and error-prone.",
          "ko": "수작업이고 실수하기 쉽습니다."
        },
        "C": {
          "en": "Unrelated to reprocessing.",
          "ko": "재처리와 무관합니다."
        }
      }
    },
    {
      "id": "real9-23",
      "number": 23,
      "domain": "cost",
      "tags": [
        "Amazon EBS",
        "Volume Shrinking",
        "Overprovisioned Storage"
      ],
      "question": {
        "en": "A 4 TB gp3 data volume on an EC2 instance holds only 300 GB of data, and growth is minimal. The team wants to reduce the volume to 500 GB to cut costs.\nHow can this be done?",
        "ko": "EC2 인스턴스의 4TB gp3 데이터 볼륨에는 데이터가 300GB뿐이고 증가도 거의 없습니다. 팀은 비용을 줄이려고 볼륨을 500GB로 줄이고 싶어 합니다.\n어떻게 할 수 있습니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a new 500 GB volume, copy the data at the file-system level, then switch to it and delete the old volume",
          "ko": "500GB 새 볼륨을 만들어 파일 시스템 수준에서 데이터를 복사한 뒤, 새 볼륨으로 바꾸고 옛 볼륨을 삭제한다"
        },
        {
          "k": "B",
          "en": "Change the volume type to st1",
          "ko": "볼륨 유형을 st1로 바꾼다"
        },
        {
          "k": "C",
          "en": "Create a snapshot and restore it to a 500 GB volume",
          "ko": "스냅샷을 만들어 500GB 볼륨으로 복원한다"
        },
        {
          "k": "D",
          "en": "Use Elastic Volumes to decrease the size to 500 GB",
          "ko": "Elastic Volumes로 크기를 500GB로 줄인다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "EBS volumes **cannot be shrunk**, and a snapshot can only be restored to a volume at least as large as the original. Copy the data to a smaller new volume.",
        "ko": "EBS 볼륨은 **줄일 수 없고**, 스냅샷은 원본 크기 이상인 볼륨으로만 복원할 수 있습니다. 더 작은 새 볼륨으로 데이터를 복사해야 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Does not shrink the volume, and st1 has different performance characteristics.",
          "ko": "볼륨이 줄지 않고 st1은 성능 특성이 다릅니다."
        },
        "C": {
          "en": "Restored volumes cannot be smaller than the snapshot's source.",
          "ko": "복원 볼륨은 스냅샷 원본보다 작을 수 없습니다."
        },
        "D": {
          "en": "Elastic Volumes can only increase size.",
          "ko": "Elastic Volumes는 크기를 늘리기만 할 수 있습니다."
        }
      }
    },
    {
      "id": "real9-24",
      "number": 24,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "SSE-C",
        "Customer-Provided Keys"
      ],
      "question": {
        "en": "A company's policy forbids storing its encryption keys in any AWS service, but it wants S3 to perform the encryption and decryption of objects at rest.\nWhich option meets this requirement?",
        "ko": "회사 정책상 암호화 키를 어떤 AWS 서비스에도 저장하면 안 되지만, 저장 객체의 암호화·복호화는 S3가 해 주기를 원합니다.\n이를 충족하는 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "SSE-S3",
          "ko": "SSE-S3"
        },
        {
          "k": "B",
          "en": "SSE-KMS with a customer managed key",
          "ko": "고객 관리형 키를 쓰는 SSE-KMS"
        },
        {
          "k": "C",
          "en": "Server-side encryption with customer-provided keys (SSE-C), sending the key with each request over HTTPS",
          "ko": "요청마다 HTTPS로 키를 보내는, 고객 제공 키를 쓰는 서버 측 암호화(SSE-C)"
        },
        {
          "k": "D",
          "en": "DSSE-KMS",
          "ko": "DSSE-KMS"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "With **SSE-C**, the client supplies the key in each request; S3 encrypts or decrypts and **does not store the key** (only a salted HMAC to validate it).",
        "ko": "**SSE-C**에서는 클라이언트가 요청마다 키를 제공하며, S3는 암호화·복호화만 하고 **키를 저장하지 않습니다**(검증용 솔트 HMAC만 보관)."
      },
      "why_wrong": {
        "A": {
          "en": "Keys are managed by AWS.",
          "ko": "키를 AWS가 관리합니다."
        },
        "B": {
          "en": "Keys are stored in AWS KMS.",
          "ko": "키가 AWS KMS에 저장됩니다."
        },
        "D": {
          "en": "Also uses KMS keys.",
          "ko": "역시 KMS 키를 씁니다."
        }
      }
    },
    {
      "id": "real9-25",
      "number": 25,
      "domain": "resilient",
      "tags": [
        "AWS Backup",
        "Cross-Account Copy",
        "Ransomware Recovery"
      ],
      "question": {
        "en": "The company fears that an attacker with administrator access to its production account could delete both the resources and their backups. It wants backups that remain recoverable even if the production account is fully compromised.\nWhich solution meets this requirement?",
        "ko": "회사는 운영 계정의 관리자 권한을 얻은 공격자가 리소스와 그 백업을 모두 지울까 걱정합니다. 운영 계정이 완전히 침해되어도 복구할 수 있는 백업을 원합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Export backups to an EBS volume",
          "ko": "백업을 EBS 볼륨으로 내보낸다"
        },
        {
          "k": "B",
          "en": "Use AWS Backup cross-account copy to a vault in a separate, locked-down backup account within the organization (optionally with Vault Lock)",
          "ko": "AWS Backup 교차 계정 복사로 조직 안의 별도 잠금 백업 계정 볼트에 복사한다(선택적으로 Vault Lock 사용)"
        },
        {
          "k": "C",
          "en": "Enable MFA for administrators",
          "ko": "관리자에게 MFA를 켠다"
        },
        {
          "k": "D",
          "en": "Keep more backups in the same account",
          "ko": "같은 계정에 백업을 더 둔다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Copying recovery points to a **separate account** isolates them from a compromised production account, and **Vault Lock** can make them immutable.",
        "ko": "복구 지점을 **별도 계정**으로 복사하면 침해된 운영 계정과 격리되고, **Vault Lock**으로 변경 불가하게 만들 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Same account, and not a backup format.",
          "ko": "같은 계정이고 백업 형식도 아닙니다."
        },
        "C": {
          "en": "Helps prevent compromise but does not protect backups once compromised.",
          "ko": "침해 예방에는 도움이 되지만 침해된 뒤 백업을 보호하지 못합니다."
        },
        "D": {
          "en": "An admin in the same account can delete them.",
          "ko": "같은 계정의 관리자가 지울 수 있습니다."
        }
      }
    },
    {
      "id": "real9-26",
      "number": 26,
      "domain": "performance",
      "tags": [
        "DynamoDB Streams",
        "Precomputed Aggregates",
        "Read Performance"
      ],
      "question": {
        "en": "A dashboard shows each customer's total spend and order count. Today it queries all of a customer's orders and sums them on every page view, which is slow for large customers.\nWhich design improves read performance the MOST?",
        "ko": "대시보드가 고객별 총지출과 주문 수를 보여 줍니다. 지금은 페이지를 볼 때마다 고객의 모든 주문을 조회해 합산하므로 큰 고객에게는 느립니다.\n읽기 성능을 가장 크게 높이는 설계는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use strongly consistent reads",
          "ko": "강력한 일관성 읽기를 쓴다"
        },
        {
          "k": "B",
          "en": "Scan the table nightly",
          "ko": "매일 밤 테이블을 스캔한다"
        },
        {
          "k": "C",
          "en": "Use DynamoDB Streams with a Lambda function to update a per-customer summary item whenever an order changes, and read that item",
          "ko": "주문이 바뀔 때마다 DynamoDB Streams와 Lambda로 고객별 요약 항목을 갱신하고, 그 항목을 읽는다"
        },
        {
          "k": "D",
          "en": "Increase the table's read capacity",
          "ko": "테이블 읽기 용량을 늘린다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Maintaining **precomputed aggregates** with **Streams + Lambda** turns an expensive multi-item query into a single-item read.",
        "ko": "**Streams + Lambda**로 **미리 계산한 집계**를 유지하면 비싼 다중 항목 쿼리가 항목 하나 읽기로 바뀝니다."
      },
      "why_wrong": {
        "A": {
          "en": "Slower and more expensive.",
          "ko": "더 느리고 비쌉니다."
        },
        "B": {
          "en": "Data is up to a day old.",
          "ko": "데이터가 최대 하루 늦습니다."
        },
        "D": {
          "en": "Still sums many items per view.",
          "ko": "여전히 볼 때마다 많은 항목을 합산합니다."
        }
      }
    },
    {
      "id": "real9-27",
      "number": 27,
      "domain": "secure",
      "tags": [
        "AWS Lambda",
        "Function URLs",
        "IAM Authentication"
      ],
      "question": {
        "en": "A Lambda function URL is used by an internal service running in another AWS account. The URL is currently configured with auth type NONE, so anyone who finds it can invoke the function.\nHow should access be restricted?",
        "ko": "다른 AWS 계정의 내부 서비스가 Lambda 함수 URL을 씁니다. URL 인증 유형이 현재 NONE이라 URL을 알아낸 누구나 함수를 호출할 수 있습니다.\n접근을 어떻게 제한해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Keep NONE and hide the URL",
          "ko": "NONE을 유지하고 URL을 숨긴다"
        },
        {
          "k": "B",
          "en": "Set the auth type to AWS_IAM, grant the caller's role lambda:InvokeFunctionUrl in the resource policy, and sign requests with SigV4",
          "ko": "인증 유형을 AWS_IAM으로 설정하고, 리소스 정책에서 호출자 역할에 lambda:InvokeFunctionUrl을 허용하며, SigV4로 요청에 서명한다"
        },
        {
          "k": "C",
          "en": "Use a security group",
          "ko": "보안 그룹을 쓴다"
        },
        {
          "k": "D",
          "en": "Enable reserved concurrency",
          "ko": "예약된 동시성을 켠다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Function URLs support **AWS_IAM** auth: callers must sign requests with **SigV4**, and the function's resource policy controls which principals (including cross-account) may invoke it.",
        "ko": "함수 URL은 **AWS_IAM** 인증을 지원합니다. 호출자는 **SigV4**로 요청에 서명해야 하고, 함수 리소스 정책이 (교차 계정 포함) 어떤 보안 주체가 호출할 수 있는지 정합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Security through obscurity.",
          "ko": "숨기는 것은 보안이 아닙니다."
        },
        "C": {
          "en": "Function URLs are public endpoints without security groups.",
          "ko": "함수 URL은 보안 그룹이 없는 공개 엔드포인트입니다."
        },
        "D": {
          "en": "Limits scale, not access.",
          "ko": "규모만 제한할 뿐 접근과 무관합니다."
        }
      }
    },
    {
      "id": "real9-28",
      "number": 28,
      "domain": "cost",
      "tags": [
        "AWS Pricing Calculator",
        "Cost Estimation",
        "New Architecture"
      ],
      "question": {
        "en": "Before migrating, a company wants to estimate the monthly cost of a proposed architecture with EC2, RDS, S3 and data transfer, and share the estimate with management. No resources exist yet.\nWhich tool should be used?",
        "ko": "마이그레이션 전에 회사는 EC2, RDS, S3, 데이터 전송으로 구성된 제안 아키텍처의 월 비용을 추정하고 경영진과 공유하려 합니다. 아직 리소스는 없습니다.\n어떤 도구를 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Pricing Calculator",
          "ko": "AWS 요금 계산기(Pricing Calculator)"
        },
        {
          "k": "B",
          "en": "AWS Budgets",
          "ko": "AWS Budgets"
        },
        {
          "k": "C",
          "en": "AWS Cost Explorer",
          "ko": "AWS Cost Explorer"
        },
        {
          "k": "D",
          "en": "AWS Cost and Usage Report",
          "ko": "AWS Cost and Usage Report"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**AWS Pricing Calculator** estimates costs for planned architectures before anything is deployed, and estimates can be saved and shared.",
        "ko": "**AWS 요금 계산기**는 배포 전에 계획한 아키텍처의 비용을 추정하며, 추정치를 저장하고 공유할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Tracks actual spending against budgets.",
          "ko": "실제 지출을 예산과 비교합니다."
        },
        "C": {
          "en": "Analyzes past and current spending.",
          "ko": "과거와 현재 지출을 분석합니다."
        },
        "D": {
          "en": "Detailed records of actual usage.",
          "ko": "실제 사용량의 상세 기록입니다."
        }
      }
    },
    {
      "id": "real9-29",
      "number": 29,
      "domain": "performance",
      "tags": [
        "Amazon DynamoDB",
        "Warm Throughput",
        "Launch Events"
      ],
      "question": {
        "en": "A new on-demand DynamoDB table will receive a sudden burst of 100,000 writes per second at a product launch tomorrow, far beyond its traffic so far. The team worries that the table cannot scale instantly to that level.\nWhat should they do?",
        "ko": "새 온디맨드 DynamoDB 테이블이 내일 제품 출시 때 지금까지의 트래픽을 훨씬 넘는 초당 10만 건의 쓰기를 갑자기 받습니다. 팀은 테이블이 그 수준으로 즉시 확장되지 못할까 걱정합니다.\n어떻게 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Switch to provisioned mode with 1 WCU",
          "ko": "1 WCU의 프로비저닝 모드로 바꾼다"
        },
        {
          "k": "B",
          "en": "Add a GSI",
          "ko": "GSI를 추가한다"
        },
        {
          "k": "C",
          "en": "Enable DynamoDB Streams",
          "ko": "DynamoDB Streams를 켠다"
        },
        {
          "k": "D",
          "en": "Pre-warm the table by setting its warm throughput values ahead of the launch",
          "ko": "출시 전에 웜 처리량 값을 설정해 테이블을 미리 데운다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Warm throughput** shows and lets you raise the throughput a table can handle instantly; pre-warming before a known event avoids throttling during the initial surge.",
        "ko": "**웜 처리량**은 테이블이 즉시 감당할 수 있는 처리량을 보여 주고 높일 수 있게 합니다. 알려진 이벤트 전에 미리 데우면 초기 급증 때 스로틀링을 피합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Would throttle almost everything.",
          "ko": "거의 모든 요청이 스로틀링됩니다."
        },
        "B": {
          "en": "Adds write load.",
          "ko": "쓰기 부하가 늘어납니다."
        },
        "C": {
          "en": "Unrelated to capacity.",
          "ko": "용량과 무관합니다."
        }
      }
    },
    {
      "id": "real9-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "Amazon EBS",
        "Availability Zone Scope",
        "Snapshot Restore"
      ],
      "question": {
        "en": "An EC2 instance in us-east-1a with a 2 TB data volume must be moved to us-east-1c because a new subnet design places it there. The data must move with it.\nHow should this be done?",
        "ko": "us-east-1a에 있는 2TB 데이터 볼륨의 EC2 인스턴스를 새 서브넷 설계에 따라 us-east-1c로 옮겨야 합니다. 데이터도 함께 옮겨야 합니다.\n어떻게 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Modify the volume's AZ setting",
          "ko": "볼륨의 AZ 설정을 수정한다"
        },
        {
          "k": "B",
          "en": "Create a snapshot of the volume and create a new volume from it in us-east-1c",
          "ko": "볼륨 스냅샷을 만들고, 이를 바탕으로 us-east-1c에 새 볼륨을 만든다"
        },
        {
          "k": "C",
          "en": "Use EBS Multi-Attach across AZs",
          "ko": "AZ를 넘는 EBS Multi-Attach를 쓴다"
        },
        {
          "k": "D",
          "en": "Detach the volume and attach it to an instance in us-east-1c",
          "ko": "볼륨을 분리해 us-east-1c의 인스턴스에 연결한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "EBS volumes are **tied to one AZ**. **Snapshots** are stored regionally, so a new volume can be created from a snapshot in any AZ of the Region.",
        "ko": "EBS 볼륨은 **한 AZ에 묶여** 있습니다. **스냅샷**은 리전 단위로 저장되므로, 스냅샷으로 리전의 어느 AZ에든 새 볼륨을 만들 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "The AZ of a volume cannot be changed.",
          "ko": "볼륨의 AZ는 바꿀 수 없습니다."
        },
        "C": {
          "en": "Multi-Attach works only within one AZ.",
          "ko": "Multi-Attach는 한 AZ 안에서만 동작합니다."
        },
        "D": {
          "en": "Volumes can only attach to instances in the same AZ.",
          "ko": "볼륨은 같은 AZ의 인스턴스에만 연결할 수 있습니다."
        }
      }
    },
    {
      "id": "real9-31",
      "number": 31,
      "domain": "secure",
      "tags": [
        "AWS Transit Gateway",
        "Route Table Segmentation",
        "Network Isolation"
      ],
      "question": {
        "en": "Production, development and shared-services VPCs are attached to one transit gateway. Development VPCs must not be able to reach production VPCs, but both must reach shared services.\nWhich solution meets these requirements?",
        "ko": "운영, 개발, 공유 서비스 VPC가 Transit Gateway 하나에 연결되어 있습니다. 개발 VPC는 운영 VPC에 닿으면 안 되고, 둘 다 공유 서비스에는 닿아야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use one transit gateway route table for all attachments",
          "ko": "모든 연결에 Transit Gateway 라우팅 테이블 하나를 쓴다"
        },
        {
          "k": "B",
          "en": "Create separate transit gateway route tables for production and development, each with routes only to itself and shared services, and give shared services routes to both",
          "ko": "운영용과 개발용 Transit Gateway 라우팅 테이블을 따로 만들어 각각 자신과 공유 서비스로만 가는 경로를 두고, 공유 서비스 테이블에는 둘 다로 가는 경로를 둔다"
        },
        {
          "k": "C",
          "en": "Create a second transit gateway for development with no connection to shared services",
          "ko": "공유 서비스와 연결되지 않은 개발용 두 번째 Transit Gateway를 만든다"
        },
        {
          "k": "D",
          "en": "Use security groups only",
          "ko": "보안 그룹만 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Transit gateway route tables** with separate associations and propagations create **network segments**: each environment only learns routes to the segments it may reach.",
        "ko": "연결과 전파를 따로 둔 **Transit Gateway 라우팅 테이블**로 **네트워크 세그먼트**를 만듭니다. 각 환경은 닿아도 되는 세그먼트의 경로만 알게 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Everything can reach everything.",
          "ko": "모두가 모두에게 닿습니다."
        },
        "C": {
          "en": "Development would lose access to shared services.",
          "ko": "개발 환경이 공유 서비스에 닿지 못합니다."
        },
        "D": {
          "en": "No network-level segmentation; easy to misconfigure.",
          "ko": "네트워크 수준 분리가 없고 잘못 구성하기 쉽습니다."
        }
      }
    },
    {
      "id": "real9-32",
      "number": 32,
      "domain": "performance",
      "tags": [
        "AWS Step Functions",
        "Parallel State",
        "Latency Reduction"
      ],
      "question": {
        "en": "An order workflow in Step Functions runs fraud check (4 s), inventory check (3 s) and address validation (2 s) one after another, although these checks are independent. Customers wait 9 seconds.\nWhich change reduces the total time the MOST?",
        "ko": "Step Functions 주문 워크플로가 서로 독립적인 사기 검사(4초), 재고 확인(3초), 주소 검증(2초)을 차례로 실행해 고객이 9초를 기다립니다.\n전체 시간을 가장 크게 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add Wait states between checks",
          "ko": "검사 사이에 Wait 상태를 추가한다"
        },
        {
          "k": "B",
          "en": "Run the three checks in a Parallel state",
          "ko": "세 검사를 Parallel 상태에서 실행한다"
        },
        {
          "k": "C",
          "en": "Increase Lambda memory for all three",
          "ko": "세 함수의 Lambda 메모리를 늘린다"
        },
        {
          "k": "D",
          "en": "Switch to a Standard workflow",
          "ko": "표준 워크플로로 바꾼다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **Parallel state** runs independent branches concurrently, so the total time becomes roughly the longest branch (about 4 s) instead of the sum.",
        "ko": "**Parallel 상태**는 독립 분기를 동시에 실행하므로, 전체 시간이 합계가 아니라 가장 긴 분기(약 4초) 정도가 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds delay.",
          "ko": "지연이 늘어납니다."
        },
        "C": {
          "en": "May help slightly but the steps remain sequential.",
          "ko": "조금 나아질 수 있지만 단계는 여전히 순차적입니다."
        },
        "D": {
          "en": "Does not change sequencing.",
          "ko": "순서는 그대로입니다."
        }
      }
    },
    {
      "id": "real9-33",
      "number": 33,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Storage Autoscaling",
        "Storage Full"
      ],
      "question": {
        "en": "An RDS for MySQL database went into the storage-full state during an unexpected data load, causing an outage. Growth is unpredictable.\nWhich change prevents this with the LEAST effort?",
        "ko": "예상치 못한 데이터 적재 중 RDS for MySQL DB가 스토리지 가득 참 상태가 되어 장애가 났습니다. 증가량은 예측할 수 없습니다.\n가장 적은 노력으로 이를 막는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable RDS storage autoscaling with a maximum storage threshold",
          "ko": "최대 스토리지 임계값을 둔 RDS 스토리지 자동 확장을 켠다"
        },
        {
          "k": "B",
          "en": "Allocate 10 times the current storage",
          "ko": "현재 스토리지의 10배를 할당한다"
        },
        {
          "k": "C",
          "en": "Add a read replica",
          "ko": "읽기 전용 복제본을 추가한다"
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
        "en": "**RDS storage autoscaling** automatically increases allocated storage when free space runs low, up to a maximum you set, with no downtime.",
        "ko": "**RDS 스토리지 자동 확장**은 여유 공간이 부족해지면 설정한 최대치까지 할당 스토리지를 중단 없이 자동으로 늘립니다."
      },
      "why_wrong": {
        "B": {
          "en": "Wasteful and still has a fixed limit.",
          "ko": "낭비이고 여전히 고정 한도가 있습니다."
        },
        "C": {
          "en": "Does not add storage to the primary.",
          "ko": "기본 인스턴스 스토리지가 늘지 않습니다."
        },
        "D": {
          "en": "Monitoring only.",
          "ko": "모니터링일 뿐입니다."
        }
      }
    },
    {
      "id": "real9-34",
      "number": 34,
      "domain": "secure",
      "tags": [
        "IAM Credential Report",
        "Unused Credentials",
        "Access Key Hygiene"
      ],
      "question": {
        "en": "Before an audit, the security team needs a list of all IAM users in the account showing whether they have passwords and MFA, and when their access keys were last used and rotated.\nWhich feature provides this with the LEAST effort?",
        "ko": "감사 전에 보안팀은 계정의 모든 IAM 사용자에 대해 암호와 MFA 여부, 액세스 키를 마지막으로 쓰고 교체한 시점을 보여 주는 목록이 필요합니다.\n가장 적은 노력으로 이를 제공하는 기능은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS CloudTrail Event history",
          "ko": "AWS CloudTrail 이벤트 기록"
        },
        {
          "k": "B",
          "en": "The IAM credential report",
          "ko": "IAM 자격 증명 보고서"
        },
        {
          "k": "C",
          "en": "AWS Config resource inventory",
          "ko": "AWS Config 리소스 인벤토리"
        },
        {
          "k": "D",
          "en": "Amazon Detective",
          "ko": "Amazon Detective"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "The **IAM credential report** is a downloadable CSV listing every user and the status of their passwords, MFA devices and access keys, including last-used and last-rotated dates.",
        "ko": "**IAM 자격 증명 보고서**는 모든 사용자와 그 암호, MFA 장치, 액세스 키 상태를 마지막 사용·교체 날짜까지 나열한 내려받기용 CSV입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Raw events; would require analysis.",
          "ko": "원시 이벤트라 분석이 필요합니다."
        },
        "C": {
          "en": "Resource configurations, not credential usage summary.",
          "ko": "리소스 구성이지 자격 증명 사용 요약이 아닙니다."
        },
        "D": {
          "en": "Security investigation tool.",
          "ko": "보안 조사 도구입니다."
        }
      }
    },
    {
      "id": "real9-35",
      "number": 35,
      "domain": "cost",
      "tags": [
        "On-Demand Capacity Reservations",
        "Unused Reservations",
        "Billing"
      ],
      "question": {
        "en": "Months ago, a team created On-Demand Capacity Reservations for 50 instances ahead of a migration that was later canceled. No instances run in the reservations, but the bill still shows charges.\nWhat should be done?",
        "ko": "몇 달 전 팀이 나중에 취소된 마이그레이션을 앞두고 인스턴스 50대분 온디맨드 용량 예약을 만들었습니다. 예약에서 실행 중인 인스턴스는 없지만 청구서에는 여전히 요금이 나옵니다.\n어떻게 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Nothing; unused reservations are free",
          "ko": "아무것도 안 한다. 쓰지 않는 예약은 무료다"
        },
        {
          "k": "B",
          "en": "Stop the reservations' instances",
          "ko": "예약의 인스턴스를 중지한다"
        },
        {
          "k": "C",
          "en": "Cancel the Capacity Reservations, because they are billed at On-Demand rates whether or not instances run in them",
          "ko": "용량 예약을 취소한다. 인스턴스 실행 여부와 관계없이 온디맨드 요금으로 과금되기 때문이다"
        },
        {
          "k": "D",
          "en": "Convert them to Spot",
          "ko": "스팟으로 전환한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Capacity Reservations** are charged at the On-Demand rate **whether used or not**. Cancel reservations that are no longer needed (or cover them with Savings Plans if they are needed).",
        "ko": "**용량 예약**은 **사용 여부와 관계없이** 온디맨드 요금으로 과금됩니다. 더는 필요 없는 예약은 취소하세요(필요하다면 Savings Plans로 할인 적용)."
      },
      "why_wrong": {
        "A": {
          "en": "Unused reservations are billed.",
          "ko": "쓰지 않는 예약도 과금됩니다."
        },
        "B": {
          "en": "No instances are running; the reservation itself is billed.",
          "ko": "실행 중인 인스턴스는 없고 예약 자체가 과금됩니다."
        },
        "D": {
          "en": "Not possible.",
          "ko": "불가능합니다."
        }
      }
    },
    {
      "id": "real9-36",
      "number": 36,
      "domain": "resilient",
      "tags": [
        "AWS Elastic Beanstalk",
        "Decoupled Database",
        "Environment Lifecycle"
      ],
      "question": {
        "en": "A team created an RDS database inside its Elastic Beanstalk environment. They now plan blue/green deployments by swapping environment URLs and are worried about the database.\nWhat should the solutions architect recommend?",
        "ko": "팀은 Elastic Beanstalk 환경 안에 RDS DB를 만들었습니다. 이제 환경 URL을 교체하는 블루/그린 배포를 계획하는데 DB가 걱정됩니다.\n솔루션스 아키텍트는 무엇을 권장해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create the RDS database outside the Beanstalk environment and pass its connection details to the environments",
          "ko": "RDS DB를 Beanstalk 환경 밖에 만들고, 연결 정보를 환경들에 전달한다"
        },
        {
          "k": "B",
          "en": "Keep the database inside each environment",
          "ko": "DB를 환경마다 안에 둔다"
        },
        {
          "k": "C",
          "en": "Run the database on the Beanstalk EC2 instances",
          "ko": "Beanstalk EC2 인스턴스에서 DB를 실행한다"
        },
        {
          "k": "D",
          "en": "Use SQLite on the instances",
          "ko": "인스턴스에서 SQLite를 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A database created **inside** an environment is tied to that environment's lifecycle and is deleted with it. A **decoupled** RDS instance can be shared by blue and green environments.",
        "ko": "환경 **안에서** 만든 DB는 환경 수명 주기에 묶여 환경과 함께 삭제됩니다. **분리된** RDS 인스턴스는 블루·그린 환경이 함께 쓸 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Each environment would have different data, and terminating one deletes its DB.",
          "ko": "환경마다 데이터가 다르고, 하나를 종료하면 그 DB가 삭제됩니다."
        },
        "C": {
          "en": "Data is lost when instances are replaced.",
          "ko": "인스턴스가 교체되면 데이터가 사라집니다."
        },
        "D": {
          "en": "Not shared or durable.",
          "ko": "공유되지 않고 내구성도 없습니다."
        }
      }
    },
    {
      "id": "real9-37",
      "number": 37,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "aws:PrincipalOrgID",
        "Organization-Wide Access"
      ],
      "question": {
        "en": "A shared-artifacts bucket must allow read access to every IAM principal in all current and future accounts of the company's AWS organization, and to nobody outside it. Listing hundreds of account IDs is not maintainable.\nWhich bucket policy approach meets this requirement?",
        "ko": "공유 아티팩트 버킷은 회사 AWS 조직의 현재와 미래 모든 계정의 IAM 보안 주체에게 읽기 접근을 허용하고, 조직 밖에는 아무도 허용하지 않아야 합니다. 계정 ID 수백 개를 나열하는 방식은 유지할 수 없습니다.\n이를 충족하는 버킷 정책 방식은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "List every account ID and update the policy when accounts are added",
          "ko": "모든 계정 ID를 나열하고 계정이 추가될 때마다 정책을 고친다"
        },
        {
          "k": "B",
          "en": "Allow s3:GetObject for Principal \"*\" with the condition aws:PrincipalOrgID equal to the organization ID",
          "ko": "aws:PrincipalOrgID가 조직 ID와 같다는 조건으로 Principal \"*\"에 s3:GetObject를 허용한다"
        },
        {
          "k": "C",
          "en": "Use aws:SourceIp with the corporate IP range",
          "ko": "회사 IP 범위로 aws:SourceIp를 쓴다"
        },
        {
          "k": "D",
          "en": "Allow s3:GetObject for Principal \"*\" with no conditions",
          "ko": "조건 없이 Principal \"*\"에 s3:GetObject를 허용한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "The **`aws:PrincipalOrgID`** condition key matches any principal from accounts in the organization, so new accounts get access automatically and outsiders are excluded.",
        "ko": "**`aws:PrincipalOrgID`** 조건 키는 조직에 속한 계정의 어떤 보안 주체와도 일치하므로, 새 계정은 자동으로 접근하고 외부는 제외됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Not maintainable.",
          "ko": "유지할 수 없습니다."
        },
        "C": {
          "en": "Does not identify organization members.",
          "ko": "조직 구성원을 식별하지 못합니다."
        },
        "D": {
          "en": "Makes the bucket public.",
          "ko": "버킷이 공개됩니다."
        }
      }
    },
    {
      "id": "real9-38",
      "number": 38,
      "domain": "performance",
      "tags": [
        "Amazon EBS",
        "RAID 0",
        "Aggregate Throughput"
      ],
      "question": {
        "en": "A self-managed database on EC2 needs more IOPS and throughput than a single EBS io2 volume can deliver. The database handles redundancy through its own replication, and the instance's EBS bandwidth is sufficient.\nWhich configuration increases storage performance?",
        "ko": "EC2의 자체 관리형 DB가 EBS io2 볼륨 하나로는 낼 수 없는 IOPS와 처리량이 필요합니다. DB는 자체 복제로 이중화를 처리하고, 인스턴스 EBS 대역폭은 충분합니다.\n스토리지 성능을 높이는 구성은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use one larger st1 volume",
          "ko": "더 큰 st1 볼륨 하나를 쓴다"
        },
        {
          "k": "B",
          "en": "Stripe multiple EBS volumes together with RAID 0",
          "ko": "여러 EBS 볼륨을 RAID 0으로 스트라이핑한다"
        },
        {
          "k": "C",
          "en": "Use EFS instead",
          "ko": "대신 EFS를 쓴다"
        },
        {
          "k": "D",
          "en": "Use RAID 1 mirroring",
          "ko": "RAID 1 미러링을 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**RAID 0** stripes I/O across volumes, so their IOPS and throughput add up (up to the instance limit). Redundancy is handled by the database's replication.",
        "ko": "**RAID 0**은 I/O를 여러 볼륨에 나눠 IOPS와 처리량이 합쳐집니다(인스턴스 한도까지). 이중화는 DB 복제가 담당합니다."
      },
      "why_wrong": {
        "A": {
          "en": "HDD is not suitable for random database I/O.",
          "ko": "HDD는 무작위 DB I/O에 맞지 않습니다."
        },
        "C": {
          "en": "Higher latency than EBS for databases.",
          "ko": "DB에는 EBS보다 지연이 큽니다."
        },
        "D": {
          "en": "Mirroring doubles writes and adds no write performance.",
          "ko": "미러링은 쓰기를 두 번 하므로 쓰기 성능이 늘지 않습니다."
        }
      }
    },
    {
      "id": "real9-39",
      "number": 39,
      "domain": "cost",
      "tags": [
        "Choose two",
        "VPC Flow Logs",
        "Amazon S3",
        "Log Delivery Costs"
      ],
      "question": {
        "en": "A company publishes VPC Flow Logs for 200 VPCs to CloudWatch Logs, and ingestion charges are large. The logs are queried a few times a month for investigations.\nWhich actions will reduce cost while keeping the logs queryable? (Choose two.)",
        "ko": "회사는 VPC 200개의 VPC 흐름 로그를 CloudWatch Logs로 게시하는데 수집 요금이 큽니다. 로그는 조사를 위해 한 달에 몇 번 쿼리됩니다.\n쿼리 가능성을 유지하면서 비용을 줄이는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Publish the flow logs to Amazon S3 instead of CloudWatch Logs",
          "ko": "흐름 로그를 CloudWatch Logs 대신 Amazon S3로 게시한다"
        },
        {
          "k": "B",
          "en": "Publish flow logs from every ENI twice",
          "ko": "모든 ENI의 흐름 로그를 두 번 게시한다"
        },
        {
          "k": "C",
          "en": "Increase the CloudWatch Logs retention to 10 years",
          "ko": "CloudWatch Logs 보존 기간을 10년으로 늘린다"
        },
        {
          "k": "D",
          "en": "Use the Parquet file format with Hive-compatible, hourly partitions and query with Athena",
          "ko": "Hive 호환 시간별 파티션의 Parquet 형식을 쓰고 Athena로 쿼리한다"
        },
        {
          "k": "E",
          "en": "Use a larger CloudWatch Logs log group",
          "ko": "더 큰 CloudWatch Logs 로그 그룹을 쓴다"
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "Delivering flow logs to **S3** costs less than CloudWatch Logs ingestion, and **Parquet with partitions** makes Athena queries faster and cheaper.",
        "ko": "흐름 로그를 **S3**로 보내면 CloudWatch Logs 수집보다 싸고, **파티션을 둔 Parquet**은 Athena 쿼리를 더 빠르고 싸게 만듭니다."
      },
      "why_wrong": {
        "B": {
          "en": "Doubles cost.",
          "ko": "비용이 두 배가 됩니다."
        },
        "C": {
          "en": "Increases storage cost.",
          "ko": "스토리지 비용이 늘어납니다."
        },
        "E": {
          "en": "Log groups have no size tiers.",
          "ko": "로그 그룹에는 크기 등급이 없습니다."
        }
      }
    },
    {
      "id": "real9-40",
      "number": 40,
      "domain": "resilient",
      "tags": [
        "S3 Replication",
        "Delete Marker Replication",
        "Replication Behavior"
      ],
      "question": {
        "en": "A company replicates a bucket to another Region for DR. During a test, an engineer deleted objects (without specifying a version) in the source bucket, but the objects still appeared in the destination bucket.\nWhat explains this behavior?",
        "ko": "회사는 DR을 위해 버킷을 다른 리전으로 복제합니다. 테스트 중 엔지니어가 원본 버킷에서 (버전 지정 없이) 객체를 삭제했는데, 대상 버킷에는 객체가 여전히 보였습니다.\n이 동작을 설명하는 것은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Delete markers are not replicated unless delete marker replication is enabled, and deletes of specific versions are never replicated",
          "ko": "삭제 마커 복제를 켜지 않으면 삭제 마커는 복제되지 않고, 특정 버전 삭제는 절대 복제되지 않는다"
        },
        {
          "k": "B",
          "en": "The destination bucket has Object Lock",
          "ko": "대상 버킷에 Object Lock이 있다"
        },
        {
          "k": "C",
          "en": "Replication only works for objects larger than 1 MB",
          "ko": "복제는 1MB보다 큰 객체에만 동작한다"
        },
        {
          "k": "D",
          "en": "Replication failed and must be restarted",
          "ko": "복제가 실패해 다시 시작해야 한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "By default S3 Replication does **not** replicate **delete markers**, which protects the replica from accidental or malicious deletes. **Delete marker replication** can be enabled; version-specific deletes are never replicated.",
        "ko": "S3 복제는 기본적으로 **삭제 마커**를 복제하지 **않아**, 실수나 악의적 삭제로부터 복제본을 보호합니다. **삭제 마커 복제**는 켤 수 있지만, 특정 버전 삭제는 절대 복제되지 않습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Object Lock is not needed for this behavior.",
          "ko": "이 동작에 Object Lock은 필요 없습니다."
        },
        "C": {
          "en": "No such size limit.",
          "ko": "그런 크기 제한은 없습니다."
        },
        "D": {
          "en": "This is expected behavior.",
          "ko": "예상된 동작입니다."
        }
      }
    },
    {
      "id": "real9-41",
      "number": 41,
      "domain": "secure",
      "tags": [
        "Amazon CloudWatch Logs",
        "Data Protection Policies",
        "PII Masking"
      ],
      "question": {
        "en": "Application logs sent to CloudWatch Logs sometimes contain email addresses and credit card numbers. Developers need the logs for troubleshooting, but sensitive values must be masked for anyone without a special permission.\nWhich solution requires the LEAST effort?",
        "ko": "CloudWatch Logs로 보내는 애플리케이션 로그에 가끔 이메일 주소와 신용카드 번호가 들어갑니다. 개발자는 문제 해결에 로그가 필요하지만, 특별 권한이 없는 사람에게는 민감 값이 가려져야 합니다.\n가장 적은 노력이 드는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Encrypt the log group with KMS",
          "ko": "로그 그룹을 KMS로 암호화한다"
        },
        {
          "k": "B",
          "en": "Rewrite all applications to strip sensitive data",
          "ko": "모든 애플리케이션을 고쳐 민감 데이터를 지운다"
        },
        {
          "k": "C",
          "en": "Enable a CloudWatch Logs data protection policy on the log groups with managed data identifiers",
          "ko": "관리형 데이터 식별자를 쓰는 CloudWatch Logs 데이터 보호 정책을 로그 그룹에 켠다"
        },
        {
          "k": "D",
          "en": "Export logs to S3 and scan them with Macie weekly",
          "ko": "로그를 S3로 내보내 매주 Macie로 스캔한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**CloudWatch Logs data protection** detects sensitive data with managed identifiers and **masks** it; only principals with `logs:Unmask` can see the original values.",
        "ko": "**CloudWatch Logs 데이터 보호**는 관리형 식별자로 민감 데이터를 찾아 **가리며**, `logs:Unmask` 권한이 있는 보안 주체만 원래 값을 볼 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Anyone with access still sees plaintext values.",
          "ko": "접근 권한이 있으면 여전히 평문 값이 보입니다."
        },
        "B": {
          "en": "Large effort across all applications.",
          "ko": "모든 애플리케이션에 큰 노력이 듭니다."
        },
        "D": {
          "en": "Detects later but does not mask logs in CloudWatch.",
          "ko": "나중에 찾을 뿐 CloudWatch의 로그를 가리지 않습니다."
        }
      }
    },
    {
      "id": "real9-42",
      "number": 42,
      "domain": "performance",
      "tags": [
        "AWS Lambda",
        "Ephemeral Storage",
        "Large Temporary Files"
      ],
      "question": {
        "en": "A Lambda function unzips archives of up to 6 GB, processes the extracted files and uploads results to S3. It fails with \"No space left on device\" when writing to /tmp.\nWhich change fixes this with the LEAST effort?",
        "ko": "Lambda 함수가 최대 6GB 압축 파일을 풀어 처리하고 결과를 S3에 올립니다. /tmp에 쓸 때 \"No space left on device\" 오류로 실패합니다.\n가장 적은 노력으로 이를 고치는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the function memory only",
          "ko": "함수 메모리만 늘린다"
        },
        {
          "k": "B",
          "en": "Move the function to EC2",
          "ko": "함수를 EC2로 옮긴다"
        },
        {
          "k": "C",
          "en": "Store extracted files in environment variables",
          "ko": "추출한 파일을 환경 변수에 저장한다"
        },
        {
          "k": "D",
          "en": "Increase the function's ephemeral storage (/tmp) up to 10 GB",
          "ko": "함수의 임시 스토리지(/tmp)를 최대 10GB까지 늘린다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Lambda **ephemeral storage** is configurable from 512 MB up to **10,240 MB**, which covers large temporary files without changing the architecture.",
        "ko": "Lambda **임시 스토리지**는 512MB부터 **10,240MB**까지 설정할 수 있어, 아키텍처를 바꾸지 않고 큰 임시 파일을 처리할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Memory and /tmp size are configured separately.",
          "ko": "메모리와 /tmp 크기는 따로 설정합니다."
        },
        "B": {
          "en": "More operational overhead.",
          "ko": "운영 부담이 늘어납니다."
        },
        "C": {
          "en": "Limited to 4 KB.",
          "ko": "4KB로 제한됩니다."
        }
      }
    },
    {
      "id": "real9-43",
      "number": 43,
      "domain": "secure",
      "tags": [
        "AWS IAM Identity Center",
        "External Identity Provider",
        "SCIM Provisioning"
      ],
      "question": {
        "en": "A company uses Okta as its workforce identity provider. It wants employees to sign in once and access 40 AWS accounts with role-based permission sets, with users and groups synchronized automatically from Okta.\nWhich solution meets these requirements?",
        "ko": "회사는 직원 자격 증명 공급자로 Okta를 씁니다. 직원이 한 번 로그인해 역할 기반 권한 세트로 AWS 계정 40개에 접근하고, 사용자와 그룹은 Okta에서 자동 동기화되기를 원합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Amazon Cognito user pools",
          "ko": "Amazon Cognito 사용자 풀을 쓴다"
        },
        {
          "k": "B",
          "en": "Create a SAML provider in each account manually",
          "ko": "계정마다 SAML 공급자를 수동으로 만든다"
        },
        {
          "k": "C",
          "en": "Connect Okta to IAM Identity Center as an external IdP with SAML 2.0 and SCIM automatic provisioning, and assign permission sets",
          "ko": "Okta를 SAML 2.0과 SCIM 자동 프로비저닝으로 IAM Identity Center의 외부 IdP로 연결하고 권한 세트를 할당한다"
        },
        {
          "k": "D",
          "en": "Create IAM users in each account",
          "ko": "계정마다 IAM 사용자를 만든다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**IAM Identity Center** federates with external IdPs over **SAML**, syncs users and groups with **SCIM**, and centrally assigns **permission sets** across organization accounts.",
        "ko": "**IAM Identity Center**는 **SAML**로 외부 IdP와 페더레이션하고, **SCIM**으로 사용자·그룹을 동기화하며, 조직 계정 전반에 **권한 세트**를 중앙에서 할당합니다."
      },
      "why_wrong": {
        "A": {
          "en": "For customer-facing apps.",
          "ko": "고객용 앱 용도입니다."
        },
        "B": {
          "en": "Works but does not scale and has no automatic sync.",
          "ko": "동작은 하지만 확장되지 않고 자동 동기화도 없습니다."
        },
        "D": {
          "en": "Duplicate identities and long-term credentials.",
          "ko": "ID가 중복되고 장기 자격 증명이 생깁니다."
        }
      }
    },
    {
      "id": "real9-44",
      "number": 44,
      "domain": "cost",
      "tags": [
        "Amazon Redshift",
        "Reserved Nodes",
        "Steady Usage"
      ],
      "question": {
        "en": "A provisioned Redshift cluster of 8 ra3.4xlarge nodes runs 24/7 for production reporting and will be needed for at least 3 years with the same size.\nWhich option reduces cost the MOST?",
        "ko": "ra3.4xlarge 노드 8개짜리 프로비저닝된 Redshift 클러스터가 운영 보고용으로 24시간 실행되며, 최소 3년간 같은 크기로 필요합니다.\n비용을 가장 많이 줄이는 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Buy EC2 Reserved Instances",
          "ko": "EC2 예약 인스턴스를 구매한다"
        },
        {
          "k": "B",
          "en": "Purchase Redshift reserved nodes for a 3-year term",
          "ko": "3년 약정 Redshift 예약 노드를 구매한다"
        },
        {
          "k": "C",
          "en": "Pause the cluster every night",
          "ko": "매일 밤 클러스터를 일시 중지한다"
        },
        {
          "k": "D",
          "en": "Use Spot nodes",
          "ko": "스팟 노드를 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Reserved nodes** give a large discount for steady provisioned Redshift clusters committed for 1 or 3 years.",
        "ko": "**예약 노드**는 1년이나 3년 약정한 꾸준한 프로비저닝 Redshift 클러스터에 큰 할인을 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "EC2 RIs do not apply to Redshift.",
          "ko": "EC2 RI는 Redshift에 적용되지 않습니다."
        },
        "C": {
          "en": "Production reporting runs around the clock.",
          "ko": "운영 보고는 24시간 돌아갑니다."
        },
        "D": {
          "en": "Redshift does not offer Spot nodes.",
          "ko": "Redshift에는 스팟 노드가 없습니다."
        }
      }
    },
    {
      "id": "real9-45",
      "number": 45,
      "domain": "resilient",
      "tags": [
        "AWS Resilience Hub",
        "RTO and RPO",
        "Resilience Assessment"
      ],
      "question": {
        "en": "A company wants to define RTO and RPO targets for 30 applications, assess whether each application's AWS architecture can meet them, and get recommendations for improvement on an ongoing basis.\nWhich service should be used?",
        "ko": "회사는 애플리케이션 30개의 RTO·RPO 목표를 정하고, 각 애플리케이션의 AWS 아키텍처가 이를 충족하는지 평가하며, 개선 권장 사항을 지속적으로 받고 싶어 합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Resilience Hub",
          "ko": "AWS Resilience Hub"
        },
        {
          "k": "B",
          "en": "Amazon CloudWatch dashboards",
          "ko": "Amazon CloudWatch 대시보드"
        },
        {
          "k": "C",
          "en": "AWS Backup Audit Manager",
          "ko": "AWS Backup Audit Manager"
        },
        {
          "k": "D",
          "en": "AWS Trusted Advisor",
          "ko": "AWS Trusted Advisor"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**AWS Resilience Hub** lets you set resiliency policies (RTO/RPO), assesses applications against them, recommends improvements, and can integrate with FIS for testing.",
        "ko": "**AWS Resilience Hub**는 복원력 정책(RTO/RPO)을 정하고, 애플리케이션을 그 기준으로 평가해 개선을 권장하며, 테스트를 위해 FIS와 통합할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Visualizes metrics.",
          "ko": "지표를 보여 줄 뿐입니다."
        },
        "C": {
          "en": "Audits backup compliance only.",
          "ko": "백업 규정 준수만 감사합니다."
        },
        "D": {
          "en": "General best-practice checks, not RTO/RPO assessment.",
          "ko": "일반 모범 사례 점검이지 RTO/RPO 평가가 아닙니다."
        }
      }
    },
    {
      "id": "real9-46",
      "number": 46,
      "domain": "secure",
      "tags": [
        "IPv6",
        "Egress-Only Internet Gateway",
        "Outbound-Only Access"
      ],
      "question": {
        "en": "Instances in a private subnet use IPv6 addresses only. They must be able to call external APIs over IPv6, but must not accept any connections initiated from the internet.\nWhich solution meets these requirements?",
        "ko": "프라이빗 서브넷의 인스턴스는 IPv6 주소만 씁니다. IPv6로 외부 API를 호출할 수 있어야 하지만, 인터넷에서 시작된 연결은 받으면 안 됩니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "An egress-only internet gateway with a ::/0 route from the private subnet",
          "ko": "프라이빗 서브넷에서 ::/0 경로를 둔 송신 전용 인터넷 게이트웨이"
        },
        {
          "k": "B",
          "en": "An internet gateway with a route for ::/0",
          "ko": "::/0 경로를 둔 인터넷 게이트웨이"
        },
        {
          "k": "C",
          "en": "A virtual private gateway",
          "ko": "가상 프라이빗 게이트웨이"
        },
        {
          "k": "D",
          "en": "A NAT gateway",
          "ko": "NAT 게이트웨이"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "An **egress-only internet gateway** allows outbound IPv6 traffic and responses while blocking inbound connections initiated from the internet; it is the IPv6 equivalent of outbound-only NAT behavior.",
        "ko": "**송신 전용 인터넷 게이트웨이**는 아웃바운드 IPv6 트래픽과 그 응답은 허용하고 인터넷에서 시작한 인바운드 연결은 막습니다. IPv6용 아웃바운드 전용 NAT 동작에 해당합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Allows inbound IPv6 connections.",
          "ko": "인바운드 IPv6 연결을 허용합니다."
        },
        "C": {
          "en": "For VPN connectivity.",
          "ko": "VPN 연결용입니다."
        },
        "D": {
          "en": "Designed for IPv4 (NAT64 aside); IPv6 addresses are already public.",
          "ko": "IPv4용이며(NAT64 제외), IPv6 주소는 이미 공인 주소입니다."
        }
      }
    },
    {
      "id": "real9-47",
      "number": 47,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon S3",
        "EC2 Network Bandwidth",
        "Parallel Transfers"
      ],
      "question": {
        "en": "A single EC2 instance downloads a 3 TB dataset from S3 in the same Region using one sequential GET stream, achieving only about 100 MB/s. The job must finish much faster.\nWhich actions will increase throughput? (Choose two.)",
        "ko": "EC2 인스턴스 한 대가 같은 리전의 S3에서 3TB 데이터 세트를 순차 GET 스트림 하나로 내려받아 약 100MB/s만 냅니다. 작업을 훨씬 빨리 끝내야 합니다.\n처리량을 높이는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Use an instance type with higher network bandwidth (for example a network-optimized \"n\" instance)",
          "ko": "네트워크 대역폭이 더 큰 인스턴스 유형을 쓴다(예: 네트워크 최적화 \"n\" 인스턴스)"
        },
        {
          "k": "B",
          "en": "Route the traffic through a NAT gateway",
          "ko": "트래픽을 NAT 게이트웨이로 보낸다"
        },
        {
          "k": "C",
          "en": "Use many parallel connections, for example byte-range GETs or multiple objects at once (as the AWS CLI or CRT-based clients do)",
          "ko": "바이트 범위 GET이나 여러 객체 동시 처리처럼 병렬 연결을 많이 쓴다(AWS CLI나 CRT 기반 클라이언트처럼)"
        },
        {
          "k": "D",
          "en": "Move the bucket to S3 Glacier",
          "ko": "버킷을 S3 Glacier로 옮긴다"
        },
        {
          "k": "E",
          "en": "Enable S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration을 켠다"
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "S3 scales with **parallel requests**; a single stream is limited. The instance's **network bandwidth** caps the total, so a network-optimized instance raises the ceiling.",
        "ko": "S3는 **병렬 요청**으로 확장되며, 스트림 하나로는 한계가 있습니다. 전체 처리량은 인스턴스 **네트워크 대역폭**이 제한하므로, 네트워크 최적화 인스턴스로 상한을 올립니다."
      },
      "why_wrong": {
        "B": {
          "en": "Adds cost and can become a bottleneck; a gateway endpoint is better.",
          "ko": "비용이 늘고 병목이 될 수 있으며, 게이트웨이 엔드포인트가 낫습니다."
        },
        "D": {
          "en": "Makes access slower.",
          "ko": "접근이 더 느려집니다."
        },
        "E": {
          "en": "For long-distance transfers to S3, not same-Region downloads.",
          "ko": "S3로의 장거리 전송용이지 같은 리전 다운로드와 무관합니다."
        }
      }
    },
    {
      "id": "real9-48",
      "number": 48,
      "domain": "resilient",
      "tags": [
        "Amazon Route 53",
        "Weighted Routing",
        "Active-Active"
      ],
      "question": {
        "en": "A company runs identical stacks in two Regions and wants to split traffic 50/50 between them. If one Region becomes unhealthy, all traffic must automatically go to the other.\nWhich Route 53 configuration meets these requirements?",
        "ko": "회사는 두 리전에서 동일한 스택을 운영하며 트래픽을 50/50으로 나누려 합니다. 한 리전이 비정상이 되면 모든 트래픽이 자동으로 다른 리전으로 가야 합니다.\n이를 충족하는 Route 53 구성은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Failover routing with primary and secondary",
          "ko": "기본·보조를 두는 장애 조치 라우팅"
        },
        {
          "k": "B",
          "en": "Geolocation routing by continent",
          "ko": "대륙별 지리적 위치 라우팅"
        },
        {
          "k": "C",
          "en": "Weighted records with equal weights, each associated with a health check",
          "ko": "가중치가 같고 각각 상태 확인이 연결된 가중치 레코드"
        },
        {
          "k": "D",
          "en": "Simple routing with two values",
          "ko": "값이 두 개인 단순 라우팅"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Weighted routing** splits traffic by weight, and with **health checks** Route 53 stops returning an unhealthy record, sending all traffic to the healthy Region.",
        "ko": "**가중치 라우팅**은 가중치대로 트래픽을 나누며, **상태 확인**을 붙이면 Route 53이 비정상 레코드를 반환하지 않아 모든 트래픽이 정상 리전으로 갑니다."
      },
      "why_wrong": {
        "A": {
          "en": "Active-passive; no 50/50 split.",
          "ko": "액티브-패시브라 50/50 분할이 안 됩니다."
        },
        "B": {
          "en": "Splits by location, not by percentage.",
          "ko": "비율이 아니라 위치로 나눕니다."
        },
        "D": {
          "en": "No health checks for simple routing.",
          "ko": "단순 라우팅에는 상태 확인이 없습니다."
        }
      }
    },
    {
      "id": "real9-49",
      "number": 49,
      "domain": "cost",
      "tags": [
        "Amazon RDS Multi-AZ",
        "Data Transfer",
        "Replication Charges"
      ],
      "question": {
        "en": "A finance analyst worries that enabling Multi-AZ on a busy RDS database will add large cross-AZ data transfer charges for replicating writes to the standby.\nWhat is correct?",
        "ko": "재무 분석가는 바쁜 RDS DB에 다중 AZ를 켜면 대기 인스턴스로 쓰기를 복제하느라 AZ 간 데이터 전송 요금이 크게 늘까 걱정합니다.\n올바른 설명은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "There is no charge for data replicated between the primary and the standby in a Multi-AZ deployment",
          "ko": "다중 AZ 배포에서 기본과 대기 인스턴스 사이 데이터 복제에는 요금이 없다"
        },
        {
          "k": "B",
          "en": "Replication traffic is billed as internet egress",
          "ko": "복제 트래픽은 인터넷 송신으로 과금된다"
        },
        {
          "k": "C",
          "en": "Replication is charged per GB between AZs",
          "ko": "복제는 AZ 간 GB당 과금된다"
        },
        {
          "k": "D",
          "en": "Multi-AZ is free of charge entirely",
          "ko": "다중 AZ는 완전히 무료다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "RDS does **not charge data transfer for Multi-AZ replication**; you pay for the standby instance and its storage, roughly doubling instance cost.",
        "ko": "RDS는 **다중 AZ 복제에 데이터 전송 요금을 받지 않습니다**. 대기 인스턴스와 그 스토리지 비용을 내므로 인스턴스 비용이 대략 두 배가 됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "It is not internet traffic.",
          "ko": "인터넷 트래픽이 아닙니다."
        },
        "C": {
          "en": "Replication data transfer is not charged.",
          "ko": "복제 데이터 전송은 과금되지 않습니다."
        },
        "D": {
          "en": "The standby instance and storage are charged.",
          "ko": "대기 인스턴스와 스토리지는 과금됩니다."
        }
      }
    },
    {
      "id": "real9-50",
      "number": 50,
      "domain": "secure",
      "tags": [
        "IAM Conditions",
        "ec2:ResourceTag",
        "Scoped Permissions"
      ],
      "question": {
        "en": "Developers must be able to start, stop and reboot only EC2 instances tagged Environment=Dev, and must not be able to change or remove that tag.\nWhich IAM policy design meets this requirement?",
        "ko": "개발자는 Environment=Dev 태그가 붙은 EC2 인스턴스만 시작, 중지, 재부팅할 수 있어야 하고, 그 태그를 바꾸거나 지울 수 없어야 합니다.\n이를 충족하는 IAM 정책 설계는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Allow ec2:StartInstances, StopInstances and RebootInstances with the condition ec2:ResourceTag/Environment = Dev, and do not allow ec2:CreateTags or ec2:DeleteTags",
          "ko": "ec2:ResourceTag/Environment = Dev 조건으로 ec2:StartInstances, StopInstances, RebootInstances를 허용하고, ec2:CreateTags와 ec2:DeleteTags는 허용하지 않는다"
        },
        {
          "k": "B",
          "en": "Put dev instances in a separate subnet",
          "ko": "개발 인스턴스를 별도 서브넷에 둔다"
        },
        {
          "k": "C",
          "en": "Use a security group named Dev",
          "ko": "Dev라는 보안 그룹을 쓴다"
        },
        {
          "k": "D",
          "en": "Allow ec2:* on all instances",
          "ko": "모든 인스턴스에 ec2:*를 허용한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "The **`ec2:ResourceTag`** condition limits actions to instances with a matching tag; withholding tag-modification permissions keeps developers from re-tagging other instances.",
        "ko": "**`ec2:ResourceTag`** 조건은 태그가 일치하는 인스턴스로 작업을 제한하고, 태그 수정 권한을 주지 않으면 개발자가 다른 인스턴스 태그를 바꾸지 못합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Subnets do not restrict API actions.",
          "ko": "서브넷은 API 작업을 제한하지 않습니다."
        },
        "C": {
          "en": "Security groups control traffic, not API permissions.",
          "ko": "보안 그룹은 트래픽을 다룰 뿐 API 권한과 무관합니다."
        },
        "D": {
          "en": "Far too broad.",
          "ko": "너무 넓습니다."
        }
      }
    },
    {
      "id": "real9-51",
      "number": 51,
      "domain": "performance",
      "tags": [
        "Amazon API Gateway",
        "Regional Endpoint",
        "Same-Region Clients"
      ],
      "question": {
        "en": "An API in API Gateway is called almost exclusively by EC2 and Lambda clients running in the same Region. It currently uses an edge-optimized endpoint, which adds an extra network hop through CloudFront.\nWhich change reduces latency?",
        "ko": "API Gateway API를 거의 전부 같은 리전의 EC2와 Lambda 클라이언트가 호출합니다. 지금은 CloudFront를 거치는 추가 네트워크 홉이 있는 엣지 최적화 엔드포인트를 씁니다.\n지연을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase throttling limits",
          "ko": "스로틀링 한도를 높인다"
        },
        {
          "k": "B",
          "en": "Add a usage plan",
          "ko": "사용량 계획을 추가한다"
        },
        {
          "k": "C",
          "en": "Enable API caching for all methods",
          "ko": "모든 메서드에 API 캐싱을 켠다"
        },
        {
          "k": "D",
          "en": "Switch to a Regional endpoint",
          "ko": "리전 엔드포인트로 바꾼다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Regional endpoints** are intended for clients in the same Region, avoiding the CloudFront edge hop; edge-optimized endpoints help geographically distributed clients.",
        "ko": "**리전 엔드포인트**는 같은 리전 클라이언트용으로 CloudFront 엣지 홉을 피합니다. 엣지 최적화 엔드포인트는 지리적으로 분산된 클라이언트에 도움이 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not change latency.",
          "ko": "지연은 그대로입니다."
        },
        "B": {
          "en": "Quota management, not latency.",
          "ko": "할당량 관리이지 지연과 무관합니다."
        },
        "C": {
          "en": "Helps repeat reads only and adds cost.",
          "ko": "반복 읽기에만 도움이 되고 비용이 늘어납니다."
        }
      }
    },
    {
      "id": "real9-52",
      "number": 52,
      "domain": "cost",
      "tags": [
        "Amazon RDS",
        "Reserved Instances",
        "Multi-AZ Matching"
      ],
      "question": {
        "en": "A company bought Single-AZ Reserved Instances for its db.r6g.xlarge RDS for PostgreSQL database, but the database runs as a Multi-AZ deployment. The bill shows that part of the usage is still charged at On-Demand rates.\nWhat is the reason?",
        "ko": "회사는 db.r6g.xlarge RDS for PostgreSQL DB용으로 단일 AZ 예약 인스턴스를 샀지만, DB는 다중 AZ 배포로 실행됩니다. 청구서에 사용량 일부가 여전히 온디맨드 요금으로 나옵니다.\n이유는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Reservations expire after one month",
          "ko": "예약은 한 달 후 만료된다"
        },
        {
          "k": "B",
          "en": "A Multi-AZ deployment uses twice the instance usage, so Single-AZ RIs cover only half; buy Multi-AZ RIs (or more Single-AZ coverage) to match",
          "ko": "다중 AZ 배포는 인스턴스 사용량이 두 배라 단일 AZ RI는 절반만 적용되므로, 다중 AZ RI(또는 단일 AZ 적용량 추가)를 사서 맞춰야 한다"
        },
        {
          "k": "C",
          "en": "RDS Reserved Instances do not apply to PostgreSQL",
          "ko": "RDS 예약 인스턴스는 PostgreSQL에 적용되지 않는다"
        },
        {
          "k": "D",
          "en": "Graviton instances cannot use RIs",
          "ko": "Graviton 인스턴스는 RI를 쓸 수 없다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "RDS RIs must match **engine, class and deployment type**. A Multi-AZ deployment consumes the equivalent of two Single-AZ instances, so a Single-AZ RI covers only part of it.",
        "ko": "RDS RI는 **엔진, 클래스, 배포 유형**이 맞아야 합니다. 다중 AZ 배포는 단일 AZ 인스턴스 두 개에 해당하는 사용량이라, 단일 AZ RI는 일부만 적용됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Terms are 1 or 3 years.",
          "ko": "기간은 1년이나 3년입니다."
        },
        "C": {
          "en": "RIs apply to PostgreSQL.",
          "ko": "RI는 PostgreSQL에도 적용됩니다."
        },
        "D": {
          "en": "Graviton classes support RIs.",
          "ko": "Graviton 클래스도 RI를 지원합니다."
        }
      }
    },
    {
      "id": "real9-53",
      "number": 53,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon Redshift",
        "COPY Command",
        "Data Loading"
      ],
      "question": {
        "en": "A team loads 200 GB of data into Redshift every night using millions of single-row INSERT statements from an application, and the load takes 7 hours.\nWhich actions will make loading much faster? (Choose two.)",
        "ko": "팀이 매일 밤 애플리케이션에서 단일 행 INSERT 문 수백만 개로 Redshift에 200GB를 적재하는데 7시간이 걸립니다.\n적재를 훨씬 빠르게 만드는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Disable all sort keys",
          "ko": "모든 정렬 키를 끈다"
        },
        {
          "k": "B",
          "en": "Split the data into multiple compressed files (a multiple of the number of slices) so COPY loads them in parallel",
          "ko": "COPY가 병렬로 적재하도록 데이터를 압축 파일 여러 개(슬라이스 수의 배수)로 나눈다"
        },
        {
          "k": "C",
          "en": "Stage the data in S3 and load it with the COPY command",
          "ko": "데이터를 S3에 두고 COPY 명령으로 적재한다"
        },
        {
          "k": "D",
          "en": "Use more single-row INSERT connections",
          "ko": "단일 행 INSERT 연결을 더 쓴다"
        },
        {
          "k": "E",
          "en": "Load into a single-node cluster",
          "ko": "단일 노드 클러스터에 적재한다"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": {
        "en": "**COPY from S3** is the recommended bulk load method, and **splitting into multiple files** lets every slice load in parallel.",
        "ko": "**S3에서 COPY**하는 것이 권장 대량 적재 방법이며, **여러 파일로 나누면** 모든 슬라이스가 병렬로 적재합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Hurts query performance and does not fix loading.",
          "ko": "쿼리 성능을 해치고 적재 문제는 그대로입니다."
        },
        "D": {
          "en": "Row-by-row inserts are slow in a columnar MPP database.",
          "ko": "컬럼형 MPP DB에서 행 단위 INSERT는 느립니다."
        },
        "E": {
          "en": "Reduces parallelism.",
          "ko": "병렬성이 줄어듭니다."
        }
      }
    },
    {
      "id": "real9-54",
      "number": 54,
      "domain": "resilient",
      "tags": [
        "EC2 Auto Scaling",
        "AZ Rebalancing",
        "Capacity Distribution"
      ],
      "question": {
        "en": "After an AZ outage, an Auto Scaling group launched replacement instances in the remaining two AZs. When the failed AZ recovered, the team noticed that some instances were terminated and new ones launched in the recovered AZ.\nWhy did this happen?",
        "ko": "AZ 장애 뒤 Auto Scaling 그룹이 남은 두 AZ에 교체 인스턴스를 띄웠습니다. 장애 AZ가 복구되자, 팀은 일부 인스턴스가 종료되고 복구된 AZ에 새 인스턴스가 뜬 것을 보았습니다.\n왜 이런 일이 일어났습니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "The group is misconfigured and should be recreated",
          "ko": "그룹이 잘못 구성되어 다시 만들어야 한다"
        },
        {
          "k": "B",
          "en": "Spot interruptions occurred",
          "ko": "스팟 중단이 발생했다"
        },
        {
          "k": "C",
          "en": "Scheduled scaling ran",
          "ko": "예약 조정이 실행되었다"
        },
        {
          "k": "D",
          "en": "Auto Scaling rebalances instances evenly across enabled AZs by launching new instances before terminating old ones",
          "ko": "Auto Scaling이 옛 인스턴스를 종료하기 전에 새 인스턴스를 띄워, 활성화된 AZ에 인스턴스를 고르게 재배치한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Auto Scaling performs **AZ rebalancing** to keep capacity evenly distributed across enabled AZs; it launches new instances first so capacity does not drop.",
        "ko": "Auto Scaling은 활성화된 AZ에 용량을 고르게 유지하려고 **AZ 재조정**을 합니다. 용량이 떨어지지 않도록 새 인스턴스를 먼저 띄웁니다."
      },
      "why_wrong": {
        "A": {
          "en": "This is expected, healthy behavior.",
          "ko": "예상된 정상 동작입니다."
        },
        "B": {
          "en": "Nothing indicates Spot usage.",
          "ko": "스팟을 쓴다는 근거가 없습니다."
        },
        "C": {
          "en": "Not related to AZ recovery.",
          "ko": "AZ 복구와 무관합니다."
        }
      }
    },
    {
      "id": "real9-55",
      "number": 55,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Imported Key Material",
        "Key Rotation"
      ],
      "question": {
        "en": "To meet a policy that the company must generate its own key material, a KMS key was created with imported key material (BYOK). The security team then tried to enable automatic yearly rotation and it was not available.\nHow can the key be rotated?",
        "ko": "회사가 키 구성 요소를 직접 생성해야 한다는 정책 때문에, 가져온 키 구성 요소(BYOK)로 KMS 키를 만들었습니다. 보안팀이 매년 자동 교체를 켜려 했지만 사용할 수 없었습니다.\n이 키는 어떻게 교체할 수 있습니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable rotation with the CLI instead of the console",
          "ko": "콘솔 대신 CLI로 교체를 켠다"
        },
        {
          "k": "B",
          "en": "Change the key spec",
          "ko": "키 사양을 바꾼다"
        },
        {
          "k": "C",
          "en": "Rotate manually: create a new KMS key with new imported material and update the alias to point to it",
          "ko": "수동 교체: 새로 가져온 구성 요소로 새 KMS 키를 만들고 별칭이 그 키를 가리키게 바꾼다"
        },
        {
          "k": "D",
          "en": "Re-import the same key material every year",
          "ko": "매년 같은 키 구성 요소를 다시 가져온다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Scheduled automatic rotation is not available for keys with **imported key material**. The classic approach is **manual rotation**: create a new key and repoint the **alias** (KMS now also supports on-demand rotation by importing *new* material).",
        "ko": "**가져온 키 구성 요소**를 쓰는 키는 예약 자동 교체를 쓸 수 없습니다. 전통적인 방식은 **수동 교체**로, 새 키를 만들고 **별칭**을 그 키로 바꿉니다(현재 KMS는 *새* 구성 요소를 가져오는 온디맨드 교체도 지원)."
      },
      "why_wrong": {
        "A": {
          "en": "Same limitation in the API.",
          "ko": "API에서도 같은 제약이 있습니다."
        },
        "B": {
          "en": "Key spec cannot be changed.",
          "ko": "키 사양은 바꿀 수 없습니다."
        },
        "D": {
          "en": "Same material is not rotation.",
          "ko": "같은 구성 요소는 교체가 아닙니다."
        }
      }
    },
    {
      "id": "real9-56",
      "number": 56,
      "domain": "resilient",
      "tags": [
        "Amazon Route 53",
        "TTL",
        "Planned Cutover"
      ],
      "question": {
        "en": "A company will migrate its website from on premises to AWS next Saturday by changing a DNS record that currently has a TTL of 86,400 seconds. It wants clients to switch quickly at cutover and to be able to roll back quickly.\nWhat should be done?",
        "ko": "회사는 다음 주 토요일 현재 TTL이 86,400초인 DNS 레코드를 바꿔 웹사이트를 온프레미스에서 AWS로 옮깁니다. 전환 때 클라이언트가 빨리 바뀌고, 빠르게 롤백할 수도 있기를 원합니다.\n무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change the record and the TTL at the same time on Saturday",
          "ko": "토요일에 레코드와 TTL을 동시에 바꾼다"
        },
        {
          "k": "B",
          "en": "Keep the TTL and ask users to flush their DNS cache",
          "ko": "TTL을 유지하고 사용자에게 DNS 캐시를 비우라고 한다"
        },
        {
          "k": "C",
          "en": "Lower the record's TTL (for example to 60 seconds) at least a day before the cutover, then change the record",
          "ko": "전환 최소 하루 전에 레코드 TTL을 낮추고(예: 60초), 그다음 레코드를 바꾼다"
        },
        {
          "k": "D",
          "en": "Use a CNAME at the zone apex",
          "ko": "영역 apex에 CNAME을 쓴다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Resolvers cache records for the old TTL, so the TTL must be **lowered in advance** (at least one old TTL period) for the change to propagate quickly and allow fast rollback.",
        "ko": "리졸버는 이전 TTL 동안 레코드를 캐시하므로, 변경이 빨리 퍼지고 빠르게 롤백하려면 (최소 이전 TTL 기간만큼) **미리 TTL을 낮춰야** 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Cached records still live for up to a day.",
          "ko": "캐시된 레코드가 최대 하루 동안 남습니다."
        },
        "B": {
          "en": "Impractical and unreliable.",
          "ko": "비현실적이고 믿을 수 없습니다."
        },
        "D": {
          "en": "CNAMEs are not allowed at the apex.",
          "ko": "apex에는 CNAME을 쓸 수 없습니다."
        }
      }
    },
    {
      "id": "real9-57",
      "number": 57,
      "domain": "secure",
      "tags": [
        "IAM",
        "iam:PassRole",
        "Privilege Escalation"
      ],
      "question": {
        "en": "Developers can launch EC2 instances and attach any IAM role to them. A security review found that a developer attached an administrator role to an instance and used it to gain admin access.\nWhich change prevents this?",
        "ko": "개발자는 EC2 인스턴스를 띄우고 어떤 IAM 역할이든 붙일 수 있습니다. 보안 검토에서 한 개발자가 인스턴스에 관리자 역할을 붙여 관리자 권한을 얻은 사실이 드러났습니다.\n이를 막는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Restrict iam:PassRole in the developers' policy to only the approved application roles",
          "ko": "개발자 정책의 iam:PassRole을 승인된 애플리케이션 역할로만 제한한다"
        },
        {
          "k": "B",
          "en": "Enable MFA for developers",
          "ko": "개발자에게 MFA를 켠다"
        },
        {
          "k": "C",
          "en": "Remove ec2:RunInstances from developers",
          "ko": "개발자에게서 ec2:RunInstances를 뺀다"
        },
        {
          "k": "D",
          "en": "Use IMDSv1",
          "ko": "IMDSv1을 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Attaching a role to a resource requires **`iam:PassRole`**. Limiting which role ARNs can be passed prevents developers from granting themselves more privilege through a service.",
        "ko": "리소스에 역할을 붙이려면 **`iam:PassRole`**이 필요합니다. 넘길 수 있는 역할 ARN을 제한하면 개발자가 서비스를 통해 스스로 권한을 키우지 못합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Does not limit which roles can be passed.",
          "ko": "어떤 역할을 넘길지 제한하지 못합니다."
        },
        "C": {
          "en": "Blocks legitimate work.",
          "ko": "정상 업무를 막습니다."
        },
        "D": {
          "en": "Less secure than IMDSv2 and unrelated.",
          "ko": "IMDSv2보다 덜 안전하고 무관합니다."
        }
      }
    },
    {
      "id": "real9-58",
      "number": 58,
      "domain": "performance",
      "tags": [
        "Amazon Kinesis Video Streams",
        "Camera Ingestion",
        "Video Analytics"
      ],
      "question": {
        "en": "A smart-city project must ingest live video from 5,000 traffic cameras, store it durably for playback, and feed it to computer vision applications, without managing streaming servers.\nWhich service should be used for ingestion?",
        "ko": "스마트 시티 프로젝트는 교통 카메라 5,000대의 실시간 영상을 수집하고, 재생을 위해 내구성 있게 저장하며, 컴퓨터 비전 애플리케이션에 공급해야 하고, 스트리밍 서버는 관리하지 않아야 합니다.\n수집에 어떤 서비스를 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Elemental MediaConvert",
          "ko": "AWS Elemental MediaConvert"
        },
        {
          "k": "B",
          "en": "Amazon SQS",
          "ko": "Amazon SQS"
        },
        {
          "k": "C",
          "en": "Amazon Kinesis Video Streams",
          "ko": "Amazon Kinesis Video Streams"
        },
        {
          "k": "D",
          "en": "Amazon Kinesis Data Streams",
          "ko": "Amazon Kinesis Data Streams"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Kinesis Video Streams** securely ingests, stores and indexes video from millions of devices and integrates with analytics such as Rekognition Video and custom ML.",
        "ko": "**Kinesis Video Streams**는 수백만 장치의 영상을 안전하게 수집·저장·색인하며, Rekognition Video나 사용자 지정 ML 같은 분석과 통합됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Transcodes files; not live camera ingestion.",
          "ko": "파일을 트랜스코딩할 뿐 실시간 카메라 수집이 아닙니다."
        },
        "B": {
          "en": "Message queue with size limits.",
          "ko": "크기 한도가 있는 메시지 대기열입니다."
        },
        "D": {
          "en": "Built for data records, not media streams.",
          "ko": "데이터 레코드용이지 미디어 스트림용이 아닙니다."
        }
      }
    },
    {
      "id": "real9-59",
      "number": 59,
      "domain": "cost",
      "tags": [
        "Amazon EFS",
        "EFS Archive",
        "Cold Data"
      ],
      "question": {
        "en": "An EFS file system stores 80 TB of research data. About 60% of the files have not been accessed for over a year but must remain available in the same file system namespace.\nWhich change reduces storage cost the MOST?",
        "ko": "EFS 파일 시스템에 80TB의 연구 데이터가 있습니다. 파일의 약 60%는 1년 넘게 접근되지 않았지만, 같은 파일 시스템 네임스페이스에서 계속 쓸 수 있어야 합니다.\n스토리지 비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move the files to EBS volumes",
          "ko": "파일을 EBS 볼륨으로 옮긴다"
        },
        {
          "k": "B",
          "en": "Enable EFS replication",
          "ko": "EFS 복제를 켠다"
        },
        {
          "k": "C",
          "en": "Enable Provisioned Throughput",
          "ko": "프로비저닝된 처리량을 켠다"
        },
        {
          "k": "D",
          "en": "Configure lifecycle management to move files to EFS Infrequent Access and then to EFS Archive after longer inactivity",
          "ko": "수명 주기 관리를 구성해 파일을 EFS Infrequent Access로, 더 오래 비활성이면 EFS Archive로 옮긴다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "EFS lifecycle policies can tier files to **Infrequent Access** and then **Archive**, the lowest-cost EFS class for data accessed a few times a year, while keeping the same namespace.",
        "ko": "EFS 수명 주기 정책은 파일을 **Infrequent Access**로, 그다음 1년에 몇 번 접근하는 데이터용 최저가 클래스인 **Archive**로 옮기며 같은 네임스페이스를 유지합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Changes the access model and is not cheaper.",
          "ko": "접근 방식이 바뀌고 더 싸지도 않습니다."
        },
        "B": {
          "en": "Doubles storage.",
          "ko": "스토리지가 두 배가 됩니다."
        },
        "C": {
          "en": "Adds cost.",
          "ko": "비용이 늘어납니다."
        }
      }
    },
    {
      "id": "real9-60",
      "number": 60,
      "domain": "resilient",
      "tags": [
        "Amazon ECS",
        "Capacity Providers",
        "Managed Scaling"
      ],
      "question": {
        "en": "An ECS service on EC2 container instances scales its task count during peaks, but new tasks stay in PROVISIONING/PENDING because there are no container instances with free capacity. The team must add instances manually.\nWhich solution fixes this?",
        "ko": "EC2 컨테이너 인스턴스 기반 ECS 서비스가 피크 때 작업 수를 늘리지만, 여유 용량 있는 컨테이너 인스턴스가 없어 새 작업이 PROVISIONING/PENDING에 머뭅니다. 팀이 인스턴스를 수동으로 추가해야 합니다.\n이를 해결하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use the daemon scheduling strategy",
          "ko": "데몬 스케줄링 전략을 쓴다"
        },
        {
          "k": "B",
          "en": "Use an Auto Scaling group capacity provider with managed scaling enabled",
          "ko": "관리형 조정을 켠 Auto Scaling 그룹 용량 공급자를 쓴다"
        },
        {
          "k": "C",
          "en": "Increase the service's desired count",
          "ko": "서비스 원하는 개수를 늘린다"
        },
        {
          "k": "D",
          "en": "Reduce task CPU reservations to zero",
          "ko": "작업 CPU 예약을 0으로 줄인다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "An **ASG capacity provider with managed scaling** scales the container instances based on the capacity needed by pending tasks, so task scaling and instance scaling work together.",
        "ko": "**관리형 조정을 켠 ASG 용량 공급자**는 대기 중인 작업에 필요한 용량에 맞춰 컨테이너 인스턴스를 확장하므로, 작업 확장과 인스턴스 확장이 함께 동작합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Runs one task per instance; does not add instances.",
          "ko": "인스턴스마다 작업 하나를 실행할 뿐 인스턴스를 늘리지 않습니다."
        },
        "C": {
          "en": "More tasks would also be pending.",
          "ko": "더 많은 작업이 대기하게 됩니다."
        },
        "D": {
          "en": "Leads to resource contention and instability.",
          "ko": "리소스 경합과 불안정을 부릅니다."
        }
      }
    },
    {
      "id": "real9-61",
      "number": 61,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Custom Key Store",
        "AWS CloudHSM"
      ],
      "question": {
        "en": "Regulations require that encryption keys reside in single-tenant HSMs that the company controls, but the company wants AWS services such as S3 and EBS to keep using KMS integration.\nWhich solution meets these requirements?",
        "ko": "규정상 암호화 키는 회사가 통제하는 단일 테넌트 HSM에 있어야 하지만, 회사는 S3와 EBS 같은 AWS 서비스가 KMS 통합을 계속 쓰기를 원합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A KMS custom key store backed by an AWS CloudHSM cluster",
          "ko": "AWS CloudHSM 클러스터가 뒷받침하는 KMS 사용자 지정 키 저장소"
        },
        {
          "k": "B",
          "en": "Standard KMS customer managed keys",
          "ko": "표준 KMS 고객 관리형 키"
        },
        {
          "k": "C",
          "en": "SSE-S3",
          "ko": "SSE-S3"
        },
        {
          "k": "D",
          "en": "Client-side encryption with keys on laptops",
          "ko": "노트북에 둔 키로 클라이언트 측 암호화"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **CloudHSM key store** lets you create KMS keys whose material lives in your **dedicated CloudHSM cluster**, while services continue to use the normal KMS APIs.",
        "ko": "**CloudHSM 키 저장소**를 쓰면 키 구성 요소가 **전용 CloudHSM 클러스터**에 있는 KMS 키를 만들 수 있고, 서비스는 평소 KMS API를 그대로 씁니다."
      },
      "why_wrong": {
        "B": {
          "en": "Keys live in multi-tenant KMS HSMs.",
          "ko": "키가 멀티 테넌트 KMS HSM에 있습니다."
        },
        "C": {
          "en": "Keys are managed by S3.",
          "ko": "키를 S3가 관리합니다."
        },
        "D": {
          "en": "No AWS service integration and poor key protection.",
          "ko": "AWS 서비스 통합이 없고 키 보호도 약합니다."
        }
      }
    },
    {
      "id": "real9-62",
      "number": 62,
      "domain": "performance",
      "tags": [
        "Amazon DynamoDB",
        "Sparse Index",
        "Efficient Queries"
      ],
      "question": {
        "en": "A 500 million-item orders table needs a fast way to find the few thousand orders currently flagged for manual review. Scanning the table is too slow and expensive.\nWhich design is MOST efficient?",
        "ko": "항목이 5억 개인 주문 테이블에서 현재 수동 검토로 표시된 수천 건의 주문을 빠르게 찾아야 합니다. 테이블 스캔은 너무 느리고 비쌉니다.\n가장 효율적인 설계는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Export the table to S3 hourly",
          "ko": "매시간 테이블을 S3로 내보낸다"
        },
        {
          "k": "B",
          "en": "Use strongly consistent scans",
          "ko": "강력한 일관성 스캔을 쓴다"
        },
        {
          "k": "C",
          "en": "Scan with a filter expression every minute",
          "ko": "매분 필터 표현식으로 스캔한다"
        },
        {
          "k": "D",
          "en": "Add a GSI on a review_flag attribute that is set only on flagged items (a sparse index) and query it",
          "ko": "표시된 항목에만 설정되는 review_flag 속성에 GSI(희소 인덱스)를 만들고 그 인덱스를 쿼리한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A GSI only contains items that have the index key attribute, so a **sparse index** holds just the flagged orders and can be queried cheaply and quickly.",
        "ko": "GSI에는 인덱스 키 속성이 있는 항목만 들어가므로, **희소 인덱스**에는 표시된 주문만 담기고 싸고 빠르게 쿼리할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Data is stale and processing is heavy.",
          "ko": "데이터가 오래되고 처리가 무겁습니다."
        },
        "B": {
          "en": "Even more expensive.",
          "ko": "훨씬 더 비쌉니다."
        },
        "C": {
          "en": "Reads the whole table every time.",
          "ko": "매번 테이블 전체를 읽습니다."
        }
      }
    },
    {
      "id": "real9-63",
      "number": 63,
      "domain": "cost",
      "tags": [
        "Amazon DynamoDB",
        "Provisioned Capacity",
        "Steady Traffic"
      ],
      "question": {
        "en": "A DynamoDB table in on-demand mode serves a steady, highly predictable load of about 5,000 writes and 20,000 reads per second around the clock, with little variation.\nWhich change reduces cost the MOST?",
        "ko": "온디맨드 모드 DynamoDB 테이블이 24시간 내내 초당 약 5,000건 쓰기와 20,000건 읽기의 꾸준하고 예측 가능한 부하를 처리하며, 변동이 거의 없습니다.\n비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable global tables",
          "ko": "글로벌 테이블을 켠다"
        },
        {
          "k": "B",
          "en": "Use the Standard-IA table class",
          "ko": "Standard-IA 테이블 클래스를 쓴다"
        },
        {
          "k": "C",
          "en": "Switch to provisioned capacity with auto scaling (and consider reserved capacity)",
          "ko": "Auto Scaling을 둔 프로비저닝된 용량으로 바꾼다(예약 용량도 고려)"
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
        "en": "For **steady, predictable** traffic, **provisioned capacity** (with auto scaling and optionally reserved capacity) costs much less than paying per request in on-demand mode.",
        "ko": "**꾸준하고 예측 가능한** 트래픽에는 **프로비저닝된 용량**(Auto Scaling과 선택적 예약 용량)이 온디맨드 요청 단위 과금보다 훨씬 쌉니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds replicated write cost.",
          "ko": "복제 쓰기 비용이 늘어납니다."
        },
        "B": {
          "en": "Raises request costs for a throughput-heavy table.",
          "ko": "처리량 위주 테이블의 요청 비용이 오릅니다."
        },
        "D": {
          "en": "Adds node cost; writes are unaffected.",
          "ko": "노드 비용이 늘고 쓰기는 그대로입니다."
        }
      }
    },
    {
      "id": "real9-64",
      "number": 64,
      "domain": "secure",
      "tags": [
        "VPC Peering",
        "Security Group Referencing",
        "Cross-VPC Access"
      ],
      "question": {
        "en": "An application in VPC A must reach a database in VPC B over an existing VPC peering connection in the same Region. Security wants the database to accept connections only from the application's instances, even as they scale and change IPs.\nHow should the database security group be configured?",
        "ko": "VPC A의 애플리케이션이 같은 리전의 기존 VPC 피어링 연결로 VPC B의 DB에 닿아야 합니다. 보안팀은 애플리케이션 인스턴스가 확장되며 IP가 바뀌어도, DB가 그 인스턴스들의 연결만 받기를 원합니다.\nDB 보안 그룹을 어떻게 구성해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Reference the application's security group (from the peered VPC) in the database security group's inbound rule",
          "ko": "DB 보안 그룹 인바운드 규칙에서 (피어링된 VPC의) 애플리케이션 보안 그룹을 참조한다"
        },
        {
          "k": "B",
          "en": "Allow the entire VPC A CIDR",
          "ko": "VPC A CIDR 전체를 허용한다"
        },
        {
          "k": "C",
          "en": "Allow 0.0.0.0/0 on the database port",
          "ko": "DB 포트에 0.0.0.0/0을 허용한다"
        },
        {
          "k": "D",
          "en": "Allow individual instance IPs and update them on every scale event",
          "ko": "인스턴스 IP를 개별 허용하고 확장 때마다 갱신한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Within the same Region, security group rules can **reference security groups in a peered VPC**, so access follows the application instances automatically.",
        "ko": "같은 리전에서는 보안 그룹 규칙이 **피어링된 VPC의 보안 그룹을 참조**할 수 있어, 접근 권한이 애플리케이션 인스턴스를 자동으로 따라갑니다."
      },
      "why_wrong": {
        "B": {
          "en": "Allows every resource in VPC A.",
          "ko": "VPC A의 모든 리소스를 허용합니다."
        },
        "C": {
          "en": "Overly permissive.",
          "ko": "지나치게 넓습니다."
        },
        "D": {
          "en": "Error-prone manual work.",
          "ko": "실수하기 쉬운 수작업입니다."
        }
      }
    },
    {
      "id": "real9-65",
      "number": 65,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Site-to-Site VPN",
        "Redundant Tunnels",
        "BGP"
      ],
      "question": {
        "en": "A branch office connects to a VPC with a single Site-to-Site VPN connection, but only one of its two tunnels is configured on the customer gateway with static routes. When AWS performed tunnel maintenance, connectivity was lost.\nWhich actions improve resilience? (Choose two.)",
        "ko": "지점이 Site-to-Site VPN 연결 하나로 VPC에 연결되지만, 고객 게이트웨이에는 터널 두 개 중 하나만 정적 경로로 구성되어 있습니다. AWS가 터널 유지 관리를 하자 연결이 끊겼습니다.\n복원력을 높이는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Use dynamic routing with BGP so traffic fails over between tunnels automatically",
          "ko": "BGP 동적 라우팅을 써서 터널 간 트래픽이 자동으로 장애 조치되게 한다"
        },
        {
          "k": "B",
          "en": "Switch to AWS Client VPN",
          "ko": "AWS Client VPN으로 바꾼다"
        },
        {
          "k": "C",
          "en": "Reduce the tunnel MTU",
          "ko": "터널 MTU를 줄인다"
        },
        {
          "k": "D",
          "en": "Use a single tunnel with a larger bandwidth",
          "ko": "대역폭이 더 큰 터널 하나를 쓴다"
        },
        {
          "k": "E",
          "en": "Configure both tunnels of the VPN connection on the customer gateway device",
          "ko": "고객 게이트웨이 장치에 VPN 연결의 두 터널을 모두 구성한다"
        }
      ],
      "answer": [
        "A",
        "E"
      ],
      "explanation": {
        "en": "Each VPN connection has **two tunnels** in different AWS endpoints for redundancy. Configuring both and using **BGP** lets traffic shift automatically during maintenance or failure.",
        "ko": "VPN 연결마다 이중화를 위해 서로 다른 AWS 엔드포인트에 **터널 두 개**가 있습니다. 둘 다 구성하고 **BGP**를 쓰면 유지 관리나 장애 때 트래픽이 자동으로 옮겨 갑니다."
      },
      "why_wrong": {
        "B": {
          "en": "For individual users, not site connectivity.",
          "ko": "개인 사용자용이지 지점 연결이 아닙니다."
        },
        "C": {
          "en": "Unrelated to redundancy.",
          "ko": "이중화와 무관합니다."
        },
        "D": {
          "en": "Still a single point of failure.",
          "ko": "여전히 단일 장애 지점입니다."
        }
      }
    }
  ]
});

/* 같은 문제를 실전 시험 세트 목록에도 노출한다 (mock-exams.js 다음에 로드되어야 함). */
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "real9",
  title: "실전 모의고사 20",
  note: "실전 난이도 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
