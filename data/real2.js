/* 실전 모의고사 13
 * 실제 SAA-C03 출제 범위·난이도 분포를 따라 새로 만든 실전형 세트 (오답 통계와 무관하게 전 범위를 고르게 출제).
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 * 2026-12 개편: 덤프처럼 상황·제약을 주고 고르게 하며, 오답도 실제로 쓰이는 그럴듯한 해법(조건 하나를 못 맞춤)으로 구성.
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
      "id": "real2-v2-1",
      "number": 1,
      "domain": "performance",
      "tags": [
        "Amazon DynamoDB",
        "Partition Key Design",
        "Hot Partition"
      ],
      "question": {
        "en": "A company collects temperature readings from 20,000 IoT devices every minute and stores them in an Amazon DynamoDB table that uses provisioned capacity. The partition key is the reading date, and the sort key is the device ID combined with a timestamp. Amazon CloudWatch shows that consumed write capacity is far below the provisioned write capacity, but WriteThrottleEvents occur constantly and get worse during business hours.\nThe company must eliminate the throttling with the smallest increase in cost.\nWhich solution will meet these requirements?",
        "ko": "한 회사가 IoT 디바이스 20,000대의 온도 측정값을 1분마다 수집해 프로비저닝 용량 모드의 Amazon DynamoDB 테이블에 저장합니다. 파티션 키는 측정 날짜이고, 정렬 키는 디바이스 ID와 타임스탬프를 합친 값입니다. Amazon CloudWatch를 보면 소비된 쓰기 용량은 프로비저닝된 쓰기 용량보다 훨씬 낮은데, WriteThrottleEvents가 계속 발생하고 업무 시간에 더 심해집니다.\n회사는 비용 증가를 최소화하면서 스로틀링을 없애야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Switch the table to on-demand capacity mode so that write capacity adjusts automatically to traffic.",
          "ko": "테이블을 온디맨드 용량 모드로 전환해 쓰기 용량이 트래픽에 맞춰 자동으로 조정되게 한다."
        },
        {
          "k": "B",
          "en": "Migrate the data to a new table that uses the device ID as the partition key and the timestamp as the sort key.",
          "ko": "디바이스 ID를 파티션 키로, 타임스탬프를 정렬 키로 쓰는 새 테이블로 데이터를 마이그레이션한다."
        },
        {
          "k": "C",
          "en": "Place a DynamoDB Accelerator (DAX) cluster in front of the table to absorb write requests and reduce table load.",
          "ko": "테이블 앞에 DynamoDB Accelerator(DAX) 클러스터를 두어 쓰기 요청을 흡수하고 테이블 부하를 줄인다."
        },
        {
          "k": "D",
          "en": "Lower the target utilization of write capacity auto scaling so that more WCUs are provisioned in advance.",
          "ko": "쓰기 용량 Auto Scaling의 목표 사용률을 낮춰 WCU가 미리 더 많이 프로비저닝되게 한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Using the date as the partition key sends every write for the day to the same key, so one partition hits its per-partition limit (**hot partition**) while the table as a whole looks under-used. A **high-cardinality** partition key such as the device ID spreads writes across partitions without buying more capacity.",
        "ko": "날짜를 파티션 키로 쓰면 그날의 모든 쓰기가 같은 키로 몰려, 테이블 전체로는 여유가 있어도 한 파티션이 파티션당 한도에 걸립니다(**핫 파티션**). 디바이스 ID처럼 **카디널리티가 높은** 파티션 키를 쓰면 용량을 더 사지 않고도 쓰기가 파티션에 고르게 퍼집니다."
      },
      "why_wrong": {
        "A": {
          "en": "On-demand mode still has per-partition throughput limits, so the hot key keeps throttling, and on-demand costs more for steady traffic.",
          "ko": "온디맨드 모드에도 파티션당 처리량 한도가 있어 핫 키는 계속 스로틀링되며, 꾸준한 트래픽에서는 비용도 더 듭니다."
        },
        "C": {
          "en": "DAX is a read-through/write-through cache; every write still goes to the table, so write throttling is unchanged.",
          "ko": "DAX는 읽기·쓰기 통과 캐시라 모든 쓰기가 여전히 테이블로 가므로 쓰기 스로틀링은 그대로입니다."
        },
        "D": {
          "en": "More table-level WCUs do not raise the limit of a single partition, and the extra capacity increases cost.",
          "ko": "테이블 전체 WCU를 늘려도 단일 파티션의 한도는 오르지 않고 비용만 늘어납니다."
        }
      }
    },
    {
      "id": "real2-v2-2",
      "number": 2,
      "domain": "resilient",
      "tags": [
        "Amazon SQS",
        "Dead-Letter Queue",
        "Poison Message"
      ],
      "question": {
        "en": "An order-processing system uses Amazon EC2 instances in an Auto Scaling group that poll an Amazon SQS standard queue. Occasionally an upstream system sends malformed messages. The workers throw an exception on these messages, and each message becomes visible again after the visibility timeout and is retried indefinitely. This consumes worker capacity and delays valid orders. The operations team needs to inspect the failed messages later.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "주문 처리 시스템은 Auto Scaling 그룹의 Amazon EC2 인스턴스가 Amazon SQS 표준 대기열을 폴링하는 구조입니다. 가끔 상위 시스템이 형식이 잘못된 메시지를 보내면 워커가 예외를 일으키고, 그 메시지는 가시성 제한 시간이 지나면 다시 나타나 무한히 재시도됩니다. 이 때문에 워커 용량이 낭비되고 정상 주문이 지연됩니다. 운영팀은 실패한 메시지를 나중에 직접 확인해야 합니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure a dead-letter queue with a redrive policy that sets maxReceiveCount to 5, and create a CloudWatch alarm on the number of messages in the dead-letter queue.",
          "ko": "maxReceiveCount를 5로 설정한 재드라이브 정책과 배달 못한 편지 대기열(DLQ)을 구성하고, DLQ의 메시지 수에 CloudWatch 경보를 만든다."
        },
        {
          "k": "B",
          "en": "Modify the worker code to delete a message when an exception occurs and to write the original payload to an Amazon S3 bucket for later review.",
          "ko": "예외가 발생하면 워커 코드가 메시지를 삭제하고, 원본 페이로드를 나중에 검토할 수 있도록 Amazon S3 버킷에 쓰게 수정한다."
        },
        {
          "k": "C",
          "en": "Replace the queue with an SQS FIFO queue that uses the order ID as the message group ID so that failed messages do not block other orders.",
          "ko": "주문 ID를 메시지 그룹 ID로 쓰는 SQS FIFO 대기열로 바꿔 실패한 메시지가 다른 주문을 막지 않게 한다."
        },
        {
          "k": "D",
          "en": "Increase the visibility timeout of the queue to 12 hours so that failed messages are retried less frequently.",
          "ko": "대기열의 가시성 제한 시간을 12시간으로 늘려 실패한 메시지가 덜 자주 재시도되게 한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **dead-letter queue** with a **redrive policy** moves a message aside after it has been received maxReceiveCount times. Poison messages stop cycling, healthy messages flow normally, and the team can inspect (and later redrive) the failed messages without writing any code.",
        "ko": "**재드라이브 정책**이 있는 **배달 못한 편지 대기열(DLQ)**은 메시지가 maxReceiveCount번 수신되면 따로 옮깁니다. 문제 메시지가 더 이상 순환하지 않아 정상 메시지는 그대로 처리되고, 팀은 코드 없이 실패한 메시지를 확인(나중에 재처리)할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "It works, but it requires custom code for every failure path, which is more operational overhead than a built-in redrive policy.",
          "ko": "동작은 하지만 실패 경로마다 직접 코드를 짜야 해서 기본 재드라이브 정책보다 운영 오버헤드가 큽니다."
        },
        "C": {
          "en": "FIFO queues still redeliver a failed message, and a stuck message blocks the rest of its message group; it does not isolate poison messages.",
          "ko": "FIFO 대기열도 실패한 메시지를 다시 전달하고, 막힌 메시지는 같은 그룹의 나머지를 막을 뿐 문제 메시지를 격리하지 못합니다."
        },
        "D": {
          "en": "A longer visibility timeout only slows the retries; the poison messages are never removed and valid messages that fail transiently are delayed for hours.",
          "ko": "가시성 제한 시간을 늘리면 재시도가 느려질 뿐 문제 메시지는 남고, 일시적으로 실패한 정상 메시지까지 몇 시간씩 지연됩니다."
        }
      }
    },
    {
      "id": "real2-v2-3",
      "number": 3,
      "domain": "cost",
      "tags": [
        "EC2 Auto Scaling",
        "Mixed Instances Policy",
        "Spot Instances"
      ],
      "question": {
        "en": "A stateless web tier runs in an Auto Scaling group of 4 to 40 m5.large On-Demand Instances, 24 hours a day. Traffic varies significantly during the day. The application tolerates the interruption of individual instances, but the baseline of 4 instances must never be interrupted.\nWhich solution will reduce costs the MOST while meeting these requirements?",
        "ko": "상태 비저장 웹 계층이 Auto Scaling 그룹에서 m5.large 온디맨드 인스턴스 4~40대로 24시간 실행됩니다. 트래픽은 하루 중 크게 변합니다. 애플리케이션은 개별 인스턴스 중단을 견딜 수 있지만, 기본 4대는 절대 중단되면 안 됩니다.\n이 요구 사항을 충족하면서 비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Purchase 40 m5.large Standard Reserved Instances with a 1-year term to cover the peak capacity of the Auto Scaling group.",
          "ko": "Auto Scaling 그룹의 최대 용량을 감당하도록 1년 약정 m5.large 표준 예약 인스턴스 40개를 구매한다."
        },
        {
          "k": "B",
          "en": "Use only Spot Instances across multiple instance types with the capacity-optimized allocation strategy.",
          "ko": "용량 최적화 할당 전략으로 여러 인스턴스 유형의 스팟 인스턴스만 사용한다."
        },
        {
          "k": "C",
          "en": "Use a mixed instances policy with an On-Demand base capacity of 4 and Spot Instances across multiple instance types above the base, and cover the base with a Compute Savings Plan.",
          "ko": "온디맨드 기본 용량 4대, 그 이상은 여러 인스턴스 유형의 스팟 인스턴스로 채우는 혼합 인스턴스 정책을 쓰고, 기본 용량은 Compute Savings Plan으로 커버한다."
        },
        {
          "k": "D",
          "en": "Purchase a Compute Savings Plan that covers the average hourly usage of the whole group, and keep all instances On-Demand.",
          "ko": "그룹 전체의 시간당 평균 사용량을 커버하는 Compute Savings Plan을 구매하고 모든 인스턴스는 온디맨드로 유지한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "The always-on baseline is steady, so it should be **On-Demand base capacity** discounted by a **Savings Plan**. The variable part tolerates interruption, so **Spot Instances** across several instance types give the largest discount there.",
        "ko": "항상 켜져 있는 기본 용량은 꾸준하므로 **온디맨드 기본 용량**에 **Savings Plan** 할인을 적용합니다. 변동 부분은 중단을 견디므로 여러 유형의 **스팟 인스턴스**가 가장 큰 할인을 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Reserving the peak pays for up to 36 instances that sit idle most of the day.",
          "ko": "최대치를 예약하면 하루 대부분 놀고 있는 최대 36대의 비용을 계속 내게 됩니다."
        },
        "B": {
          "en": "Spot Instances can be reclaimed at any time, so the baseline of 4 could be interrupted.",
          "ko": "스팟 인스턴스는 언제든 회수될 수 있어 기본 4대가 중단될 수 있습니다."
        },
        "D": {
          "en": "It discounts part of the usage, but the variable capacity would be far cheaper on Spot, so it does not reduce costs the most.",
          "ko": "사용량 일부는 할인되지만 변동 용량은 스팟이 훨씬 저렴하므로 비용을 가장 많이 줄이지는 못합니다."
        }
      }
    },
    {
      "id": "real2-v2-4",
      "number": 4,
      "domain": "secure",
      "tags": [
        "Amazon ECS",
        "AWS Secrets Manager",
        "Secret Rotation"
      ],
      "question": {
        "en": "A containerized application runs on Amazon ECS with AWS Fargate and calls an external payment API by using an API key. The security team requires that the key must not appear in the container image, the source repository, or the task definition. The key must also be rotated automatically every 30 days.\nWhich solution will meet these requirements?",
        "ko": "AWS Fargate 기반 Amazon ECS에서 실행되는 컨테이너 애플리케이션이 API 키로 외부 결제 API를 호출합니다. 보안팀은 키가 컨테이너 이미지, 소스 저장소, 작업 정의 어디에도 나타나면 안 되고, 30일마다 자동으로 교체되어야 한다고 요구합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the key as a SecureString parameter in AWS Systems Manager Parameter Store, and have the application read the parameter at startup by using the task role.",
          "ko": "키를 AWS Systems Manager Parameter Store의 SecureString 파라미터로 저장하고, 애플리케이션이 시작할 때 작업 역할로 파라미터를 읽게 한다."
        },
        {
          "k": "B",
          "en": "Encrypt the key with AWS KMS, put the ciphertext in an environment variable in the task definition, and decrypt it at startup by using the task role.",
          "ko": "키를 AWS KMS로 암호화해 암호문을 작업 정의의 환경 변수에 넣고, 시작할 때 작업 역할로 복호화한다."
        },
        {
          "k": "C",
          "en": "Store the key in AWS Secrets Manager with automatic rotation, reference its ARN in the secrets section of the container definition, and allow the task execution role to read it.",
          "ko": "키를 자동 교체를 켠 AWS Secrets Manager에 저장하고, 컨테이너 정의의 secrets 항목에서 ARN을 참조하며, 작업 실행 역할이 읽을 수 있게 한다."
        },
        {
          "k": "D",
          "en": "Store the key in an S3 bucket that uses SSE-KMS, restrict the bucket policy to the task role, and download the key when the container starts.",
          "ko": "키를 SSE-KMS를 쓰는 S3 버킷에 저장하고, 버킷 정책을 작업 역할로만 제한해 컨테이너가 시작할 때 키를 내려받는다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Secrets Manager** stores the key outside the image and task definition (only the ARN is referenced) and provides **automatic rotation** through a rotation Lambda function. ECS injects the value at launch through the task execution role.",
        "ko": "**Secrets Manager**는 키를 이미지와 작업 정의 밖에 보관하고(ARN만 참조) 교체용 Lambda 함수로 **자동 교체**를 제공합니다. ECS는 작업 실행 역할로 실행 시점에 값을 주입합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Parameter Store keeps the key out of the task definition, but it has no built-in automatic rotation, so the 30-day rotation requirement is not met.",
          "ko": "Parameter Store는 키를 작업 정의 밖에 두지만 자동 교체 기능이 없어 30일 교체 요구를 충족하지 못합니다."
        },
        "B": {
          "en": "The encrypted key still appears in the task definition, and rotating it requires re-encrypting and re-registering the task definition manually.",
          "ko": "암호화된 키라도 작업 정의에 나타나며, 교체할 때마다 다시 암호화하고 작업 정의를 수동으로 다시 등록해야 합니다."
        },
        "D": {
          "en": "The key is protected, but there is no automatic rotation and the application must implement its own download logic.",
          "ko": "키는 보호되지만 자동 교체가 없고 애플리케이션이 내려받기 로직을 직접 구현해야 합니다."
        }
      }
    },
    {
      "id": "real2-v2-5",
      "number": 5,
      "domain": "secure",
      "tags": [
        "AWS Firewall Manager",
        "AWS WAF",
        "Multi-Account"
      ],
      "question": {
        "en": "A company has 50 AWS accounts in AWS Organizations. Each account has Application Load Balancers and Amazon CloudFront distributions, and new accounts are added every month. The security team must ensure that a standard set of AWS WAF managed rules is applied to all existing and future ALBs and CloudFront distributions in every account. The rules must be managed centrally.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "한 회사는 AWS Organizations에 50개 계정이 있습니다. 계정마다 Application Load Balancer와 Amazon CloudFront 배포가 있고, 매달 새 계정이 추가됩니다. 보안팀은 모든 계정의 기존 및 앞으로 생길 ALB와 CloudFront 배포에 표준 AWS WAF 관리형 규칙 세트가 적용되도록 해야 하며, 규칙은 중앙에서 관리해야 합니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Deploy a web ACL to every account with AWS CloudFormation StackSets, and ask each account team to associate it with their resources.",
          "ko": "AWS CloudFormation StackSets로 모든 계정에 웹 ACL을 배포하고, 각 계정 팀이 자기 리소스에 연결하도록 요청한다."
        },
        {
          "k": "B",
          "en": "Create an AWS Config organization rule that detects ALBs and distributions without a web ACL and notifies the account owners through Amazon SNS.",
          "ko": "웹 ACL이 없는 ALB와 배포를 탐지하는 AWS Config 조직 규칙을 만들고, Amazon SNS로 계정 소유자에게 알린다."
        },
        {
          "k": "C",
          "en": "Attach a service control policy (SCP) that denies the creation of ALBs and CloudFront distributions that are not associated with a web ACL.",
          "ko": "웹 ACL과 연결되지 않은 ALB와 CloudFront 배포의 생성을 거부하는 서비스 제어 정책(SCP)을 연결한다."
        },
        {
          "k": "D",
          "en": "Designate a Firewall Manager administrator account, and create an AWS WAF security policy with automatic remediation that is scoped to the organization.",
          "ko": "Firewall Manager 관리자 계정을 지정하고, 조직 범위로 자동 수정이 켜진 AWS WAF 보안 정책을 만든다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**AWS Firewall Manager** applies a WAF policy centrally across an organization and, with **automatic remediation**, attaches the web ACL to both existing resources and resources created later in new accounts.",
        "ko": "**AWS Firewall Manager**는 조직 전체에 WAF 정책을 중앙에서 적용하며, **자동 수정**을 켜면 기존 리소스뿐 아니라 새 계정에 나중에 생기는 리소스에도 웹 ACL을 연결합니다."
      },
      "why_wrong": {
        "A": {
          "en": "StackSets can deploy the web ACL, but association is manual per resource, so future resources can be missed.",
          "ko": "StackSets로 웹 ACL은 배포되지만 리소스별 연결은 수동이라 새로 생기는 리소스가 빠질 수 있습니다."
        },
        "B": {
          "en": "Config only detects and notifies; someone still has to fix every finding, and the rules are not enforced.",
          "ko": "Config는 탐지와 알림만 하므로 모든 결과를 누군가 고쳐야 하고 규칙이 강제되지 않습니다."
        },
        "C": {
          "en": "SCPs cannot evaluate whether a resource is associated with a web ACL, and they do not apply WAF rules.",
          "ko": "SCP는 리소스가 웹 ACL과 연결됐는지 평가할 수 없고 WAF 규칙을 적용하지도 않습니다."
        }
      }
    },
    {
      "id": "real2-v2-6",
      "number": 6,
      "domain": "resilient",
      "tags": [
        "Amazon S3",
        "S3 Versioning",
        "Lifecycle"
      ],
      "question": {
        "en": "A nightly batch job writes report files to an Amazon S3 bucket. Because of an intermittent bug, the job sometimes overwrites existing files with corrupted output. The company needs to quickly restore the previous good copy of any affected object. The company does not want to operate a separate backup system and wants to keep storage costs low.\nWhich solution will meet these requirements?",
        "ko": "야간 배치 작업이 Amazon S3 버킷에 보고서 파일을 씁니다. 간헐적인 버그 때문에 작업이 가끔 기존 파일을 손상된 출력으로 덮어씁니다. 회사는 영향을 받은 객체의 이전 정상 사본을 빠르게 복원해야 합니다. 별도 백업 시스템은 운영하고 싶지 않고 스토리지 비용도 낮게 유지하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure S3 Cross-Region Replication to a bucket in another Region, and copy objects back from the replica when corruption occurs.",
          "ko": "다른 리전의 버킷으로 S3 교차 리전 복제를 구성하고, 손상이 생기면 복제본에서 객체를 다시 복사해 온다."
        },
        {
          "k": "B",
          "en": "Enable S3 Versioning on the bucket, and add a lifecycle rule that expires noncurrent versions after 30 days.",
          "ko": "버킷에 S3 버전 관리를 켜고, 이전 버전을 30일 후에 만료하는 수명 주기 규칙을 추가한다."
        },
        {
          "k": "C",
          "en": "Create an AWS Backup plan that takes daily backups of the bucket, and restore affected objects from the latest recovery point.",
          "ko": "버킷을 매일 백업하는 AWS Backup 계획을 만들고, 영향을 받은 객체를 최신 복구 지점에서 복원한다."
        },
        {
          "k": "D",
          "en": "Enable S3 Object Lock in compliance mode with a 1-year default retention period on the bucket.",
          "ko": "버킷에 1년 기본 보존 기간의 S3 Object Lock 규정 준수 모드를 켠다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "With **S3 Versioning**, an overwrite creates a new version and the previous good version stays available, so it can be restored immediately. A **lifecycle rule** that expires noncurrent versions keeps the extra storage cost bounded.",
        "ko": "**S3 버전 관리**를 켜면 덮어쓸 때 새 버전이 생기고 이전 정상 버전이 남아 있어 바로 복원할 수 있습니다. 이전 버전을 만료하는 **수명 주기 규칙**으로 추가 스토리지 비용도 제한합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Replication copies the corrupted overwrite to the replica as well, so the good copy is lost in both buckets.",
          "ko": "복제는 손상된 덮어쓰기도 복제본에 그대로 복사하므로 두 버킷 모두에서 정상 사본을 잃습니다."
        },
        "C": {
          "en": "AWS Backup is a separate backup system, and a daily recovery point can miss changes made since the last backup.",
          "ko": "AWS Backup은 별도 백업 시스템이며, 하루 한 번 복구 지점은 마지막 백업 이후 변경을 놓칠 수 있습니다."
        },
        "D": {
          "en": "Object Lock also keeps versions, but compliance mode prevents deleting any version for a year, which raises storage costs significantly.",
          "ko": "Object Lock도 버전을 남기지만 규정 준수 모드는 1년 동안 어떤 버전도 지울 수 없어 스토리지 비용이 크게 늘어납니다."
        }
      }
    },
    {
      "id": "real2-v2-7",
      "number": 7,
      "domain": "secure",
      "tags": [
        "AWS PrivateLink",
        "VPC Endpoint Service",
        "Network Load Balancer"
      ],
      "question": {
        "en": "A SaaS company runs an API behind a Network Load Balancer in its own VPC. Hundreds of customers want to call the API from their own VPCs without sending traffic over the internet. Many customer VPCs use CIDR ranges that overlap with the SaaS company's VPC. The SaaS company must not gain network access to customer VPCs.\nWhich solution will meet these requirements?",
        "ko": "SaaS 회사는 자사 VPC의 Network Load Balancer 뒤에서 API를 운영합니다. 수백 개 고객이 인터넷을 거치지 않고 각자의 VPC에서 이 API를 호출하려 합니다. 많은 고객 VPC가 SaaS 회사 VPC와 겹치는 CIDR 범위를 씁니다. SaaS 회사는 고객 VPC에 네트워크로 접근할 수 있으면 안 됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a transit gateway, share it with each customer account by using AWS Resource Access Manager, and attach the customer VPCs.",
          "ko": "전송 게이트웨이를 만들어 AWS Resource Access Manager로 각 고객 계정과 공유하고, 고객 VPC를 연결한다."
        },
        {
          "k": "B",
          "en": "Create a VPC peering connection with each customer VPC, and add routes only for the subnets that contain the Network Load Balancer.",
          "ko": "각 고객 VPC와 VPC 피어링 연결을 만들고, Network Load Balancer가 있는 서브넷에 대한 경로만 추가한다."
        },
        {
          "k": "C",
          "en": "Create a VPC endpoint service for the Network Load Balancer, and have customers create interface VPC endpoints to the service.",
          "ko": "Network Load Balancer로 VPC 엔드포인트 서비스를 만들고, 고객이 이 서비스로 가는 인터페이스 VPC 엔드포인트를 만들게 한다."
        },
        {
          "k": "D",
          "en": "Make the Network Load Balancer internet-facing, and allow only the customers' NAT gateway IP addresses in its security group.",
          "ko": "Network Load Balancer를 인터넷 연결형으로 만들고, 보안 그룹에서 고객의 NAT 게이트웨이 IP 주소만 허용한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **endpoint service (AWS PrivateLink)** exposes only the NLB-backed service. Customers reach it through an **interface endpoint** in their own VPC, so overlapping CIDRs do not matter, traffic stays on the AWS network, and the provider cannot initiate connections into customer VPCs.",
        "ko": "**엔드포인트 서비스(AWS PrivateLink)**는 NLB 뒤의 서비스만 노출합니다. 고객은 자기 VPC의 **인터페이스 엔드포인트**로 접근하므로 CIDR이 겹쳐도 문제없고, 트래픽은 AWS 네트워크에 머물며, 제공자는 고객 VPC로 연결을 시작할 수 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Transit gateway routing does not work with overlapping CIDRs and creates two-way network connectivity between the VPCs.",
          "ko": "전송 게이트웨이 라우팅은 CIDR이 겹치면 동작하지 않고, VPC 사이에 양방향 네트워크 연결을 만듭니다."
        },
        "B": {
          "en": "VPC peering cannot be created between VPCs with overlapping CIDR ranges and does not scale to hundreds of customers.",
          "ko": "CIDR 범위가 겹치는 VPC끼리는 피어링을 만들 수 없고, 수백 고객으로 확장되지도 않습니다."
        },
        "D": {
          "en": "Traffic would travel over the internet, which violates the requirement.",
          "ko": "트래픽이 인터넷을 거치므로 요구 사항을 위반합니다."
        }
      }
    },
    {
      "id": "real2-v2-8",
      "number": 8,
      "domain": "performance",
      "tags": [
        "Amazon EC2",
        "Instance Types",
        "Memory Optimized"
      ],
      "question": {
        "en": "A company is moving a self-managed in-memory analytics engine to Amazon EC2. The engine needs 512 GiB of RAM and a moderate number of vCPUs. Its performance depends on memory capacity and memory bandwidth, and it does not use local disks.\nWhich instance type will meet these requirements MOST cost-effectively?",
        "ko": "회사는 자체 관리형 인메모리 분석 엔진을 Amazon EC2로 옮깁니다. 엔진은 512GiB RAM과 적당한 수의 vCPU가 필요합니다. 성능은 메모리 용량과 메모리 대역폭에 좌우되며 로컬 디스크는 쓰지 않습니다.\n이 요구 사항을 가장 비용 효율적으로 충족하는 인스턴스 유형은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "c6i.32xlarge (128 vCPUs, 256 GiB of memory)",
          "ko": "c6i.32xlarge (vCPU 128개, 메모리 256GiB)"
        },
        {
          "k": "B",
          "en": "r6i.16xlarge (64 vCPUs, 512 GiB of memory)",
          "ko": "r6i.16xlarge (vCPU 64개, 메모리 512GiB)"
        },
        {
          "k": "C",
          "en": "i4i.16xlarge (64 vCPUs, 512 GiB of memory, 15 TB of NVMe SSD)",
          "ko": "i4i.16xlarge (vCPU 64개, 메모리 512GiB, NVMe SSD 15TB)"
        },
        {
          "k": "D",
          "en": "x2idn.32xlarge (128 vCPUs, 2,048 GiB of memory)",
          "ko": "x2idn.32xlarge (vCPU 128개, 메모리 2,048GiB)"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Memory-optimized R instances** provide the required 512 GiB with a moderate vCPU count and high memory bandwidth, without paying for resources the workload does not use.",
        "ko": "**메모리 최적화 R 인스턴스**는 필요한 512GiB를 적당한 vCPU 수와 높은 메모리 대역폭으로 제공하며, 워크로드가 쓰지 않는 자원에 비용을 내지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Compute-optimized instances have only half the required memory even at the largest size.",
          "ko": "컴퓨팅 최적화 인스턴스는 가장 큰 크기도 필요한 메모리의 절반뿐입니다."
        },
        "C": {
          "en": "It has the same memory, but the price includes 15 TB of local NVMe storage that the engine does not use.",
          "ko": "메모리는 같지만 엔진이 쓰지 않는 15TB 로컬 NVMe 스토리지 비용이 가격에 포함됩니다."
        },
        "D": {
          "en": "It provides four times the required memory, so the company pays for capacity it does not need.",
          "ko": "필요한 메모리의 4배라 쓰지 않는 용량에 비용을 냅니다."
        }
      }
    },
    {
      "id": "real2-v2-9",
      "number": 9,
      "domain": "cost",
      "tags": [
        "Amazon S3",
        "S3 One Zone-IA",
        "Reproducible Data"
      ],
      "question": {
        "en": "A media company stores original images in S3 Standard and generates preview images from them. The previews average 2 MB, are accessed a few times each month, and must be returned in milliseconds when requested. If a preview is lost, it can be regenerated from the original image.\nWhich storage class is the MOST cost-effective for the previews?",
        "ko": "미디어 회사는 원본 이미지를 S3 Standard에 저장하고, 원본으로 미리보기 이미지를 만듭니다. 미리보기는 평균 2MB이고 한 달에 몇 번 접근되며, 요청이 오면 밀리초 안에 반환해야 합니다. 미리보기를 잃어버리면 원본에서 다시 만들 수 있습니다.\n미리보기에 가장 비용 효율적인 스토리지 클래스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Standard-Infrequent Access (S3 Standard-IA)",
          "ko": "S3 Standard-Infrequent Access(S3 Standard-IA)"
        },
        {
          "k": "B",
          "en": "S3 Intelligent-Tiering",
          "ko": "S3 Intelligent-Tiering"
        },
        {
          "k": "C",
          "en": "S3 Glacier Instant Retrieval",
          "ko": "S3 Glacier Instant Retrieval"
        },
        {
          "k": "D",
          "en": "S3 One Zone-Infrequent Access (S3 One Zone-IA)",
          "ko": "S3 One Zone-Infrequent Access(S3 One Zone-IA)"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "The data is infrequently accessed, needs millisecond access, and is **reproducible**, so the lower resilience of a single AZ is acceptable. **S3 One Zone-IA** is about 20% cheaper than Standard-IA for this pattern.",
        "ko": "데이터는 자주 접근하지 않고 밀리초 접근이 필요하며 **다시 만들 수 있으므로** 단일 AZ의 낮은 복원력을 감수할 수 있습니다. 이런 패턴에는 **S3 One Zone-IA**가 Standard-IA보다 약 20% 저렴합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Standard-IA stores data across multiple AZs, which costs more and is unnecessary for data that can be regenerated.",
          "ko": "Standard-IA는 여러 AZ에 저장해 비용이 더 들며, 다시 만들 수 있는 데이터에는 필요 없습니다."
        },
        "B": {
          "en": "Intelligent-Tiering adds a per-object monitoring fee and its infrequent tier still costs more than One Zone-IA for a known access pattern.",
          "ko": "Intelligent-Tiering은 객체별 모니터링 요금이 붙고, 접근 패턴이 정해진 경우 저빈도 계층도 One Zone-IA보다 비쌉니다."
        },
        "C": {
          "en": "Glacier Instant Retrieval is designed for data accessed about once a quarter; retrieving it several times a month incurs high retrieval charges.",
          "ko": "Glacier Instant Retrieval은 분기에 한 번쯤 접근하는 데이터용이라 한 달에 여러 번 꺼내면 검색 요금이 많이 나옵니다."
        }
      }
    },
    {
      "id": "real2-v2-10",
      "number": 10,
      "domain": "resilient",
      "tags": [
        "Amazon CloudFront",
        "Origin Failover",
        "Origin Group"
      ],
      "question": {
        "en": "A company serves static assets through Amazon CloudFront from an S3 bucket in us-east-1. A replica bucket in us-west-2 is kept up to date by S3 Cross-Region Replication. When the primary bucket returns 5xx errors or times out, requests must automatically be served from the replica bucket. The company does not want to change DNS records during a failure.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "회사는 us-east-1의 S3 버킷에서 Amazon CloudFront로 정적 자산을 제공합니다. us-west-2에는 S3 교차 리전 복제로 최신 상태를 유지하는 복제 버킷이 있습니다. 기본 버킷이 5xx 오류를 반환하거나 시간 초과되면 요청이 자동으로 복제 버킷에서 제공되어야 합니다. 회사는 장애 중에 DNS 레코드를 바꾸고 싶지 않습니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a CloudFront origin group with the primary bucket and the replica bucket, and configure failover on 5xx status codes.",
          "ko": "기본 버킷과 복제 버킷으로 CloudFront 원본 그룹을 만들고, 5xx 상태 코드에서 장애 조치하도록 구성한다."
        },
        {
          "k": "B",
          "en": "Create a second CloudFront distribution for the replica bucket, and use Amazon Route 53 failover records with health checks for the two distributions.",
          "ko": "복제 버킷용 두 번째 CloudFront 배포를 만들고, 두 배포에 상태 확인이 있는 Amazon Route 53 장애 조치 레코드를 쓴다."
        },
        {
          "k": "C",
          "en": "Write a Lambda@Edge origin-response function that fetches the object from the replica bucket when the primary bucket returns an error.",
          "ko": "기본 버킷이 오류를 반환하면 복제 버킷에서 객체를 가져오는 Lambda@Edge 원본 응답 함수를 작성한다."
        },
        {
          "k": "D",
          "en": "Increase the default TTL of the distribution to 7 days so that cached objects continue to be served while the primary bucket is unavailable.",
          "ko": "배포의 기본 TTL을 7일로 늘려 기본 버킷을 쓸 수 없는 동안 캐시된 객체가 계속 제공되게 한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A CloudFront **origin group** retries a request against the secondary origin when the primary returns configured status codes or times out. It is built in, needs no code, and does not involve DNS.",
        "ko": "CloudFront **원본 그룹**은 기본 원본이 지정한 상태 코드를 반환하거나 시간 초과되면 보조 원본으로 요청을 다시 보냅니다. 기본 기능이라 코드가 필요 없고 DNS도 건드리지 않습니다."
      },
      "why_wrong": {
        "B": {
          "en": "It relies on DNS failover, which the company wants to avoid, and doubles the number of distributions to manage.",
          "ko": "회사가 피하려는 DNS 장애 조치에 의존하고, 관리할 배포가 두 배가 됩니다."
        },
        "C": {
          "en": "Custom edge code can work, but it adds code to build and maintain when origin groups provide the same behavior natively.",
          "ko": "직접 만든 엣지 코드로도 되지만, 원본 그룹이 같은 동작을 기본 제공하는데 코드를 만들고 유지해야 합니다."
        },
        "D": {
          "en": "Only objects already in the cache are served; uncached objects still fail during the outage.",
          "ko": "이미 캐시된 객체만 제공되고, 캐시에 없는 객체는 장애 중에 여전히 실패합니다."
        }
      }
    },
    {
      "id": "real2-v2-11",
      "number": 11,
      "domain": "performance",
      "tags": [
        "Amazon Aurora",
        "Aurora Replicas",
        "Reader Endpoint"
      ],
      "question": {
        "en": "An application uses an Amazon Aurora PostgreSQL DB cluster with a single writer instance. The read-to-write ratio is 20:1, and the writer's CPU utilization regularly reaches 95% because of read queries. The application can send read queries to a separate connection string. Read traffic is expected to keep growing.\nWhich solution will meet these requirements MOST effectively?",
        "ko": "애플리케이션이 라이터 인스턴스 하나뿐인 Amazon Aurora PostgreSQL DB 클러스터를 씁니다. 읽기:쓰기 비율은 20:1이고, 읽기 쿼리 때문에 라이터의 CPU 사용률이 자주 95%에 이릅니다. 애플리케이션은 읽기 쿼리를 별도 연결 문자열로 보낼 수 있습니다. 읽기 트래픽은 계속 늘어날 것으로 예상됩니다.\n가장 효과적인 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Modify the writer instance to a larger instance class with twice as many vCPUs.",
          "ko": "라이터 인스턴스를 vCPU가 두 배인 더 큰 인스턴스 클래스로 변경한다."
        },
        {
          "k": "B",
          "en": "Place Amazon RDS Proxy in front of the writer endpoint to pool and reuse database connections.",
          "ko": "라이터 엔드포인트 앞에 Amazon RDS Proxy를 두어 데이터베이스 연결을 풀링하고 재사용한다."
        },
        {
          "k": "C",
          "en": "Add Aurora Replicas with Aurora Auto Scaling, and send read queries to the cluster's reader endpoint.",
          "ko": "Aurora Auto Scaling과 함께 Aurora 복제본을 추가하고, 읽기 쿼리를 클러스터의 리더 엔드포인트로 보낸다."
        },
        {
          "k": "D",
          "en": "Add an Amazon ElastiCache for Redis cluster and change the application to cache every query result.",
          "ko": "Amazon ElastiCache for Redis 클러스터를 추가하고 애플리케이션이 모든 쿼리 결과를 캐시하도록 변경한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Aurora Replicas** share the cluster storage and serve reads; the **reader endpoint** load-balances across them, and **Aurora Auto Scaling** adds replicas as read traffic grows. The writer is left to handle writes.",
        "ko": "**Aurora 복제본**은 클러스터 스토리지를 공유하며 읽기를 처리하고, **리더 엔드포인트**가 복제본 사이에 부하를 나누며, **Aurora Auto Scaling**이 읽기 트래픽 증가에 맞춰 복제본을 추가합니다. 라이터는 쓰기만 처리합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Scaling up buys time but keeps all reads on one instance and does not scale with continued read growth.",
          "ko": "스케일 업은 시간을 벌 뿐 모든 읽기가 한 인스턴스에 남아 계속되는 읽기 증가에 대응하지 못합니다."
        },
        "B": {
          "en": "Connection pooling reduces connection overhead but does not move the read queries off the writer.",
          "ko": "연결 풀링은 연결 오버헤드를 줄일 뿐 읽기 쿼리를 라이터에서 덜어 내지 못합니다."
        },
        "D": {
          "en": "Caching every result requires significant application changes and cache invalidation logic, and is not needed when the app can already split reads.",
          "ko": "모든 결과를 캐시하려면 애플리케이션을 크게 바꾸고 무효화 로직을 만들어야 하며, 이미 읽기를 분리할 수 있다면 필요 없습니다."
        }
      }
    },
    {
      "id": "real2-v2-12",
      "number": 12,
      "domain": "secure",
      "tags": [
        "AWS Security Hub",
        "Security Posture",
        "Multi-Account"
      ],
      "question": {
        "en": "A company uses Amazon GuardDuty, Amazon Inspector, and Amazon Macie in 20 accounts in AWS Organizations. The security team wants a single view of findings from all these services across all accounts. The team also wants continuous checks against AWS security best practices, and new accounts must be enrolled automatically.\nWhich solution will meet these requirements?",
        "ko": "회사는 AWS Organizations의 20개 계정에서 Amazon GuardDuty, Amazon Inspector, Amazon Macie를 씁니다. 보안팀은 모든 계정에 걸친 이 서비스들의 탐지 결과를 한곳에서 보고 싶어 합니다. 또한 AWS 보안 모범 사례에 대한 지속적인 점검이 필요하고, 새 계정은 자동으로 등록되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable AWS Security Hub with a delegated administrator account, turn on auto-enable for new accounts, and enable the AWS Foundational Security Best Practices standard.",
          "ko": "위임된 관리자 계정으로 AWS Security Hub를 활성화하고, 새 계정 자동 활성화와 AWS 기본 보안 모범 사례 표준을 켠다."
        },
        {
          "k": "B",
          "en": "Enable Amazon Detective in a delegated administrator account, and invite all member accounts to the behavior graph.",
          "ko": "위임된 관리자 계정에서 Amazon Detective를 활성화하고, 모든 멤버 계정을 동작 그래프에 초대한다."
        },
        {
          "k": "C",
          "en": "Create Amazon EventBridge rules in each account that forward findings to a central account, and index them in Amazon OpenSearch Service for a dashboard.",
          "ko": "각 계정에 탐지 결과를 중앙 계정으로 전달하는 Amazon EventBridge 규칙을 만들고, Amazon OpenSearch Service에 인덱싱해 대시보드를 만든다."
        },
        {
          "k": "D",
          "en": "Create an AWS Config aggregator in a central account, and deploy security conformance packs to all accounts.",
          "ko": "중앙 계정에 AWS Config 애그리게이터를 만들고, 모든 계정에 보안 적합성 팩을 배포한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**AWS Security Hub** aggregates findings from GuardDuty, Inspector, Macie, and other services across an organization, runs **security standards** checks continuously, and can **auto-enable** new member accounts.",
        "ko": "**AWS Security Hub**는 조직 전체의 GuardDuty, Inspector, Macie 등의 탐지 결과를 모으고, **보안 표준** 점검을 지속적으로 실행하며, 새 멤버 계정을 **자동 활성화**할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Detective helps investigate the root cause of findings but does not run best-practice checks or provide a consolidated findings view.",
          "ko": "Detective는 탐지 결과의 원인 조사를 돕지만 모범 사례 점검이나 통합 결과 화면을 제공하지 않습니다."
        },
        "C": {
          "en": "It centralizes findings with custom work, but provides no best-practice checks and must be set up in every new account.",
          "ko": "직접 구축으로 결과는 모을 수 있지만 모범 사례 점검이 없고, 새 계정마다 설정해야 합니다."
        },
        "D": {
          "en": "Config aggregates configuration compliance, not GuardDuty, Inspector, or Macie findings.",
          "ko": "Config는 구성 규정 준수만 모을 뿐 GuardDuty, Inspector, Macie 탐지 결과를 모으지 않습니다."
        }
      }
    },
    {
      "id": "real2-v2-13",
      "number": 13,
      "domain": "performance",
      "tags": [
        "Amazon ElastiCache for Redis",
        "Leaderboard",
        "Sorted Sets"
      ],
      "question": {
        "en": "A mobile game has millions of players. The game needs a real-time leaderboard that returns the top 100 players and any individual player's current rank within milliseconds. Scores are updated thousands of times per second.\nWhich solution will meet these requirements?",
        "ko": "모바일 게임의 플레이어는 수백만 명입니다. 게임에는 상위 100명과 특정 플레이어의 현재 순위를 밀리초 안에 반환하는 실시간 리더보드가 필요합니다. 점수는 초당 수천 번 갱신됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store scores in an Amazon DynamoDB table with a global secondary index that uses a constant partition key and the score as the sort key.",
          "ko": "고정된 파티션 키와 점수를 정렬 키로 쓰는 글로벌 보조 인덱스가 있는 Amazon DynamoDB 테이블에 점수를 저장한다."
        },
        {
          "k": "B",
          "en": "Store scores in Amazon Aurora MySQL with an index on the score column, and query with ORDER BY and LIMIT.",
          "ko": "점수 열에 인덱스가 있는 Amazon Aurora MySQL에 점수를 저장하고, ORDER BY와 LIMIT으로 조회한다."
        },
        {
          "k": "C",
          "en": "Store scores in Amazon DynamoDB and place DynamoDB Accelerator (DAX) in front of the table to cache leaderboard queries.",
          "ko": "Amazon DynamoDB에 점수를 저장하고, 테이블 앞에 DynamoDB Accelerator(DAX)를 두어 리더보드 쿼리를 캐시한다."
        },
        {
          "k": "D",
          "en": "Store scores in an Amazon ElastiCache for Redis sorted set, and use the ZREVRANGE and ZREVRANK commands.",
          "ko": "Amazon ElastiCache for Redis의 정렬된 집합(sorted set)에 점수를 저장하고, ZREVRANGE와 ZREVRANK 명령을 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Redis **sorted sets** keep members ordered by score in memory, so top-N (ZREVRANGE) and an individual rank (ZREVRANK) are returned in logarithmic time, even with thousands of updates per second.",
        "ko": "Redis **정렬된 집합**은 멤버를 점수 순으로 메모리에 유지하므로, 초당 수천 번 갱신되어도 상위 N명(ZREVRANGE)과 개별 순위(ZREVRANK)를 로그 시간에 반환합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A constant partition key funnels thousands of writes per second into one hot partition, and finding one player's rank requires counting items.",
          "ko": "고정 파티션 키는 초당 수천 건의 쓰기를 한 핫 파티션에 몰리게 하고, 특정 플레이어 순위를 구하려면 항목 수를 세야 합니다."
        },
        "B": {
          "en": "Top 100 is fast, but computing a single player's rank requires counting millions of rows, which is not millisecond latency under heavy writes.",
          "ko": "상위 100명은 빠르지만 특정 플레이어 순위는 수백만 행을 세야 해서 쓰기가 많을 때 밀리초 지연이 안 됩니다."
        },
        "C": {
          "en": "DAX caches items and query results but does not compute rankings, and results become stale as scores change constantly.",
          "ko": "DAX는 항목과 쿼리 결과를 캐시할 뿐 순위를 계산하지 않고, 점수가 계속 바뀌어 결과가 금방 낡습니다."
        }
      }
    },
    {
      "id": "real2-v2-14",
      "number": 14,
      "domain": "cost",
      "tags": [
        "Amazon Athena",
        "Ad Hoc Queries",
        "Serverless Analytics"
      ],
      "question": {
        "en": "A small finance team runs a few ad hoc SQL queries each week against 2 TB of CSV files in Amazon S3. Today the data is loaded into a provisioned Amazon Redshift cluster that is used only for these queries and is idle the rest of the time. Query response times of a few minutes are acceptable.\nWhich solution will meet these requirements MOST cost-effectively?",
        "ko": "작은 재무팀이 Amazon S3의 CSV 파일 2TB에 매주 몇 개의 임시 SQL 쿼리를 실행합니다. 지금은 이 쿼리만을 위해 데이터를 프로비저닝된 Amazon Redshift 클러스터에 적재하며, 클러스터는 나머지 시간에 유휴 상태입니다. 쿼리 응답이 몇 분 걸려도 괜찮습니다.\n가장 비용 효율적인 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Query the files in place with Amazon Athena by using an AWS Glue Data Catalog table, and delete the Redshift cluster.",
          "ko": "AWS Glue 데이터 카탈로그 테이블로 Amazon Athena에서 파일을 그대로 쿼리하고, Redshift 클러스터를 삭제한다."
        },
        {
          "k": "B",
          "en": "Keep the Redshift cluster and query the files with Amazon Redshift Spectrum instead of loading them.",
          "ko": "Redshift 클러스터를 유지하고, 데이터를 적재하는 대신 Amazon Redshift Spectrum으로 파일을 쿼리한다."
        },
        {
          "k": "C",
          "en": "Pause the Redshift cluster when it is not in use, and resume it with a scheduled action before the weekly queries.",
          "ko": "Redshift 클러스터를 쓰지 않을 때 일시 중지하고, 주간 쿼리 전에 예약 작업으로 재개한다."
        },
        {
          "k": "D",
          "en": "Load the data into an Amazon RDS for PostgreSQL DB instance with 2 TB of General Purpose SSD storage.",
          "ko": "범용 SSD 2TB 스토리지의 Amazon RDS for PostgreSQL DB 인스턴스에 데이터를 적재한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Amazon Athena** is serverless and charges only per terabyte scanned, so a few queries a week cost very little and nothing is paid while idle.",
        "ko": "**Amazon Athena**는 서버리스이고 스캔한 데이터양만큼만 과금되므로, 일주일에 몇 번의 쿼리는 비용이 매우 적고 유휴 시간에는 비용이 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Spectrum avoids loading, but the provisioned cluster still runs and is billed every hour.",
          "ko": "Spectrum으로 적재는 피하지만 프로비저닝된 클러스터는 계속 실행되며 매시간 과금됩니다."
        },
        "C": {
          "en": "Pausing lowers compute cost, but storage is still billed and scheduling adds operational work, so it costs more than Athena.",
          "ko": "일시 중지로 컴퓨팅 비용은 줄지만 스토리지는 계속 과금되고 예약 관리가 필요해 Athena보다 비쌉니다."
        },
        "D": {
          "en": "An always-on DB instance and 2 TB of provisioned storage cost more than querying in place, and loading adds work.",
          "ko": "상시 실행 DB 인스턴스와 2TB 프로비저닝 스토리지는 그대로 쿼리하는 것보다 비싸고, 적재 작업도 생깁니다."
        }
      }
    },
    {
      "id": "real2-v2-15",
      "number": 15,
      "domain": "secure",
      "tags": [
        "IAM Role",
        "Instance Profile",
        "Temporary Credentials"
      ],
      "question": {
        "en": "An application on Amazon EC2 writes to Amazon S3 by using the access key of an IAM user. The key is stored in a configuration file on the instance. A security review flagged the long-term credentials as a risk. The company wants to remove the long-term credentials without changing how the application calls AWS through the AWS SDK.\nWhich solution will meet these requirements?",
        "ko": "Amazon EC2의 애플리케이션이 IAM 사용자의 액세스 키로 Amazon S3에 씁니다. 키는 인스턴스의 구성 파일에 저장되어 있습니다. 보안 검토에서 장기 자격 증명이 위험 요소로 지적되었습니다. 회사는 애플리케이션이 AWS SDK로 AWS를 호출하는 방식은 바꾸지 않고 장기 자격 증명을 없애려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the access key in AWS Secrets Manager with automatic rotation, and have the application retrieve it at startup.",
          "ko": "액세스 키를 자동 교체를 켠 AWS Secrets Manager에 저장하고, 애플리케이션이 시작할 때 가져오게 한다."
        },
        {
          "k": "B",
          "en": "Create an IAM role with the required S3 permissions, attach it to the instance through an instance profile, and remove the configuration file.",
          "ko": "필요한 S3 권한을 가진 IAM 역할을 만들어 인스턴스 프로파일로 인스턴스에 연결하고, 구성 파일을 삭제한다."
        },
        {
          "k": "C",
          "en": "Store the access key as a SecureString parameter in Parameter Store, and read it with the AWS SDK when the application starts.",
          "ko": "액세스 키를 Parameter Store의 SecureString 파라미터로 저장하고, 애플리케이션이 시작할 때 AWS SDK로 읽는다."
        },
        {
          "k": "D",
          "en": "Create an AWS Config rule that flags access keys older than 90 days, and rotate the IAM user's key whenever the rule is noncompliant.",
          "ko": "90일이 넘은 액세스 키를 표시하는 AWS Config 규칙을 만들고, 규칙이 비준수일 때마다 IAM 사용자 키를 교체한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "An **IAM role** attached through an **instance profile** provides **temporary credentials** that rotate automatically. The SDK's default credential chain picks them up from instance metadata, so no code change is needed.",
        "ko": "**인스턴스 프로파일**로 연결한 **IAM 역할**은 자동으로 교체되는 **임시 자격 증명**을 제공합니다. SDK의 기본 자격 증명 체인이 인스턴스 메타데이터에서 이를 가져오므로 코드 변경이 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "The key is still a long-term IAM user credential, and the application must be changed to fetch it.",
          "ko": "키는 여전히 IAM 사용자의 장기 자격 증명이고, 애플리케이션이 이를 가져오도록 바꿔야 합니다."
        },
        "C": {
          "en": "The credential remains a long-term access key; only its storage location changes.",
          "ko": "자격 증명은 여전히 장기 액세스 키이며 저장 위치만 바뀝니다."
        },
        "D": {
          "en": "Rotating the key reduces exposure, but long-term credentials still exist on the instance.",
          "ko": "키를 교체하면 노출 위험은 줄지만 장기 자격 증명은 여전히 인스턴스에 있습니다."
        }
      }
    },
    {
      "id": "real2-v2-16",
      "number": 16,
      "domain": "resilient",
      "tags": [
        "Amazon DynamoDB",
        "Point-in-Time Recovery",
        "Data Protection"
      ],
      "question": {
        "en": "A bug in a new release wrote incorrect values to thousands of items in an Amazon DynamoDB table before it was detected. For future incidents, the company wants to be able to restore the table to its state at any second within the previous 35 days. The solution must require minimal ongoing management.\nWhich solution will meet these requirements?",
        "ko": "새 릴리스의 버그가 발견되기 전에 Amazon DynamoDB 테이블의 항목 수천 개에 잘못된 값을 썼습니다. 회사는 앞으로 이런 사고가 생기면 최근 35일 안의 어느 초 단위 시점으로든 테이블을 복원할 수 있기를 원합니다. 지속적인 관리는 최소화해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an AWS Backup plan that takes on-demand backups of the table every day and retains them for 35 days.",
          "ko": "테이블을 매일 온디맨드 백업하고 35일간 보관하는 AWS Backup 계획을 만든다."
        },
        {
          "k": "B",
          "en": "Enable DynamoDB Streams, and use an AWS Lambda function to write every change to Amazon S3 so that changes can be replayed.",
          "ko": "DynamoDB Streams를 켜고, AWS Lambda 함수로 모든 변경을 Amazon S3에 기록해 다시 적용할 수 있게 한다."
        },
        {
          "k": "C",
          "en": "Convert the table to a global table with a replica in another Region, and fail over to the replica when data is corrupted.",
          "ko": "테이블을 다른 리전에 복제본이 있는 글로벌 테이블로 바꾸고, 데이터가 손상되면 복제본으로 장애 조치한다."
        },
        {
          "k": "D",
          "en": "Enable point-in-time recovery (PITR) on the table.",
          "ko": "테이블에서 특정 시점 복구(PITR)를 켠다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Point-in-time recovery** continuously backs up the table and restores it to any second in the last 35 days into a new table, with no backups to schedule or manage.",
        "ko": "**특정 시점 복구(PITR)**는 테이블을 연속으로 백업하고 최근 35일 안의 어느 초로든 새 테이블에 복원하며, 백업 일정을 관리할 필요가 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Daily backups can only restore to the time of each backup, not to any second.",
          "ko": "매일 백업은 각 백업 시점으로만 복원할 수 있고 아무 초로나 복원할 수는 없습니다."
        },
        "B": {
          "en": "It can reconstruct changes, but it requires custom code to capture and replay them, which is not minimal management.",
          "ko": "변경을 재구성할 수는 있지만 기록과 재적용 코드를 직접 만들어야 해 관리가 최소가 아닙니다."
        },
        "C": {
          "en": "Global tables replicate the bad writes to the replica within seconds, so the replica is corrupted too.",
          "ko": "글로벌 테이블은 잘못된 쓰기를 몇 초 안에 복제본에도 복제하므로 복제본도 손상됩니다."
        }
      }
    },
    {
      "id": "real2-v2-17",
      "number": 17,
      "domain": "cost",
      "tags": [
        "Amazon DynamoDB",
        "Provisioned Capacity",
        "Reserved Capacity"
      ],
      "question": {
        "en": "An Amazon DynamoDB table uses on-demand capacity mode. The table serves a steady, predictable workload of about 5,000 reads and 1,000 writes per second, 24 hours a day, and the workload is expected to stay the same for at least 1 year. The monthly DynamoDB bill has become one of the company's largest costs.\nWhich solution will reduce costs the MOST?",
        "ko": "온디맨드 용량 모드를 쓰는 Amazon DynamoDB 테이블이 24시간 내내 초당 약 5,000건 읽기와 1,000건 쓰기의 꾸준하고 예측 가능한 워크로드를 처리합니다. 워크로드는 최소 1년간 그대로일 것으로 예상됩니다. 월 DynamoDB 요금이 회사의 가장 큰 비용 중 하나가 되었습니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Keep on-demand capacity mode and purchase a 1-year Compute Savings Plan that covers the current DynamoDB spend.",
          "ko": "온디맨드 용량 모드를 유지하고 현재 DynamoDB 지출을 커버하는 1년 Compute Savings Plan을 구매한다."
        },
        {
          "k": "B",
          "en": "Change the table class to DynamoDB Standard-Infrequent Access to lower the price of each request.",
          "ko": "요청당 가격을 낮추기 위해 테이블 클래스를 DynamoDB Standard-Infrequent Access로 바꾼다."
        },
        {
          "k": "C",
          "en": "Add a DynamoDB Accelerator (DAX) cluster in front of the table so that most reads are served from the cache.",
          "ko": "대부분의 읽기가 캐시에서 처리되도록 테이블 앞에 DynamoDB Accelerator(DAX) 클러스터를 추가한다."
        },
        {
          "k": "D",
          "en": "Switch to provisioned capacity with auto scaling, and purchase reserved capacity for the baseline.",
          "ko": "Auto Scaling이 있는 프로비저닝 용량으로 전환하고, 기본 용량에 대해 예약 용량을 구매한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "For steady, predictable traffic, **provisioned capacity** is much cheaper per request than on-demand, and **reserved capacity** adds a further discount for a 1- or 3-year commitment.",
        "ko": "꾸준하고 예측 가능한 트래픽에는 **프로비저닝 용량**이 온디맨드보다 요청당 훨씬 저렴하고, **예약 용량**은 1년 또는 3년 약정으로 추가 할인을 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Compute Savings Plans apply to EC2, Fargate, and Lambda, not to DynamoDB throughput.",
          "ko": "Compute Savings Plans는 EC2, Fargate, Lambda에 적용되고 DynamoDB 처리량에는 적용되지 않습니다."
        },
        "B": {
          "en": "Standard-IA lowers storage cost but makes reads and writes more expensive, which raises the bill for a throughput-heavy table.",
          "ko": "Standard-IA는 스토리지 비용을 낮추는 대신 읽기·쓰기를 더 비싸게 만들어 처리량이 큰 테이블에서는 요금이 오릅니다."
        },
        "C": {
          "en": "DAX only offsets reads, writes are unchanged, and the cluster itself adds an hourly cost; the on-demand pricing problem remains.",
          "ko": "DAX는 읽기만 덜어 주고 쓰기는 그대로이며, 클러스터 자체 시간당 비용이 추가되고 온디맨드 요금 문제는 남습니다."
        }
      }
    },
    {
      "id": "real2-v2-18",
      "number": 18,
      "domain": "secure",
      "tags": [
        "VPC Flow Logs",
        "Troubleshooting",
        "Security Groups"
      ],
      "question": {
        "en": "After a security group change, an application on Amazon EC2 can no longer connect to an Amazon RDS database in another subnet. The network team must determine whether the traffic between the application subnet and the database's network interface is being accepted or rejected. The team cannot install any software on the instances.\nWhich solution will meet these requirements?",
        "ko": "보안 그룹을 변경한 뒤 Amazon EC2의 애플리케이션이 다른 서브넷의 Amazon RDS 데이터베이스에 더 이상 연결하지 못합니다. 네트워크팀은 애플리케이션 서브넷과 데이터베이스 네트워크 인터페이스 사이의 트래픽이 허용되는지 거부되는지 확인해야 합니다. 인스턴스에는 어떤 소프트웨어도 설치할 수 없습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Search AWS CloudTrail for the AuthorizeSecurityGroupIngress and RevokeSecurityGroupIngress events that were made during the change.",
          "ko": "AWS CloudTrail에서 변경 중에 발생한 AuthorizeSecurityGroupIngress와 RevokeSecurityGroupIngress 이벤트를 검색한다."
        },
        {
          "k": "B",
          "en": "Enable VPC Flow Logs on the subnets, and look for REJECT records between the two addresses.",
          "ko": "서브넷에 VPC 흐름 로그를 켜고 두 주소 사이의 REJECT 기록을 찾는다."
        },
        {
          "k": "C",
          "en": "Configure VPC Traffic Mirroring from the application instance to a Network Load Balancer that forwards packets to a packet-analysis appliance.",
          "ko": "애플리케이션 인스턴스에서 패킷 분석 어플라이언스로 패킷을 넘기는 Network Load Balancer로 VPC 트래픽 미러링을 구성한다."
        },
        {
          "k": "D",
          "en": "Enable Amazon GuardDuty and review the findings for the application instance and the database.",
          "ko": "Amazon GuardDuty를 켜고 애플리케이션 인스턴스와 데이터베이스에 대한 탐지 결과를 검토한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**VPC Flow Logs** record the source, destination, port, and **ACCEPT/REJECT** action for traffic on network interfaces without any agent, which directly shows whether the connection is blocked.",
        "ko": "**VPC 흐름 로그**는 에이전트 없이 네트워크 인터페이스의 출발지, 목적지, 포트, **ACCEPT/REJECT** 결과를 기록하므로 연결이 막혔는지 바로 보여 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "CloudTrail shows who changed the rules, but not whether traffic is actually accepted or rejected.",
          "ko": "CloudTrail은 누가 규칙을 바꿨는지 보여 줄 뿐 실제 트래픽의 허용·거부 여부는 보여 주지 않습니다."
        },
        "C": {
          "en": "Traffic Mirroring copies packets for deep inspection, but it needs an analysis target to build and operate, and it is excessive for an accept/reject question.",
          "ko": "트래픽 미러링은 심층 분석용으로 패킷을 복사하지만 분석 대상을 구축·운영해야 해서 허용·거부 확인에는 과합니다."
        },
        "D": {
          "en": "GuardDuty detects threats; it does not report whether security group rules allowed specific connections.",
          "ko": "GuardDuty는 위협을 탐지할 뿐 특정 연결이 보안 그룹 규칙으로 허용됐는지 보고하지 않습니다."
        }
      }
    },
    {
      "id": "real2-v2-19",
      "number": 19,
      "domain": "resilient",
      "tags": [
        "Amazon Route 53",
        "Latency Routing",
        "Health Checks"
      ],
      "question": {
        "en": "A company runs the same web application behind Application Load Balancers in us-east-1 and eu-west-1. Users must be routed to the Region that gives them the lowest latency. If one Region becomes unhealthy, all users must automatically be routed to the other Region.\nWhich Amazon Route 53 configuration will meet these requirements?",
        "ko": "회사는 us-east-1과 eu-west-1의 Application Load Balancer 뒤에서 같은 웹 애플리케이션을 운영합니다. 사용자는 지연 시간이 가장 낮은 리전으로 라우팅되어야 합니다. 한 리전이 비정상이 되면 모든 사용자가 자동으로 다른 리전으로 라우팅되어야 합니다.\n어떤 Amazon Route 53 구성이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Latency-based routing records for both ALBs, with Evaluate Target Health enabled.",
          "ko": "두 ALB에 대한 지연 시간 기반 라우팅 레코드를 만들고 대상 상태 평가를 켠다."
        },
        {
          "k": "B",
          "en": "Failover routing records with us-east-1 as primary and eu-west-1 as secondary, with health checks on both.",
          "ko": "us-east-1을 기본, eu-west-1을 보조로 하는 장애 조치 라우팅 레코드와 양쪽 상태 확인을 구성한다."
        },
        {
          "k": "C",
          "en": "Geolocation routing records that send North America to us-east-1 and Europe to eu-west-1, with a default record.",
          "ko": "북미는 us-east-1로, 유럽은 eu-west-1로 보내는 지리적 위치 라우팅 레코드와 기본 레코드를 구성한다."
        },
        {
          "k": "D",
          "en": "Weighted routing records with a 50/50 weight for the two ALBs and health checks on both.",
          "ko": "두 ALB에 50/50 가중치를 준 가중치 기반 라우팅 레코드와 양쪽 상태 확인을 구성한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Latency-based routing** answers with the Region that has the lowest measured latency for the user. With **Evaluate Target Health**, an unhealthy Region is removed from answers, so traffic shifts to the healthy one.",
        "ko": "**지연 시간 기반 라우팅**은 사용자에게 측정 지연이 가장 낮은 리전을 응답합니다. **대상 상태 평가**를 켜면 비정상 리전은 응답에서 빠져 트래픽이 정상 리전으로 이동합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Failover routing is active-passive: everyone goes to us-east-1 while it is healthy, so European users do not get the lowest latency.",
          "ko": "장애 조치 라우팅은 액티브-패시브라 us-east-1이 정상인 동안 모두 그곳으로 가서 유럽 사용자가 최저 지연을 얻지 못합니다."
        },
        "C": {
          "en": "Geolocation routes by where users are, not by measured latency, so users elsewhere get the default record regardless of latency.",
          "ko": "지리적 위치 라우팅은 측정 지연이 아니라 사용자 위치로 라우팅하므로 그 밖의 지역 사용자는 지연과 무관하게 기본 레코드로 갑니다."
        },
        "D": {
          "en": "Weighted routing splits traffic evenly regardless of where users are, so half of the users get the farther Region.",
          "ko": "가중치 라우팅은 사용자 위치와 관계없이 트래픽을 균등하게 나눠 절반은 더 먼 리전으로 갑니다."
        }
      }
    },
    {
      "id": "real2-v2-20",
      "number": 20,
      "domain": "performance",
      "tags": [
        "Amazon Redshift",
        "Data Warehouse",
        "BI Workloads"
      ],
      "question": {
        "en": "A retail company wants to run complex SQL queries with many joins and aggregations over 30 TB of structured sales data from several sources. About 200 business analysts use BI tools against the data throughout the day and need consistent, fast query performance.\nWhich solution will meet these requirements?",
        "ko": "소매 회사는 여러 소스에서 모은 정형 판매 데이터 30TB에 조인과 집계가 많은 복잡한 SQL 쿼리를 실행하려 합니다. 약 200명의 비즈니스 분석가가 하루 종일 BI 도구로 이 데이터를 사용하며, 일관되고 빠른 쿼리 성능이 필요합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the data as CSV files in Amazon S3 and have the BI tools query it with Amazon Athena.",
          "ko": "데이터를 Amazon S3에 CSV 파일로 저장하고 BI 도구가 Amazon Athena로 쿼리하게 한다."
        },
        {
          "k": "B",
          "en": "Load the data into an Amazon Aurora PostgreSQL cluster and add read replicas for the analysts.",
          "ko": "데이터를 Amazon Aurora PostgreSQL 클러스터에 적재하고 분석가용 읽기 복제본을 추가한다."
        },
        {
          "k": "C",
          "en": "Load the data into an Amazon Redshift cluster that uses RA3 nodes.",
          "ko": "데이터를 RA3 노드를 쓰는 Amazon Redshift 클러스터에 적재한다."
        },
        {
          "k": "D",
          "en": "Index the data in Amazon OpenSearch Service and build the reports with OpenSearch Dashboards.",
          "ko": "데이터를 Amazon OpenSearch Service에 인덱싱하고 OpenSearch Dashboards로 보고서를 만든다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Amazon Redshift** is a columnar, massively parallel data warehouse built for complex joins and aggregations over terabytes, with concurrency scaling for many BI users.",
        "ko": "**Amazon Redshift**는 테라바이트 단위의 복잡한 조인과 집계에 맞게 만든 컬럼형 대규모 병렬 데이터 웨어하우스이며, 많은 BI 사용자를 위한 동시성 확장을 제공합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Athena on raw CSV scans large amounts of data per query, and performance is not consistent for hundreds of concurrent dashboard users.",
          "ko": "원본 CSV에 대한 Athena는 쿼리마다 많은 데이터를 스캔하고, 수백 명이 동시에 쓰는 대시보드에서 성능이 일관되지 않습니다."
        },
        "B": {
          "en": "Aurora is a row-oriented OLTP database; large analytic joins over 30 TB are slow even with read replicas.",
          "ko": "Aurora는 행 기반 OLTP 데이터베이스라 읽기 복제본이 있어도 30TB에 대한 대규모 분석 조인이 느립니다."
        },
        "D": {
          "en": "OpenSearch is designed for search and log analytics and does not support complex SQL joins across many tables.",
          "ko": "OpenSearch는 검색과 로그 분석용이며 여러 테이블에 걸친 복잡한 SQL 조인을 지원하지 않습니다."
        }
      }
    },
    {
      "id": "real2-v2-21",
      "number": 21,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Amazon RDS",
        "Cross-Region Read Replica",
        "Disaster Recovery"
      ],
      "question": {
        "en": "A company runs Amazon RDS for PostgreSQL in eu-west-1. For disaster recovery, the database must be recoverable in another Region with an RPO of a few minutes and an RTO of less than 1 hour if eu-west-1 becomes unavailable. The company wants to minimize operational overhead.\nWhich combination of steps will meet these requirements? (Choose two.)",
        "ko": "회사는 eu-west-1에서 Amazon RDS for PostgreSQL을 운영합니다. 재해 복구를 위해 eu-west-1을 쓸 수 없게 되면 RPO 몇 분, RTO 1시간 미만으로 다른 리전에서 데이터베이스를 복구할 수 있어야 합니다. 회사는 운영 오버헤드를 최소화하려 합니다.\n이 요구 사항을 충족하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Convert the DB instance to a Multi-AZ deployment with two readable standbys.",
          "ko": "DB 인스턴스를 읽기 가능한 대기 2개가 있는 다중 AZ 배포로 변환한다."
        },
        {
          "k": "B",
          "en": "Create a cross-Region read replica of the DB instance in eu-central-1.",
          "ko": "eu-central-1에 DB 인스턴스의 교차 리전 읽기 복제본을 만든다."
        },
        {
          "k": "C",
          "en": "Copy manual DB snapshots to eu-central-1 every 6 hours by using an Amazon EventBridge schedule and an AWS Lambda function.",
          "ko": "Amazon EventBridge 일정과 AWS Lambda 함수로 6시간마다 수동 DB 스냅샷을 eu-central-1로 복사한다."
        },
        {
          "k": "D",
          "en": "Set up AWS Database Migration Service (AWS DMS) ongoing replication to a PostgreSQL database on Amazon EC2 in eu-central-1.",
          "ko": "eu-central-1의 Amazon EC2 PostgreSQL 데이터베이스로 AWS Database Migration Service(AWS DMS) 지속 복제를 설정한다."
        },
        {
          "k": "E",
          "en": "During a Regional outage, promote the read replica to a standalone instance and point the application to it.",
          "ko": "리전 장애 시 읽기 복제본을 독립 인스턴스로 승격하고 애플리케이션이 그것을 가리키게 한다."
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "A **cross-Region read replica** replicates asynchronously with a lag of seconds to minutes (RPO minutes). In a disaster it is **promoted** in minutes and the application is repointed, keeping RTO under an hour.",
        "ko": "**교차 리전 읽기 복제본**은 몇 초~몇 분의 지연으로 비동기 복제합니다(RPO 몇 분). 재해 시 몇 분 안에 **승격**하고 애플리케이션을 다시 연결하면 RTO 1시간 미만을 지킵니다."
      },
      "why_wrong": {
        "A": {
          "en": "Multi-AZ protects against an AZ failure, but all instances are in the same Region.",
          "ko": "다중 AZ는 AZ 장애를 막지만 모든 인스턴스가 같은 리전에 있습니다."
        },
        "C": {
          "en": "Snapshots every 6 hours can lose up to 6 hours of data, which misses the RPO of minutes.",
          "ko": "6시간마다 스냅샷이면 최대 6시간의 데이터를 잃어 몇 분의 RPO를 맞추지 못합니다."
        },
        "D": {
          "en": "DMS can replicate continuously, but running DMS and a self-managed database on EC2 adds much more operational overhead than a native replica.",
          "ko": "DMS로도 지속 복제는 되지만 DMS와 EC2 자체 관리 데이터베이스 운영은 기본 복제본보다 오버헤드가 훨씬 큽니다."
        }
      }
    },
    {
      "id": "real2-v2-22",
      "number": 22,
      "domain": "secure",
      "tags": [
        "AWS Direct Connect",
        "MACsec",
        "Encryption in Transit"
      ],
      "question": {
        "en": "A company connects its data center to AWS with a 10 Gbps dedicated AWS Direct Connect connection at a MACsec-capable location. A new regulation requires that all traffic between the data center and AWS be encrypted in transit. The company uses most of the 10 Gbps bandwidth and must keep that throughput.\nWhich solution will meet these requirements?",
        "ko": "회사는 MACsec을 지원하는 위치의 10Gbps 전용 AWS Direct Connect 연결로 데이터 센터와 AWS를 연결합니다. 새 규정은 데이터 센터와 AWS 사이의 모든 트래픽을 전송 중에 암호화하도록 요구합니다. 회사는 10Gbps 대역폭 대부분을 쓰고 있어 그 처리량을 유지해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an AWS Site-to-Site VPN connection over a transit virtual interface on the Direct Connect connection.",
          "ko": "Direct Connect 연결의 전송 가상 인터페이스 위에 AWS Site-to-Site VPN 연결을 만든다."
        },
        {
          "k": "B",
          "en": "Require every application to use TLS for its connections, and allow only port 443 in the security groups.",
          "ko": "모든 애플리케이션이 연결에 TLS를 쓰도록 하고, 보안 그룹에서 443 포트만 허용한다."
        },
        {
          "k": "C",
          "en": "Replace the connection with two AWS Site-to-Site VPN connections over the internet, and use ECMP to aggregate bandwidth.",
          "ko": "연결을 인터넷을 통한 AWS Site-to-Site VPN 연결 2개로 바꾸고 ECMP로 대역폭을 합친다."
        },
        {
          "k": "D",
          "en": "Enable MACsec on the Direct Connect connection and on the customer router.",
          "ko": "Direct Connect 연결과 고객 라우터에서 MACsec을 켠다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**MACsec** encrypts traffic at Layer 2 on dedicated 10 Gbps and 100 Gbps Direct Connect connections at line rate, so all traffic is encrypted without losing throughput.",
        "ko": "**MACsec**은 10Gbps와 100Gbps 전용 Direct Connect 연결에서 2계층 암호화를 회선 속도로 수행하므로, 처리량 손실 없이 모든 트래픽이 암호화됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "VPN over Direct Connect encrypts traffic, but each tunnel is limited to about 1.25 Gbps, so the 10 Gbps throughput cannot be kept.",
          "ko": "Direct Connect 위 VPN도 암호화하지만 터널당 약 1.25Gbps로 제한되어 10Gbps 처리량을 유지할 수 없습니다."
        },
        "B": {
          "en": "Application-level TLS covers only those applications that implement it, not all traffic on the connection.",
          "ko": "애플리케이션 TLS는 이를 구현한 애플리케이션만 보호할 뿐 연결의 모든 트래픽을 보호하지 않습니다."
        },
        "C": {
          "en": "Internet VPN loses the consistent performance of Direct Connect and cannot reliably provide 10 Gbps.",
          "ko": "인터넷 VPN은 Direct Connect의 일관된 성능을 잃고 10Gbps를 안정적으로 제공하지 못합니다."
        }
      }
    },
    {
      "id": "real2-v2-23",
      "number": 23,
      "domain": "performance",
      "tags": [
        "Amazon S3",
        "Request Rate",
        "Prefixes"
      ],
      "question": {
        "en": "An analytics pipeline writes and reads millions of small objects per hour in a single Amazon S3 bucket. All objects are stored under one prefix. During peaks of about 20,000 GET requests per second, the pipeline receives HTTP 503 Slow Down errors. Each object is read only once.\nWhich solution will resolve the errors?",
        "ko": "분석 파이프라인이 Amazon S3 버킷 하나에 시간당 수백만 개의 작은 객체를 쓰고 읽습니다. 모든 객체는 하나의 접두사 아래 저장됩니다. 초당 약 20,000건의 GET 요청이 몰리는 피크 때 파이프라인이 HTTP 503 Slow Down 오류를 받습니다. 각 객체는 한 번만 읽힙니다.\n어떤 솔루션이 오류를 해결합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Distribute the objects across multiple prefixes, and spread the GET requests across those prefixes.",
          "ko": "객체를 여러 접두사로 나누어 저장하고, GET 요청을 그 접두사들에 분산한다."
        },
        {
          "k": "B",
          "en": "Request an increase of the S3 request rate quota for the bucket through Service Quotas.",
          "ko": "Service Quotas로 버킷의 S3 요청 속도 할당량 증가를 요청한다."
        },
        {
          "k": "C",
          "en": "Enable S3 Transfer Acceleration on the bucket and use the accelerate endpoint for all requests.",
          "ko": "버킷에 S3 Transfer Acceleration을 켜고 모든 요청에 가속 엔드포인트를 쓴다."
        },
        {
          "k": "D",
          "en": "Put an Amazon CloudFront distribution in front of the bucket and send the GET requests through it.",
          "ko": "버킷 앞에 Amazon CloudFront 배포를 두고 GET 요청을 그것을 통해 보낸다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "S3 supports at least **5,500 GET requests per second per prefix**, and the limit scales with the number of prefixes. Spreading the objects over several prefixes raises the total request rate the pipeline can use.",
        "ko": "S3는 **접두사당 초당 최소 5,500건의 GET**을 지원하며, 한도는 접두사 수에 따라 늘어납니다. 객체를 여러 접두사로 나누면 파이프라인이 쓸 수 있는 전체 요청 속도가 올라갑니다."
      },
      "why_wrong": {
        "B": {
          "en": "The per-prefix request rate is not an adjustable quota; it scales by adding prefixes.",
          "ko": "접두사당 요청 속도는 조정 가능한 할당량이 아니며 접두사를 늘려서 확장합니다."
        },
        "C": {
          "en": "Transfer Acceleration speeds up long-distance transfers over the internet; it does not raise the per-prefix request rate.",
          "ko": "Transfer Acceleration은 먼 거리의 인터넷 전송을 빠르게 할 뿐 접두사당 요청 속도를 올리지 않습니다."
        },
        "D": {
          "en": "Each object is read only once, so the cache hit rate would be near zero and every request would still reach S3.",
          "ko": "각 객체를 한 번만 읽으므로 캐시 적중률이 거의 0이고 모든 요청이 여전히 S3로 갑니다."
        }
      }
    },
    {
      "id": "real2-v2-24",
      "number": 24,
      "domain": "resilient",
      "tags": [
        "AWS Direct Connect",
        "Backup Connectivity",
        "Site-to-Site VPN"
      ],
      "question": {
        "en": "A company depends on a single 1 Gbps AWS Direct Connect connection for critical traffic to its VPC. Management requires that connectivity continue if the Direct Connect connection fails. Reduced bandwidth is acceptable during a failure, and the company wants the lowest-cost solution.\nWhich solution will meet these requirements?",
        "ko": "회사는 VPC로 가는 핵심 트래픽을 1Gbps AWS Direct Connect 연결 하나에 의존합니다. 경영진은 Direct Connect 연결이 끊겨도 연결이 유지되어야 한다고 요구합니다. 장애 중에는 대역폭이 줄어도 괜찮고, 회사는 가장 저렴한 솔루션을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Order a second 1 Gbps Direct Connect connection at the same Direct Connect location.",
          "ko": "같은 Direct Connect 위치에 두 번째 1Gbps Direct Connect 연결을 주문한다."
        },
        {
          "k": "B",
          "en": "Order a second 1 Gbps Direct Connect connection at a different Direct Connect location.",
          "ko": "다른 Direct Connect 위치에 두 번째 1Gbps Direct Connect 연결을 주문한다."
        },
        {
          "k": "C",
          "en": "Create an AWS Site-to-Site VPN connection over the internet as a backup path that uses BGP.",
          "ko": "BGP를 쓰는 인터넷 경유 AWS Site-to-Site VPN 연결을 백업 경로로 만든다."
        },
        {
          "k": "D",
          "en": "Create a second private virtual interface on the existing Direct Connect connection.",
          "ko": "기존 Direct Connect 연결에 두 번째 프라이빗 가상 인터페이스를 만든다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **Site-to-Site VPN** over the internet is inexpensive and, with **BGP**, takes over automatically when the Direct Connect routes are withdrawn. Lower bandwidth during the failure is acceptable.",
        "ko": "인터넷 경유 **Site-to-Site VPN**은 저렴하고, **BGP**를 쓰면 Direct Connect 경로가 사라질 때 자동으로 이어받습니다. 장애 중 대역폭이 줄어드는 것은 허용됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "A second connection costs more, and a failure of the location affects both connections.",
          "ko": "두 번째 연결은 비용이 더 들고, 위치 자체가 장애 나면 두 연결 모두 영향을 받습니다."
        },
        "B": {
          "en": "This gives the highest resilience but costs much more than a VPN backup, which the company does not need.",
          "ko": "가장 높은 복원력을 주지만 VPN 백업보다 비용이 훨씬 커서 회사에 필요 이상입니다."
        },
        "D": {
          "en": "A second virtual interface uses the same physical connection, so it fails together with it.",
          "ko": "두 번째 가상 인터페이스는 같은 물리 연결을 쓰므로 함께 장애가 납니다."
        }
      }
    },
    {
      "id": "real2-v2-25",
      "number": 25,
      "domain": "cost",
      "tags": [
        "AWS Graviton",
        "Price Performance",
        "Amazon EC2"
      ],
      "question": {
        "en": "A company runs stateless Java microservices on x86-based m5 instances. The services run on the JVM, have no x86-native dependencies, and must run continuously without interruption. The company wants to improve price performance as much as possible with minimal effort.\nWhich solution will meet these requirements?",
        "ko": "회사는 x86 기반 m5 인스턴스에서 상태 비저장 Java 마이크로서비스를 운영합니다. 서비스는 JVM에서 실행되고 x86 네이티브 의존성이 없으며, 중단 없이 계속 실행되어야 합니다. 회사는 최소한의 노력으로 가격 대비 성능을 최대한 높이려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move the services to m5a instances, which use AMD processors and cost less than m5 instances.",
          "ko": "AMD 프로세서를 쓰고 m5보다 저렴한 m5a 인스턴스로 서비스를 옮긴다."
        },
        {
          "k": "B",
          "en": "Move the services to Graviton-based m7g instances by using an arm64 JDK and arm64 AMIs.",
          "ko": "arm64 JDK와 arm64 AMI로 Graviton 기반 m7g 인스턴스로 서비스를 옮긴다."
        },
        {
          "k": "C",
          "en": "Run the services on Spot Instances in an Auto Scaling group with multiple x86 instance types.",
          "ko": "여러 x86 인스턴스 유형을 쓰는 Auto Scaling 그룹에서 스팟 인스턴스로 서비스를 실행한다."
        },
        {
          "k": "D",
          "en": "Rewrite the services as AWS Lambda functions that are invoked through Amazon API Gateway.",
          "ko": "서비스를 Amazon API Gateway로 호출되는 AWS Lambda 함수로 다시 작성한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "JVM workloads with no native x86 code usually run on **AWS Graviton** (Arm) unchanged, and Graviton instances offer up to about 40% better price performance than comparable x86 instances.",
        "ko": "x86 네이티브 코드가 없는 JVM 워크로드는 대개 그대로 **AWS Graviton**(Arm)에서 실행되며, Graviton 인스턴스는 비슷한 x86 인스턴스보다 최대 약 40% 나은 가격 대비 성능을 제공합니다."
      },
      "why_wrong": {
        "A": {
          "en": "m5a saves about 10%, which is a smaller price-performance gain than Graviton.",
          "ko": "m5a는 약 10%를 절약해 Graviton보다 가격 대비 성능 개선이 작습니다."
        },
        "C": {
          "en": "Spot Instances can be interrupted, which violates the requirement to run without interruption.",
          "ko": "스팟 인스턴스는 중단될 수 있어 중단 없이 실행해야 한다는 요구를 위반합니다."
        },
        "D": {
          "en": "Rewriting the services is a large effort, which conflicts with the minimal-effort requirement.",
          "ko": "서비스를 다시 작성하는 것은 큰 작업이라 최소 노력 요구와 맞지 않습니다."
        }
      }
    },
    {
      "id": "real2-v2-26",
      "number": 26,
      "domain": "secure",
      "tags": [
        "AWS CloudTrail",
        "Organization Trail",
        "Log File Integrity"
      ],
      "question": {
        "en": "A company has 30 accounts in AWS Organizations. The company must record API activity in every account, including accounts that are created later, and store the logs centrally in a log archive account. Member accounts must not be able to stop or modify the logging, and auditors must be able to prove that log files were not changed after delivery.\nWhich solution will meet these requirements?",
        "ko": "한 회사는 AWS Organizations에 30개 계정이 있습니다. 회사는 나중에 생기는 계정을 포함한 모든 계정의 API 활동을 기록하고, 로그를 로그 아카이브 계정에 중앙 보관해야 합니다. 멤버 계정은 로깅을 중지하거나 수정할 수 없어야 하고, 감사인은 로그 파일이 전달 후 변경되지 않았음을 증명할 수 있어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use AWS CloudFormation StackSets to create a trail in each account that delivers to an S3 bucket in the log archive account.",
          "ko": "AWS CloudFormation StackSets로 각 계정에 로그 아카이브 계정의 S3 버킷으로 전달하는 추적을 만든다."
        },
        {
          "k": "B",
          "en": "Create a CloudTrail Lake event data store in each account, and give auditors read access to each data store.",
          "ko": "각 계정에 CloudTrail Lake 이벤트 데이터 저장소를 만들고 감사인에게 각 저장소의 읽기 권한을 준다."
        },
        {
          "k": "C",
          "en": "Create an organization trail in the management account that delivers to an S3 bucket in the log archive account, and enable log file validation.",
          "ko": "관리 계정에서 로그 아카이브 계정의 S3 버킷으로 전달하는 조직 추적을 만들고, 로그 파일 검증을 켠다."
        },
        {
          "k": "D",
          "en": "Enable CloudTrail in each account and send the events to Amazon CloudWatch Logs in the log archive account by using a subscription filter.",
          "ko": "각 계정에서 CloudTrail을 켜고 구독 필터로 로그 아카이브 계정의 Amazon CloudWatch Logs로 이벤트를 보낸다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **organization trail** automatically covers all current and future member accounts, and member accounts cannot modify or delete it. **Log file validation** produces signed digest files that prove the logs were not altered.",
        "ko": "**조직 추적**은 현재와 미래의 모든 멤버 계정을 자동으로 포함하고, 멤버 계정은 이를 수정하거나 삭제할 수 없습니다. **로그 파일 검증**은 로그가 변경되지 않았음을 증명하는 서명된 다이제스트 파일을 만듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Trails created in member accounts can be stopped or deleted by those accounts, and integrity is not proven without validation.",
          "ko": "멤버 계정에 만든 추적은 그 계정이 중지하거나 삭제할 수 있고, 검증 없이는 무결성을 증명할 수 없습니다."
        },
        "B": {
          "en": "Logs stay in each account instead of the central log archive account, and member accounts can manage their own data stores.",
          "ko": "로그가 중앙 로그 아카이브 계정이 아니라 각 계정에 남고, 멤버 계정이 자기 저장소를 관리할 수 있습니다."
        },
        "D": {
          "en": "Per-account trails can be modified by members, and CloudWatch Logs does not provide CloudTrail digest-based integrity validation.",
          "ko": "계정별 추적은 멤버가 수정할 수 있고, CloudWatch Logs는 CloudTrail 다이제스트 기반 무결성 검증을 제공하지 않습니다."
        }
      }
    },
    {
      "id": "real2-v2-27",
      "number": 27,
      "domain": "secure",
      "tags": [
        "IAM Access Analyzer",
        "External Access",
        "Resource Policies"
      ],
      "question": {
        "en": "A company wants to identify any Amazon S3 buckets, AWS KMS keys, IAM roles, and AWS Lambda functions in its organization whose resource-based policies grant access to principals outside the organization. The security team must be notified whenever a new policy creates such access.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "회사는 조직 안의 Amazon S3 버킷, AWS KMS 키, IAM 역할, AWS Lambda 함수 중 리소스 기반 정책이 조직 밖 보안 주체에게 접근을 허용하는 것을 찾고 싶어 합니다. 새 정책이 그런 접근을 만들 때마다 보안팀이 알림을 받아야 합니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable the AWS Config managed rules s3-bucket-public-read-prohibited and s3-bucket-public-write-prohibited in all accounts.",
          "ko": "모든 계정에서 AWS Config 관리형 규칙 s3-bucket-public-read-prohibited와 s3-bucket-public-write-prohibited를 켠다."
        },
        {
          "k": "B",
          "en": "Review the AWS Trusted Advisor security checks weekly for each account in the organization.",
          "ko": "조직의 각 계정에 대해 매주 AWS Trusted Advisor 보안 검사를 검토한다."
        },
        {
          "k": "C",
          "en": "Write an AWS Lambda function that runs daily, reads every resource policy with the AWS SDK, and reports external principals.",
          "ko": "매일 실행되어 AWS SDK로 모든 리소스 정책을 읽고 외부 보안 주체를 보고하는 AWS Lambda 함수를 작성한다."
        },
        {
          "k": "D",
          "en": "Create an organization analyzer in IAM Access Analyzer, and send its findings to the security team through Amazon EventBridge.",
          "ko": "IAM Access Analyzer에서 조직 분석기를 만들고, 탐지 결과를 Amazon EventBridge로 보안팀에 보낸다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "An **organization analyzer** in **IAM Access Analyzer** uses the organization as the zone of trust and continuously reports any supported resource shared outside it. Findings are published to EventBridge for alerts.",
        "ko": "**IAM Access Analyzer**의 **조직 분석기**는 조직을 신뢰 영역으로 삼아, 지원되는 리소스가 조직 밖과 공유되면 지속적으로 보고합니다. 탐지 결과는 EventBridge로 게시되어 알림에 쓸 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "These rules only detect public S3 buckets; they miss cross-account access and the other resource types.",
          "ko": "이 규칙은 공개 S3 버킷만 탐지하며 교차 계정 접근과 다른 리소스 유형을 놓칩니다."
        },
        "B": {
          "en": "Trusted Advisor checks are limited, are reviewed manually, and do not give timely notifications for new policies.",
          "ko": "Trusted Advisor 검사는 범위가 제한되고 수동 검토라 새 정책에 대해 제때 알림을 주지 못합니다."
        },
        "C": {
          "en": "A custom function can work but must be built and maintained, and daily runs delay detection.",
          "ko": "직접 만든 함수로도 되지만 구축과 유지가 필요하고 하루 한 번 실행이라 탐지가 늦습니다."
        }
      }
    },
    {
      "id": "real2-v2-28",
      "number": 28,
      "domain": "cost",
      "tags": [
        "Amazon S3",
        "S3 Glacier Instant Retrieval",
        "Archive"
      ],
      "question": {
        "en": "A healthcare company must keep 2 PB of medical scans for 10 years. Auditors access the scans about once each quarter, and when they request a scan it must be returned within milliseconds.\nWhich storage class will meet these requirements at the LOWEST cost?",
        "ko": "의료 회사는 의료 스캔 2PB를 10년간 보관해야 합니다. 감사인은 분기에 한 번쯤 스캔에 접근하며, 요청하면 밀리초 안에 반환되어야 합니다.\n가장 낮은 비용으로 이 요구 사항을 충족하는 스토리지 클래스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Standard-Infrequent Access (S3 Standard-IA)",
          "ko": "S3 Standard-Infrequent Access(S3 Standard-IA)"
        },
        {
          "k": "B",
          "en": "S3 Glacier Flexible Retrieval with Expedited retrievals",
          "ko": "신속 검색을 쓰는 S3 Glacier Flexible Retrieval"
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
        "en": "**S3 Glacier Instant Retrieval** is designed for long-lived data accessed about once a quarter that still needs **millisecond** retrieval, and its storage price is much lower than Standard-IA.",
        "ko": "**S3 Glacier Instant Retrieval**은 분기에 한 번쯤 접근하지만 **밀리초** 검색이 필요한 장기 데이터용이며, 스토리지 가격이 Standard-IA보다 훨씬 낮습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Standard-IA also returns data in milliseconds, but its storage price is higher for data accessed only quarterly.",
          "ko": "Standard-IA도 밀리초로 반환하지만, 분기에 한 번 접근하는 데이터에는 스토리지 가격이 더 높습니다."
        },
        "B": {
          "en": "Even Expedited retrievals take 1 to 5 minutes, not milliseconds.",
          "ko": "신속 검색도 몇 밀리초가 아니라 1~5분이 걸립니다."
        },
        "D": {
          "en": "Deep Archive retrievals take hours, which fails the millisecond requirement.",
          "ko": "Deep Archive 검색은 몇 시간이 걸려 밀리초 요구를 충족하지 못합니다."
        }
      }
    },
    {
      "id": "real2-v2-29",
      "number": 29,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Global Application",
        "Amazon CloudFront",
        "DynamoDB Global Tables"
      ],
      "question": {
        "en": "A social media application has users in North America, Europe, and Asia. Profile pages are viewed far more often than they are changed. Users in every geography need low-latency access to page assets and to profile data, and users must be able to update their profiles with low write latency from their own Region.\nWhich combination of solutions will meet these requirements? (Choose two.)",
        "ko": "소셜 미디어 애플리케이션의 사용자는 북미, 유럽, 아시아에 있습니다. 프로필 페이지는 수정보다 조회가 훨씬 많습니다. 모든 지역의 사용자가 페이지 자산과 프로필 데이터에 낮은 지연으로 접근해야 하며, 각자 지역에서 낮은 쓰기 지연으로 프로필을 수정할 수 있어야 합니다.\n이 요구 사항을 충족하는 솔루션 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Store profile data in an Amazon Aurora global database, and read from the secondary clusters in each Region.",
          "ko": "프로필 데이터를 Amazon Aurora 글로벌 데이터베이스에 저장하고, 각 리전의 보조 클러스터에서 읽는다."
        },
        {
          "k": "B",
          "en": "Serve the page assets through Amazon CloudFront.",
          "ko": "페이지 자산을 Amazon CloudFront로 제공한다."
        },
        {
          "k": "C",
          "en": "Enable S3 Transfer Acceleration on the bucket that stores the page assets.",
          "ko": "페이지 자산을 저장하는 버킷에 S3 Transfer Acceleration을 켠다."
        },
        {
          "k": "D",
          "en": "Add an Amazon ElastiCache for Redis cluster in the primary Region to cache profile data.",
          "ko": "프로필 데이터를 캐시하도록 기본 리전에 Amazon ElastiCache for Redis 클러스터를 추가한다."
        },
        {
          "k": "E",
          "en": "Store profile data in Amazon DynamoDB global tables with replicas in each Region.",
          "ko": "프로필 데이터를 각 리전에 복제본이 있는 Amazon DynamoDB 글로벌 테이블에 저장한다."
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "**CloudFront** caches assets at edge locations near users. **DynamoDB global tables** are multi-active, so every Region can serve local reads and accept local writes with low latency.",
        "ko": "**CloudFront**는 사용자 가까운 엣지 로케이션에 자산을 캐시합니다. **DynamoDB 글로벌 테이블**은 다중 활성이라 모든 리전이 지역 읽기와 지역 쓰기를 낮은 지연으로 처리합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Aurora global databases have one writer Region; writes from other Regions must travel to the primary, so write latency is not low everywhere.",
          "ko": "Aurora 글로벌 데이터베이스는 쓰기 리전이 하나라 다른 리전의 쓰기는 기본 리전까지 가야 해서 모든 곳에서 쓰기 지연이 낮지 않습니다."
        },
        "C": {
          "en": "Transfer Acceleration speeds up uploads and downloads to the bucket, but it does not cache assets near viewers like a CDN.",
          "ko": "Transfer Acceleration은 버킷과의 업로드·다운로드를 빠르게 할 뿐 CDN처럼 시청자 가까이 자산을 캐시하지 않습니다."
        },
        "D": {
          "en": "A cache in a single Region does not reduce latency for users on other continents.",
          "ko": "한 리전의 캐시는 다른 대륙 사용자의 지연을 줄이지 못합니다."
        }
      }
    },
    {
      "id": "real2-v2-30",
      "number": 30,
      "domain": "cost",
      "tags": [
        "Amazon EBS",
        "Unattached Volumes",
        "EBS Snapshots Archive"
      ],
      "question": {
        "en": "A cost review found hundreds of Amazon EBS volumes in the available (unattached) state and thousands of old manual snapshots. Most volumes belonged to terminated instances. The data is rarely needed, but some of it might have to be restored within a few days in the future.\nWhich solution will reduce costs the MOST while meeting these requirements?",
        "ko": "비용 검토에서 available(연결 안 됨) 상태의 Amazon EBS 볼륨 수백 개와 오래된 수동 스냅샷 수천 개가 발견되었습니다. 대부분의 볼륨은 종료된 인스턴스의 것이었습니다. 데이터는 거의 필요 없지만, 일부는 앞으로 며칠 안에 복원해야 할 수도 있습니다.\n이 요구 사항을 충족하면서 비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Snapshot each unattached volume and delete the volume, then move old snapshots to the EBS Snapshots Archive tier.",
          "ko": "연결되지 않은 볼륨마다 스냅샷을 만든 뒤 볼륨을 삭제하고, 오래된 스냅샷은 EBS Snapshots Archive 계층으로 옮긴다."
        },
        {
          "k": "B",
          "en": "Change the volume type of every unattached volume to Cold HDD (sc1) to reduce the storage price per GB.",
          "ko": "GB당 스토리지 가격을 낮추기 위해 연결되지 않은 모든 볼륨의 유형을 Cold HDD(sc1)로 바꾼다."
        },
        {
          "k": "C",
          "en": "Delete the unattached volumes and the old snapshots, and enable a Recycle Bin retention rule of 1 year for them.",
          "ko": "연결되지 않은 볼륨과 오래된 스냅샷을 삭제하고, 이들에 대해 1년 보존의 휴지통 보존 규칙을 켠다."
        },
        {
          "k": "D",
          "en": "Create an Amazon Data Lifecycle Manager policy that takes daily snapshots of all volumes and keeps the last 7 snapshots.",
          "ko": "모든 볼륨의 일별 스냅샷을 만들고 마지막 7개를 보관하는 Amazon Data Lifecycle Manager 정책을 만든다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Unattached volumes are billed for their full provisioned size; a snapshot stores only used blocks and is cheaper. The **EBS Snapshots Archive** tier is up to 75% cheaper for snapshots that are rarely restored, with restores in 24 to 72 hours.",
        "ko": "연결되지 않은 볼륨은 프로비저닝 크기 전체가 과금되지만 스냅샷은 사용한 블록만 저장해 더 저렴합니다. **EBS Snapshots Archive** 계층은 거의 복원하지 않는 스냅샷에 최대 75% 저렴하며, 복원은 24~72시간 걸립니다."
      },
      "why_wrong": {
        "B": {
          "en": "The volumes are still billed for their full provisioned size, and sc1 has a 125 GiB minimum, so savings are limited.",
          "ko": "볼륨은 여전히 프로비저닝 크기 전체가 과금되고 sc1은 최소 125GiB라 절감이 제한적입니다."
        },
        "C": {
          "en": "Resources in the Recycle Bin are billed at their normal rates, so keeping everything for a year saves almost nothing.",
          "ko": "휴지통의 리소스는 원래 요금으로 과금되므로 1년 동안 모두 보관하면 거의 절약되지 않습니다."
        },
        "D": {
          "en": "This adds more snapshots and does not remove the unattached volumes, so costs go up.",
          "ko": "스냅샷만 더 늘고 연결되지 않은 볼륨은 그대로라 비용이 오릅니다."
        }
      }
    },
    {
      "id": "real2-v2-31",
      "number": 31,
      "domain": "resilient",
      "tags": [
        "Disaster Recovery",
        "Backup and Restore",
        "AWS Backup"
      ],
      "question": {
        "en": "An internal reporting system can be unavailable for up to 24 hours after a Regional disaster and can lose up to 24 hours of data. It runs on Amazon EC2 with an Amazon RDS database. Management wants the lowest-cost disaster recovery approach that meets these objectives.\nWhich strategy should a solutions architect recommend?",
        "ko": "내부 리포팅 시스템은 리전 재해 후 최대 24시간 중단되고 최대 24시간 데이터를 잃어도 됩니다. 시스템은 Amazon EC2와 Amazon RDS 데이터베이스로 실행됩니다. 경영진은 이 목표를 충족하는 가장 저렴한 재해 복구 방식을 원합니다.\n솔루션스 아키텍트는 어떤 전략을 권장해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Pilot light: run a small RDS read replica in the recovery Region and keep the EC2 AMIs ready to launch.",
          "ko": "파일럿 라이트: 복구 리전에서 작은 RDS 읽기 복제본을 실행하고 EC2 AMI를 시작할 수 있게 준비해 둔다."
        },
        {
          "k": "B",
          "en": "Warm standby: run a scaled-down copy of the full environment in the recovery Region.",
          "ko": "웜 스탠바이: 복구 리전에서 전체 환경의 축소판을 실행한다."
        },
        {
          "k": "C",
          "en": "Multi-site active-active: run the full environment in two Regions and route traffic to both.",
          "ko": "다중 사이트 액티브-액티브: 두 리전에서 전체 환경을 실행하고 트래픽을 양쪽으로 보낸다."
        },
        {
          "k": "D",
          "en": "Backup and restore: use AWS Backup to copy daily EC2 and RDS backups to the recovery Region.",
          "ko": "백업 및 복원: AWS Backup으로 EC2와 RDS의 일별 백업을 복구 리전에 복사한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "With an RTO and RPO of 24 hours, **backup and restore** is sufficient and is the cheapest strategy, because nothing runs in the recovery Region until a disaster occurs. **AWS Backup** cross-Region copy automates the backups.",
        "ko": "RTO와 RPO가 24시간이면 **백업 및 복원**으로 충분하고, 재해가 날 때까지 복구 리전에서 아무것도 실행하지 않으므로 가장 저렴합니다. **AWS Backup** 교차 리전 복사가 백업을 자동화합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Pilot light keeps a database running all the time, which costs more than needed for a 24-hour RTO and RPO.",
          "ko": "파일럿 라이트는 데이터베이스를 상시 실행해 24시간 RTO·RPO에 필요한 것보다 비용이 큽니다."
        },
        "B": {
          "en": "Warm standby runs a full scaled-down environment continuously, which is more expensive than required.",
          "ko": "웜 스탠바이는 축소된 전체 환경을 계속 실행해 필요 이상으로 비쌉니다."
        },
        "C": {
          "en": "Active-active doubles the infrastructure and is the most expensive strategy.",
          "ko": "액티브-액티브는 인프라를 두 배로 운영하는 가장 비싼 전략입니다."
        }
      }
    },
    {
      "id": "real2-v2-32",
      "number": 32,
      "domain": "performance",
      "tags": [
        "Amazon EC2",
        "Instance Store",
        "Temporary Data"
      ],
      "question": {
        "en": "A video-processing job on Amazon EC2 writes large temporary files to scratch space and needs millions of random IOPS with very low latency. The source files remain in Amazon S3, so the scratch data can be lost if an instance stops. The company wants the highest performance at the lowest cost.\nWhich storage option will meet these requirements?",
        "ko": "Amazon EC2의 동영상 처리 작업이 임시 작업 공간에 큰 임시 파일을 쓰며, 매우 낮은 지연의 수백만 랜덤 IOPS가 필요합니다. 원본 파일은 Amazon S3에 남아 있으므로 인스턴스가 중지되면 작업 공간 데이터는 잃어도 됩니다. 회사는 가장 낮은 비용으로 가장 높은 성능을 원합니다.\n어떤 스토리지 옵션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon EBS io2 Block Express volumes provisioned with the maximum IOPS",
          "ko": "최대 IOPS로 프로비저닝한 Amazon EBS io2 Block Express 볼륨"
        },
        {
          "k": "B",
          "en": "Amazon EBS gp3 volumes configured with their maximum IOPS and throughput",
          "ko": "최대 IOPS와 처리량으로 구성한 Amazon EBS gp3 볼륨"
        },
        {
          "k": "C",
          "en": "NVMe instance store volumes on a storage optimized instance",
          "ko": "스토리지 최적화 인스턴스의 NVMe 인스턴스 스토어 볼륨"
        },
        {
          "k": "D",
          "en": "An Amazon EFS file system that uses Max I/O performance mode",
          "ko": "Max I/O 성능 모드를 쓰는 Amazon EFS 파일 시스템"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Instance store** NVMe SSDs are physically attached to the host, deliver millions of random IOPS at the lowest latency, and are included in the instance price. Their data is temporary, which is acceptable for scratch space.",
        "ko": "**인스턴스 스토어** NVMe SSD는 호스트에 물리적으로 붙어 있어 가장 낮은 지연으로 수백만 랜덤 IOPS를 제공하며 인스턴스 가격에 포함됩니다. 데이터가 임시적이지만 작업 공간에는 괜찮습니다."
      },
      "why_wrong": {
        "A": {
          "en": "io2 Block Express is durable but tops out at 256,000 IOPS per volume and charges for every provisioned IOPS, which is unnecessary for disposable data.",
          "ko": "io2 Block Express는 내구성이 있지만 볼륨당 최대 256,000 IOPS이고 프로비저닝한 IOPS마다 과금되어 버려도 되는 데이터에는 불필요합니다."
        },
        "B": {
          "en": "gp3 is limited to 16,000 IOPS per volume, far below millions of IOPS.",
          "ko": "gp3는 볼륨당 16,000 IOPS가 한도라 수백만 IOPS에 크게 못 미칩니다."
        },
        "D": {
          "en": "EFS is network storage with higher latency than local NVMe, and Max I/O mode increases latency further.",
          "ko": "EFS는 로컬 NVMe보다 지연이 큰 네트워크 스토리지이고 Max I/O 모드는 지연을 더 늘립니다."
        }
      }
    },
    {
      "id": "real2-v2-33",
      "number": 33,
      "domain": "resilient",
      "tags": [
        "Amazon MQ",
        "Message Broker",
        "Lift and Shift"
      ],
      "question": {
        "en": "A company is migrating an on-premises application that uses Apache ActiveMQ over JMS and AMQP. The company wants a highly available, managed message broker on AWS and does not want to rewrite any messaging code.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "회사는 JMS와 AMQP로 Apache ActiveMQ를 쓰는 온프레미스 애플리케이션을 마이그레이션하고 있습니다. 회사는 AWS에서 고가용성 관리형 메시지 브로커를 원하며, 메시징 코드는 전혀 다시 쓰고 싶지 않습니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Replace the broker with Amazon SQS, and use the Amazon SQS Java Messaging Library for the JMS clients.",
          "ko": "브로커를 Amazon SQS로 바꾸고, JMS 클라이언트에는 Amazon SQS Java Messaging Library를 쓴다."
        },
        {
          "k": "B",
          "en": "Deploy an Amazon MQ for ActiveMQ broker in an active/standby configuration across two Availability Zones.",
          "ko": "두 가용 영역에 걸친 활성/대기 구성의 Amazon MQ for ActiveMQ 브로커를 배포한다."
        },
        {
          "k": "C",
          "en": "Deploy an Amazon MSK cluster across three Availability Zones, and connect the applications to it.",
          "ko": "세 가용 영역에 걸친 Amazon MSK 클러스터를 배포하고 애플리케이션을 연결한다."
        },
        {
          "k": "D",
          "en": "Install ActiveMQ on Amazon EC2 instances in an Auto Scaling group across two Availability Zones with shared Amazon EFS storage.",
          "ko": "공유 Amazon EFS 스토리지와 함께 두 가용 영역에 걸친 Auto Scaling 그룹의 Amazon EC2 인스턴스에 ActiveMQ를 설치한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Amazon MQ** is a managed ActiveMQ/RabbitMQ service that supports JMS, AMQP, MQTT, and STOMP. An **active/standby** broker across two AZs provides high availability without code changes.",
        "ko": "**Amazon MQ**는 JMS, AMQP, MQTT, STOMP를 지원하는 관리형 ActiveMQ/RabbitMQ 서비스입니다. 두 AZ에 걸친 **활성/대기** 브로커가 코드 변경 없이 고가용성을 제공합니다."
      },
      "why_wrong": {
        "A": {
          "en": "SQS does not support AMQP, and moving JMS clients to SQS still requires code and behavior changes.",
          "ko": "SQS는 AMQP를 지원하지 않고, JMS 클라이언트를 SQS로 옮기려면 여전히 코드와 동작을 바꿔야 합니다."
        },
        "C": {
          "en": "MSK uses the Kafka protocol, so the JMS and AMQP code would have to be rewritten.",
          "ko": "MSK는 Kafka 프로토콜을 써서 JMS와 AMQP 코드를 다시 작성해야 합니다."
        },
        "D": {
          "en": "It works without code changes, but the company must manage, patch, and fail over the brokers itself.",
          "ko": "코드 변경 없이 동작하지만 회사가 브로커의 관리, 패치, 장애 조치를 직접 해야 합니다."
        }
      }
    },
    {
      "id": "real2-v2-34",
      "number": 34,
      "domain": "secure",
      "tags": [
        "Amazon API Gateway",
        "Private API",
        "Interface VPC Endpoint"
      ],
      "question": {
        "en": "An internal HR API built with Amazon API Gateway must be reachable only from applications in the company's VPC and from the on-premises network, which is connected to the VPC through AWS Direct Connect. The API must not be reachable from the internet.\nWhich solution will meet these requirements?",
        "ko": "Amazon API Gateway로 만든 내부 인사 API는 회사 VPC의 애플리케이션과, AWS Direct Connect로 VPC에 연결된 온프레미스 네트워크에서만 접근할 수 있어야 합니다. API는 인터넷에서 접근할 수 없어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a Regional API and associate an AWS WAF web ACL that allows only the VPC and on-premises CIDR ranges.",
          "ko": "리전 API를 만들고 VPC와 온프레미스 CIDR 범위만 허용하는 AWS WAF 웹 ACL을 연결한다."
        },
        {
          "k": "B",
          "en": "Create an edge-optimized API, and require an Amazon Cognito user pool authorizer for every method.",
          "ko": "엣지 최적화 API를 만들고 모든 메서드에 Amazon Cognito 사용자 풀 권한 부여자를 요구한다."
        },
        {
          "k": "C",
          "en": "Create a Regional API with a resource policy that allows requests only when aws:SourceIp matches the on-premises CIDR range.",
          "ko": "aws:SourceIp가 온프레미스 CIDR 범위와 일치할 때만 요청을 허용하는 리소스 정책을 가진 리전 API를 만든다."
        },
        {
          "k": "D",
          "en": "Create a private API, create an interface VPC endpoint for execute-api, and allow only that endpoint in the API resource policy.",
          "ko": "프라이빗 API를 만들고 execute-api용 인터페이스 VPC 엔드포인트를 만든 뒤, API 리소스 정책에서 그 엔드포인트만 허용한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **private API** has no public endpoint and is reached only through an **interface VPC endpoint**. On-premises clients reach the endpoint over Direct Connect, and the **resource policy** limits access to that endpoint.",
        "ko": "**프라이빗 API**는 공용 엔드포인트가 없고 **인터페이스 VPC 엔드포인트**로만 접근합니다. 온프레미스 클라이언트는 Direct Connect로 엔드포인트에 접근하며, **리소스 정책**이 접근을 그 엔드포인트로 제한합니다."
      },
      "why_wrong": {
        "A": {
          "en": "The Regional endpoint is still public on the internet; WAF filters requests but does not make the API private.",
          "ko": "리전 엔드포인트는 여전히 인터넷에 공개되어 있고, WAF는 요청을 걸러낼 뿐 API를 프라이빗으로 만들지 않습니다."
        },
        "B": {
          "en": "An edge-optimized API is public; authentication controls who can call it but not where it is reachable from.",
          "ko": "엣지 최적화 API는 공개되어 있고, 인증은 누가 호출하는지를 제어할 뿐 어디서 접근 가능한지는 제어하지 않습니다."
        },
        "C": {
          "en": "The API remains internet-facing, and requests from the VPC through a NAT gateway would not match the on-premises source IP range.",
          "ko": "API는 여전히 인터넷에 노출되고, NAT 게이트웨이를 거친 VPC의 요청은 온프레미스 출발지 IP 범위와 일치하지 않습니다."
        }
      }
    },
    {
      "id": "real2-v2-35",
      "number": 35,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Amazon S3",
        "S3 Versioning",
        "MFA Delete"
      ],
      "question": {
        "en": "A legal team stores contracts in an Amazon S3 bucket. The team is concerned that an administrator might accidentally delete or overwrite an important contract. The team must be able to recover earlier versions of any contract, and permanently deleting a version must require a second authentication factor.\nWhich combination of actions will meet these requirements? (Choose two.)",
        "ko": "법무팀은 계약서를 Amazon S3 버킷에 저장합니다. 팀은 관리자가 실수로 중요한 계약서를 삭제하거나 덮어쓸까 걱정합니다. 팀은 어떤 계약서든 이전 버전을 복구할 수 있어야 하고, 버전을 영구 삭제하려면 두 번째 인증 요소가 필요해야 합니다.\n이 요구 사항을 충족하는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Object Lock in governance mode with a default retention period of 30 days.",
          "ko": "기본 보존 기간 30일의 S3 Object Lock 거버넌스 모드를 켠다."
        },
        {
          "k": "B",
          "en": "Enable S3 Versioning on the bucket.",
          "ko": "버킷에 S3 버전 관리를 켠다."
        },
        {
          "k": "C",
          "en": "Enable MFA Delete on the bucket.",
          "ko": "버킷에 MFA Delete를 켠다."
        },
        {
          "k": "D",
          "en": "Configure S3 Cross-Region Replication to a bucket in another account.",
          "ko": "다른 계정의 버킷으로 S3 교차 리전 복제를 구성한다."
        },
        {
          "k": "E",
          "en": "Enable default encryption with SSE-KMS and restrict the kms:Decrypt permission.",
          "ko": "SSE-KMS 기본 암호화를 켜고 kms:Decrypt 권한을 제한한다."
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": {
        "en": "**Versioning** keeps every previous version, so overwrites and deletes can be undone. **MFA Delete** requires the bucket owner's MFA code to permanently delete a version or to change the versioning state.",
        "ko": "**버전 관리**는 모든 이전 버전을 남겨 덮어쓰기와 삭제를 되돌릴 수 있게 합니다. **MFA Delete**는 버전을 영구 삭제하거나 버전 관리 상태를 바꿀 때 버킷 소유자의 MFA 코드를 요구합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Governance mode can be bypassed by anyone with the s3:BypassGovernanceRetention permission; it does not require a second factor.",
          "ko": "거버넌스 모드는 s3:BypassGovernanceRetention 권한이 있으면 누구나 우회할 수 있고 두 번째 인증 요소를 요구하지 않습니다."
        },
        "D": {
          "en": "Replication creates a copy elsewhere, but it does not require MFA to delete versions in the source bucket.",
          "ko": "복제는 다른 곳에 사본을 만들 뿐 원본 버킷의 버전 삭제에 MFA를 요구하지 않습니다."
        },
        "E": {
          "en": "Encryption protects confidentiality; it does not prevent deletion or allow earlier versions to be recovered.",
          "ko": "암호화는 기밀성을 보호할 뿐 삭제를 막거나 이전 버전 복구를 가능하게 하지 않습니다."
        }
      }
    },
    {
      "id": "real2-v2-36",
      "number": 36,
      "domain": "cost",
      "tags": [
        "Amazon CloudWatch Logs",
        "Log Retention",
        "Amazon S3"
      ],
      "question": {
        "en": "All log groups in a company's AWS account are set to Never expire, and Amazon CloudWatch Logs storage costs keep rising. Logs older than 30 days are rarely queried, but regulations require the company to keep all logs for 1 year.\nWhich solution will meet these requirements MOST cost-effectively?",
        "ko": "회사 AWS 계정의 모든 로그 그룹이 Never expire로 설정되어 Amazon CloudWatch Logs 스토리지 비용이 계속 늘고 있습니다. 30일이 지난 로그는 거의 조회하지 않지만, 규정상 모든 로그를 1년간 보관해야 합니다.\n가장 비용 효율적인 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change all log groups to the Infrequent Access log class, and keep the Never expire setting.",
          "ko": "모든 로그 그룹을 Infrequent Access 로그 클래스로 바꾸고 Never expire 설정은 유지한다."
        },
        {
          "k": "B",
          "en": "Stream the logs to Amazon S3 through Amazon Data Firehose, set log group retention to 30 days, and add an S3 Lifecycle rule to S3 Glacier Flexible Retrieval.",
          "ko": "Amazon Data Firehose로 로그를 Amazon S3에 스트리밍하고, 로그 그룹 보존 기간을 30일로 설정하며, S3 Glacier Flexible Retrieval로 옮기는 S3 수명 주기 규칙을 추가한다."
        },
        {
          "k": "C",
          "en": "Set the retention period of all log groups to 365 days.",
          "ko": "모든 로그 그룹의 보존 기간을 365일로 설정한다."
        },
        {
          "k": "D",
          "en": "Create an AWS Backup plan that backs up the log groups monthly, and set the retention to 30 days after each backup.",
          "ko": "로그 그룹을 매달 백업하는 AWS Backup 계획을 만들고, 각 백업 후 보존 기간을 30일로 설정한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Keep 30 days in CloudWatch Logs for queries, and deliver a copy to **Amazon S3**, where a **lifecycle rule** moves older logs to an archive class that is far cheaper than CloudWatch Logs storage.",
        "ko": "조회용으로 CloudWatch Logs에 30일만 두고 사본을 **Amazon S3**로 보내면, **수명 주기 규칙**이 오래된 로그를 CloudWatch Logs 스토리지보다 훨씬 저렴한 아카이브 클래스로 옮깁니다."
      },
      "why_wrong": {
        "A": {
          "en": "The Infrequent Access log class mainly lowers ingestion cost; logs stored forever in CloudWatch Logs still keep growing in cost.",
          "ko": "Infrequent Access 로그 클래스는 주로 수집 비용을 낮출 뿐, CloudWatch Logs에 영구 보관한 로그 비용은 계속 늘어납니다."
        },
        "C": {
          "en": "It stops unlimited growth, but keeping a full year in CloudWatch Logs storage costs much more than archiving in S3.",
          "ko": "무제한 증가는 막지만 1년 전체를 CloudWatch Logs에 보관하면 S3 아카이브보다 훨씬 비쌉니다."
        },
        "D": {
          "en": "AWS Backup does not support CloudWatch Logs log groups as a resource type.",
          "ko": "AWS Backup은 CloudWatch Logs 로그 그룹을 리소스 유형으로 지원하지 않습니다."
        }
      }
    },
    {
      "id": "real2-v2-37",
      "number": 37,
      "domain": "performance",
      "tags": [
        "CloudFront Functions",
        "Edge Computing",
        "URL Rewrite"
      ],
      "question": {
        "en": "A website is delivered through Amazon CloudFront. Every response must include several security headers, and request URLs must be rewritten for A/B testing based on a cookie value. These lightweight operations must run at a very high request rate with sub-millisecond latency and at the lowest possible cost.\nWhich solution will meet these requirements?",
        "ko": "웹사이트는 Amazon CloudFront로 제공됩니다. 모든 응답에 여러 보안 헤더가 포함되어야 하고, A/B 테스트를 위해 쿠키 값에 따라 요청 URL을 다시 써야 합니다. 이 가벼운 작업은 매우 높은 요청률에서 1밀리초 미만의 지연으로, 가능한 가장 낮은 비용으로 실행되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Lambda@Edge functions on the viewer request and viewer response events.",
          "ko": "뷰어 요청과 뷰어 응답 이벤트에 Lambda@Edge 함수를 쓴다."
        },
        {
          "k": "B",
          "en": "Attach a CloudFront response headers policy to the cache behavior for both the headers and the URL rewrite.",
          "ko": "헤더와 URL 재작성 모두를 위해 캐시 동작에 CloudFront 응답 헤더 정책을 연결한다."
        },
        {
          "k": "C",
          "en": "Use CloudFront Functions on the viewer request and viewer response events.",
          "ko": "뷰어 요청과 뷰어 응답 이벤트에 CloudFront Functions를 쓴다."
        },
        {
          "k": "D",
          "en": "Add listener rules on the origin Application Load Balancer that rewrite the paths and insert the headers.",
          "ko": "원본 Application Load Balancer에 경로를 다시 쓰고 헤더를 넣는 리스너 규칙을 추가한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**CloudFront Functions** run lightweight JavaScript at edge locations for viewer events with sub-millisecond startup, scale to millions of requests per second, and cost about one-sixth of Lambda@Edge.",
        "ko": "**CloudFront Functions**는 뷰어 이벤트에서 가벼운 JavaScript를 엣지 로케이션에서 1밀리초 미만으로 실행하고, 초당 수백만 요청까지 확장되며, 비용은 Lambda@Edge의 약 6분의 1입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Lambda@Edge works, but it costs more and has higher latency than CloudFront Functions for simple header and URL changes.",
          "ko": "Lambda@Edge로도 되지만 단순한 헤더·URL 변경에는 CloudFront Functions보다 비싸고 지연이 큽니다."
        },
        "B": {
          "en": "A response headers policy can add headers, but it cannot rewrite request URLs based on cookies.",
          "ko": "응답 헤더 정책은 헤더를 추가할 수 있지만 쿠키에 따라 요청 URL을 다시 쓸 수는 없습니다."
        },
        "D": {
          "en": "The work happens at the origin, so cached responses would not get the headers and the URL rewrite would not affect the cache key.",
          "ko": "작업이 원본에서 일어나 캐시된 응답에는 헤더가 붙지 않고, URL 재작성이 캐시 키에 반영되지 않습니다."
        }
      }
    },
    {
      "id": "real2-v2-38",
      "number": 38,
      "domain": "secure",
      "tags": [
        "AWS Network Firewall",
        "Egress Filtering",
        "Domain Allow List"
      ],
      "question": {
        "en": "Instances in private subnets reach the internet through a NAT gateway. They must be able to reach only a few approved internet domains, such as package repositories and a partner API. The IP addresses behind these domains change often. All other outbound traffic, including connections made directly to IP addresses, must be blocked.\nWhich solution will meet these requirements?",
        "ko": "프라이빗 서브넷의 인스턴스는 NAT 게이트웨이를 통해 인터넷에 접근합니다. 인스턴스는 패키지 저장소와 파트너 API 같은 승인된 몇 개의 인터넷 도메인에만 접근할 수 있어야 합니다. 이 도메인 뒤의 IP 주소는 자주 바뀝니다. IP 주소로 직접 연결하는 것을 포함해 그 밖의 모든 아웃바운드 트래픽은 차단되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Deploy AWS Network Firewall in the egress path with a stateful domain list rule group that allows only the approved domains.",
          "ko": "아웃바운드 경로에 AWS Network Firewall을 배포하고, 승인된 도메인만 허용하는 상태 저장 도메인 목록 규칙 그룹을 쓴다."
        },
        {
          "k": "B",
          "en": "Configure Amazon Route 53 Resolver DNS Firewall to block DNS queries for every domain except the approved domains.",
          "ko": "승인된 도메인을 제외한 모든 도메인의 DNS 쿼리를 차단하도록 Amazon Route 53 Resolver DNS Firewall을 구성한다."
        },
        {
          "k": "C",
          "en": "Update the security groups of the instances to allow outbound HTTPS only to the current IP addresses of the approved domains.",
          "ko": "인스턴스 보안 그룹을 승인된 도메인의 현재 IP 주소로만 아웃바운드 HTTPS를 허용하도록 수정한다."
        },
        {
          "k": "D",
          "en": "Add network ACL rules to the private subnets that deny all outbound traffic except to the approved domains.",
          "ko": "승인된 도메인을 제외한 모든 아웃바운드 트래픽을 거부하는 네트워크 ACL 규칙을 프라이빗 서브넷에 추가한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**AWS Network Firewall** inspects traffic and can filter by domain name (TLS SNI and HTTP Host). A **domain allow list** permits only the approved domains and drops everything else, including direct IP connections.",
        "ko": "**AWS Network Firewall**은 트래픽을 검사해 도메인 이름(TLS SNI, HTTP Host)으로 필터링할 수 있습니다. **도메인 허용 목록**은 승인된 도메인만 허용하고 직접 IP 연결을 포함한 나머지를 모두 차단합니다."
      },
      "why_wrong": {
        "B": {
          "en": "DNS Firewall only filters name resolution; instances can still connect directly to IP addresses.",
          "ko": "DNS Firewall은 이름 확인만 걸러서 인스턴스가 IP 주소로 직접 연결하는 것은 막지 못합니다."
        },
        "C": {
          "en": "Security groups work with IP addresses, not domain names, so the rules break every time the domain IP addresses change.",
          "ko": "보안 그룹은 도메인 이름이 아니라 IP 주소로 동작해 도메인 IP가 바뀔 때마다 규칙이 깨집니다."
        },
        "D": {
          "en": "Network ACLs also filter only by IP address and port and cannot reference domain names.",
          "ko": "네트워크 ACL도 IP 주소와 포트로만 필터링하며 도메인 이름을 참조할 수 없습니다."
        }
      }
    },
    {
      "id": "real2-v2-39",
      "number": 39,
      "domain": "resilient",
      "tags": [
        "Amazon FSx for Windows File Server",
        "Multi-AZ",
        "SMB"
      ],
      "question": {
        "en": "A company is moving a Windows-based line-of-business application to AWS. The application stores files on SMB shares that are integrated with Microsoft Active Directory and uses Windows ACLs. The file storage must remain available if an Availability Zone fails, and the company wants a fully managed service.\nWhich solution will meet these requirements?",
        "ko": "회사는 Windows 기반 업무 애플리케이션을 AWS로 옮기고 있습니다. 애플리케이션은 Microsoft Active Directory와 통합된 SMB 공유에 파일을 저장하고 Windows ACL을 씁니다. 파일 스토리지는 가용 영역 하나가 장애 나도 사용할 수 있어야 하며, 회사는 완전 관리형 서비스를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Deploy an Amazon FSx for Windows File Server Single-AZ file system, and enable daily automatic backups.",
          "ko": "Amazon FSx for Windows File Server 단일 AZ 파일 시스템을 배포하고 일별 자동 백업을 켠다."
        },
        {
          "k": "B",
          "en": "Create an Amazon EFS file system with mount targets in every Availability Zone.",
          "ko": "모든 가용 영역에 탑재 대상이 있는 Amazon EFS 파일 시스템을 만든다."
        },
        {
          "k": "C",
          "en": "Deploy an Amazon FSx for Windows File Server Multi-AZ file system joined to the Active Directory domain.",
          "ko": "Active Directory 도메인에 가입된 Amazon FSx for Windows File Server 다중 AZ 파일 시스템을 배포한다."
        },
        {
          "k": "D",
          "en": "Deploy an Amazon S3 File Gateway on Amazon EC2 and expose the bucket to the application as an SMB share.",
          "ko": "Amazon EC2에 Amazon S3 파일 게이트웨이를 배포하고 버킷을 애플리케이션에 SMB 공유로 노출한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**FSx for Windows File Server** provides native SMB with Active Directory integration and Windows ACLs. The **Multi-AZ** deployment keeps a standby file server in another AZ and fails over automatically.",
        "ko": "**FSx for Windows File Server**는 Active Directory 통합과 Windows ACL을 갖춘 기본 SMB를 제공합니다. **다중 AZ** 배포는 다른 AZ에 대기 파일 서버를 두고 자동으로 장애 조치합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A Single-AZ file system becomes unavailable if its AZ fails; backups do not provide availability during the outage.",
          "ko": "단일 AZ 파일 시스템은 그 AZ가 장애 나면 사용할 수 없고, 백업은 장애 중 가용성을 제공하지 않습니다."
        },
        "B": {
          "en": "Amazon EFS supports NFS for Linux clients, not SMB with Windows ACLs.",
          "ko": "Amazon EFS는 Linux 클라이언트용 NFS를 지원할 뿐 Windows ACL이 있는 SMB는 지원하지 않습니다."
        },
        "D": {
          "en": "A gateway on a single EC2 instance is a single point of failure that the company must manage, and S3 does not keep Windows ACL semantics.",
          "ko": "단일 EC2 인스턴스의 게이트웨이는 회사가 관리해야 하는 단일 장애 지점이고, S3는 Windows ACL 의미를 유지하지 않습니다."
        }
      }
    },
    {
      "id": "real2-v2-40",
      "number": 40,
      "domain": "resilient",
      "tags": [
        "Amazon Aurora",
        "Aurora Replicas",
        "Automatic Failover"
      ],
      "question": {
        "en": "An Amazon Aurora MySQL DB cluster has only a writer instance and no replicas. When the writer fails, Aurora must create a new instance, and recovery takes up to 10 minutes. The company wants failover to complete in about 30 seconds and wants to keep costs low.\nWhich solution will meet these requirements?",
        "ko": "Amazon Aurora MySQL DB 클러스터에 라이터 인스턴스만 있고 복제본은 없습니다. 라이터가 장애 나면 Aurora가 새 인스턴스를 만들어야 해서 복구에 최대 10분이 걸립니다. 회사는 장애 조치가 약 30초 안에 끝나기를 원하며 비용은 낮게 유지하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add an Aurora Replica in a different Availability Zone.",
          "ko": "다른 가용 영역에 Aurora 복제본을 추가한다."
        },
        {
          "k": "B",
          "en": "Enable Aurora Backtrack with a 24-hour backtrack window.",
          "ko": "24시간 백트랙 기간으로 Aurora Backtrack을 켠다."
        },
        {
          "k": "C",
          "en": "Add a secondary Region to the cluster by converting it to an Aurora global database.",
          "ko": "클러스터를 Aurora 글로벌 데이터베이스로 바꿔 보조 리전을 추가한다."
        },
        {
          "k": "D",
          "en": "Place Amazon RDS Proxy in front of the cluster so that connections are preserved during failover.",
          "ko": "장애 조치 중 연결이 유지되도록 클러스터 앞에 Amazon RDS Proxy를 둔다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "When an **Aurora Replica** exists, Aurora promotes it to writer automatically, usually within about 30 seconds, because the replica already shares the cluster storage.",
        "ko": "**Aurora 복제본**이 있으면 이미 클러스터 스토리지를 공유하므로 Aurora가 보통 약 30초 안에 자동으로 라이터로 승격합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Backtrack rewinds the database to an earlier point in time; it does not provide failover.",
          "ko": "백트랙은 데이터베이스를 이전 시점으로 되감을 뿐 장애 조치를 제공하지 않습니다."
        },
        "C": {
          "en": "A global database adds a whole Region at a much higher cost, and cross-Region failover is not a 30-second automatic process.",
          "ko": "글로벌 데이터베이스는 리전 전체를 추가해 비용이 훨씬 크고, 리전 간 장애 조치는 30초 자동 과정이 아닙니다."
        },
        "D": {
          "en": "RDS Proxy shortens reconnection time, but without a replica there is still nothing to fail over to, so recovery takes up to 10 minutes.",
          "ko": "RDS Proxy는 재연결 시간을 줄이지만 복제본이 없으면 장애 조치할 대상이 없어 여전히 최대 10분이 걸립니다."
        }
      }
    },
    {
      "id": "real2-v2-41",
      "number": 41,
      "domain": "secure",
      "tags": [
        "Amazon Inspector",
        "Vulnerability Scanning",
        "Amazon ECR"
      ],
      "question": {
        "en": "A company must continuously scan its Amazon EC2 instances and the container images in Amazon ECR for software vulnerabilities (CVEs) and unintended network exposure. When a new CVE is published, existing resources must be rescanned automatically without any agents to manage beyond AWS-provided ones.\nWhich solution will meet these requirements?",
        "ko": "회사는 Amazon EC2 인스턴스와 Amazon ECR의 컨테이너 이미지를 소프트웨어 취약점(CVE)과 의도치 않은 네트워크 노출에 대해 지속적으로 스캔해야 합니다. 새 CVE가 공개되면 기존 리소스가 자동으로 다시 스캔되어야 하며, AWS가 제공하는 것 외에 관리할 에이전트가 없어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Amazon ECR basic scanning on push for all repositories, and run a weekly Systems Manager Run Command scan on the instances.",
          "ko": "모든 리포지토리에 Amazon ECR 기본 푸시 시 스캔을 켜고, 인스턴스에는 매주 Systems Manager Run Command 스캔을 실행한다."
        },
        {
          "k": "B",
          "en": "Enable Amazon GuardDuty with Runtime Monitoring for Amazon EC2 and Amazon ECS.",
          "ko": "Amazon EC2와 Amazon ECS에 대한 런타임 모니터링과 함께 Amazon GuardDuty를 켠다."
        },
        {
          "k": "C",
          "en": "Use AWS Systems Manager Patch Manager to report the patch compliance of the instances and the base images.",
          "ko": "AWS Systems Manager Patch Manager로 인스턴스와 기본 이미지의 패치 규정 준수를 보고한다."
        },
        {
          "k": "D",
          "en": "Enable Amazon Inspector for Amazon EC2 and Amazon ECR scanning.",
          "ko": "Amazon EC2와 Amazon ECR 스캔에 대해 Amazon Inspector를 켠다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Amazon Inspector** continuously scans EC2 instances (through the SSM Agent) and ECR images for CVEs and network reachability, and **automatically rescans** affected resources when new vulnerabilities are published.",
        "ko": "**Amazon Inspector**는 EC2 인스턴스(SSM Agent 사용)와 ECR 이미지를 CVE와 네트워크 도달 가능성에 대해 지속적으로 스캔하고, 새 취약점이 공개되면 영향받는 리소스를 **자동으로 다시 스캔**합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Basic scanning runs only on push, and a weekly custom scan is neither continuous nor triggered by new CVEs.",
          "ko": "기본 스캔은 푸시할 때만 실행되고, 주간 직접 스캔은 지속적이지 않으며 새 CVE로 트리거되지도 않습니다."
        },
        "B": {
          "en": "GuardDuty detects active threats and suspicious behavior, not software vulnerabilities in images and packages.",
          "ko": "GuardDuty는 진행 중인 위협과 의심스러운 동작을 탐지할 뿐 이미지와 패키지의 소프트웨어 취약점을 찾지 않습니다."
        },
        "C": {
          "en": "Patch Manager reports missing OS patches on instances; it does not scan container images or network exposure.",
          "ko": "Patch Manager는 인스턴스의 누락된 OS 패치를 보고할 뿐 컨테이너 이미지나 네트워크 노출을 스캔하지 않습니다."
        }
      }
    },
    {
      "id": "real2-v2-42",
      "number": 42,
      "domain": "performance",
      "tags": [
        "Amazon Data Firehose",
        "Near Real-Time",
        "Data Lake"
      ],
      "question": {
        "en": "A company wants to deliver application logs to an Amazon S3 data lake in near real time. The logs must be converted to Apache Parquet on the way, and the company does not want to manage servers or write consumer applications.\nWhich solution will meet these requirements?",
        "ko": "회사는 애플리케이션 로그를 거의 실시간으로 Amazon S3 데이터 레이크에 보내려 합니다. 로그는 도중에 Apache Parquet로 변환되어야 하며, 회사는 서버를 관리하거나 소비자 애플리케이션을 작성하고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Send the logs to Amazon Kinesis Data Streams, and run a consumer application on Amazon EC2 that converts records and writes them to S3.",
          "ko": "로그를 Amazon Kinesis Data Streams로 보내고, Amazon EC2에서 레코드를 변환해 S3에 쓰는 소비자 애플리케이션을 실행한다."
        },
        {
          "k": "B",
          "en": "Send the logs to Amazon Data Firehose with record format conversion that uses an AWS Glue Data Catalog table schema.",
          "ko": "AWS Glue 데이터 카탈로그 테이블 스키마를 쓰는 레코드 형식 변환과 함께 로그를 Amazon Data Firehose로 보낸다."
        },
        {
          "k": "C",
          "en": "Subscribe an AWS Lambda function to the CloudWatch Logs log groups, and write each batch to S3 as a Parquet file.",
          "ko": "CloudWatch Logs 로그 그룹에 AWS Lambda 함수를 구독시키고, 각 배치를 Parquet 파일로 S3에 쓴다."
        },
        {
          "k": "D",
          "en": "Send the logs to an Amazon MSK cluster, and use a Kafka Connect S3 sink connector with a Parquet converter.",
          "ko": "로그를 Amazon MSK 클러스터로 보내고, Parquet 변환기가 있는 Kafka Connect S3 싱크 커넥터를 쓴다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Amazon Data Firehose** is fully managed, buffers and delivers data to S3 in near real time, and can **convert records to Parquet** by using a schema from the Glue Data Catalog, with no servers or code.",
        "ko": "**Amazon Data Firehose**는 완전 관리형으로 데이터를 버퍼링해 거의 실시간으로 S3에 전달하며, Glue 데이터 카탈로그의 스키마로 **레코드를 Parquet로 변환**할 수 있어 서버나 코드가 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "The company would have to write and run a consumer application on servers it manages.",
          "ko": "회사가 직접 관리하는 서버에서 소비자 애플리케이션을 작성하고 실행해야 합니다."
        },
        "C": {
          "en": "It requires custom conversion code and tends to produce many small files in the data lake.",
          "ko": "직접 변환 코드를 짜야 하고 데이터 레이크에 작은 파일이 많이 생기기 쉽습니다."
        },
        "D": {
          "en": "An MSK cluster and Kafka Connect workers must be sized and managed, which is more overhead than a managed delivery stream.",
          "ko": "MSK 클러스터와 Kafka Connect 워커의 크기 조정과 관리가 필요해 관리형 전송 스트림보다 오버헤드가 큽니다."
        }
      }
    },
    {
      "id": "real2-v2-43",
      "number": 43,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Amazon SQS",
        "EC2 Auto Scaling",
        "Queue-Based Scaling"
      ],
      "question": {
        "en": "A video transcoding application runs on Amazon EC2 instances that poll an Amazon SQS queue. During business hours the queue backlog grows to thousands of messages at unpredictable times, and at night the instances sit idle. The company wants to process the backlog quickly during the day and pay as little as possible at night.\nWhich combination of steps will meet these requirements? (Choose two.)",
        "ko": "동영상 트랜스코딩 애플리케이션이 Amazon SQS 대기열을 폴링하는 Amazon EC2 인스턴스에서 실행됩니다. 업무 시간에는 예측할 수 없는 시점에 대기열 적체가 수천 개로 늘고, 밤에는 인스턴스가 놉니다. 회사는 낮에는 적체를 빨리 처리하고 밤에는 비용을 최소로 내고 싶어 합니다.\n이 요구 사항을 충족하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a target tracking scaling policy on a custom metric of queue backlog per instance.",
          "ko": "인스턴스당 대기열 적체량이라는 사용자 지정 지표에 대상 추적 조정 정책을 쓴다."
        },
        {
          "k": "B",
          "en": "Use a target tracking scaling policy on the average CPU utilization of the Auto Scaling group.",
          "ko": "Auto Scaling 그룹의 평균 CPU 사용률에 대상 추적 조정 정책을 쓴다."
        },
        {
          "k": "C",
          "en": "Set the minimum capacity of the Auto Scaling group to 0.",
          "ko": "Auto Scaling 그룹의 최소 용량을 0으로 설정한다."
        },
        {
          "k": "D",
          "en": "Increase the visibility timeout of the queue to match the longest transcoding time.",
          "ko": "대기열의 가시성 제한 시간을 가장 긴 트랜스코딩 시간에 맞게 늘린다."
        },
        {
          "k": "E",
          "en": "Enable long polling on the queue by setting the receive message wait time to 20 seconds.",
          "ko": "메시지 수신 대기 시간을 20초로 설정해 대기열에 긴 폴링을 켠다."
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "Scaling on **backlog per instance** (ApproximateNumberOfMessagesVisible divided by running instances) adds capacity in proportion to the work waiting. A **minimum capacity of 0** lets the group scale in completely when the queue is empty at night.",
        "ko": "**인스턴스당 적체량**(ApproximateNumberOfMessagesVisible ÷ 실행 중인 인스턴스 수)으로 조정하면 대기 중인 작업에 비례해 용량이 늘어납니다. **최소 용량 0**이면 밤에 대기열이 비었을 때 그룹을 완전히 축소할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Busy transcoding instances show high CPU whether the backlog is 10 or 10,000 messages, so CPU does not reflect the work waiting.",
          "ko": "트랜스코딩 중인 인스턴스는 적체가 10개든 10,000개든 CPU가 높아서 CPU는 대기 중인 작업량을 반영하지 못합니다."
        },
        "D": {
          "en": "A correct visibility timeout prevents duplicate processing, but it does not change capacity or cost.",
          "ko": "적절한 가시성 제한 시간은 중복 처리를 막지만 용량이나 비용을 바꾸지 않습니다."
        },
        "E": {
          "en": "Long polling reduces empty receive requests, but it does not scale the instances.",
          "ko": "긴 폴링은 빈 수신 요청을 줄일 뿐 인스턴스를 조정하지 않습니다."
        }
      }
    },
    {
      "id": "real2-v2-44",
      "number": 44,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Cross-Account",
        "EBS Snapshots"
      ],
      "question": {
        "en": "A company encrypts Amazon EBS snapshots in its production account with a customer managed AWS KMS key. The company must share these snapshots with a separate disaster recovery (DR) account so that volumes can be created there. The snapshots must remain encrypted at all times.\nWhich solution will meet these requirements?",
        "ko": "회사는 운영 계정에서 고객 관리형 AWS KMS 키로 Amazon EBS 스냅샷을 암호화합니다. 회사는 이 스냅샷을 별도의 재해 복구(DR) 계정과 공유해 그곳에서 볼륨을 만들 수 있어야 합니다. 스냅샷은 항상 암호화된 상태여야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Modify the snapshot permissions to share the snapshots with the DR account.",
          "ko": "스냅샷 권한을 수정해 DR 계정과 스냅샷을 공유한다."
        },
        {
          "k": "B",
          "en": "Copy the snapshots by using the AWS managed key aws/ebs, and share the copies with the DR account.",
          "ko": "AWS 관리형 키 aws/ebs로 스냅샷을 복사하고, 복사본을 DR 계정과 공유한다."
        },
        {
          "k": "C",
          "en": "Allow the DR account to use the customer managed key in the key policy, and share the snapshots with the DR account.",
          "ko": "키 정책에서 DR 계정이 고객 관리형 키를 쓸 수 있게 허용하고, DR 계정과 스냅샷을 공유한다."
        },
        {
          "k": "D",
          "en": "Create an IAM role in the DR account that has kms:Decrypt permission on the production key, and share the snapshots.",
          "ko": "DR 계정에 운영 키에 대한 kms:Decrypt 권한이 있는 IAM 역할을 만들고, 스냅샷을 공유한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "To use a snapshot encrypted with a **customer managed key** in another account, the snapshot must be shared **and** the **key policy** must allow that account to use the key. The DR account can then create volumes or copy the snapshot with its own key.",
        "ko": "**고객 관리형 키**로 암호화된 스냅샷을 다른 계정에서 쓰려면 스냅샷을 공유하고, **키 정책**에서 그 계정이 키를 쓸 수 있게 허용해야 합니다. 그러면 DR 계정이 볼륨을 만들거나 자기 키로 스냅샷을 복사할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Without permission to use the key, the DR account cannot decrypt the shared snapshot to create volumes.",
          "ko": "키 사용 권한이 없으면 DR 계정이 공유된 스냅샷을 복호화해 볼륨을 만들 수 없습니다."
        },
        "B": {
          "en": "Snapshots encrypted with an AWS managed key cannot be shared with other accounts.",
          "ko": "AWS 관리형 키로 암호화된 스냅샷은 다른 계정과 공유할 수 없습니다."
        },
        "D": {
          "en": "An IAM policy in the DR account is not enough; the key policy in the production account must also grant the DR account access.",
          "ko": "DR 계정의 IAM 정책만으로는 부족하고, 운영 계정의 키 정책도 DR 계정에 접근을 허용해야 합니다."
        }
      }
    },
    {
      "id": "real2-v2-45",
      "number": 45,
      "domain": "cost",
      "tags": [
        "Amazon EC2",
        "Instance Scheduling",
        "Development Environment"
      ],
      "question": {
        "en": "A company's development and test EC2 instances run 24 hours a day, 7 days a week, but developers use them only from 8 AM to 8 PM on weekdays. The instances use EBS root volumes and can be stopped safely. Developers need the instances and their data to persist between working days.\nWhich solution will reduce costs the MOST?",
        "ko": "회사의 개발·테스트 EC2 인스턴스는 연중무휴로 실행되지만, 개발자는 평일 오전 8시부터 오후 8시까지만 사용합니다. 인스턴스는 EBS 루트 볼륨을 쓰며 안전하게 중지할 수 있습니다. 개발자는 근무일 사이에도 인스턴스와 데이터가 유지되어야 합니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Purchase 1-year Standard Reserved Instances for all the development and test instances.",
          "ko": "모든 개발·테스트 인스턴스에 대해 1년 표준 예약 인스턴스를 구매한다."
        },
        {
          "k": "B",
          "en": "Use the Instance Scheduler on AWS to start the instances at 8 AM and stop them at 8 PM on weekdays.",
          "ko": "AWS의 Instance Scheduler로 평일 오전 8시에 인스턴스를 시작하고 오후 8시에 중지한다."
        },
        {
          "k": "C",
          "en": "Replace the instances with Spot Instances that use the same instance types.",
          "ko": "인스턴스를 같은 유형의 스팟 인스턴스로 바꾼다."
        },
        {
          "k": "D",
          "en": "Purchase a 3-year Compute Savings Plan that covers the current hourly spend of the instances.",
          "ko": "인스턴스의 현재 시간당 지출을 커버하는 3년 Compute Savings Plan을 구매한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "The instances are needed for 60 of the 168 hours in a week. **Scheduling** them to run only during working hours removes about 64% of the compute cost, which is more than a 1-year commitment discount on 24/7 usage.",
        "ko": "인스턴스는 일주일 168시간 중 60시간만 필요합니다. 근무 시간에만 실행되도록 **예약**하면 컴퓨팅 비용의 약 64%가 사라져, 24시간 사용에 대한 1년 약정 할인보다 크게 절감됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Reserved Instances are billed for every hour, including the 108 idle hours each week.",
          "ko": "예약 인스턴스는 매주 108시간의 유휴 시간을 포함해 모든 시간에 과금됩니다."
        },
        "C": {
          "en": "Spot Instances can be interrupted during the workday, and the developers need predictable environments.",
          "ko": "스팟 인스턴스는 근무 중에도 중단될 수 있고, 개발자에게는 예측 가능한 환경이 필요합니다."
        },
        "D": {
          "en": "A Savings Plan discounts the 24/7 usage but still pays for idle hours, so it saves less than stopping the instances.",
          "ko": "Savings Plan은 24시간 사용을 할인하지만 유휴 시간도 계속 내므로 인스턴스를 중지하는 것보다 덜 절감됩니다."
        }
      }
    },
    {
      "id": "real2-v2-46",
      "number": 46,
      "domain": "performance",
      "tags": [
        "Amazon EMR",
        "Apache Spark",
        "Big Data"
      ],
      "question": {
        "en": "A data engineering team runs existing Apache Spark and Apache Hive jobs on an on-premises Hadoop cluster that processes 200 TB every night. The team wants to move the jobs to AWS with minimal code changes and wants to use Amazon S3 as the storage layer.\nWhich solution will meet these requirements?",
        "ko": "데이터 엔지니어링팀은 매일 밤 200TB를 처리하는 온프레미스 Hadoop 클러스터에서 기존 Apache Spark와 Apache Hive 작업을 실행합니다. 팀은 코드 변경을 최소화해 작업을 AWS로 옮기고, Amazon S3를 스토리지 계층으로 쓰려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Rewrite the jobs as AWS Glue ETL jobs that use Glue DynamicFrames and the Glue Data Catalog.",
          "ko": "작업을 Glue DynamicFrame과 Glue 데이터 카탈로그를 쓰는 AWS Glue ETL 작업으로 다시 작성한다."
        },
        {
          "k": "B",
          "en": "Load the data into Amazon Redshift and convert the Spark and Hive logic to SQL stored procedures.",
          "ko": "데이터를 Amazon Redshift에 적재하고 Spark와 Hive 로직을 SQL 저장 프로시저로 변환한다."
        },
        {
          "k": "C",
          "en": "Run the Hive queries in Amazon Athena and convert the Spark jobs to AWS Lambda functions.",
          "ko": "Hive 쿼리는 Amazon Athena에서 실행하고 Spark 작업은 AWS Lambda 함수로 변환한다."
        },
        {
          "k": "D",
          "en": "Run the jobs on an Amazon EMR cluster that uses EMRFS to read from and write to Amazon S3.",
          "ko": "EMRFS로 Amazon S3를 읽고 쓰는 Amazon EMR 클러스터에서 작업을 실행한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Amazon EMR** runs Spark and Hive natively, so existing jobs move with minimal changes. **EMRFS** lets the jobs use Amazon S3 directly as their storage instead of HDFS.",
        "ko": "**Amazon EMR**은 Spark와 Hive를 그대로 실행하므로 기존 작업을 최소한의 변경으로 옮길 수 있습니다. **EMRFS**로 작업이 HDFS 대신 Amazon S3를 바로 스토리지로 씁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Glue runs Spark, but rewriting the jobs with Glue-specific APIs is more change than needed, and Hive jobs do not run as-is.",
          "ko": "Glue도 Spark를 실행하지만 Glue 전용 API로 다시 쓰는 것은 필요 이상의 변경이고 Hive 작업은 그대로 실행되지 않습니다."
        },
        "B": {
          "en": "Converting Spark and Hive logic to SQL procedures is a major rewrite.",
          "ko": "Spark와 Hive 로직을 SQL 프로시저로 바꾸는 것은 대규모 재작성입니다."
        },
        "C": {
          "en": "Lambda's 15-minute limit and memory limits make it unsuitable for 200 TB Spark processing, and the jobs would have to be rewritten.",
          "ko": "Lambda는 15분 제한과 메모리 제한 때문에 200TB Spark 처리에 맞지 않고, 작업을 다시 작성해야 합니다."
        }
      }
    },
    {
      "id": "real2-v2-47",
      "number": 47,
      "domain": "performance",
      "tags": [
        "Amazon OpenSearch Service",
        "Full-Text Search",
        "Amazon DynamoDB"
      ],
      "question": {
        "en": "An online marketplace stores product listings in Amazon DynamoDB. Customers need fast full-text search across millions of listings with relevance ranking, fuzzy matching, and faceted filters. Search results must reflect listing changes within seconds.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "온라인 마켓플레이스는 상품 목록을 Amazon DynamoDB에 저장합니다. 고객은 수백만 개 목록에서 관련도 순위, 유사 일치, 패싯 필터가 있는 빠른 전문 검색이 필요합니다. 검색 결과는 몇 초 안에 목록 변경을 반영해야 합니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use the DynamoDB zero-ETL integration with Amazon OpenSearch Service, and run searches against the OpenSearch domain.",
          "ko": "Amazon OpenSearch Service와의 DynamoDB 제로 ETL 통합을 쓰고, OpenSearch 도메인에 대해 검색을 실행한다."
        },
        {
          "k": "B",
          "en": "Run Scan operations with a FilterExpression that uses the contains function on the title and description attributes.",
          "ko": "제목과 설명 속성에 contains 함수를 쓰는 FilterExpression으로 Scan 작업을 실행한다."
        },
        {
          "k": "C",
          "en": "Create global secondary indexes on the title and category attributes, and query them with begins_with conditions.",
          "ko": "제목과 카테고리 속성에 글로벌 보조 인덱스를 만들고 begins_with 조건으로 쿼리한다."
        },
        {
          "k": "D",
          "en": "Export the table to Amazon S3 every hour, and index the export with Amazon Kendra.",
          "ko": "테이블을 매시간 Amazon S3로 내보내고 Amazon Kendra로 내보낸 데이터를 인덱싱한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Amazon OpenSearch Service** provides relevance ranking, fuzzy matching, and facets. The **zero-ETL integration** keeps the index in sync with DynamoDB within seconds without custom pipelines.",
        "ko": "**Amazon OpenSearch Service**는 관련도 순위, 유사 일치, 패싯을 제공합니다. **제로 ETL 통합**은 직접 만든 파이프라인 없이 몇 초 안에 인덱스를 DynamoDB와 동기화합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Scans read the whole table for every search, which is slow and expensive, and contains provides no ranking or fuzzy matching.",
          "ko": "Scan은 검색할 때마다 테이블 전체를 읽어 느리고 비싸며, contains는 순위나 유사 일치를 제공하지 않습니다."
        },
        "C": {
          "en": "Indexes support exact and prefix matches only, not full-text relevance or fuzzy search.",
          "ko": "인덱스는 정확히 일치하거나 접두사 일치만 지원할 뿐 전문 관련도나 유사 검색은 안 됩니다."
        },
        "D": {
          "en": "Hourly exports cannot reflect changes within seconds, and Kendra is designed for enterprise document search rather than product catalogs.",
          "ko": "매시간 내보내기로는 몇 초 안에 변경을 반영할 수 없고, Kendra는 상품 카탈로그가 아니라 기업 문서 검색용입니다."
        }
      }
    },
    {
      "id": "real2-v2-48",
      "number": 48,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "Presigned URL",
        "Temporary Access"
      ],
      "question": {
        "en": "A photo-printing service stores each customer's order files in a private Amazon S3 bucket. After payment, the customer must be able to download the high-resolution files through a link for 24 hours without having AWS credentials. The bucket must stay private, and the company wants a solution without additional infrastructure.\nWhich solution will meet these requirements?",
        "ko": "사진 인화 서비스는 고객별 주문 파일을 비공개 Amazon S3 버킷에 저장합니다. 결제 후 고객은 AWS 자격 증명 없이 링크로 24시간 동안 고해상도 파일을 내려받을 수 있어야 합니다. 버킷은 비공개로 유지해야 하며, 회사는 추가 인프라 없는 솔루션을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Make the order objects public with an object ACL, and remove the ACL after 24 hours with a scheduled AWS Lambda function.",
          "ko": "객체 ACL로 주문 객체를 공개로 만들고, 예약된 AWS Lambda 함수로 24시간 후 ACL을 제거한다."
        },
        {
          "k": "B",
          "en": "Create an Amazon Cognito identity pool that allows unauthenticated identities to read objects in the bucket.",
          "ko": "인증되지 않은 자격 증명이 버킷의 객체를 읽을 수 있게 허용하는 Amazon Cognito 자격 증명 풀을 만든다."
        },
        {
          "k": "C",
          "en": "Generate an S3 presigned URL for each file with an expiration of 24 hours, and send the URLs to the customer.",
          "ko": "파일마다 만료 시간이 24시간인 S3 미리 서명된 URL을 생성해 고객에게 보낸다."
        },
        {
          "k": "D",
          "en": "Add a bucket policy that allows s3:GetObject only when the request's aws:Referer header matches the company website.",
          "ko": "요청의 aws:Referer 헤더가 회사 웹사이트와 일치할 때만 s3:GetObject를 허용하는 버킷 정책을 추가한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **presigned URL** grants time-limited access to a specific private object by using the signer's permissions, so the customer needs no AWS credentials and the bucket stays private.",
        "ko": "**미리 서명된 URL**은 서명한 주체의 권한으로 특정 비공개 객체에 기한이 있는 접근을 허용하므로, 고객은 AWS 자격 증명이 필요 없고 버킷은 비공개로 유지됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Public objects can be downloaded by anyone who finds the URL, and the bucket is no longer private during that time.",
          "ko": "공개 객체는 URL을 아는 누구나 내려받을 수 있고, 그동안 버킷은 더 이상 비공개가 아닙니다."
        },
        "B": {
          "en": "Unauthenticated identities would let anyone read every object in the bucket, not just one customer's files.",
          "ko": "인증되지 않은 자격 증명은 한 고객의 파일이 아니라 누구에게나 버킷의 모든 객체를 읽게 합니다."
        },
        "D": {
          "en": "The Referer header is easily spoofed, so it is not access control, and it does not expire after 24 hours.",
          "ko": "Referer 헤더는 쉽게 위조되어 접근 제어가 아니며, 24시간 후 만료되지도 않습니다."
        }
      }
    },
    {
      "id": "real2-v2-49",
      "number": 49,
      "domain": "cost",
      "tags": [
        "Choose two",
        "CI/CD",
        "Build Fleet",
        "Spot Instances"
      ],
      "question": {
        "en": "A company's CI pipeline runs builds on 20 On-Demand EC2 instances that run 24 hours a day, 7 days a week. Builds run only during business hours, and an interrupted build can simply be retried. The company wants to reduce the cost of the build fleet as much as possible.\nWhich combination of actions will meet these requirements? (Choose two.)",
        "ko": "회사의 CI 파이프라인은 연중무휴로 실행되는 온디맨드 EC2 인스턴스 20대에서 빌드를 실행합니다. 빌드는 업무 시간에만 있고, 중단된 빌드는 다시 시도하면 됩니다. 회사는 빌드 플릿 비용을 최대한 줄이려 합니다.\n이 요구 사항을 충족하는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Purchase a 1-year Compute Savings Plan that covers all 20 instances running 24/7.",
          "ko": "20대가 24시간 실행되는 것을 커버하는 1년 Compute Savings Plan을 구매한다."
        },
        {
          "k": "B",
          "en": "Replace the instances with burstable T3 instances in unlimited mode.",
          "ko": "인스턴스를 unlimited 모드의 버스트 가능 T3 인스턴스로 바꾼다."
        },
        {
          "k": "C",
          "en": "Run the build agents on Spot Instances across several instance types.",
          "ko": "여러 인스턴스 유형의 스팟 인스턴스에서 빌드 에이전트를 실행한다."
        },
        {
          "k": "D",
          "en": "Scale the build fleet to zero outside business hours by using scheduled actions in an Auto Scaling group.",
          "ko": "Auto Scaling 그룹의 예약 작업으로 업무 시간 외에는 빌드 플릿을 0으로 축소한다."
        },
        {
          "k": "E",
          "en": "Store the build artifacts in S3 Standard-IA instead of S3 Standard.",
          "ko": "빌드 산출물을 S3 Standard 대신 S3 Standard-IA에 저장한다."
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": {
        "en": "Interruptible, retryable builds are ideal for **Spot Instances** (up to 90% off). **Scaling to zero** outside business hours stops paying for idle capacity entirely.",
        "ko": "중단돼도 다시 시도하면 되는 빌드는 **스팟 인스턴스**(최대 90% 할인)에 이상적입니다. 업무 시간 외에 **0으로 축소**하면 유휴 용량에 대한 비용이 아예 사라집니다."
      },
      "why_wrong": {
        "A": {
          "en": "A Savings Plan discounts usage but commits the company to paying for instances that are idle most of the week.",
          "ko": "Savings Plan은 사용량을 할인하지만 일주일 대부분 놀고 있는 인스턴스에 대한 지출을 약정하게 됩니다."
        },
        "B": {
          "en": "CPU-heavy builds exceed the T3 baseline, so unlimited mode adds surplus credit charges and the fleet still runs 24/7.",
          "ko": "CPU를 많이 쓰는 빌드는 T3 기준 성능을 넘어 unlimited 모드에서 추가 크레딧 요금이 붙고, 플릿은 여전히 24시간 실행됩니다."
        },
        "E": {
          "en": "Artifact storage is a small part of the cost, and Standard-IA adds retrieval fees for artifacts that are read soon after they are built.",
          "ko": "산출물 스토리지는 비용의 작은 부분이고, 빌드 직후 읽는 산출물에는 Standard-IA 검색 요금이 붙습니다."
        }
      }
    },
    {
      "id": "real2-v2-50",
      "number": 50,
      "domain": "resilient",
      "tags": [
        "Serverless",
        "Amazon API Gateway",
        "AWS Lambda"
      ],
      "question": {
        "en": "A startup is building a new REST API. The API must be highly available across multiple Availability Zones by default, must scale automatically from zero to thousands of requests per second, and must cost nothing in compute when there is no traffic. The team does not want to manage servers, clusters, or container images.\nWhich solution will meet these requirements?",
        "ko": "스타트업이 새 REST API를 만들고 있습니다. API는 기본적으로 여러 가용 영역에 걸쳐 고가용성이어야 하고, 0에서 초당 수천 요청까지 자동으로 확장되어야 하며, 트래픽이 없을 때는 컴퓨팅 비용이 없어야 합니다. 팀은 서버, 클러스터, 컨테이너 이미지를 관리하고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon API Gateway with AWS Lambda functions and Amazon DynamoDB",
          "ko": "Amazon API Gateway, AWS Lambda 함수, Amazon DynamoDB"
        },
        {
          "k": "B",
          "en": "An Application Load Balancer in front of an Amazon ECS service on AWS Fargate with service auto scaling",
          "ko": "서비스 Auto Scaling을 쓰는 AWS Fargate 기반 Amazon ECS 서비스 앞의 Application Load Balancer"
        },
        {
          "k": "C",
          "en": "AWS Elastic Beanstalk with a load-balanced environment that uses an Auto Scaling group across multiple AZs",
          "ko": "여러 AZ에 걸친 Auto Scaling 그룹을 쓰는 로드 밸런싱 환경의 AWS Elastic Beanstalk"
        },
        {
          "k": "D",
          "en": "Amazon Lightsail container service with three nodes and a Lightsail load balancer",
          "ko": "노드 3개의 Amazon Lightsail 컨테이너 서비스와 Lightsail 로드 밸런서"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**API Gateway** and **Lambda** are multi-AZ by default, scale per request from zero, and bill only for requests and execution time. **DynamoDB** is also serverless and highly available.",
        "ko": "**API Gateway**와 **Lambda**는 기본적으로 다중 AZ이고 0부터 요청 단위로 확장되며, 요청과 실행 시간에 대해서만 과금됩니다. **DynamoDB**도 서버리스이고 고가용성입니다."
      },
      "why_wrong": {
        "B": {
          "en": "Fargate tasks keep running and billing when idle, and the team must build and manage container images.",
          "ko": "Fargate 작업은 유휴 상태에도 계속 실행되며 과금되고, 팀이 컨테이너 이미지를 만들고 관리해야 합니다."
        },
        "C": {
          "en": "Elastic Beanstalk runs EC2 instances that are billed continuously and must be maintained, even if the platform is managed.",
          "ko": "Elastic Beanstalk는 플랫폼이 관리되더라도 계속 과금되는 EC2 인스턴스를 실행하며 유지 관리가 필요합니다."
        },
        "D": {
          "en": "Lightsail nodes are billed continuously, do not scale from zero, and require container images.",
          "ko": "Lightsail 노드는 계속 과금되고 0부터 확장되지 않으며 컨테이너 이미지가 필요합니다."
        }
      }
    },
    {
      "id": "real2-v2-51",
      "number": 51,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "SSE-KMS",
        "Default Encryption"
      ],
      "question": {
        "en": "A regulation requires that all objects stored in a specific Amazon S3 bucket be encrypted with a specific customer managed AWS KMS key, even when the uploading application does not specify any encryption settings. Several teams upload to the bucket by using different tools.\nWhich solution will meet these requirements with the LEAST effort?",
        "ko": "규정상 특정 Amazon S3 버킷에 저장되는 모든 객체는 업로드하는 애플리케이션이 암호화 설정을 지정하지 않더라도 특정 고객 관리형 AWS KMS 키로 암호화되어야 합니다. 여러 팀이 서로 다른 도구로 이 버킷에 업로드합니다.\n가장 적은 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a bucket policy that denies s3:PutObject requests that do not include the x-amz-server-side-encryption header.",
          "ko": "x-amz-server-side-encryption 헤더가 없는 s3:PutObject 요청을 거부하는 버킷 정책을 추가한다."
        },
        {
          "k": "B",
          "en": "Configure an S3 event notification that invokes an AWS Lambda function to copy each new object onto itself with SSE-KMS.",
          "ko": "새 객체마다 SSE-KMS로 자기 자신에게 복사하는 AWS Lambda 함수를 호출하는 S3 이벤트 알림을 구성한다."
        },
        {
          "k": "C",
          "en": "Configure default bucket encryption with SSE-KMS that uses the customer managed key, and enable S3 Bucket Keys.",
          "ko": "고객 관리형 키를 쓰는 SSE-KMS로 버킷 기본 암호화를 구성하고 S3 버킷 키를 켠다."
        },
        {
          "k": "D",
          "en": "Require all teams to use the Amazon S3 Encryption Client to encrypt objects with the key before uploading.",
          "ko": "모든 팀이 업로드 전에 Amazon S3 Encryption Client로 키를 써서 객체를 암호화하도록 요구한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Default bucket encryption** with **SSE-KMS** encrypts every object that arrives without encryption settings by using the specified key, with no change to the uploading tools. **S3 Bucket Keys** reduce the KMS request cost.",
        "ko": "**SSE-KMS** **버킷 기본 암호화**는 암호화 설정 없이 들어오는 모든 객체를 지정한 키로 암호화하며, 업로드 도구를 바꿀 필요가 없습니다. **S3 버킷 키**는 KMS 요청 비용을 줄입니다."
      },
      "why_wrong": {
        "A": {
          "en": "The policy rejects uploads that lack the header instead of encrypting them, so every team must change its tools.",
          "ko": "정책은 헤더가 없는 업로드를 암호화하는 대신 거부하므로 모든 팀이 도구를 바꿔야 합니다."
        },
        "B": {
          "en": "Objects are briefly stored without the required key, and the function adds code and cost to maintain.",
          "ko": "객체가 잠시 요구된 키 없이 저장되고, 함수가 유지해야 할 코드와 비용을 늘립니다."
        },
        "D": {
          "en": "Client-side encryption requires every team to change its tools, which is the most effort.",
          "ko": "클라이언트 측 암호화는 모든 팀이 도구를 바꿔야 해서 노력이 가장 큽니다."
        }
      }
    },
    {
      "id": "real2-v2-52",
      "number": 52,
      "domain": "cost",
      "tags": [
        "AWS Storage Gateway",
        "Tape Gateway",
        "Backup"
      ],
      "question": {
        "en": "A company backs up on-premises servers to a physical tape library and ships the tapes to an offsite vault. The tape hardware is reaching end of life. The company must keep its existing tape-based backup software and processes unchanged and wants to store the backups durably in AWS at the lowest cost.\nWhich solution will meet these requirements?",
        "ko": "회사는 온프레미스 서버를 물리 테이프 라이브러리에 백업하고 테이프를 외부 보관소로 보냅니다. 테이프 하드웨어는 수명이 다해 갑니다. 회사는 기존 테이프 기반 백업 소프트웨어와 절차를 그대로 유지해야 하며, 백업을 가장 낮은 비용으로 AWS에 내구성 있게 저장하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Deploy an Amazon S3 File Gateway, and point the backup software at the SMB share that the gateway provides.",
          "ko": "Amazon S3 파일 게이트웨이를 배포하고, 백업 소프트웨어가 게이트웨이의 SMB 공유를 가리키게 한다."
        },
        {
          "k": "B",
          "en": "Deploy a Tape Gateway, and archive the virtual tapes to S3 Glacier Deep Archive.",
          "ko": "테이프 게이트웨이를 배포하고, 가상 테이프를 S3 Glacier Deep Archive에 보관한다."
        },
        {
          "k": "C",
          "en": "Copy the backup files to an AWS Snowball Edge device each month, and ship it to AWS for import into S3 Glacier.",
          "ko": "매달 백업 파일을 AWS Snowball Edge 디바이스에 복사하고 AWS로 보내 S3 Glacier로 가져온다."
        },
        {
          "k": "D",
          "en": "Use AWS DataSync to transfer the backup files to an S3 bucket that has a lifecycle rule to S3 Glacier Deep Archive.",
          "ko": "AWS DataSync로 백업 파일을 S3 Glacier Deep Archive 수명 주기 규칙이 있는 S3 버킷으로 전송한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **Tape Gateway** presents an iSCSI **virtual tape library**, so existing backup software works unchanged. Archived virtual tapes are stored in **S3 Glacier Deep Archive** at very low cost.",
        "ko": "**테이프 게이트웨이**는 iSCSI **가상 테이프 라이브러리**로 보이므로 기존 백업 소프트웨어가 그대로 동작합니다. 보관된 가상 테이프는 **S3 Glacier Deep Archive**에 매우 저렴하게 저장됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "The backup jobs would have to change from tape targets to file targets, which changes the existing processes.",
          "ko": "백업 작업의 대상을 테이프에서 파일로 바꿔야 해서 기존 절차가 바뀝니다."
        },
        "C": {
          "en": "Monthly shipments replace the tape shipping with a new manual process, and backups are not in AWS until each device arrives.",
          "ko": "매달 배송은 테이프 배송을 새로운 수동 절차로 바꿀 뿐이고, 디바이스가 도착할 때까지 백업이 AWS에 없습니다."
        },
        "D": {
          "en": "The backup software would have to write to disk instead of tape, and DataSync adds a new transfer process.",
          "ko": "백업 소프트웨어가 테이프 대신 디스크에 써야 하고, DataSync로 새 전송 절차가 추가됩니다."
        }
      }
    },
    {
      "id": "real2-v2-53",
      "number": 53,
      "domain": "secure",
      "tags": [
        "AWS IAM",
        "Permissions Boundary",
        "Delegated Administration"
      ],
      "question": {
        "en": "Developers must be able to create IAM roles for their own AWS Lambda functions. The security team wants to ensure that any role a developer creates can never have more permissions than a defined set, even if the developer attaches the AdministratorAccess policy to the role.\nWhich solution will meet these requirements?",
        "ko": "개발자는 자신의 AWS Lambda 함수용 IAM 역할을 직접 만들 수 있어야 합니다. 보안팀은 개발자가 역할에 AdministratorAccess 정책을 연결하더라도, 개발자가 만든 역할이 정해진 권한 집합보다 더 많은 권한을 갖지 못하게 하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a permissions boundary policy, and allow developers to create roles only when that boundary is attached by using the iam:PermissionsBoundary condition key.",
          "ko": "권한 경계 정책을 만들고, iam:PermissionsBoundary 조건 키로 그 경계가 연결된 경우에만 개발자가 역할을 만들 수 있게 허용한다."
        },
        {
          "k": "B",
          "en": "Attach a service control policy (SCP) to the developers' account that denies iam:CreateRole and iam:AttachRolePolicy.",
          "ko": "개발자 계정에 iam:CreateRole과 iam:AttachRolePolicy를 거부하는 서비스 제어 정책(SCP)을 연결한다."
        },
        {
          "k": "C",
          "en": "Require developers to validate every role policy with IAM Access Analyzer policy validation before creating the role.",
          "ko": "개발자가 역할을 만들기 전에 모든 역할 정책을 IAM Access Analyzer 정책 검증으로 확인하도록 요구한다."
        },
        {
          "k": "D",
          "en": "Create an AWS Config rule that detects roles with AdministratorAccess attached, and delete them with an automatic remediation.",
          "ko": "AdministratorAccess가 연결된 역할을 탐지하는 AWS Config 규칙을 만들고 자동 수정으로 삭제한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **permissions boundary** sets the maximum permissions a role can have; effective permissions are the intersection of the boundary and the identity policies. Requiring the boundary through the **iam:PermissionsBoundary** condition enforces it on every role developers create.",
        "ko": "**권한 경계**는 역할이 가질 수 있는 최대 권한을 정하며, 실제 권한은 경계와 자격 증명 정책의 교집합입니다. **iam:PermissionsBoundary** 조건으로 경계를 요구하면 개발자가 만드는 모든 역할에 강제됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "This stops developers from creating roles at all, which violates the requirement.",
          "ko": "개발자가 역할을 아예 만들 수 없게 되어 요구 사항을 위반합니다."
        },
        "C": {
          "en": "Policy validation gives advice and is not enforced; developers can still create over-privileged roles.",
          "ko": "정책 검증은 조언일 뿐 강제되지 않아 개발자가 여전히 권한이 과한 역할을 만들 수 있습니다."
        },
        "D": {
          "en": "This reacts after the role already exists and can be used, and it only catches one policy.",
          "ko": "역할이 이미 만들어져 쓸 수 있게 된 뒤에 대응하고, 한 가지 정책만 잡아냅니다."
        }
      }
    },
    {
      "id": "real2-v2-54",
      "number": 54,
      "domain": "resilient",
      "tags": [
        "Amazon EventBridge",
        "Archive and Replay",
        "Event-Driven Architecture"
      ],
      "question": {
        "en": "A company routes order events to several consumers through an Amazon EventBridge custom event bus. A bug in one consumer corrupted its data for 2 hours, although the consumer received every event successfully. After the bug is fixed, the company must resend the events from that 2-hour window to the fixed consumer, with minimal custom code.\nWhich solution will meet these requirements?",
        "ko": "회사는 Amazon EventBridge 사용자 지정 이벤트 버스로 주문 이벤트를 여러 소비자에게 라우팅합니다. 한 소비자의 버그로 2시간 동안 데이터가 손상되었지만, 소비자는 모든 이벤트를 정상적으로 받았습니다. 버그를 고친 뒤 회사는 그 2시간 동안의 이벤트를 수정된 소비자에게 다시 보내야 하며, 직접 작성하는 코드는 최소화해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure an Amazon SQS dead-letter queue on the consumer's rule target, and redrive the messages from the dead-letter queue.",
          "ko": "소비자 규칙 대상에 Amazon SQS 배달 못한 편지 대기열을 구성하고, DLQ의 메시지를 재드라이브한다."
        },
        {
          "k": "B",
          "en": "Look up the events in AWS CloudTrail event history, and republish them to the event bus with a script.",
          "ko": "AWS CloudTrail 이벤트 기록에서 이벤트를 조회하고, 스크립트로 이벤트 버스에 다시 게시한다."
        },
        {
          "k": "C",
          "en": "Add an Amazon Kinesis Data Streams target with 7-day retention to the rule, and rebuild the consumer to read from the stream.",
          "ko": "규칙에 7일 보존의 Amazon Kinesis Data Streams 대상을 추가하고, 소비자를 스트림에서 읽도록 다시 만든다."
        },
        {
          "k": "D",
          "en": "Enable an archive on the event bus, and start a replay for the 2-hour window that targets the fixed consumer's rule.",
          "ko": "이벤트 버스에 아카이브를 켜고, 수정된 소비자의 규칙을 대상으로 2시간 구간의 재생을 시작한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "An EventBridge **archive** stores events that match a pattern, and a **replay** resends archived events from a chosen time window to specific rules, with no custom code.",
        "ko": "EventBridge **아카이브**는 패턴에 맞는 이벤트를 저장하고, **재생(replay)**은 선택한 시간 구간의 보관 이벤트를 특정 규칙으로 다시 보내며 직접 코드가 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A dead-letter queue only receives events that failed delivery; these events were delivered successfully.",
          "ko": "DLQ는 전달에 실패한 이벤트만 받는데, 이 이벤트들은 정상적으로 전달되었습니다."
        },
        "B": {
          "en": "CloudTrail does not record the payloads of custom events put on the bus, and republishing requires a custom script.",
          "ko": "CloudTrail은 버스에 게시된 사용자 지정 이벤트의 페이로드를 기록하지 않고, 다시 게시하려면 직접 스크립트가 필요합니다."
        },
        "C": {
          "en": "It would help only for future events and requires redesigning the consumer, which is much more custom work.",
          "ko": "앞으로의 이벤트에만 도움이 되고 소비자를 다시 설계해야 해서 직접 작업이 훨씬 많습니다."
        }
      }
    },
    {
      "id": "real2-v2-55",
      "number": 55,
      "domain": "performance",
      "tags": [
        "Network Load Balancer",
        "Static IP",
        "Ultra-Low Latency"
      ],
      "question": {
        "en": "A financial trading platform needs a load balancer for TCP traffic that handles millions of requests per second with ultra-low latency. Partners must add the load balancer's addresses to their firewall allow lists, so it must provide one static IP address per Availability Zone.\nWhich solution will meet these requirements?",
        "ko": "금융 거래 플랫폼에는 초저지연으로 초당 수백만 요청을 처리하는 TCP 트래픽용 로드 밸런서가 필요합니다. 파트너가 방화벽 허용 목록에 로드 밸런서 주소를 추가해야 하므로, 가용 영역마다 고정 IP 주소 하나를 제공해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "An Application Load Balancer with a TCP listener and cross-zone load balancing",
          "ko": "TCP 리스너와 교차 영역 로드 밸런싱을 쓰는 Application Load Balancer"
        },
        {
          "k": "B",
          "en": "A Network Load Balancer with an Elastic IP address assigned in each Availability Zone",
          "ko": "가용 영역마다 탄력적 IP 주소를 할당한 Network Load Balancer"
        },
        {
          "k": "C",
          "en": "An AWS Global Accelerator standard accelerator in front of an Application Load Balancer",
          "ko": "Application Load Balancer 앞의 AWS Global Accelerator 표준 액셀러레이터"
        },
        {
          "k": "D",
          "en": "A Gateway Load Balancer with a target group of the trading servers",
          "ko": "거래 서버를 대상 그룹으로 하는 Gateway Load Balancer"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **Network Load Balancer** works at Layer 4, handles millions of requests per second with very low latency, and supports one **Elastic IP address per Availability Zone**.",
        "ko": "**Network Load Balancer**는 4계층에서 동작해 매우 낮은 지연으로 초당 수백만 요청을 처리하고, **가용 영역마다 탄력적 IP 주소 하나**를 지원합니다."
      },
      "why_wrong": {
        "A": {
          "en": "ALBs do not support TCP listeners or static IP addresses; their IP addresses change over time.",
          "ko": "ALB는 TCP 리스너나 고정 IP를 지원하지 않고, IP 주소가 시간에 따라 바뀝니다."
        },
        "C": {
          "en": "Global Accelerator provides two static anycast IPs for the whole accelerator, not one per AZ, and an ALB adds Layer 7 processing latency.",
          "ko": "Global Accelerator는 AZ마다가 아니라 액셀러레이터 전체에 고정 애니캐스트 IP 2개를 주고, ALB는 7계층 처리 지연을 더합니다."
        },
        "D": {
          "en": "Gateway Load Balancers are for inserting third-party virtual appliances such as firewalls, not for serving application traffic.",
          "ko": "Gateway Load Balancer는 방화벽 같은 서드파티 가상 어플라이언스를 끼워 넣기 위한 것이지 애플리케이션 트래픽 제공용이 아닙니다."
        }
      }
    },
    {
      "id": "real2-v2-56",
      "number": 56,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Point-in-Time Recovery",
        "Automated Backups"
      ],
      "question": {
        "en": "At 14:05, a developer ran a DELETE statement without a WHERE clause on a production Amazon RDS for MySQL table. The DB instance is a Multi-AZ deployment with one read replica, and automated backups are enabled with 7-day retention. The company must recover the data as it was immediately before the mistake.\nWhich solution will meet these requirements?",
        "ko": "14:05에 개발자가 운영 중인 Amazon RDS for MySQL 테이블에 WHERE 절 없이 DELETE 문을 실행했습니다. DB 인스턴스는 읽기 복제본 하나가 있는 다중 AZ 배포이고, 자동 백업은 7일 보존으로 켜져 있습니다. 회사는 실수 직전 상태의 데이터를 복구해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Restore the most recent automated snapshot to a new DB instance.",
          "ko": "가장 최근 자동 스냅샷을 새 DB 인스턴스로 복원한다."
        },
        {
          "k": "B",
          "en": "Promote the read replica to a standalone DB instance and point the application to it.",
          "ko": "읽기 복제본을 독립 DB 인스턴스로 승격하고 애플리케이션이 그것을 가리키게 한다."
        },
        {
          "k": "C",
          "en": "Perform a point-in-time restore to 14:04 into a new DB instance, and copy the deleted rows back.",
          "ko": "14:04로 새 DB 인스턴스에 특정 시점 복원을 하고, 삭제된 행을 다시 복사한다."
        },
        {
          "k": "D",
          "en": "Force a Multi-AZ failover so that the standby instance becomes the primary.",
          "ko": "다중 AZ 장애 조치를 강제로 실행해 대기 인스턴스가 기본 인스턴스가 되게 한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Automated backups plus transaction logs enable **point-in-time restore** to any second within the retention period, so the database can be restored to 14:04 in a new instance and the rows copied back.",
        "ko": "자동 백업과 트랜잭션 로그로 보존 기간 안의 어느 초로든 **특정 시점 복원**을 할 수 있으므로, 14:04로 새 인스턴스에 복원한 뒤 행을 다시 복사하면 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "The latest snapshot was taken during the daily backup window, so changes made between the snapshot and 14:05 would be lost.",
          "ko": "최근 스냅샷은 일일 백업 시간대에 만들어져 스냅샷 이후 14:05까지의 변경을 잃습니다."
        },
        "B": {
          "en": "The read replica has already applied the DELETE through replication.",
          "ko": "읽기 복제본도 복제로 이미 DELETE를 적용했습니다."
        },
        "D": {
          "en": "The standby is synchronously replicated, so it contains the same deleted data.",
          "ko": "대기 인스턴스는 동기 복제되므로 같은 삭제된 데이터를 갖고 있습니다."
        }
      }
    },
    {
      "id": "real2-v2-57",
      "number": 57,
      "domain": "cost",
      "tags": [
        "Data Transfer",
        "Availability Zones",
        "Amazon EC2"
      ],
      "question": {
        "en": "An analytics application exchanges about 500 TB of data each month between Amazon EC2 instances that are spread across three Availability Zones in one Region. The instances already communicate by using private IP addresses. The workload is a batch job that can simply be rerun if an Availability Zone fails. Data transfer is now the largest item on the bill.\nWhich solution will reduce costs the MOST?",
        "ko": "분석 애플리케이션이 한 리전의 세 가용 영역에 흩어진 Amazon EC2 인스턴스 사이에서 매월 약 500TB를 주고받습니다. 인스턴스는 이미 프라이빗 IP 주소로 통신합니다. 이 워크로드는 가용 영역이 장애 나면 다시 실행하면 되는 배치 작업입니다. 지금은 데이터 전송이 요금에서 가장 큰 항목입니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Assign Elastic IP addresses to the instances and route the traffic through the Elastic IP addresses.",
          "ko": "인스턴스에 탄력적 IP 주소를 할당하고 트래픽을 탄력적 IP 주소로 보낸다."
        },
        {
          "k": "B",
          "en": "Create a gateway VPC endpoint so that the instance traffic stays inside the VPC.",
          "ko": "인스턴스 트래픽이 VPC 안에 머물도록 게이트웨이 VPC 엔드포인트를 만든다."
        },
        {
          "k": "C",
          "en": "Enable compression in the application to reduce the volume of data exchanged.",
          "ko": "애플리케이션에서 압축을 켜 주고받는 데이터양을 줄인다."
        },
        {
          "k": "D",
          "en": "Run all the instances of the batch job in a single Availability Zone.",
          "ko": "배치 작업의 모든 인스턴스를 단일 가용 영역에서 실행한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Traffic between instances in different AZs is charged in **both directions**, while traffic within the same AZ over private IPs is free. Because the batch job can be rerun, placing it in **one AZ** removes almost all of this cost.",
        "ko": "서로 다른 AZ의 인스턴스 간 트래픽은 **양방향으로** 과금되지만, 같은 AZ 안의 프라이빗 IP 트래픽은 무료입니다. 배치 작업은 다시 실행하면 되므로 **한 AZ**에 두면 이 비용이 거의 사라집니다."
      },
      "why_wrong": {
        "A": {
          "en": "Traffic through public or Elastic IP addresses costs the same or more than private cross-AZ traffic.",
          "ko": "퍼블릭 또는 탄력적 IP를 거친 트래픽은 프라이빗 AZ 간 트래픽과 같거나 더 비쌉니다."
        },
        "B": {
          "en": "Gateway endpoints are for Amazon S3 and DynamoDB; they do not affect traffic between EC2 instances.",
          "ko": "게이트웨이 엔드포인트는 Amazon S3와 DynamoDB용이며 EC2 인스턴스 간 트래픽에는 영향이 없습니다."
        },
        "C": {
          "en": "Compression helps somewhat, but the remaining data is still charged as cross-AZ transfer.",
          "ko": "압축이 어느 정도 도움은 되지만 남은 데이터는 여전히 AZ 간 전송으로 과금됩니다."
        }
      }
    },
    {
      "id": "real2-v2-58",
      "number": 58,
      "domain": "secure",
      "tags": [
        "Choose two",
        "End-to-End Encryption",
        "Application Load Balancer",
        "AWS Certificate Manager"
      ],
      "question": {
        "en": "A healthcare application runs on Amazon EC2 instances behind an internet-facing Application Load Balancer that uses path-based routing. Regulations require that traffic be encrypted all the way from the client to the instances. The company must keep using the ALB.\nWhich combination of steps will meet these requirements? (Choose two.)",
        "ko": "의료 애플리케이션이 경로 기반 라우팅을 쓰는 인터넷용 Application Load Balancer 뒤의 Amazon EC2 인스턴스에서 실행됩니다. 규정상 트래픽은 클라이언트부터 인스턴스까지 끝까지 암호화되어야 합니다. 회사는 ALB를 계속 써야 합니다.\n이 요구 사항을 충족하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure an HTTPS listener on the ALB with a certificate from AWS Certificate Manager (ACM).",
          "ko": "AWS Certificate Manager(ACM)의 인증서로 ALB에 HTTPS 리스너를 구성한다."
        },
        {
          "k": "B",
          "en": "Configure the target group to use HTTPS, and install certificates on the EC2 instances.",
          "ko": "대상 그룹이 HTTPS를 쓰도록 구성하고, EC2 인스턴스에 인증서를 설치한다."
        },
        {
          "k": "C",
          "en": "Enable access logs on the ALB and encrypt the log bucket with SSE-KMS.",
          "ko": "ALB에 액세스 로그를 켜고 로그 버킷을 SSE-KMS로 암호화한다."
        },
        {
          "k": "D",
          "en": "Restrict the instance security groups to allow port 443 only from the ALB security group.",
          "ko": "인스턴스 보안 그룹이 ALB 보안 그룹에서 오는 443 포트만 허용하도록 제한한다."
        },
        {
          "k": "E",
          "en": "Encrypt the EBS volumes of the instances with AWS KMS keys.",
          "ko": "인스턴스의 EBS 볼륨을 AWS KMS 키로 암호화한다."
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": {
        "en": "An **HTTPS listener** encrypts client-to-ALB traffic. An **HTTPS target group** re-encrypts ALB-to-instance traffic, so traffic is encrypted on both hops while the ALB still performs path-based routing.",
        "ko": "**HTTPS 리스너**가 클라이언트-ALB 구간을 암호화하고, **HTTPS 대상 그룹**이 ALB-인스턴스 구간을 다시 암호화하므로, ALB가 경로 기반 라우팅을 하면서도 두 구간 모두 암호화됩니다."
      },
      "why_wrong": {
        "C": {
          "en": "Access logs and their encryption do not encrypt traffic in transit.",
          "ko": "액세스 로그와 그 암호화는 전송 중 트래픽을 암호화하지 않습니다."
        },
        "D": {
          "en": "Restricting the port controls who can connect; it does not encrypt the traffic.",
          "ko": "포트 제한은 누가 연결할 수 있는지를 제어할 뿐 트래픽을 암호화하지 않습니다."
        },
        "E": {
          "en": "EBS encryption protects data at rest, not data in transit.",
          "ko": "EBS 암호화는 저장 데이터를 보호할 뿐 전송 중 데이터는 보호하지 않습니다."
        }
      }
    },
    {
      "id": "real2-v2-59",
      "number": 59,
      "domain": "secure",
      "tags": [
        "AWS CloudHSM",
        "FIPS 140-2 Level 3",
        "Key Management"
      ],
      "question": {
        "en": "A payment-processing company must store its encryption keys in single-tenant hardware security modules validated at FIPS 140-2 Level 3. The company must have exclusive control of the keys, and AWS must not be able to access or manage them.\nWhich solution will meet these requirements?",
        "ko": "결제 처리 회사는 FIPS 140-2 레벨 3 검증을 받은 단일 테넌트 하드웨어 보안 모듈에 암호화 키를 저장해야 합니다. 회사가 키를 독점적으로 통제해야 하며, AWS는 키에 접근하거나 관리할 수 없어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create customer managed keys in AWS KMS and restrict the key policies to the company's administrators.",
          "ko": "AWS KMS에 고객 관리형 키를 만들고, 키 정책을 회사 관리자로 제한한다."
        },
        {
          "k": "B",
          "en": "Create AWS KMS keys with imported key material that the company generates on premises.",
          "ko": "회사가 온프레미스에서 생성한 키 자료를 가져온 AWS KMS 키를 만든다."
        },
        {
          "k": "C",
          "en": "Create an AWS CloudHSM cluster, and manage the keys with the company's own crypto users.",
          "ko": "AWS CloudHSM 클러스터를 만들고, 회사 자체 암호화 사용자로 키를 관리한다."
        },
        {
          "k": "D",
          "en": "Store the keys as secrets in AWS Secrets Manager encrypted with a customer managed KMS key.",
          "ko": "고객 관리형 KMS 키로 암호화한 AWS Secrets Manager 보안 암호로 키를 저장한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS CloudHSM** provides dedicated, **single-tenant** HSMs validated at FIPS 140-2 Level 3. Only the customer's crypto users can manage keys; AWS manages the hardware but has no access to the keys.",
        "ko": "**AWS CloudHSM**은 FIPS 140-2 레벨 3 검증을 받은 전용 **단일 테넌트** HSM을 제공합니다. 키는 고객의 암호화 사용자만 관리할 수 있고, AWS는 하드웨어만 관리할 뿐 키에 접근할 수 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "AWS KMS uses multi-tenant HSMs that AWS operates, so it does not provide single-tenant HSMs under the company's exclusive control.",
          "ko": "AWS KMS는 AWS가 운영하는 다중 테넌트 HSM을 써서 회사가 독점 통제하는 단일 테넌트 HSM을 제공하지 않습니다."
        },
        "B": {
          "en": "Imported key material still lives in the shared KMS HSM fleet, which is not single-tenant.",
          "ko": "가져온 키 자료도 공유 KMS HSM 플릿에 있어 단일 테넌트가 아닙니다."
        },
        "D": {
          "en": "Secrets Manager stores secrets protected by KMS; it does not put keys in single-tenant HSMs.",
          "ko": "Secrets Manager는 KMS로 보호되는 보안 암호를 저장할 뿐 키를 단일 테넌트 HSM에 두지 않습니다."
        }
      }
    },
    {
      "id": "real2-v2-60",
      "number": 60,
      "domain": "resilient",
      "tags": [
        "Amazon ECS",
        "AWS Fargate",
        "Multi-AZ"
      ],
      "question": {
        "en": "A company runs a containerized API on Amazon ECS with AWS Fargate behind an Application Load Balancer. The ECS service runs two tasks, and both are in a single subnet. The API must stay available if an Availability Zone fails, with the least operational overhead.\nWhich solution will meet these requirements?",
        "ko": "회사는 Application Load Balancer 뒤의 AWS Fargate 기반 Amazon ECS에서 컨테이너 API를 실행합니다. ECS 서비스는 작업 2개를 실행하며 둘 다 서브넷 하나에 있습니다. API는 가용 영역 하나가 장애 나도 계속 사용할 수 있어야 하며, 운영 오버헤드는 최소화해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the desired task count of the service to 4 in the current subnet.",
          "ko": "현재 서브넷에서 서비스의 원하는 작업 수를 4로 늘린다."
        },
        {
          "k": "B",
          "en": "Add the Fargate Spot capacity provider to the service so that extra tasks start when tasks fail.",
          "ko": "작업이 실패하면 추가 작업이 시작되도록 서비스에 Fargate Spot 용량 공급자를 추가한다."
        },
        {
          "k": "C",
          "en": "Update the service to use subnets in at least two Availability Zones, and keep the desired count at 2 or more.",
          "ko": "서비스가 최소 두 가용 영역의 서브넷을 쓰도록 업데이트하고, 원하는 작업 수를 2개 이상으로 유지한다."
        },
        {
          "k": "D",
          "en": "Move the service to the EC2 launch type with an Auto Scaling group that spans three Availability Zones.",
          "ko": "서비스를 세 가용 영역에 걸친 Auto Scaling 그룹을 쓰는 EC2 시작 유형으로 옮긴다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "When a service is configured with **subnets in multiple AZs**, the ECS scheduler spreads tasks across those AZs and replaces tasks from a failed AZ in the healthy ones.",
        "ko": "서비스에 **여러 AZ의 서브넷**을 구성하면 ECS 스케줄러가 작업을 그 AZ들에 분산하고, 장애 난 AZ의 작업을 정상 AZ에서 대체합니다."
      },
      "why_wrong": {
        "A": {
          "en": "More tasks in the same subnet still sit in one AZ, so an AZ failure takes them all down.",
          "ko": "같은 서브넷의 작업이 늘어도 여전히 한 AZ에 있어 AZ 장애 시 모두 내려갑니다."
        },
        "B": {
          "en": "Fargate Spot changes the pricing of tasks, not where they run; the subnet is still in one AZ.",
          "ko": "Fargate Spot은 작업의 요금 방식을 바꿀 뿐 실행 위치를 바꾸지 않아 서브넷은 여전히 한 AZ입니다."
        },
        "D": {
          "en": "It can be made multi-AZ, but managing EC2 instances adds operational overhead that Fargate avoids.",
          "ko": "다중 AZ로 만들 수는 있지만 EC2 인스턴스를 관리해야 해서 Fargate가 피하는 운영 오버헤드가 생깁니다."
        }
      }
    },
    {
      "id": "real2-v2-61",
      "number": 61,
      "domain": "performance",
      "tags": [
        "Choose two",
        "EC2 Auto Scaling",
        "Predictive Scaling",
        "Target Tracking"
      ],
      "question": {
        "en": "Traffic to a web application rises sharply at 8 AM every weekday and falls at 6 PM, and there are occasional unexpected spikes. New instances take 5 minutes to become ready, so purely reactive scaling causes slow responses every morning. The daily pattern shifts gradually over months, and the team does not want to maintain schedules by hand.\nWhich combination of scaling policies will meet these requirements? (Choose two.)",
        "ko": "웹 애플리케이션 트래픽은 평일 오전 8시마다 급증하고 오후 6시에 줄며, 가끔 예상치 못한 급증도 있습니다. 새 인스턴스가 준비되기까지 5분이 걸려 사후 대응 조정만으로는 매일 아침 응답이 느려집니다. 일일 패턴은 몇 달에 걸쳐 조금씩 바뀌며, 팀은 일정을 수동으로 관리하고 싶지 않습니다.\n이 요구 사항을 충족하는 조정 정책 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "A scheduled action that sets the desired capacity to the peak value at 7:50 AM on weekdays",
          "ko": "평일 오전 7시 50분에 원하는 용량을 최대치로 설정하는 예약 작업"
        },
        {
          "k": "B",
          "en": "A simple scaling policy that adds 2 instances when average CPU exceeds 80% for 5 minutes",
          "ko": "평균 CPU가 5분 동안 80%를 넘으면 인스턴스 2대를 추가하는 단순 조정 정책"
        },
        {
          "k": "C",
          "en": "A predictive scaling policy based on the historical load of the group",
          "ko": "그룹의 과거 부하를 기반으로 하는 예측 조정 정책"
        },
        {
          "k": "D",
          "en": "A target tracking scaling policy that keeps average CPU utilization at 50%",
          "ko": "평균 CPU 사용률을 50%로 유지하는 대상 추적 조정 정책"
        },
        {
          "k": "E",
          "en": "A shorter cooldown period on the existing simple scaling policy",
          "ko": "기존 단순 조정 정책의 더 짧은 휴지 기간"
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": {
        "en": "**Predictive scaling** learns the daily pattern from history and launches capacity before the 8 AM rise, adapting as the pattern shifts. **Target tracking** handles the unexpected spikes reactively.",
        "ko": "**예측 조정**은 과거 기록에서 일일 패턴을 학습해 오전 8시 증가 전에 용량을 띄우고 패턴 변화에 맞춰 적응합니다. **대상 추적**은 예상치 못한 급증에 사후 대응합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A fixed schedule must be maintained by hand as the pattern shifts, which the team wants to avoid.",
          "ko": "고정 일정은 패턴이 바뀔 때마다 수동으로 관리해야 해서 팀이 피하려는 방식입니다."
        },
        "B": {
          "en": "Simple scaling is reactive and waits for a sustained breach, so the 5-minute warm-up still causes slow mornings.",
          "ko": "단순 조정은 사후 대응이고 임계값을 일정 시간 넘어야 동작해 5분 준비 시간 때문에 아침이 여전히 느립니다."
        },
        "E": {
          "en": "A shorter cooldown makes reactive scaling repeat faster, but it still reacts only after the load has arrived.",
          "ko": "휴지 기간을 줄이면 사후 조정이 더 빨리 반복될 뿐 여전히 부하가 온 뒤에 반응합니다."
        }
      }
    },
    {
      "id": "real2-v2-62",
      "number": 62,
      "domain": "performance",
      "tags": [
        "AWS Lambda",
        "Memory Configuration",
        "CPU Allocation"
      ],
      "question": {
        "en": "A CPU-intensive image-resizing AWS Lambda function is configured with 128 MB of memory. Each image takes 8 seconds to process, although the function uses only 90 MB of memory. The company wants to reduce the execution time without changing the code.\nWhich solution will meet these requirements?",
        "ko": "CPU를 많이 쓰는 이미지 크기 조정 AWS Lambda 함수가 메모리 128MB로 설정되어 있습니다. 함수는 메모리를 90MB만 쓰는데도 이미지당 8초가 걸립니다. 회사는 코드를 바꾸지 않고 실행 시간을 줄이려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the memory setting of the function to 1,769 MB or more.",
          "ko": "함수의 메모리 설정을 1,769MB 이상으로 늘린다."
        },
        {
          "k": "B",
          "en": "Configure provisioned concurrency for the function.",
          "ko": "함수에 프로비저닝된 동시성을 구성한다."
        },
        {
          "k": "C",
          "en": "Change the function's architecture from x86_64 to arm64 and keep the memory at 128 MB.",
          "ko": "함수의 아키텍처를 x86_64에서 arm64로 바꾸고 메모리는 128MB로 유지한다."
        },
        {
          "k": "D",
          "en": "Configure reserved concurrency for the function to guarantee capacity.",
          "ko": "용량을 보장하도록 함수에 예약된 동시성을 구성한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Lambda allocates **CPU in proportion to memory**; at about 1,769 MB a function gets one full vCPU. Raising memory speeds up CPU-bound code even when the extra memory is unused, and shorter runs often offset the higher price per millisecond.",
        "ko": "Lambda는 **메모리에 비례해 CPU**를 할당하며, 약 1,769MB에서 vCPU 하나 전체를 받습니다. 추가 메모리를 쓰지 않더라도 메모리를 늘리면 CPU 집약 코드가 빨라지고, 짧아진 실행 시간이 밀리초당 높은 가격을 상쇄하는 경우가 많습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Provisioned concurrency removes cold starts, but it does not make each invocation's processing faster.",
          "ko": "프로비저닝된 동시성은 콜드 스타트를 없앨 뿐 각 호출의 처리 속도를 높이지 않습니다."
        },
        "C": {
          "en": "arm64 improves price performance, but at 128 MB the function still gets only a small fraction of a vCPU.",
          "ko": "arm64는 가격 대비 성능을 높이지만 128MB에서는 여전히 vCPU의 작은 일부만 받습니다."
        },
        "D": {
          "en": "Reserved concurrency limits or guarantees concurrent executions; it does not change CPU per invocation.",
          "ko": "예약된 동시성은 동시 실행 수를 제한하거나 보장할 뿐 호출당 CPU를 바꾸지 않습니다."
        }
      }
    },
    {
      "id": "real2-v2-63",
      "number": 63,
      "domain": "cost",
      "tags": [
        "AWS Organizations",
        "Consolidated Billing",
        "Reserved Instance Sharing"
      ],
      "question": {
        "en": "A company has 12 AWS accounts that are billed separately. Some accounts have Reserved Instances that are not being fully used, while other accounts pay On-Demand rates for the same instance types in the same Region.\nWhich solution will reduce costs the MOST with the LEAST effort?",
        "ko": "회사에는 따로 청구되는 AWS 계정 12개가 있습니다. 일부 계정에는 충분히 쓰지 않는 예약 인스턴스가 있고, 다른 계정은 같은 리전의 같은 인스턴스 유형에 온디맨드 요금을 내고 있습니다.\n가장 적은 노력으로 비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Sell the unused Reserved Instances on the Reserved Instance Marketplace, and buy new Reserved Instances in the accounts that pay On-Demand rates.",
          "ko": "사용하지 않는 예약 인스턴스를 예약 인스턴스 마켓플레이스에 팔고, 온디맨드 요금을 내는 계정에서 새 예약 인스턴스를 구매한다."
        },
        {
          "k": "B",
          "en": "Create an organization in AWS Organizations, invite all 12 accounts, and keep Reserved Instance discount sharing turned on.",
          "ko": "AWS Organizations에 조직을 만들어 12개 계정을 모두 초대하고, 예약 인스턴스 할인 공유를 켜 둔다."
        },
        {
          "k": "C",
          "en": "Modify the unused Reserved Instances to different instance sizes in the same accounts.",
          "ko": "사용하지 않는 예약 인스턴스를 같은 계정 안에서 다른 인스턴스 크기로 수정한다."
        },
        {
          "k": "D",
          "en": "Purchase Compute Savings Plans in each account that pays On-Demand rates.",
          "ko": "온디맨드 요금을 내는 각 계정에서 Compute Savings Plans를 구매한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "With **consolidated billing** in AWS Organizations, Reserved Instance and Savings Plans discounts are **shared across all accounts** in the organization by default, so unused reservations automatically cover matching On-Demand usage in other accounts.",
        "ko": "AWS Organizations의 **통합 결제**에서는 예약 인스턴스와 Savings Plans 할인이 기본적으로 조직의 **모든 계정에 공유**되어, 쓰지 않는 예약이 다른 계정의 일치하는 온디맨드 사용량을 자동으로 커버합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Selling and rebuying takes effort, marketplace sales are usually at a loss, and only Standard RIs can be sold.",
          "ko": "팔고 다시 사는 데 노력이 들고, 마켓플레이스 판매는 보통 손해이며, 표준 RI만 팔 수 있습니다."
        },
        "C": {
          "en": "Resizing within the same accounts does not help the other accounts that pay On-Demand rates.",
          "ko": "같은 계정 안에서 크기를 바꿔도 온디맨드 요금을 내는 다른 계정에는 도움이 되지 않습니다."
        },
        "D": {
          "en": "New commitments add spend while the existing Reserved Instances stay unused.",
          "ko": "새 약정으로 지출이 늘고 기존 예약 인스턴스는 계속 쓰이지 않습니다."
        }
      }
    },
    {
      "id": "real2-v2-64",
      "number": 64,
      "domain": "secure",
      "tags": [
        "Application Load Balancer",
        "OIDC Authentication",
        "Corporate Identity Provider"
      ],
      "question": {
        "en": "An internal web application runs on Amazon EC2 instances behind an Application Load Balancer. The company wants every request to be authenticated against the corporate OpenID Connect (OIDC) identity provider before it reaches the application. The company cannot change the application code.\nWhich solution will meet these requirements?",
        "ko": "내부 웹 애플리케이션이 Application Load Balancer 뒤의 Amazon EC2 인스턴스에서 실행됩니다. 회사는 모든 요청이 애플리케이션에 도달하기 전에 회사 OpenID Connect(OIDC) 자격 증명 공급자로 인증되기를 원합니다. 회사는 애플리케이션 코드를 바꿀 수 없습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add an authenticate-oidc action to the ALB listener rules that points to the corporate identity provider.",
          "ko": "회사 자격 증명 공급자를 가리키는 authenticate-oidc 작업을 ALB 리스너 규칙에 추가한다."
        },
        {
          "k": "B",
          "en": "Create an Amazon Cognito user pool federated with the identity provider, and update the application to validate the JWT tokens.",
          "ko": "자격 증명 공급자와 페더레이션한 Amazon Cognito 사용자 풀을 만들고, 애플리케이션이 JWT 토큰을 검증하도록 수정한다."
        },
        {
          "k": "C",
          "en": "Associate an AWS WAF web ACL with the ALB that blocks requests without an Authorization header.",
          "ko": "Authorization 헤더가 없는 요청을 차단하는 AWS WAF 웹 ACL을 ALB에 연결한다."
        },
        {
          "k": "D",
          "en": "Put Amazon API Gateway with a Lambda authorizer in front of the ALB, and make the ALB internal.",
          "ko": "Lambda 권한 부여자가 있는 Amazon API Gateway를 ALB 앞에 두고, ALB를 내부용으로 바꾼다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "An ALB can **authenticate users** itself with an **OIDC**-compliant identity provider (or Amazon Cognito) through a listener rule action, and forwards only authenticated requests, so no application change is needed.",
        "ko": "ALB는 리스너 규칙 작업으로 **OIDC** 호환 자격 증명 공급자(또는 Amazon Cognito)를 써서 직접 **사용자를 인증**하고 인증된 요청만 전달하므로 애플리케이션 변경이 필요 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "It requires the application code to validate tokens, which the company cannot change.",
          "ko": "애플리케이션 코드가 토큰을 검증해야 하는데 회사는 코드를 바꿀 수 없습니다."
        },
        "C": {
          "en": "WAF can check that a header exists, but it cannot validate the user's identity with the identity provider.",
          "ko": "WAF는 헤더가 있는지는 확인할 수 있지만 자격 증명 공급자로 사용자 신원을 검증할 수 없습니다."
        },
        "D": {
          "en": "It adds another service and custom authorizer code to build and maintain, when the ALB can do this natively.",
          "ko": "ALB가 기본으로 할 수 있는 일에 서비스를 하나 더 두고 직접 권한 부여자 코드를 만들고 유지해야 합니다."
        }
      }
    },
    {
      "id": "real2-v2-65",
      "number": 65,
      "domain": "resilient",
      "tags": [
        "AWS Transit Gateway",
        "Hub and Spoke",
        "Hybrid Networking"
      ],
      "question": {
        "en": "A company has 60 VPCs across many AWS accounts and two on-premises sites connected through VPN. The current mesh of VPC peering connections is difficult to manage, and because peering is not transitive, the on-premises sites cannot reach most VPCs. The company wants a scalable hub-and-spoke network with central routing control.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "회사는 여러 AWS 계정에 걸친 60개 VPC와, VPN으로 연결된 온프레미스 사이트 두 곳이 있습니다. 지금의 VPC 피어링 메시는 관리가 어렵고, 피어링이 전이적이지 않아 온프레미스 사이트가 대부분의 VPC에 접근하지 못합니다. 회사는 중앙에서 라우팅을 제어하는 확장 가능한 허브 앤 스포크 네트워크를 원합니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Build a transit VPC with software router appliances on Amazon EC2, and connect every VPC and site to it with VPN.",
          "ko": "Amazon EC2의 소프트웨어 라우터 어플라이언스로 전송 VPC를 만들고, 모든 VPC와 사이트를 VPN으로 연결한다."
        },
        {
          "k": "B",
          "en": "Create a transit gateway, share it with the other accounts through AWS RAM, and attach all VPCs and the two VPN connections.",
          "ko": "전송 게이트웨이를 만들어 AWS RAM으로 다른 계정과 공유하고, 모든 VPC와 VPN 연결 두 개를 연결한다."
        },
        {
          "k": "C",
          "en": "Consolidate the workloads into one shared VPC, and share its subnets with the other accounts by using AWS RAM.",
          "ko": "워크로드를 공유 VPC 하나로 통합하고, AWS RAM으로 그 서브넷을 다른 계정과 공유한다."
        },
        {
          "k": "D",
          "en": "Expose each workload through AWS PrivateLink endpoint services, and create interface endpoints in every VPC that needs access.",
          "ko": "각 워크로드를 AWS PrivateLink 엔드포인트 서비스로 노출하고, 접근이 필요한 모든 VPC에 인터페이스 엔드포인트를 만든다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **transit gateway** is a managed regional hub that routes transitively between attached VPCs and VPN connections. Shared across accounts with **AWS RAM**, it replaces the peering mesh with central route tables.",
        "ko": "**전송 게이트웨이**는 연결된 VPC와 VPN 사이를 전이적으로 라우팅하는 관리형 리전 허브입니다. **AWS RAM**으로 계정 간에 공유하면 피어링 메시를 중앙 라우팅 테이블로 대체합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A transit VPC works, but the company must manage, patch, and scale the router instances, which is much more overhead.",
          "ko": "전송 VPC로도 되지만 라우터 인스턴스를 직접 관리, 패치, 확장해야 해서 오버헤드가 훨씬 큽니다."
        },
        "C": {
          "en": "Moving 60 VPCs of workloads into one VPC is a major migration and does not address on-premises routing by itself.",
          "ko": "60개 VPC의 워크로드를 한 VPC로 옮기는 것은 대규모 마이그레이션이고, 그것만으로 온프레미스 라우팅이 해결되지 않습니다."
        },
        "D": {
          "en": "PrivateLink exposes individual services, not full network routing, and the number of endpoints grows with every pair.",
          "ko": "PrivateLink는 개별 서비스를 노출할 뿐 전체 네트워크 라우팅이 아니고, 엔드포인트 수가 쌍마다 늘어납니다."
        }
      }
    }
  ]
});

// 실전 시험 세트로도 등록 (문항 순서 그대로)
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "real2",
  title: "실전 모의고사 13",
  note: "실전 난이도 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
