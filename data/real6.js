/* 실전 모의고사 17
 * 실제 SAA-C03 출제 범위·난이도 분포를 따라 새로 만든 실전형 세트 (오답 통계와 무관하게 전 범위를 고르게 출제).
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 *
 * 파일 이름이 exam*.js 가 아니므로 scripts/build-mock-exams.js 의 원본 풀에 섞이지 않는다
 * (기존 실전 모의고사 배치와 응시 기록이 그대로 유지됨). index.html 에서 mock-exams.js 다음에 로드한다.
 */
window.SAA_EXAMS = window.SAA_EXAMS || [];
window.SAA_EXAMS.push({
  "id": "real6",
  "title": "실전 모의고사 17",
  "note": "실전 난이도 · 65문항",
  "questions": [
    {
      "id": "real6-1",
      "number": 1,
      "domain": "performance",
      "tags": [
        "Amazon EBS",
        "Fast Snapshot Restore",
        "Volume Initialization"
      ],
      "question": {
        "en": "A company restores EBS volumes from snapshots to launch analysis instances. The first reads from the restored volumes are very slow, delaying jobs by 30 minutes, and jobs must reach full performance immediately.\nWhich solution meets this requirement?",
        "ko": "회사는 분석 인스턴스를 띄우려고 스냅샷에서 EBS 볼륨을 복원합니다. 복원된 볼륨의 첫 읽기가 매우 느려 작업이 30분씩 늦어지며, 작업은 즉시 최대 성능에 도달해야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use st1 volumes",
          "ko": "st1 볼륨을 쓴다"
        },
        {
          "k": "B",
          "en": "Enable EBS fast snapshot restore on the snapshots in the required AZs",
          "ko": "필요한 AZ에서 스냅샷에 EBS 빠른 스냅샷 복원을 켠다"
        },
        {
          "k": "C",
          "en": "Copy the snapshot to another Region",
          "ko": "스냅샷을 다른 리전으로 복사한다"
        },
        {
          "k": "D",
          "en": "Use a larger instance type",
          "ko": "더 큰 인스턴스 유형을 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Volumes restored from snapshots load blocks lazily from S3 on first access. **Fast snapshot restore** creates volumes that are fully initialized and deliver full performance immediately.",
        "ko": "스냅샷에서 복원한 볼륨은 첫 접근 때 S3에서 블록을 천천히 불러옵니다. **빠른 스냅샷 복원**은 완전히 초기화된 볼륨을 만들어 즉시 최대 성능을 냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Slower HDD volumes with the same initialization issue.",
          "ko": "같은 초기화 문제가 있는 더 느린 HDD 볼륨입니다."
        },
        "C": {
          "en": "Does not affect initialization.",
          "ko": "초기화와 무관합니다."
        },
        "D": {
          "en": "Lazy loading still applies.",
          "ko": "지연 로드는 그대로입니다."
        }
      }
    },
    {
      "id": "real6-2",
      "number": 2,
      "domain": "secure",
      "tags": [
        "EC2 Auto Scaling",
        "Encrypted EBS",
        "KMS Key Policy"
      ],
      "question": {
        "en": "After the security team enabled EBS encryption by default with a new customer managed KMS key, the Auto Scaling group can no longer launch instances; they fail immediately with a KMS-related error.\nWhat is the MOST likely fix?",
        "ko": "보안팀이 새 고객 관리형 KMS 키로 EBS 기본 암호화를 켠 뒤, Auto Scaling 그룹이 인스턴스를 더 이상 띄우지 못하고 KMS 관련 오류로 바로 실패합니다.\n가장 가능성 높은 해결책은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Recreate the launch template with a public AMI",
          "ko": "퍼블릭 AMI로 시작 템플릿을 다시 만든다"
        },
        {
          "k": "B",
          "en": "Grant the Auto Scaling service-linked role permission to use the KMS key in the key policy",
          "ko": "키 정책에서 Auto Scaling 서비스 연결 역할이 KMS 키를 쓸 수 있도록 권한을 준다"
        },
        {
          "k": "C",
          "en": "Disable encryption by default",
          "ko": "기본 암호화를 끈다"
        },
        {
          "k": "D",
          "en": "Use a larger instance type",
          "ko": "더 큰 인스턴스 유형을 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Auto Scaling launches instances using its **service-linked role** (AWSServiceRoleForAutoScaling), which must be allowed to use the **customer managed key** for encrypted volumes.",
        "ko": "Auto Scaling은 **서비스 연결 역할**(AWSServiceRoleForAutoScaling)로 인스턴스를 띄우므로, 암호화된 볼륨에 쓰는 **고객 관리형 키**를 그 역할이 쓸 수 있어야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "The volumes would still be encrypted with the same key.",
          "ko": "볼륨은 여전히 같은 키로 암호화됩니다."
        },
        "C": {
          "en": "Removes a security control.",
          "ko": "보안 통제를 없애는 것입니다."
        },
        "D": {
          "en": "Unrelated to KMS permissions.",
          "ko": "KMS 권한과 무관합니다."
        }
      }
    },
    {
      "id": "real6-3",
      "number": 3,
      "domain": "resilient",
      "tags": [
        "EC2 Auto Scaling",
        "Warm Pools",
        "Slow Boot"
      ],
      "question": {
        "en": "Instances in an Auto Scaling group take 12 minutes to boot and run initialization scripts before they can serve traffic. During sudden spikes, new capacity arrives too late and requests fail.\nWhich feature reduces the time to add capacity without keeping extra instances running all the time?",
        "ko": "Auto Scaling 그룹의 인스턴스는 트래픽을 받기 전 부팅과 초기화 스크립트에 12분이 걸립니다. 급증 때 새 용량이 너무 늦게 들어와 요청이 실패합니다.\n추가 인스턴스를 항상 켜 두지 않으면서 용량 추가 시간을 줄이는 기능은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Larger instances",
          "ko": "더 큰 인스턴스"
        },
        {
          "k": "B",
          "en": "A lower scale-in cooldown",
          "ko": "더 짧은 축소 휴지 기간"
        },
        {
          "k": "C",
          "en": "A longer health check grace period",
          "ko": "더 긴 상태 확인 유예 기간"
        },
        {
          "k": "D",
          "en": "A warm pool of pre-initialized instances kept in the Stopped state",
          "ko": "중지 상태로 유지되는 미리 초기화된 인스턴스의 웜 풀"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "An Auto Scaling **warm pool** keeps instances that have already run their initialization, stopped (paying only for storage), so they can be started and put into service in seconds to minutes.",
        "ko": "Auto Scaling **웜 풀**은 초기화를 마친 인스턴스를 중지 상태로 두어(스토리지 비용만 지불), 몇 초에서 몇 분 안에 시작해 서비스에 투입할 수 있게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Boot time remains the same.",
          "ko": "부팅 시간은 그대로입니다."
        },
        "B": {
          "en": "Affects scale-in, not scale-out speed.",
          "ko": "축소에 영향을 줄 뿐 확장 속도와 무관합니다."
        },
        "C": {
          "en": "Does not speed up boot.",
          "ko": "부팅이 빨라지지 않습니다."
        }
      }
    },
    {
      "id": "real6-4",
      "number": 4,
      "domain": "cost",
      "tags": [
        "Amazon EC2",
        "Stopped Instances",
        "Hidden Charges"
      ],
      "question": {
        "en": "A team stopped 40 unused EC2 instances months ago to save money, but the bill still shows related charges every month.\nWhich charges are MOST likely still being incurred?",
        "ko": "팀은 비용을 아끼려고 몇 달 전 사용하지 않는 EC2 인스턴스 40대를 중지했지만, 청구서에는 여전히 매월 관련 요금이 나옵니다.\n여전히 발생하고 있을 가능성이 가장 높은 요금은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Data transfer from the stopped instances",
          "ko": "중지된 인스턴스의 데이터 전송"
        },
        {
          "k": "B",
          "en": "Instance hours for the stopped instances",
          "ko": "중지된 인스턴스의 인스턴스 시간"
        },
        {
          "k": "C",
          "en": "EBS volume storage and public IPv4 addresses (including Elastic IPs) still allocated to the instances",
          "ko": "인스턴스에 아직 할당된 EBS 볼륨 스토리지와 퍼블릭 IPv4 주소(탄력적 IP 포함)"
        },
        {
          "k": "D",
          "en": "CPU credits",
          "ko": "CPU 크레딧"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Stopped instances are not billed for compute, but their **EBS volumes** and any allocated **Elastic IP / public IPv4 addresses** continue to incur charges. Snapshot and terminate unneeded instances.",
        "ko": "중지된 인스턴스는 컴퓨팅 요금은 없지만, **EBS 볼륨**과 할당된 **탄력적 IP/퍼블릭 IPv4 주소**는 계속 요금이 나옵니다. 필요 없는 인스턴스는 스냅샷을 만들고 종료하세요."
      },
      "why_wrong": {
        "A": {
          "en": "Stopped instances transfer no data.",
          "ko": "중지된 인스턴스는 데이터를 전송하지 않습니다."
        },
        "B": {
          "en": "Stopped instances do not accrue instance hours.",
          "ko": "중지된 인스턴스는 인스턴스 시간 요금이 없습니다."
        },
        "D": {
          "en": "Not charged while stopped.",
          "ko": "중지 중에는 과금되지 않습니다."
        }
      }
    },
    {
      "id": "real6-5",
      "number": 5,
      "domain": "secure",
      "tags": [
        "Cross-Account",
        "sts:AssumeRole",
        "Amazon DynamoDB"
      ],
      "question": {
        "en": "An application on EC2 in account A must write to a DynamoDB table in account B. Security requires temporary credentials only and permissions defined by account B.\nWhich solution meets these requirements?",
        "ko": "계정 A의 EC2 애플리케이션이 계정 B의 DynamoDB 테이블에 써야 합니다. 보안 요구 사항은 임시 자격 증명만 쓰고 권한은 계정 B가 정하는 것입니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a resource policy to the table that allows account A with no other changes",
          "ko": "테이블에 계정 A를 허용하는 리소스 정책만 추가한다"
        },
        {
          "k": "B",
          "en": "Create a role in account B with write access that trusts account A's instance role, and have the application call sts:AssumeRole",
          "ko": "계정 A의 인스턴스 역할을 신뢰하는 쓰기 권한 역할을 계정 B에 만들고, 애플리케이션이 sts:AssumeRole을 호출한다"
        },
        {
          "k": "C",
          "en": "Peer the VPCs of the two accounts",
          "ko": "두 계정의 VPC를 피어링한다"
        },
        {
          "k": "D",
          "en": "Create an IAM user in account B and store its keys on the instance",
          "ko": "계정 B에 IAM 사용자를 만들고 키를 인스턴스에 저장한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Cross-account role assumption** gives the app temporary credentials for a role whose permissions account B controls; account A's instance role needs permission to call `sts:AssumeRole` on it.",
        "ko": "**교차 계정 역할 맡기**는 계정 B가 권한을 통제하는 역할의 임시 자격 증명을 앱에 줍니다. 계정 A의 인스턴스 역할에는 그 역할에 대한 `sts:AssumeRole` 권한이 필요합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Account A would also need IAM permissions, and resource policies alone are not the stated approach for permissions owned by B; role assumption is the standard pattern.",
          "ko": "계정 A에도 IAM 권한이 필요하고, B가 소유하는 권한이라는 요구에는 역할 맡기가 표준 패턴입니다."
        },
        "C": {
          "en": "DynamoDB access is not a network peering problem.",
          "ko": "DynamoDB 접근은 네트워크 피어링 문제가 아닙니다."
        },
        "D": {
          "en": "Long-term keys violate the requirement.",
          "ko": "장기 키는 요구 사항에 어긋납니다."
        }
      }
    },
    {
      "id": "real6-6",
      "number": 6,
      "domain": "cost",
      "tags": [
        "AWS Step Functions",
        "Wait State",
        "Idle Compute"
      ],
      "question": {
        "en": "An order workflow uses a Lambda function that sleeps for up to 10 minutes while polling a partner's API for a shipment status, which wastes paid compute time and sometimes hits the timeout.\nWhich redesign reduces cost?",
        "ko": "주문 워크플로는 파트너 API의 배송 상태를 폴링하며 최대 10분간 잠들어 있는 Lambda 함수를 씁니다. 과금되는 컴퓨팅 시간을 낭비하고 가끔 제한 시간에도 걸립니다.\n비용을 줄이는 재설계는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the Lambda memory",
          "ko": "Lambda 메모리를 늘린다"
        },
        {
          "k": "B",
          "en": "Use a Step Functions workflow with a Wait state between short Lambda status checks, looping until the status is ready",
          "ko": "짧은 Lambda 상태 확인 사이에 Wait 상태를 두고, 상태가 준비될 때까지 반복하는 Step Functions 워크플로를 쓴다"
        },
        {
          "k": "C",
          "en": "Run the polling on an always-on EC2 instance",
          "ko": "상시 실행 EC2 인스턴스에서 폴링한다"
        },
        {
          "k": "D",
          "en": "Increase the Lambda timeout to 15 minutes",
          "ko": "Lambda 제한 시간을 15분으로 늘린다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **Wait state** pauses the workflow without running (or paying for) compute; Lambda runs only for the brief status checks.",
        "ko": "**Wait 상태**는 컴퓨팅을 실행하지 않고(비용도 없이) 워크플로를 멈추며, Lambda는 짧은 상태 확인 때만 실행됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Increases cost of idle time.",
          "ko": "유휴 시간 비용이 늘어납니다."
        },
        "C": {
          "en": "Pays for an idle server around the clock.",
          "ko": "하루 종일 노는 서버에 비용을 냅니다."
        },
        "D": {
          "en": "Still pays for idle time.",
          "ko": "여전히 유휴 시간에 비용을 냅니다."
        }
      }
    },
    {
      "id": "real6-7",
      "number": 7,
      "domain": "resilient",
      "tags": [
        "AWS CloudFormation StackSets",
        "Multi-Account",
        "Multi-Region Deployment"
      ],
      "question": {
        "en": "A company must deploy the same baseline (IAM roles, a CloudTrail configuration and an SNS alert topic) into 80 accounts across 3 Regions, and automatically deploy it to new accounts that join an OU.\nWhich solution meets these requirements with the LEAST effort?",
        "ko": "회사는 같은 기본 구성(IAM 역할, CloudTrail 구성, SNS 알림 주제)을 3개 리전의 80개 계정에 배포해야 하고, OU에 새로 들어오는 계정에도 자동으로 배포해야 합니다.\n가장 적은 노력으로 이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Copy AMIs to each account",
          "ko": "계정마다 AMI를 복사한다"
        },
        {
          "k": "B",
          "en": "CloudFormation StackSets with service-managed permissions and automatic deployment to the OU",
          "ko": "서비스 관리형 권한과 OU 자동 배포를 쓰는 CloudFormation StackSets"
        },
        {
          "k": "C",
          "en": "Run a CloudFormation stack manually in each account and Region",
          "ko": "계정·리전마다 CloudFormation 스택을 수동으로 실행한다"
        },
        {
          "k": "D",
          "en": "AWS Config rules",
          "ko": "AWS Config 규칙"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**StackSets** deploy one template to many accounts and Regions. With **service-managed permissions** through Organizations, **automatic deployment** adds stacks to accounts that join the target OU.",
        "ko": "**StackSets**는 템플릿 하나를 여러 계정·리전에 배포합니다. Organizations를 통한 **서비스 관리형 권한**을 쓰면 **자동 배포**로 대상 OU에 들어오는 계정에도 스택이 추가됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Unrelated to account baselines.",
          "ko": "계정 기본 구성과 무관합니다."
        },
        "C": {
          "en": "240 manual deployments.",
          "ko": "수동 배포가 240번입니다."
        },
        "D": {
          "en": "Evaluates configuration but does not deploy resources.",
          "ko": "구성을 평가할 뿐 리소스를 배포하지 않습니다."
        }
      }
    },
    {
      "id": "real6-8",
      "number": 8,
      "domain": "performance",
      "tags": [
        "Amazon API Gateway",
        "Edge-Optimized Endpoint",
        "Global Clients"
      ],
      "question": {
        "en": "A REST API in API Gateway is deployed in one Region, but its clients are spread across the world. Clients far from the Region see high connection setup times (TLS handshakes) for each request.\nWhich change reduces latency for these geographically distributed clients with the LEAST effort?",
        "ko": "API Gateway REST API가 한 리전에 배포되어 있지만 클라이언트는 전 세계에 퍼져 있습니다. 리전에서 먼 클라이언트는 요청마다 연결 설정(TLS 핸드셰이크) 시간이 깁니다.\n가장 적은 노력으로 지리적으로 분산된 클라이언트의 지연을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use an edge-optimized API endpoint, which routes requests through the nearest CloudFront point of presence",
          "ko": "요청을 가장 가까운 CloudFront 접속 지점으로 보내는 엣지 최적화 API 엔드포인트를 쓴다"
        },
        {
          "k": "B",
          "en": "Add more Lambda memory",
          "ko": "Lambda 메모리를 늘린다"
        },
        {
          "k": "C",
          "en": "Increase the API throttling limits",
          "ko": "API 스로틀링 한도를 높인다"
        },
        {
          "k": "D",
          "en": "Use a private API endpoint",
          "ko": "프라이빗 API 엔드포인트를 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "An **edge-optimized endpoint** terminates client connections at nearby **CloudFront edge locations** and carries requests over the AWS network to the Region.",
        "ko": "**엣지 최적화 엔드포인트**는 가까운 **CloudFront 엣지 로케이션**에서 클라이언트 연결을 종단하고, AWS 네트워크로 리전까지 요청을 전달합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Does not affect connection setup time.",
          "ko": "연결 설정 시간과 무관합니다."
        },
        "C": {
          "en": "Does not affect network latency.",
          "ko": "네트워크 지연과 무관합니다."
        },
        "D": {
          "en": "Only reachable from VPCs.",
          "ko": "VPC에서만 접근할 수 있습니다."
        }
      }
    },
    {
      "id": "real6-9",
      "number": 9,
      "domain": "resilient",
      "tags": [
        "Route 53 Application Recovery Controller",
        "Routing Controls",
        "Regional Failover"
      ],
      "question": {
        "en": "A payment company runs active-passive across two Regions. It wants operators to fail over traffic with a highly reliable, manual switch that does not depend on health checks guessing and that works even if parts of the primary Region's control plane are impaired.\nWhich solution meets these requirements?",
        "ko": "결제 회사는 두 리전에서 액티브-패시브로 운영합니다. 운영자가 상태 확인의 추측에 의존하지 않는, 매우 신뢰할 수 있는 수동 스위치로 트래픽을 장애 조치하길 원하며, 기본 리전의 컨트롤 플레인 일부가 손상되어도 동작해야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "CloudFront origin failover",
          "ko": "CloudFront 원본 장애 조치"
        },
        {
          "k": "B",
          "en": "Edit Route 53 records manually during an outage",
          "ko": "장애 중 Route 53 레코드를 수동으로 편집한다"
        },
        {
          "k": "C",
          "en": "Elastic Load Balancing cross-zone load balancing",
          "ko": "Elastic Load Balancing 교차 영역 로드 밸런싱"
        },
        {
          "k": "D",
          "en": "Route 53 Application Recovery Controller routing controls with safety rules",
          "ko": "안전 규칙을 둔 Route 53 Application Recovery Controller 라우팅 제어"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Route 53 ARC routing controls** are on/off switches backed by a highly available cluster across Regions, using the Route 53 data plane; **safety rules** prevent turning off both cells by mistake.",
        "ko": "**Route 53 ARC 라우팅 제어**는 여러 리전에 걸친 고가용 클러스터가 뒷받침하는 켜기·끄기 스위치로 Route 53 데이터 플레인을 쓰며, **안전 규칙**은 실수로 양쪽을 모두 끄는 것을 막습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Automatic per-request failover for CloudFront, not a controlled Regional switch.",
          "ko": "CloudFront 요청 단위 자동 장애 조치이지 통제된 리전 전환이 아닙니다."
        },
        "B": {
          "en": "Relies on the Route 53 control plane and is error-prone.",
          "ko": "Route 53 컨트롤 플레인에 의존하고 실수하기 쉽습니다."
        },
        "C": {
          "en": "Works within one Region.",
          "ko": "한 리전 안에서만 동작합니다."
        }
      }
    },
    {
      "id": "real6-10",
      "number": 10,
      "domain": "secure",
      "tags": [
        "AWS Organizations",
        "SCP Allow List",
        "Approved Services"
      ],
      "question": {
        "en": "A regulated company wants member accounts in its \"Production\" OU to use only a short list of approved services (EC2, S3, RDS, CloudWatch, IAM). Any new AWS service must be blocked until it is reviewed.\nWhich SCP strategy meets this requirement?",
        "ko": "규제 대상 회사는 \"Production\" OU의 멤버 계정이 승인된 짧은 서비스 목록(EC2, S3, RDS, CloudWatch, IAM)만 쓰기를 원합니다. 새로운 AWS 서비스는 검토 전까지 차단되어야 합니다.\n이를 충족하는 SCP 전략은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "IAM policies that allow the approved services",
          "ko": "승인된 서비스를 허용하는 IAM 정책"
        },
        {
          "k": "B",
          "en": "AWS Config rules for each new service",
          "ko": "새 서비스마다 AWS Config 규칙"
        },
        {
          "k": "C",
          "en": "Replace FullAWSAccess with an allow list SCP on the OU that allows only the approved services",
          "ko": "OU에서 FullAWSAccess를 승인된 서비스만 허용하는 허용 목록 SCP로 바꾼다"
        },
        {
          "k": "D",
          "en": "A deny list SCP that denies known risky services",
          "ko": "알려진 위험 서비스를 거부하는 거부 목록 SCP"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "With an **allow list** strategy, the OU's SCP allows only listed services; anything not listed, including newly launched services, is implicitly denied.",
        "ko": "**허용 목록** 전략에서는 OU의 SCP가 나열된 서비스만 허용하므로, 새로 출시된 서비스를 포함해 목록에 없는 것은 모두 암묵적으로 거부됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Account admins can change IAM policies.",
          "ko": "계정 관리자가 IAM 정책을 바꿀 수 있습니다."
        },
        "B": {
          "en": "Detective and reactive only.",
          "ko": "사후 탐지·대응일 뿐입니다."
        },
        "D": {
          "en": "New services would be allowed until someone adds them to the deny list.",
          "ko": "누군가 거부 목록에 추가할 때까지 새 서비스가 허용됩니다."
        }
      }
    },
    {
      "id": "real6-11",
      "number": 11,
      "domain": "cost",
      "tags": [
        "Amazon API Gateway",
        "HTTP API",
        "Cost Reduction"
      ],
      "question": {
        "en": "A company's REST API in API Gateway is a simple proxy to Lambda functions with JWT authorization from Amazon Cognito. It does not use usage plans, API keys, request validation or caching. API Gateway costs are high because of the request volume.\nWhich change reduces costs the MOST without changing functionality?",
        "ko": "회사의 API Gateway REST API는 Amazon Cognito JWT 권한 부여를 쓰는 Lambda 함수용 단순 프록시입니다. 사용량 계획, API 키, 요청 검증, 캐싱은 쓰지 않습니다. 요청량 때문에 API Gateway 비용이 높습니다.\n기능을 바꾸지 않고 비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Migrate to an API Gateway HTTP API with a JWT authorizer",
          "ko": "JWT 권한 부여자를 쓰는 API Gateway HTTP API로 옮긴다"
        },
        {
          "k": "B",
          "en": "Use a private REST API",
          "ko": "프라이빗 REST API를 쓴다"
        },
        {
          "k": "C",
          "en": "Enable API caching",
          "ko": "API 캐싱을 켠다"
        },
        {
          "k": "D",
          "en": "Add usage plans",
          "ko": "사용량 계획을 추가한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**HTTP APIs** cost significantly less per request than REST APIs and natively support **JWT authorizers** and Lambda proxy integrations, covering everything this API uses.",
        "ko": "**HTTP API**는 REST API보다 요청당 요금이 훨씬 낮고, **JWT 권한 부여자**와 Lambda 프록시 통합을 기본 지원해 이 API가 쓰는 기능을 모두 다룹니다."
      },
      "why_wrong": {
        "B": {
          "en": "Same pricing and breaks public access.",
          "ko": "요금은 같고 공개 접근이 깨집니다."
        },
        "C": {
          "en": "Adds an hourly cache charge.",
          "ko": "시간당 캐시 요금이 추가됩니다."
        },
        "D": {
          "en": "Adds features, not savings.",
          "ko": "기능만 늘 뿐 절감이 아닙니다."
        }
      }
    },
    {
      "id": "real6-12",
      "number": 12,
      "domain": "resilient",
      "tags": [
        "AWS Transit Gateway",
        "Inter-Region Peering",
        "Multi-Region Network"
      ],
      "question": {
        "en": "A company has a transit gateway in us-east-1 connecting 30 VPCs and one in eu-west-1 connecting 20 VPCs. VPCs in both Regions must communicate privately over the AWS global network, without building VPC peering between every pair.\nWhich solution meets these requirements?",
        "ko": "회사에는 VPC 30개를 연결한 us-east-1 Transit Gateway와 VPC 20개를 연결한 eu-west-1 Transit Gateway가 있습니다. 두 리전의 VPC가 모든 쌍마다 VPC 피어링을 만들지 않고 AWS 글로벌 네트워크로 비공개 통신해야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Transit gateway inter-Region peering between the two transit gateways, with static routes",
          "ko": "두 Transit Gateway 간 리전 간 피어링과 정적 라우트"
        },
        {
          "k": "B",
          "en": "Site-to-Site VPN over the internet between Regions",
          "ko": "리전 간 인터넷 Site-to-Site VPN"
        },
        {
          "k": "C",
          "en": "600 VPC peering connections",
          "ko": "VPC 피어링 연결 600개"
        },
        {
          "k": "D",
          "en": "A NAT gateway in each Region",
          "ko": "리전마다 NAT 게이트웨이"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Transit gateway peering** connects transit gateways across Regions over the AWS backbone with encryption, so all attached VPCs can communicate using routes in the transit gateway route tables.",
        "ko": "**Transit Gateway 피어링**은 AWS 백본으로 리전 간 Transit Gateway를 암호화 연결하므로, 연결된 모든 VPC가 Transit Gateway 라우팅 테이블의 경로로 통신할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Uses the internet and adds tunnel management.",
          "ko": "인터넷을 쓰고 터널 관리가 늘어납니다."
        },
        "C": {
          "en": "Unmanageable mesh.",
          "ko": "관리할 수 없는 메시 구조입니다."
        },
        "D": {
          "en": "NAT gateways provide outbound internet access, not VPC-to-VPC routing.",
          "ko": "NAT 게이트웨이는 아웃바운드 인터넷 접근용이지 VPC 간 라우팅이 아닙니다."
        }
      }
    },
    {
      "id": "real6-13",
      "number": 13,
      "domain": "secure",
      "tags": [
        "Amazon API Gateway",
        "Resource Policy",
        "IP Restriction"
      ],
      "question": {
        "en": "A partner-facing REST API in Amazon API Gateway must be callable only from the partner's two public IP ranges. The company wants to enforce this at the API without changing the backend.\nWhich solution meets this requirement?",
        "ko": "파트너용 Amazon API Gateway REST API는 파트너의 퍼블릭 IP 범위 두 개에서만 호출할 수 있어야 합니다. 회사는 백엔드를 바꾸지 않고 API에서 이를 강제하려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Attach an API Gateway resource policy that allows execute-api:Invoke only when aws:SourceIp is in the partner ranges",
          "ko": "aws:SourceIp가 파트너 범위일 때만 execute-api:Invoke를 허용하는 API Gateway 리소스 정책을 붙인다"
        },
        {
          "k": "B",
          "en": "Use a Lambda authorizer that checks the User-Agent",
          "ko": "User-Agent를 확인하는 Lambda 권한 부여자를 쓴다"
        },
        {
          "k": "C",
          "en": "Put the API in a private subnet",
          "ko": "API를 프라이빗 서브넷에 둔다"
        },
        {
          "k": "D",
          "en": "Use API keys",
          "ko": "API 키를 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**API Gateway resource policies** can allow or deny invocation based on source IP, VPC or account, enforced before requests reach the backend.",
        "ko": "**API Gateway 리소스 정책**은 소스 IP, VPC, 계정을 기준으로 호출을 허용·거부하며, 요청이 백엔드에 닿기 전에 적용됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "User-Agent headers are easily spoofed.",
          "ko": "User-Agent 헤더는 쉽게 위조됩니다."
        },
        "C": {
          "en": "API Gateway APIs are not placed in subnets.",
          "ko": "API Gateway API는 서브넷에 두지 않습니다."
        },
        "D": {
          "en": "API keys are not an access control mechanism.",
          "ko": "API 키는 접근 제어 수단이 아닙니다."
        }
      }
    },
    {
      "id": "real6-14",
      "number": 14,
      "domain": "performance",
      "tags": [
        "AWS Lambda",
        "Amazon EFS",
        "Large Shared Files"
      ],
      "question": {
        "en": "Many concurrent Lambda functions must read the same 6 GB set of reference files for inference. Downloading the files from S3 on every cold start is too slow, and the files are updated weekly.\nWhich solution provides the fastest access with the LEAST effort?",
        "ko": "동시에 실행되는 Lambda 함수 다수가 추론을 위해 같은 6GB 참조 파일 세트를 읽어야 합니다. 콜드 스타트마다 S3에서 내려받기엔 너무 느리고, 파일은 매주 갱신됩니다.\n가장 적은 노력으로 가장 빠른 접근을 제공하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Put the files in environment variables",
          "ko": "파일을 환경 변수에 넣는다"
        },
        {
          "k": "B",
          "en": "Mount an Amazon EFS file system to the functions and read the files directly",
          "ko": "Amazon EFS 파일 시스템을 함수에 마운트하고 파일을 직접 읽는다"
        },
        {
          "k": "C",
          "en": "Read the files from DynamoDB",
          "ko": "DynamoDB에서 파일을 읽는다"
        },
        {
          "k": "D",
          "en": "Include the files in a Lambda layer",
          "ko": "파일을 Lambda 계층에 포함한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Lambda with EFS** gives all concurrent functions shared, low-latency file access to large datasets without downloading them, and updates appear immediately to all functions.",
        "ko": "**Lambda와 EFS**를 쓰면 동시에 실행되는 모든 함수가 큰 데이터를 내려받지 않고 공유·저지연으로 읽을 수 있고, 갱신 내용도 모든 함수에 바로 보입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Limited to 4 KB.",
          "ko": "4KB로 제한됩니다."
        },
        "C": {
          "en": "Item size is limited to 400 KB.",
          "ko": "항목 크기가 400KB로 제한됩니다."
        },
        "D": {
          "en": "Layers are limited to 250 MB unzipped with the function code.",
          "ko": "계층은 함수 코드와 합쳐 압축 해제 250MB로 제한됩니다."
        }
      }
    },
    {
      "id": "real6-15",
      "number": 15,
      "domain": "secure",
      "tags": [
        "AWS WAF",
        "IP Sets",
        "Threat Intelligence"
      ],
      "question": {
        "en": "A company receives a daily feed of malicious IP addresses from a threat intelligence provider. It wants its CloudFront-protected website to block these IPs automatically and stay current without manual edits.\nWhich solution meets these requirements?",
        "ko": "회사는 위협 인텔리전스 업체로부터 매일 악성 IP 목록을 받습니다. CloudFront로 보호하는 웹사이트가 이 IP를 자동으로 차단하고, 수동 편집 없이 최신 상태를 유지하기를 원합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add the IPs to security groups on the origin",
          "ko": "원본 보안 그룹에 IP를 추가한다"
        },
        {
          "k": "B",
          "en": "Use network ACLs on the origin subnets",
          "ko": "원본 서브넷의 네트워크 ACL을 쓴다"
        },
        {
          "k": "C",
          "en": "Use CloudFront geo restriction",
          "ko": "CloudFront 지역 제한을 쓴다"
        },
        {
          "k": "D",
          "en": "Create an AWS WAF IP set referenced by a block rule, and update the IP set daily with a scheduled Lambda function",
          "ko": "차단 규칙이 참조하는 AWS WAF IP 세트를 만들고, 예약된 Lambda 함수로 매일 IP 세트를 갱신한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "An **AWS WAF IP set** can hold up to 10,000 addresses or ranges and can be updated through the API, so an **EventBridge-scheduled Lambda** keeps the block list current.",
        "ko": "**AWS WAF IP 세트**는 주소나 범위를 최대 10,000개까지 담고 API로 갱신할 수 있어, **EventBridge 일정으로 실행되는 Lambda**가 차단 목록을 최신으로 유지합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Security groups have no deny rules, and CloudFront traffic arrives from edge IPs, not client IPs.",
          "ko": "보안 그룹에는 거부 규칙이 없고, CloudFront 트래픽은 클라이언트 IP가 아니라 엣지 IP로 들어옵니다."
        },
        "B": {
          "en": "Same problem: the origin sees CloudFront IPs, and NACLs hold few rules.",
          "ko": "같은 문제입니다. 원본에는 CloudFront IP가 보이고 NACL 규칙 수도 적습니다."
        },
        "C": {
          "en": "Blocks by country, not by specific IPs.",
          "ko": "특정 IP가 아니라 국가 단위로 막습니다."
        }
      }
    },
    {
      "id": "real6-16",
      "number": 16,
      "domain": "resilient",
      "tags": [
        "S3 Same-Region Replication",
        "Log Aggregation",
        "Separate Account"
      ],
      "question": {
        "en": "For compliance, a company must keep an independent copy of objects written to an application bucket in a separate AWS account in the same Region, so that a compromise of the application account cannot delete the copy. New objects must be copied automatically.\nWhich solution meets these requirements?",
        "ko": "규정 준수를 위해 회사는 애플리케이션 버킷에 쓰이는 객체의 독립 사본을 같은 리전의 별도 AWS 계정에 두어야 하며, 애플리케이션 계정이 침해되어도 사본을 지울 수 없어야 합니다. 새 객체는 자동으로 복사되어야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Cross-Region Replication to another Region",
          "ko": "다른 리전으로 S3 리전 간 복제"
        },
        {
          "k": "B",
          "en": "Enable versioning only",
          "ko": "버전 관리만 켠다"
        },
        {
          "k": "C",
          "en": "A nightly script that copies new objects",
          "ko": "새 객체를 복사하는 야간 스크립트"
        },
        {
          "k": "D",
          "en": "S3 Same-Region Replication to a bucket in the other account, with ownership changed to the destination account",
          "ko": "다른 계정의 버킷으로 S3 같은 리전 복제를 하고, 소유권을 대상 계정으로 바꾼다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Same-Region Replication** copies new objects automatically to another bucket, including in another account; **owner override** makes the destination account own the replicas.",
        "ko": "**같은 리전 복제**는 새 객체를 다른 계정 버킷까지 자동으로 복사하며, **소유자 재정의**로 대상 계정이 복제본을 소유하게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "The requirement is the same Region.",
          "ko": "요구 사항은 같은 리전입니다."
        },
        "B": {
          "en": "Same account; a compromised account can still delete versions.",
          "ko": "같은 계정이라 침해된 계정이 버전을 지울 수 있습니다."
        },
        "C": {
          "en": "Delayed and requires custom code.",
          "ko": "지연이 있고 직접 코드를 짜야 합니다."
        }
      }
    },
    {
      "id": "real6-17",
      "number": 17,
      "domain": "secure",
      "tags": [
        "Amazon GuardDuty",
        "Amazon EventBridge",
        "Automated Response"
      ],
      "question": {
        "en": "When GuardDuty reports that an EC2 instance is communicating with a known command-and-control server, the security team wants the instance isolated within a minute, before anyone can respond manually, while preserving it for forensics.\nWhich solution meets these requirements?",
        "ko": "GuardDuty가 EC2 인스턴스가 알려진 명령 제어 서버와 통신한다고 보고하면, 보안팀은 사람이 대응하기 전에 1분 안에 인스턴스를 격리하고 포렌식을 위해 보존하려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "An EventBridge rule for the GuardDuty finding type that invokes a Lambda function to replace the instance's security groups with an isolation group and snapshot its volumes",
          "ko": "해당 GuardDuty 탐지 유형에 대한 EventBridge 규칙이 Lambda를 호출해, 인스턴스 보안 그룹을 격리 그룹으로 바꾸고 볼륨 스냅샷을 만든다"
        },
        {
          "k": "B",
          "en": "Enable Amazon Inspector",
          "ko": "Amazon Inspector를 켠다"
        },
        {
          "k": "C",
          "en": "Email the security team from GuardDuty",
          "ko": "GuardDuty에서 보안팀에 메일을 보낸다"
        },
        {
          "k": "D",
          "en": "Terminate the instance with a CloudWatch alarm",
          "ko": "CloudWatch 경보로 인스턴스를 종료한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "GuardDuty publishes findings to **EventBridge**, which can trigger **automated remediation** such as moving the instance to a no-access security group and taking EBS snapshots for forensics.",
        "ko": "GuardDuty는 탐지 결과를 **EventBridge**로 보내고, 이를 통해 인스턴스를 접근 불가 보안 그룹으로 옮기고 포렌식용 EBS 스냅샷을 만드는 **자동 수정**을 실행할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Vulnerability scanning; no response.",
          "ko": "취약점 스캔일 뿐 대응하지 않습니다."
        },
        "C": {
          "en": "Manual response is too slow.",
          "ko": "수동 대응은 너무 느립니다."
        },
        "D": {
          "en": "Destroys forensic evidence, and there is no such alarm for findings.",
          "ko": "포렌식 증거가 사라지고, 탐지 결과용 그런 경보도 없습니다."
        }
      }
    },
    {
      "id": "real6-18",
      "number": 18,
      "domain": "performance",
      "tags": [
        "Amazon Kinesis Data Streams",
        "Enhanced Fan-Out",
        "Multiple Consumers"
      ],
      "question": {
        "en": "Six different applications read from the same Kinesis data stream. Because they share each shard's 2 MB/s read throughput, consumers are falling behind and read latency is around 1 second.\nWhich change gives every consumer its own throughput and lower latency?",
        "ko": "서로 다른 애플리케이션 6개가 같은 Kinesis 데이터 스트림을 읽습니다. 샤드마다 2MB/s 읽기 처리량을 나눠 쓰는 바람에 소비자가 뒤처지고 읽기 지연이 약 1초입니다.\n모든 소비자가 자기 처리량을 갖고 지연도 낮추는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Register the consumers for enhanced fan-out",
          "ko": "소비자를 향상된 팬아웃으로 등록한다"
        },
        {
          "k": "B",
          "en": "Enable server-side encryption",
          "ko": "서버 측 암호화를 켠다"
        },
        {
          "k": "C",
          "en": "Increase the retention period",
          "ko": "보존 기간을 늘린다"
        },
        {
          "k": "D",
          "en": "Have consumers poll more frequently",
          "ko": "소비자가 더 자주 폴링하게 한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Enhanced fan-out** gives each registered consumer a dedicated 2 MB/s per shard with push delivery over HTTP/2, reducing latency to about 70 ms.",
        "ko": "**향상된 팬아웃**은 등록된 소비자마다 샤드당 전용 2MB/s를 주고 HTTP/2 푸시로 전달해, 지연을 약 70ms로 줄입니다."
      },
      "why_wrong": {
        "B": {
          "en": "Security, not throughput.",
          "ko": "보안 기능이지 처리량과 무관합니다."
        },
        "C": {
          "en": "Does not change throughput.",
          "ko": "처리량은 그대로입니다."
        },
        "D": {
          "en": "Hits the 5 GetRecords calls per second per shard limit.",
          "ko": "샤드당 초당 GetRecords 5회 한도에 걸립니다."
        }
      }
    },
    {
      "id": "real6-19",
      "number": 19,
      "domain": "performance",
      "tags": [
        "Amazon CloudFront",
        "Automatic Compression",
        "Text Assets"
      ],
      "question": {
        "en": "A single-page web application served through CloudFront from an S3 origin has large uncompressed JavaScript, CSS and JSON files. Mobile users report slow page loads, and the S3 objects are stored uncompressed.\nWhich change reduces download time with the LEAST effort?",
        "ko": "S3 원본에서 CloudFront로 제공되는 단일 페이지 웹 애플리케이션에 압축되지 않은 큰 JavaScript, CSS, JSON 파일이 있습니다. 모바일 사용자는 페이지 로딩이 느리다고 하며, S3 객체는 압축되지 않은 채 저장되어 있습니다.\n가장 적은 노력으로 다운로드 시간을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration을 켠다"
        },
        {
          "k": "B",
          "en": "Move the files to an EC2 web server",
          "ko": "파일을 EC2 웹 서버로 옮긴다"
        },
        {
          "k": "C",
          "en": "Increase the CloudFront minimum TTL to 0",
          "ko": "CloudFront 최소 TTL을 0으로 낮춘다"
        },
        {
          "k": "D",
          "en": "Enable automatic compression (Gzip and Brotli) in the CloudFront cache policy and behavior",
          "ko": "CloudFront 캐시 정책과 동작에서 자동 압축(Gzip, Brotli)을 켠다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "CloudFront can **compress objects automatically** at the edge when the viewer supports it, often shrinking text assets by 70% or more, with no changes to the origin.",
        "ko": "CloudFront는 뷰어가 지원하면 엣지에서 **객체를 자동 압축**할 수 있어, 원본을 바꾸지 않고도 텍스트 자산을 70% 이상 줄이는 경우가 많습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Speeds uploads to S3, not downloads through CloudFront.",
          "ko": "S3 업로드를 빠르게 할 뿐 CloudFront 다운로드와 무관합니다."
        },
        "B": {
          "en": "More work and loses edge caching.",
          "ko": "작업이 늘고 엣지 캐싱을 잃습니다."
        },
        "C": {
          "en": "Reduces caching and increases origin fetches.",
          "ko": "캐싱이 줄고 원본 요청이 늘어납니다."
        }
      }
    },
    {
      "id": "real6-20",
      "number": 20,
      "domain": "cost",
      "tags": [
        "Choose two",
        "Amazon ElastiCache",
        "Reserved Nodes",
        "AWS Graviton"
      ],
      "question": {
        "en": "A company runs a large ElastiCache for Redis OSS cluster on r5 nodes 24/7, and expects to keep it for at least 3 more years. It wants to reduce cost without reducing capacity.\nWhich actions should be taken? (Choose two.)",
        "ko": "회사는 r5 노드로 구성한 대규모 ElastiCache for Redis OSS 클러스터를 24시간 운영하며, 최소 3년 더 쓸 예정입니다. 용량을 줄이지 않고 비용을 낮추려 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Buy EC2 Reserved Instances",
          "ko": "EC2 예약 인스턴스를 구매한다"
        },
        {
          "k": "B",
          "en": "Move to Graviton-based node types such as r7g",
          "ko": "r7g 같은 Graviton 기반 노드 유형으로 옮긴다"
        },
        {
          "k": "C",
          "en": "Purchase ElastiCache reserved nodes for the new node type",
          "ko": "새 노드 유형용 ElastiCache 예약 노드를 구매한다"
        },
        {
          "k": "D",
          "en": "Use Spot Instances for the cache nodes",
          "ko": "캐시 노드에 스팟 인스턴스를 쓴다"
        },
        {
          "k": "E",
          "en": "Add read replicas",
          "ko": "읽기 전용 복제본을 추가한다"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": {
        "en": "**Graviton** node types offer better price performance, and **reserved nodes** give large discounts for steady 24/7 usage.",
        "ko": "**Graviton** 노드 유형은 가격 대비 성능이 좋고, **예약 노드**는 24시간 꾸준한 사용에 큰 할인을 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "EC2 RIs do not apply to ElastiCache.",
          "ko": "EC2 RI는 ElastiCache에 적용되지 않습니다."
        },
        "D": {
          "en": "ElastiCache does not support Spot nodes.",
          "ko": "ElastiCache는 스팟 노드를 지원하지 않습니다."
        },
        "E": {
          "en": "Adds cost.",
          "ko": "비용이 늘어납니다."
        }
      }
    },
    {
      "id": "real6-21",
      "number": 21,
      "domain": "resilient",
      "tags": [
        "Amazon Aurora",
        "Backtrack",
        "Fast Recovery"
      ],
      "question": {
        "en": "A developer accidentally ran an UPDATE without a WHERE clause on an Aurora MySQL production database 10 minutes ago. The company wants to return the existing cluster to the state just before the mistake as quickly as possible, without creating a new cluster.\nWhich feature should be used?",
        "ko": "개발자가 10분 전 Aurora MySQL 운영 DB에서 WHERE 절 없는 UPDATE를 실수로 실행했습니다. 회사는 새 클러스터를 만들지 않고 기존 클러스터를 실수 직전 상태로 최대한 빨리 되돌리려 합니다.\n어떤 기능을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Point-in-time restore to a new cluster",
          "ko": "새 클러스터로 특정 시점 복원한다"
        },
        {
          "k": "B",
          "en": "Promote an Aurora Replica",
          "ko": "Aurora 복제본을 승격한다"
        },
        {
          "k": "C",
          "en": "Aurora Backtrack",
          "ko": "Aurora 역추적(Backtrack)"
        },
        {
          "k": "D",
          "en": "Restore a snapshot to a new cluster",
          "ko": "스냅샷을 새 클러스터로 복원한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Backtrack** rewinds an Aurora MySQL cluster in place to an earlier time within the configured window, typically in minutes, without restoring from backup to a new cluster.",
        "ko": "**역추적**은 Aurora MySQL 클러스터를 설정한 기간 안의 이전 시점으로 제자리에서 되감으며, 보통 몇 분이면 끝나고 백업에서 새 클러스터로 복원할 필요가 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Works but creates a new cluster and takes longer.",
          "ko": "가능하지만 새 클러스터를 만들고 더 오래 걸립니다."
        },
        "B": {
          "en": "Replicas already contain the bad update.",
          "ko": "복제본에도 잘못된 업데이트가 이미 반영되어 있습니다."
        },
        "D": {
          "en": "Creates a new cluster and loses changes since the snapshot.",
          "ko": "새 클러스터를 만들고 스냅샷 이후 변경을 잃습니다."
        }
      }
    },
    {
      "id": "real6-22",
      "number": 22,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Asynchronous Processing",
        "Amazon SQS",
        "Responsiveness"
      ],
      "question": {
        "en": "When users upload a document, a web application converts it to PDF synchronously, which takes 30–90 seconds. During busy periods requests time out and the web tier becomes unresponsive.\nWhich actions will improve responsiveness? (Choose two.)",
        "ko": "사용자가 문서를 올리면 웹 애플리케이션이 이를 동기식으로 PDF로 변환하는데 30~90초가 걸립니다. 바쁜 시간에는 요청이 시간 초과되고 웹 계층이 응답하지 않게 됩니다.\n응답성을 높이는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the load balancer idle timeout to 10 minutes",
          "ko": "로드 밸런서 유휴 제한 시간을 10분으로 늘린다"
        },
        {
          "k": "B",
          "en": "Have the client retry immediately on timeout",
          "ko": "클라이언트가 시간 초과 시 즉시 재시도하게 한다"
        },
        {
          "k": "C",
          "en": "Have the web tier put a conversion job on an Amazon SQS queue and return immediately with a job ID",
          "ko": "웹 계층이 변환 작업을 Amazon SQS 대기열에 넣고 작업 ID와 함께 즉시 응답한다"
        },
        {
          "k": "D",
          "en": "Process the queue with separate workers (for example Lambda or an Auto Scaling group) that store results in S3",
          "ko": "결과를 S3에 저장하는 별도 워커(예: Lambda 또는 Auto Scaling 그룹)로 대기열을 처리한다"
        },
        {
          "k": "E",
          "en": "Use a larger instance for the web tier only",
          "ko": "웹 계층에만 더 큰 인스턴스를 쓴다"
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": {
        "en": "**Asynchronous processing** keeps the web tier fast: requests are queued in **SQS**, and independent **workers** scale with the backlog and store results for clients to fetch later.",
        "ko": "**비동기 처리**로 웹 계층을 빠르게 유지합니다. 요청은 **SQS**에 쌓이고, 독립적인 **워커**가 백로그에 맞춰 확장하며 결과를 저장해 클라이언트가 나중에 가져갑니다."
      },
      "why_wrong": {
        "A": {
          "en": "Keeps connections tied up longer.",
          "ko": "연결이 더 오래 묶입니다."
        },
        "B": {
          "en": "Adds load and makes it worse.",
          "ko": "부하가 늘어 더 나빠집니다."
        },
        "E": {
          "en": "Still synchronous and limited.",
          "ko": "여전히 동기식이고 한계가 있습니다."
        }
      }
    },
    {
      "id": "real6-23",
      "number": 23,
      "domain": "secure",
      "tags": [
        "Amazon Cognito",
        "SAML Federation",
        "B2B Application"
      ],
      "question": {
        "en": "A SaaS company's web app uses an Amazon Cognito user pool. Large business customers want their employees to sign in to the app with their own corporate SAML identity providers, while small customers continue to use Cognito usernames and passwords.\nWhich solution meets these requirements?",
        "ko": "SaaS 회사 웹 앱은 Amazon Cognito 사용자 풀을 씁니다. 대기업 고객은 직원이 자사 SAML 자격 증명 공급자로 앱에 로그인하기를 원하고, 소규모 고객은 계속 Cognito 사용자 이름·암호를 씁니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add each customer's SAML IdP as a federated identity provider in the user pool",
          "ko": "고객별 SAML IdP를 사용자 풀의 페더레이션 자격 증명 공급자로 추가한다"
        },
        {
          "k": "B",
          "en": "Create a separate AWS account per customer",
          "ko": "고객마다 별도 AWS 계정을 만든다"
        },
        {
          "k": "C",
          "en": "Create IAM users for enterprise employees",
          "ko": "기업 고객 직원용 IAM 사용자를 만든다"
        },
        {
          "k": "D",
          "en": "Use IAM Identity Center for all customers",
          "ko": "모든 고객에 IAM Identity Center를 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A Cognito **user pool** can federate with external **SAML** and OIDC IdPs alongside its own local users, issuing the same tokens to the app either way.",
        "ko": "Cognito **사용자 풀**은 자체 로컬 사용자와 함께 외부 **SAML**·OIDC IdP와 페더레이션할 수 있고, 어느 쪽이든 앱에 같은 토큰을 발급합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Irrelevant to app sign-in.",
          "ko": "앱 로그인과 무관합니다."
        },
        "C": {
          "en": "IAM users are for AWS access, not app users.",
          "ko": "IAM 사용자는 AWS 접근용이지 앱 사용자용이 아닙니다."
        },
        "D": {
          "en": "Identity Center is for workforce access to AWS and business apps, not a SaaS product's customer users.",
          "ko": "Identity Center는 직원의 AWS·업무 앱 접근용이지 SaaS 제품의 고객 사용자용이 아닙니다."
        }
      }
    },
    {
      "id": "real6-24",
      "number": 24,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Multi-AZ DB Cluster",
        "Readable Standbys"
      ],
      "question": {
        "en": "A company runs RDS for MySQL with a Multi-AZ DB instance deployment. It wants faster failover (typically under 35 seconds) and the ability to serve read traffic from the standby instances.\nWhich deployment option meets these requirements?",
        "ko": "회사는 다중 AZ DB 인스턴스 배포로 RDS for MySQL을 운영합니다. 더 빠른 장애 조치(보통 35초 미만)와 대기 인스턴스에서 읽기 트래픽을 처리하는 기능을 원합니다.\n이를 충족하는 배포 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Keep the existing Multi-AZ instance deployment",
          "ko": "기존 다중 AZ 인스턴스 배포를 유지한다"
        },
        {
          "k": "B",
          "en": "Cross-Region read replica",
          "ko": "리전 간 읽기 전용 복제본"
        },
        {
          "k": "C",
          "en": "Single-AZ DB instance with automated backups",
          "ko": "자동 백업을 켠 단일 AZ DB 인스턴스"
        },
        {
          "k": "D",
          "en": "RDS Multi-AZ DB cluster with two readable standby instances",
          "ko": "읽기 가능한 대기 인스턴스 두 개를 둔 RDS 다중 AZ DB 클러스터"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **Multi-AZ DB cluster** has a writer and **two readable standbys** in three AZs using semi-synchronous replication, giving faster failovers and a reader endpoint; the classic Multi-AZ standby is not readable.",
        "ko": "**다중 AZ DB 클러스터**는 세 AZ에 쓰기 인스턴스 하나와 **읽기 가능한 대기 인스턴스 두 개**를 두고 반동기 복제를 써서, 장애 조치가 더 빠르고 리더 엔드포인트도 제공합니다. 기존 다중 AZ의 대기 인스턴스는 읽을 수 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Standby is not readable and failover is slower.",
          "ko": "대기 인스턴스를 읽을 수 없고 장애 조치가 더 느립니다."
        },
        "B": {
          "en": "Asynchronous, manual promotion, different Region.",
          "ko": "비동기이고 수동 승격이며 다른 리전입니다."
        },
        "C": {
          "en": "No failover at all.",
          "ko": "장애 조치가 전혀 없습니다."
        }
      }
    },
    {
      "id": "real6-25",
      "number": 25,
      "domain": "cost",
      "tags": [
        "Amazon CloudWatch Logs",
        "Infrequent Access Log Class",
        "Ingestion Cost"
      ],
      "question": {
        "en": "An application writes 20 TB per month of debug logs to CloudWatch Logs. The logs are kept for occasional investigation with CloudWatch Logs Insights, and no metric filters, subscription filters or Live Tail are used on them.\nWhich change reduces cost the MOST while keeping the logs queryable in CloudWatch?",
        "ko": "애플리케이션이 매월 20TB의 디버그 로그를 CloudWatch Logs에 씁니다. 로그는 가끔 CloudWatch Logs Insights로 조사할 때를 위해 보관하며, 지표 필터, 구독 필터, Live Tail은 쓰지 않습니다.\nCloudWatch에서 계속 쿼리할 수 있게 하면서 비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create more log streams",
          "ko": "로그 스트림을 더 만든다"
        },
        {
          "k": "B",
          "en": "Enable log group encryption",
          "ko": "로그 그룹 암호화를 켠다"
        },
        {
          "k": "C",
          "en": "Increase the retention period",
          "ko": "보존 기간을 늘린다"
        },
        {
          "k": "D",
          "en": "Use the Infrequent Access log class for these log groups",
          "ko": "이 로그 그룹에 Infrequent Access 로그 클래스를 쓴다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "The **Infrequent Access log class** has a much lower per-GB ingestion price and still supports Logs Insights queries, but drops features such as metric filters and Live Tail that these logs do not use.",
        "ko": "**Infrequent Access 로그 클래스**는 GB당 수집 요금이 훨씬 낮고 Logs Insights 쿼리도 지원하지만, 이 로그가 쓰지 않는 지표 필터나 Live Tail 같은 기능은 빠집니다."
      },
      "why_wrong": {
        "A": {
          "en": "No cost effect.",
          "ko": "비용 효과가 없습니다."
        },
        "B": {
          "en": "Security, not savings.",
          "ko": "보안 기능이지 절감이 아닙니다."
        },
        "C": {
          "en": "Increases storage cost.",
          "ko": "스토리지 비용이 늘어납니다."
        }
      }
    },
    {
      "id": "real6-26",
      "number": 26,
      "domain": "secure",
      "tags": [
        "Amazon Cognito",
        "Identity Pool",
        "Guest Access"
      ],
      "question": {
        "en": "A public mobile app lets unauthenticated visitors browse a product image gallery stored in a private S3 bucket, while signed-in users can also upload images. The app must not embed any AWS credentials.\nWhich solution meets these requirements?",
        "ko": "공개 모바일 앱은 비로그인 방문자도 비공개 S3 버킷의 상품 이미지 갤러리를 볼 수 있게 하고, 로그인한 사용자는 이미지 업로드도 할 수 있게 합니다. 앱에는 어떤 AWS 자격 증명도 넣으면 안 됩니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Make the bucket public and use API keys for uploads",
          "ko": "버킷을 공개하고 업로드에는 API 키를 쓴다"
        },
        {
          "k": "B",
          "en": "Use a Cognito identity pool with unauthenticated (guest) access mapped to a read-only role and authenticated access mapped to a read/write role",
          "ko": "비인증(게스트) 접근은 읽기 전용 역할에, 인증 접근은 읽기·쓰기 역할에 매핑한 Cognito 자격 증명 풀을 쓴다"
        },
        {
          "k": "C",
          "en": "Use IAM Identity Center for visitors",
          "ko": "방문자에게 IAM Identity Center를 쓴다"
        },
        {
          "k": "D",
          "en": "Embed an IAM user's keys with read-only access",
          "ko": "읽기 전용 IAM 사용자 키를 앱에 넣는다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Identity pools** can issue temporary credentials to **guest** users through an unauthenticated role and to signed-in users through an authenticated role, each with least-privilege permissions.",
        "ko": "**자격 증명 풀**은 비인증 역할로 **게스트**에게, 인증 역할로 로그인 사용자에게 임시 자격 증명을 발급하며, 각 역할은 최소 권한을 가집니다."
      },
      "why_wrong": {
        "A": {
          "en": "The bucket must stay private, and API keys are not authorization.",
          "ko": "버킷은 비공개여야 하고 API 키는 권한 부여 수단이 아닙니다."
        },
        "C": {
          "en": "Not for anonymous app users.",
          "ko": "익명 앱 사용자용이 아닙니다."
        },
        "D": {
          "en": "Embedded keys can be extracted.",
          "ko": "앱에 넣은 키는 추출될 수 있습니다."
        }
      }
    },
    {
      "id": "real6-27",
      "number": 27,
      "domain": "performance",
      "tags": [
        "Choose two",
        "AWS Elemental MediaConvert",
        "Amazon CloudFront",
        "Video on Demand"
      ],
      "question": {
        "en": "An e-learning company uploads high-resolution lecture videos to S3. Viewers worldwide on phones and slow networks complain about buffering because they download the original large files.\nWhich actions will improve playback performance? (Choose two.)",
        "ko": "이러닝 회사는 고해상도 강의 동영상을 S3에 올립니다. 전 세계의 휴대폰·느린 네트워크 시청자가 원본 대용량 파일을 받느라 버퍼링이 생긴다고 불평합니다.\n재생 성능을 높이는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Deliver the transcoded segments through Amazon CloudFront",
          "ko": "트랜스코딩된 세그먼트를 Amazon CloudFront로 전달한다"
        },
        {
          "k": "B",
          "en": "Use Amazon Kinesis Video Streams for playback",
          "ko": "재생에 Amazon Kinesis Video Streams를 쓴다"
        },
        {
          "k": "C",
          "en": "Transcode the videos into adaptive bitrate formats such as HLS with AWS Elemental MediaConvert",
          "ko": "AWS Elemental MediaConvert로 동영상을 HLS 같은 적응형 비트레이트 형식으로 트랜스코딩한다"
        },
        {
          "k": "D",
          "en": "Serve the original files directly from the S3 bucket's Regional endpoint",
          "ko": "원본 파일을 S3 버킷 리전 엔드포인트에서 직접 제공한다"
        },
        {
          "k": "E",
          "en": "Transcode with ffmpeg on a single EC2 instance",
          "ko": "EC2 인스턴스 하나에서 ffmpeg로 트랜스코딩한다"
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "**MediaConvert** creates multiple renditions for **adaptive bitrate** streaming so players pick a quality that fits the network, and **CloudFront** caches segments near viewers.",
        "ko": "**MediaConvert**는 **적응형 비트레이트** 스트리밍용으로 여러 화질을 만들어 플레이어가 네트워크에 맞는 화질을 고르게 하고, **CloudFront**는 시청자 가까이에 세그먼트를 캐싱합니다."
      },
      "why_wrong": {
        "B": {
          "en": "For ingesting video from devices such as cameras, not VOD playback to viewers.",
          "ko": "카메라 같은 장치의 영상 수집용이지 시청자 VOD 재생용이 아닙니다."
        },
        "D": {
          "en": "No caching near viewers and no adaptive bitrate.",
          "ko": "시청자 근처 캐싱도, 적응형 비트레이트도 없습니다."
        },
        "E": {
          "en": "Single point of failure and bottleneck.",
          "ko": "단일 장애 지점이자 병목입니다."
        }
      }
    },
    {
      "id": "real6-28",
      "number": 28,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Three-Tier Architecture",
        "Security Groups",
        "Least Privilege"
      ],
      "question": {
        "en": "A three-tier application has an internet-facing ALB, application instances in private subnets on port 8080, and an Aurora database on port 5432. The security team wants each tier to accept traffic only from the tier in front of it.\nWhich security group rules meet this requirement? (Choose two.)",
        "ko": "3계층 애플리케이션은 인터넷용 ALB, 8080번 포트의 프라이빗 서브넷 애플리케이션 인스턴스, 5432번 포트의 Aurora DB로 구성됩니다. 보안팀은 각 계층이 바로 앞 계층의 트래픽만 받기를 원합니다.\n이를 충족하는 보안 그룹 규칙은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "On the database security group, allow TCP 5432 from the VPC CIDR",
          "ko": "DB 보안 그룹에서 VPC CIDR의 TCP 5432를 허용한다"
        },
        {
          "k": "B",
          "en": "On the application security group, allow TCP 8080 from the ALB security group",
          "ko": "애플리케이션 보안 그룹에서 ALB 보안 그룹의 TCP 8080을 허용한다"
        },
        {
          "k": "C",
          "en": "On the database security group, allow all traffic from the ALB security group",
          "ko": "DB 보안 그룹에서 ALB 보안 그룹의 모든 트래픽을 허용한다"
        },
        {
          "k": "D",
          "en": "On the database security group, allow TCP 5432 from the application security group",
          "ko": "DB 보안 그룹에서 애플리케이션 보안 그룹의 TCP 5432를 허용한다"
        },
        {
          "k": "E",
          "en": "On the application security group, allow TCP 8080 from 0.0.0.0/0",
          "ko": "애플리케이션 보안 그룹에서 0.0.0.0/0의 TCP 8080을 허용한다"
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": {
        "en": "**Security group referencing** chains the tiers: the app tier trusts only the ALB group, and the database trusts only the app group, on the specific ports.",
        "ko": "**보안 그룹 참조**로 계층을 연결합니다. 앱 계층은 ALB 그룹만, DB는 앱 그룹만 특정 포트에서 신뢰합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Allows any resource in the VPC.",
          "ko": "VPC의 모든 리소스를 허용합니다."
        },
        "C": {
          "en": "The ALB should never talk to the database directly.",
          "ko": "ALB가 DB와 직접 통신하면 안 됩니다."
        },
        "E": {
          "en": "Allows anyone to reach the app tier.",
          "ko": "누구나 앱 계층에 닿을 수 있습니다."
        }
      }
    },
    {
      "id": "real6-29",
      "number": 29,
      "domain": "cost",
      "tags": [
        "Amazon EFS",
        "One Zone Storage Class",
        "Development Environments"
      ],
      "question": {
        "en": "Development teams use Amazon EFS Standard file systems for build caches and scratch data. The data can be recreated easily, and the dev environments run in a single AZ.\nWhich change reduces storage cost?",
        "ko": "개발팀은 빌드 캐시와 임시 데이터용으로 Amazon EFS Standard 파일 시스템을 씁니다. 데이터는 쉽게 다시 만들 수 있고, 개발 환경은 단일 AZ에서 실행됩니다.\n스토리지 비용을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable EFS replication",
          "ko": "EFS 복제를 켠다"
        },
        {
          "k": "B",
          "en": "Use EFS Provisioned Throughput",
          "ko": "EFS 프로비저닝된 처리량을 쓴다"
        },
        {
          "k": "C",
          "en": "Move to FSx for NetApp ONTAP",
          "ko": "FSx for NetApp ONTAP으로 옮긴다"
        },
        {
          "k": "D",
          "en": "Use EFS One Zone file systems",
          "ko": "EFS One Zone 파일 시스템을 쓴다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**EFS One Zone** stores data in a single AZ at a much lower price than Standard, which is fine for re-creatable data used by single-AZ environments.",
        "ko": "**EFS One Zone**은 데이터를 단일 AZ에 저장해 Standard보다 훨씬 저렴하며, 단일 AZ 환경에서 쓰는 재생성 가능한 데이터에 적합합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Doubles storage.",
          "ko": "스토리지가 두 배가 됩니다."
        },
        "B": {
          "en": "Adds throughput charges.",
          "ko": "처리량 요금이 추가됩니다."
        },
        "C": {
          "en": "More complex and not cheaper for this use.",
          "ko": "더 복잡하고 이 용도엔 더 싸지도 않습니다."
        }
      }
    },
    {
      "id": "real6-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Cross-Region Automated Backups",
        "Disaster Recovery"
      ],
      "question": {
        "en": "A company's RDS for PostgreSQL database in ap-northeast-2 must be recoverable in ap-northeast-1 to any point within the last 7 days if the primary Region fails. A read replica is not required, and the company wants minimal operational effort.\nWhich solution meets these requirements?",
        "ko": "회사의 ap-northeast-2 RDS for PostgreSQL DB는 기본 리전이 장애 나면 ap-northeast-1에서 최근 7일 중 어느 시점으로든 복구할 수 있어야 합니다. 읽기 전용 복제본은 필요 없고, 운영 노력은 최소화해야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Multi-AZ",
          "ko": "다중 AZ를 켠다"
        },
        {
          "k": "B",
          "en": "Enable cross-Region automated backup replication to ap-northeast-1",
          "ko": "ap-northeast-1로 리전 간 자동 백업 복제를 켠다"
        },
        {
          "k": "C",
          "en": "Export the database to S3 daily",
          "ko": "매일 DB를 S3로 내보낸다"
        },
        {
          "k": "D",
          "en": "Copy a manual snapshot to ap-northeast-1 once a week",
          "ko": "매주 한 번 수동 스냅샷을 ap-northeast-1로 복사한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Cross-Region automated backup replication** copies snapshots and transaction logs to another Region, enabling **point-in-time restore** there within the retention period.",
        "ko": "**리전 간 자동 백업 복제**는 스냅샷과 트랜잭션 로그를 다른 리전으로 복사해, 보존 기간 안에서 그 리전에서 **특정 시점 복원**을 할 수 있게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Protects within one Region only.",
          "ko": "한 리전 안에서만 보호합니다."
        },
        "C": {
          "en": "Manual, and exports cannot be used for point-in-time recovery.",
          "ko": "수작업이고 내보내기로는 특정 시점 복구가 안 됩니다."
        },
        "D": {
          "en": "Weekly snapshots cannot restore to any point in time.",
          "ko": "주간 스냅샷으로는 임의 시점 복원이 안 됩니다."
        }
      }
    },
    {
      "id": "real6-31",
      "number": 31,
      "domain": "performance",
      "tags": [
        "Amazon Transcribe",
        "Speech to Text",
        "Call Center Analytics"
      ],
      "question": {
        "en": "A call center records 50,000 customer calls per day. It wants to convert the recordings to text automatically, identify speakers and redact personal information, so the text can be analyzed.\nWhich service should be used?",
        "ko": "콜센터는 하루 5만 건의 고객 통화를 녹음합니다. 녹음을 자동으로 텍스트로 바꾸고, 화자를 구분하며, 개인 정보를 가려 텍스트를 분석하려 합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Lex",
          "ko": "Amazon Lex"
        },
        {
          "k": "B",
          "en": "Amazon Transcribe",
          "ko": "Amazon Transcribe"
        },
        {
          "k": "C",
          "en": "Amazon Polly",
          "ko": "Amazon Polly"
        },
        {
          "k": "D",
          "en": "Amazon Translate",
          "ko": "Amazon Translate"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Amazon Transcribe** converts speech to text with speaker diarization and **PII redaction**; Transcribe Call Analytics adds call-specific insights.",
        "ko": "**Amazon Transcribe**는 화자 구분과 **개인 정보 가리기**를 포함해 음성을 텍스트로 바꾸며, Transcribe Call Analytics는 통화 전용 인사이트를 더합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Builds conversational bots.",
          "ko": "대화형 봇을 만듭니다."
        },
        "C": {
          "en": "Text to speech, the opposite direction.",
          "ko": "텍스트를 음성으로 바꾸는 반대 방향입니다."
        },
        "D": {
          "en": "Translates text.",
          "ko": "텍스트를 번역합니다."
        }
      }
    },
    {
      "id": "real6-32",
      "number": 32,
      "domain": "secure",
      "tags": [
        "Choose two",
        "AWS CloudFormation",
        "Termination Protection",
        "DeletionPolicy"
      ],
      "question": {
        "en": "A production database and S3 bucket are managed by a CloudFormation stack. The company wants to prevent the stack from being deleted accidentally, and ensure that the database and bucket are kept even if the stack is deleted or the resources are removed from the template.\nWhich actions should be taken? (Choose two.)",
        "ko": "운영 DB와 S3 버킷이 CloudFormation 스택으로 관리됩니다. 회사는 스택이 실수로 삭제되지 않게 하고, 스택이 삭제되거나 템플릿에서 리소스가 빠져도 DB와 버킷이 남아 있게 하려 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a change set for every update",
          "ko": "업데이트마다 변경 세트를 쓴다"
        },
        {
          "k": "B",
          "en": "Enable termination protection on the stack",
          "ko": "스택의 종료 보호를 켠다"
        },
        {
          "k": "C",
          "en": "Store the template in S3 with versioning",
          "ko": "템플릿을 버전 관리가 켜진 S3에 저장한다"
        },
        {
          "k": "D",
          "en": "Enable drift detection",
          "ko": "드리프트 감지를 켠다"
        },
        {
          "k": "E",
          "en": "Set DeletionPolicy: Retain (and UpdateReplacePolicy: Retain or Snapshot) on the database and bucket resources",
          "ko": "DB와 버킷 리소스에 DeletionPolicy: Retain(과 UpdateReplacePolicy: Retain 또는 Snapshot)을 설정한다"
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "**Termination protection** blocks stack deletion until it is disabled. **DeletionPolicy: Retain** keeps the resource when the stack is deleted or the resource is removed from the template.",
        "ko": "**종료 보호**는 해제하기 전까지 스택 삭제를 막습니다. **DeletionPolicy: Retain**은 스택이 삭제되거나 템플릿에서 리소스가 빠져도 리소스를 남깁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Helps review changes but does not stop deletion.",
          "ko": "변경 검토에 도움이 될 뿐 삭제를 막지 않습니다."
        },
        "C": {
          "en": "Protects the template, not the resources.",
          "ko": "템플릿을 보호할 뿐 리소스와 무관합니다."
        },
        "D": {
          "en": "Detects manual changes; does not prevent deletion.",
          "ko": "수동 변경을 감지할 뿐 삭제를 막지 않습니다."
        }
      }
    },
    {
      "id": "real6-33",
      "number": 33,
      "domain": "secure",
      "tags": [
        "Amazon CloudFront",
        "Geo Restriction",
        "Content Licensing"
      ],
      "question": {
        "en": "A video streaming company has licensing agreements that allow content to be shown only in South Korea and Japan. Content is delivered through Amazon CloudFront.\nWhat is the simplest way to enforce this restriction?",
        "ko": "동영상 스트리밍 회사는 콘텐츠를 한국과 일본에서만 보여 줄 수 있는 라이선스 계약을 맺었습니다. 콘텐츠는 Amazon CloudFront로 전달됩니다.\n이 제한을 적용하는 가장 간단한 방법은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable CloudFront geographic restrictions with an allow list of KR and JP",
          "ko": "KR과 JP를 허용 목록으로 둔 CloudFront 지리적 제한을 켠다"
        },
        {
          "k": "B",
          "en": "Use security groups on the origin",
          "ko": "원본의 보안 그룹을 쓴다"
        },
        {
          "k": "C",
          "en": "Use Route 53 geolocation routing only",
          "ko": "Route 53 지리적 위치 라우팅만 쓴다"
        },
        {
          "k": "D",
          "en": "Use S3 bucket policies with aws:SourceIp for each country",
          "ko": "국가마다 aws:SourceIp를 쓰는 S3 버킷 정책을 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**CloudFront geo restriction** allows or blocks viewers by country at the edge, returning HTTP 403 to viewers from other countries.",
        "ko": "**CloudFront 지리적 제한**은 엣지에서 국가 단위로 뷰어를 허용하거나 차단하며, 다른 국가 뷰어에게는 HTTP 403을 반환합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Origins see CloudFront IPs, not viewer countries.",
          "ko": "원본에는 뷰어 국가가 아니라 CloudFront IP가 보입니다."
        },
        "C": {
          "en": "DNS routing does not block access; users can still reach the distribution.",
          "ko": "DNS 라우팅은 접근을 막지 않으며 사용자는 여전히 배포에 닿을 수 있습니다."
        },
        "D": {
          "en": "Country IP lists are huge and change constantly.",
          "ko": "국가별 IP 목록은 방대하고 계속 바뀝니다."
        }
      }
    },
    {
      "id": "real6-34",
      "number": 34,
      "domain": "cost",
      "tags": [
        "Amazon EKS",
        "Karpenter",
        "Spot and Consolidation"
      ],
      "question": {
        "en": "An EKS cluster runs stateless, fault-tolerant batch and web workloads on a fixed set of large On-Demand nodes that are about 35% utilized on average.\nWhich solution reduces compute cost the MOST?",
        "ko": "EKS 클러스터가 상태 비저장·내결함성 배치·웹 워크로드를, 평균 사용률이 약 35%인 큰 온디맨드 노드 고정 집합에서 실행합니다.\n컴퓨팅 비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase pod resource requests",
          "ko": "파드 리소스 요청을 늘린다"
        },
        {
          "k": "B",
          "en": "Add more On-Demand nodes",
          "ko": "온디맨드 노드를 더 추가한다"
        },
        {
          "k": "C",
          "en": "Run each pod on its own node",
          "ko": "파드마다 노드 하나씩 쓴다"
        },
        {
          "k": "D",
          "en": "Use Karpenter with Spot capacity and consolidation enabled to provision right-sized nodes and remove underused ones",
          "ko": "스팟 용량과 통합 기능을 켠 Karpenter로 알맞은 크기의 노드를 띄우고 덜 쓰는 노드는 없앤다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Karpenter** launches right-sized nodes for pending pods, can use diversified **Spot** instances, and **consolidation** bin-packs pods and removes underutilized nodes.",
        "ko": "**Karpenter**는 대기 중인 파드에 맞는 크기의 노드를 띄우고, 다양한 **스팟** 인스턴스를 쓸 수 있으며, **통합** 기능으로 파드를 빽빽이 모으고 덜 쓰는 노드를 없앱니다."
      },
      "why_wrong": {
        "A": {
          "en": "Lowers utilization further.",
          "ko": "사용률이 더 떨어집니다."
        },
        "B": {
          "en": "Adds cost.",
          "ko": "비용이 늘어납니다."
        },
        "C": {
          "en": "Wastes capacity.",
          "ko": "용량을 낭비합니다."
        }
      }
    },
    {
      "id": "real6-35",
      "number": 35,
      "domain": "resilient",
      "tags": [
        "AWS Snowball Edge",
        "Edge Computing",
        "Disconnected Environment"
      ],
      "question": {
        "en": "A research vessel spends months at sea with no reliable internet. It needs to run EC2-compatible instances to process sensor data on board and later deliver tens of terabytes of results to Amazon S3.\nWhich solution meets these requirements?",
        "ko": "연구선은 안정적인 인터넷 없이 몇 달간 바다에 있습니다. 선상에서 센서 데이터를 처리할 EC2 호환 인스턴스를 실행하고, 나중에 수십 TB의 결과를 Amazon S3로 전달해야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Wavelength",
          "ko": "AWS Wavelength"
        },
        {
          "k": "B",
          "en": "AWS Direct Connect",
          "ko": "AWS Direct Connect"
        },
        {
          "k": "C",
          "en": "AWS Snowball Edge Compute Optimized devices",
          "ko": "AWS Snowball Edge Compute Optimized 장치"
        },
        {
          "k": "D",
          "en": "AWS Outposts",
          "ko": "AWS Outposts"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Snowball Edge** devices run EC2-compatible instances and store data in **disconnected** environments, and are shipped back to AWS to import the data into S3.",
        "ko": "**Snowball Edge** 장치는 **연결이 끊긴** 환경에서 EC2 호환 인스턴스를 실행하고 데이터를 저장하며, AWS로 보내 S3로 데이터를 가져옵니다."
      },
      "why_wrong": {
        "A": {
          "en": "Embedded in 5G networks; needs connectivity.",
          "ko": "5G 네트워크 안에 있으며 연결이 필요합니다."
        },
        "B": {
          "en": "Requires a physical network connection.",
          "ko": "물리적 네트워크 연결이 필요합니다."
        },
        "D": {
          "en": "Requires a reliable connection to the parent Region.",
          "ko": "상위 리전과의 안정적인 연결이 필요합니다."
        }
      }
    },
    {
      "id": "real6-36",
      "number": 36,
      "domain": "resilient",
      "tags": [
        "Amazon SQS",
        "Extended Client Library",
        "Large Messages"
      ],
      "question": {
        "en": "A workflow must pass payloads of up to 50 MB between producers and consumers through Amazon SQS. Messages larger than the SQS limit are currently rejected, causing lost work.\nWhich solution meets this requirement?",
        "ko": "워크플로가 Amazon SQS를 통해 생산자와 소비자 사이에 최대 50MB 페이로드를 전달해야 합니다. 현재 SQS 한도보다 큰 메시지가 거부되어 작업이 유실됩니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the payload in S3 and send a reference in the message, for example with the SQS Extended Client Library",
          "ko": "페이로드를 S3에 저장하고 메시지에는 참조를 보낸다(예: SQS 확장 클라이언트 라이브러리)"
        },
        {
          "k": "B",
          "en": "Increase the SQS maximum message size to 50 MB",
          "ko": "SQS 최대 메시지 크기를 50MB로 늘린다"
        },
        {
          "k": "C",
          "en": "Split each payload across many messages and reassemble manually",
          "ko": "페이로드를 여러 메시지로 쪼개고 수동으로 다시 조립한다"
        },
        {
          "k": "D",
          "en": "Use Amazon SNS instead",
          "ko": "대신 Amazon SNS를 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "An SQS message can be at most **1 MiB** (256 KB before 2025), far below 50 MB. The **claim-check pattern** stores the payload in **S3** and sends a pointer; the Extended Client Library does this automatically.",
        "ko": "SQS 메시지는 최대 **1MiB**(2025년 이전 256KB)라 50MB에 한참 못 미칩니다. **클레임 체크 패턴**은 페이로드를 **S3**에 두고 포인터만 보내며, 확장 클라이언트 라이브러리가 이를 자동으로 처리합니다."
      },
      "why_wrong": {
        "B": {
          "en": "The limit cannot be raised that far.",
          "ko": "한도를 그만큼 올릴 수 없습니다."
        },
        "C": {
          "en": "Complex and error-prone with ordering and loss risks.",
          "ko": "복잡하고 순서·유실 위험이 있습니다."
        },
        "D": {
          "en": "SNS has a similar size limit.",
          "ko": "SNS도 비슷한 크기 한도가 있습니다."
        }
      }
    },
    {
      "id": "real6-37",
      "number": 37,
      "domain": "secure",
      "tags": [
        "Interface VPC Endpoints",
        "AWS Systems Manager",
        "No Internet Access"
      ],
      "question": {
        "en": "Instances in isolated private subnets with no NAT gateway or internet gateway must be managed with Systems Manager Session Manager and Patch Manager. The SSM Agent is installed and an instance profile is attached, but the instances do not appear as managed nodes.\nWhat should be added?",
        "ko": "NAT 게이트웨이도 인터넷 게이트웨이도 없는 격리된 프라이빗 서브넷의 인스턴스를 Systems Manager Session Manager와 Patch Manager로 관리해야 합니다. SSM Agent가 설치되어 있고 인스턴스 프로필도 붙어 있지만, 인스턴스가 관리형 노드로 나타나지 않습니다.\n무엇을 추가해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Interface VPC endpoints for ssm, ssmmessages and ec2messages (plus an S3 gateway endpoint for patch content)",
          "ko": "ssm, ssmmessages, ec2messages용 인터페이스 VPC 엔드포인트(와 패치 콘텐츠용 S3 게이트웨이 엔드포인트)"
        },
        {
          "k": "B",
          "en": "A VPC peering connection to another VPC",
          "ko": "다른 VPC와의 VPC 피어링 연결"
        },
        {
          "k": "C",
          "en": "A public IP for each instance",
          "ko": "인스턴스마다 퍼블릭 IP"
        },
        {
          "k": "D",
          "en": "An inbound rule allowing port 22",
          "ko": "22번 포트를 허용하는 인바운드 규칙"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "The SSM Agent must reach the Systems Manager endpoints. Without internet access, **interface endpoints** for `ssm`, `ssmmessages` and `ec2messages` provide private connectivity.",
        "ko": "SSM Agent는 Systems Manager 엔드포인트에 닿아야 합니다. 인터넷 접근이 없으면 `ssm`, `ssmmessages`, `ec2messages`용 **인터페이스 엔드포인트**가 프라이빗 연결을 제공합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Peering does not provide access to AWS service endpoints.",
          "ko": "피어링으로 AWS 서비스 엔드포인트에 닿을 수 없습니다."
        },
        "C": {
          "en": "Without an internet gateway, public IPs do nothing, and it breaks isolation.",
          "ko": "인터넷 게이트웨이가 없으면 퍼블릭 IP는 소용없고 격리도 깨집니다."
        },
        "D": {
          "en": "Session Manager does not use inbound SSH.",
          "ko": "Session Manager는 인바운드 SSH를 쓰지 않습니다."
        }
      }
    },
    {
      "id": "real6-38",
      "number": 38,
      "domain": "performance",
      "tags": [
        "Amazon Aurora",
        "Custom Endpoints",
        "Workload Isolation"
      ],
      "question": {
        "en": "An Aurora PostgreSQL cluster has 5 replicas. Heavy analytics queries from the BI team slow down the replicas that also serve the customer-facing application's reads.\nHow can the BI queries be isolated with the LEAST change?",
        "ko": "Aurora PostgreSQL 클러스터에 복제본이 5개 있습니다. BI팀의 무거운 분석 쿼리가 고객용 애플리케이션 읽기도 처리하는 복제본을 느리게 만듭니다.\n가장 적은 변경으로 BI 쿼리를 격리하는 방법은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a custom endpoint for two larger replicas used only by BI, and a custom endpoint for the other replicas used by the application",
          "ko": "BI 전용 큰 복제본 2개용 사용자 지정 엔드포인트와, 애플리케이션이 쓰는 나머지 복제본용 사용자 지정 엔드포인트를 만든다"
        },
        {
          "k": "B",
          "en": "Copy the data to a new cluster nightly",
          "ko": "매일 밤 데이터를 새 클러스터로 복사한다"
        },
        {
          "k": "C",
          "en": "Send BI queries to the cluster (writer) endpoint",
          "ko": "BI 쿼리를 클러스터(쓰기) 엔드포인트로 보낸다"
        },
        {
          "k": "D",
          "en": "Use the reader endpoint for both",
          "ko": "둘 다 리더 엔드포인트를 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Aurora custom endpoints** group a chosen subset of instances, so different workloads can be routed to different replicas within the same cluster.",
        "ko": "**Aurora 사용자 지정 엔드포인트**는 선택한 인스턴스만 묶으므로, 같은 클러스터 안에서 워크로드별로 다른 복제본에 보낼 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Stale data and extra work.",
          "ko": "데이터가 오래되고 작업이 늘어납니다."
        },
        "C": {
          "en": "Puts analytics load on the writer.",
          "ko": "분석 부하가 쓰기 인스턴스에 걸립니다."
        },
        "D": {
          "en": "The reader endpoint balances across all replicas; no isolation.",
          "ko": "리더 엔드포인트는 모든 복제본에 분산하므로 격리가 안 됩니다."
        }
      }
    },
    {
      "id": "real6-39",
      "number": 39,
      "domain": "cost",
      "tags": [
        "EC2 Dedicated Hosts",
        "BYOL",
        "Per-Socket Licensing"
      ],
      "question": {
        "en": "A company wants to move a database server to EC2 and reuse its existing software licenses, which are licensed per physical socket and per core. The license terms require visibility into the physical server's sockets and cores.\nWhich EC2 option is the MOST cost-effective way to meet the licensing terms?",
        "ko": "회사는 DB 서버를 EC2로 옮기면서 물리 소켓·코어 단위로 라이선스된 기존 소프트웨어 라이선스를 재사용하려 합니다. 라이선스 조건상 물리 서버의 소켓과 코어를 볼 수 있어야 합니다.\n라이선스 조건을 충족하는 가장 비용 효율적인 EC2 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Dedicated Instances",
          "ko": "전용 인스턴스"
        },
        {
          "k": "B",
          "en": "Shared-tenancy On-Demand instances with license-included AMIs",
          "ko": "라이선스 포함 AMI를 쓰는 공유 테넌시 온디맨드 인스턴스"
        },
        {
          "k": "C",
          "en": "Spot Instances",
          "ko": "스팟 인스턴스"
        },
        {
          "k": "D",
          "en": "EC2 Dedicated Hosts with the existing licenses (BYOL)",
          "ko": "기존 라이선스를 쓰는 EC2 전용 호스트(BYOL)"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Dedicated Hosts** give visibility into the physical sockets and cores and host affinity, which per-socket/per-core **BYOL** licenses require, avoiding the cost of buying new licenses.",
        "ko": "**전용 호스트**는 물리 소켓·코어와 호스트 선호도를 보여 주어, 소켓·코어 단위 **BYOL** 라이선스 요건을 충족하므로 새 라이선스를 사는 비용을 피할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Dedicated hardware but no visibility into sockets and cores.",
          "ko": "전용 하드웨어지만 소켓·코어 정보를 볼 수 없습니다."
        },
        "B": {
          "en": "Pays for new licenses instead of reusing existing ones.",
          "ko": "기존 라이선스를 재사용하지 않고 새 라이선스 비용을 냅니다."
        },
        "C": {
          "en": "No socket visibility and can be interrupted.",
          "ko": "소켓 정보가 없고 중단될 수 있습니다."
        }
      }
    },
    {
      "id": "real6-40",
      "number": 40,
      "domain": "secure",
      "tags": [
        "AWS Lambda",
        "Amazon RDS",
        "Security Group Chaining"
      ],
      "question": {
        "en": "A Lambda function attached to a VPC must connect to an Amazon RDS for MySQL instance in the same VPC. Nothing else should be able to reach the database on port 3306.\nHow should the security groups be configured?",
        "ko": "VPC에 연결된 Lambda 함수가 같은 VPC의 Amazon RDS for MySQL 인스턴스에 연결해야 합니다. 그 밖의 어떤 것도 3306번 포트로 DB에 접근하면 안 됩니다.\n보안 그룹을 어떻게 구성해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Allow 3306 from the Lambda service's public IP ranges",
          "ko": "Lambda 서비스의 퍼블릭 IP 범위에서 3306을 허용한다"
        },
        {
          "k": "B",
          "en": "Allow 3306 from the VPC CIDR on the database security group",
          "ko": "DB 보안 그룹에서 VPC CIDR의 3306을 허용한다"
        },
        {
          "k": "C",
          "en": "Assign a dedicated security group to the Lambda function and allow 3306 on the database security group only from that group",
          "ko": "Lambda 함수에 전용 보안 그룹을 지정하고, DB 보안 그룹은 그 그룹에서 오는 3306만 허용한다"
        },
        {
          "k": "D",
          "en": "Use a network ACL only",
          "ko": "네트워크 ACL만 쓴다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A VPC-attached function uses ENIs with the **security group you assign**. Referencing that group in the database security group allows exactly the function and nothing else.",
        "ko": "VPC에 연결된 함수는 **지정한 보안 그룹**이 붙은 ENI를 씁니다. DB 보안 그룹에서 그 그룹을 참조하면 함수만 정확히 허용합니다."
      },
      "why_wrong": {
        "A": {
          "en": "VPC-attached functions use private ENIs in your subnets, not public IPs.",
          "ko": "VPC에 연결된 함수는 퍼블릭 IP가 아니라 서브넷의 프라이빗 ENI를 씁니다."
        },
        "B": {
          "en": "Allows any resource in the VPC.",
          "ko": "VPC의 모든 리소스를 허용합니다."
        },
        "D": {
          "en": "Subnet-level and cannot distinguish the function from other resources.",
          "ko": "서브넷 단위라 함수와 다른 리소스를 구분하지 못합니다."
        }
      }
    },
    {
      "id": "real6-41",
      "number": 41,
      "domain": "cost",
      "tags": [
        "Amazon DynamoDB",
        "Standard-IA Table Class",
        "Storage-Heavy Tables"
      ],
      "question": {
        "en": "A DynamoDB table stores 40 TB of order history. Most items are rarely read after 90 days, but the application must still query them with the same API and low latency. Storage is now the largest part of the table's cost.\nWhich change reduces cost with the LEAST effort?",
        "ko": "DynamoDB 테이블에 40TB의 주문 이력이 있습니다. 대부분 항목은 90일이 지나면 거의 읽히지 않지만, 애플리케이션은 같은 API와 낮은 지연으로 여전히 조회해야 합니다. 이제 스토리지가 테이블 비용의 가장 큰 부분입니다.\n가장 적은 노력으로 비용을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Switch to provisioned capacity",
          "ko": "프로비저닝된 용량으로 바꾼다"
        },
        {
          "k": "B",
          "en": "Change the table class to DynamoDB Standard-Infrequent Access",
          "ko": "테이블 클래스를 DynamoDB Standard-Infrequent Access로 바꾼다"
        },
        {
          "k": "C",
          "en": "Add a global secondary index",
          "ko": "글로벌 보조 인덱스를 추가한다"
        },
        {
          "k": "D",
          "en": "Export old items to S3 and delete them",
          "ko": "오래된 항목을 S3로 내보내고 삭제한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "The **Standard-IA table class** lowers storage cost substantially in exchange for higher read/write request prices, which fits tables where storage dominates cost. The API and performance stay the same.",
        "ko": "**Standard-IA 테이블 클래스**는 읽기·쓰기 요청 요금이 조금 높은 대신 스토리지 비용을 크게 낮춰, 스토리지가 비용 대부분인 테이블에 맞습니다. API와 성능은 그대로입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Affects throughput cost, not storage.",
          "ko": "처리량 비용에 영향을 줄 뿐 스토리지와 무관합니다."
        },
        "C": {
          "en": "Adds storage cost.",
          "ko": "스토리지 비용이 늘어납니다."
        },
        "D": {
          "en": "The application could no longer query the items through DynamoDB.",
          "ko": "애플리케이션이 더는 DynamoDB로 항목을 조회할 수 없습니다."
        }
      }
    },
    {
      "id": "real6-42",
      "number": 42,
      "domain": "resilient",
      "tags": [
        "Amazon EBS",
        "io2 Multi-Attach",
        "Clustered Applications"
      ],
      "question": {
        "en": "A clustered Linux application uses a cluster-aware file system and requires that two EC2 instances in the same AZ have concurrent read/write access to the same block device for fast failover between nodes.\nWhich storage option meets this requirement?",
        "ko": "클러스터형 Linux 애플리케이션은 클러스터 인식 파일 시스템을 쓰며, 노드 간 빠른 장애 조치를 위해 같은 AZ의 EC2 인스턴스 두 대가 같은 블록 장치에 동시에 읽고 쓸 수 있어야 합니다.\n이를 충족하는 스토리지 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "An st1 volume shared by both instances",
          "ko": "두 인스턴스가 공유하는 st1 볼륨"
        },
        {
          "k": "B",
          "en": "An Amazon EBS io2 volume with Multi-Attach enabled",
          "ko": "Multi-Attach를 켠 Amazon EBS io2 볼륨"
        },
        {
          "k": "C",
          "en": "Instance store volumes",
          "ko": "인스턴스 스토어 볼륨"
        },
        {
          "k": "D",
          "en": "Amazon S3 mounted with a FUSE driver",
          "ko": "FUSE 드라이버로 마운트한 Amazon S3"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**EBS Multi-Attach** lets a Provisioned IOPS (io1/io2) volume attach to multiple Nitro instances in the same AZ; the application must use a cluster-aware file system to coordinate writes.",
        "ko": "**EBS Multi-Attach**는 프로비저닝된 IOPS(io1/io2) 볼륨을 같은 AZ의 여러 Nitro 인스턴스에 연결할 수 있게 합니다. 쓰기를 조율하려면 애플리케이션이 클러스터 인식 파일 시스템을 써야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Multi-Attach is not supported on HDD volumes.",
          "ko": "HDD 볼륨은 Multi-Attach를 지원하지 않습니다."
        },
        "C": {
          "en": "Local to one host and ephemeral.",
          "ko": "한 호스트에 묶인 임시 스토리지입니다."
        },
        "D": {
          "en": "Object storage, not a shared block device.",
          "ko": "객체 스토리지이지 공유 블록 장치가 아닙니다."
        }
      }
    },
    {
      "id": "real6-43",
      "number": 43,
      "domain": "performance",
      "tags": [
        "EC2 Auto Scaling",
        "Scheduled Scaling",
        "Known Peaks"
      ],
      "question": {
        "en": "A ticketing site opens sales every weekday at exactly 10:00 AM, and traffic jumps 10-fold within one minute. Target tracking scales out too slowly to keep up at the start of each sale.\nWhich solution handles the known spike BEST?",
        "ko": "티켓 판매 사이트는 매주 평일 오전 10시 정각에 판매를 열고, 1분 만에 트래픽이 10배로 뜁니다. 목표 추적 정책은 판매 시작 때 따라잡기엔 확장이 너무 느립니다.\n이미 아는 급증을 가장 잘 처리하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use step scaling only",
          "ko": "단계 조정만 쓴다"
        },
        {
          "k": "B",
          "en": "Lower the target tracking CPU target to 10%",
          "ko": "목표 추적 CPU 목표를 10%로 낮춘다"
        },
        {
          "k": "C",
          "en": "Use a larger instance type",
          "ko": "더 큰 인스턴스 유형을 쓴다"
        },
        {
          "k": "D",
          "en": "Add a scheduled action that raises minimum capacity at 9:45 AM each weekday and lowers it later, combined with target tracking",
          "ko": "평일 오전 9시 45분에 최소 용량을 올리고 나중에 내리는 예약 작업을 추가하고, 목표 추적과 함께 쓴다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Scheduled scaling** pre-provisions capacity before a known event, and target tracking continues to handle variations around it.",
        "ko": "**예약 조정**은 이미 아는 이벤트 전에 용량을 미리 확보하고, 목표 추적은 그 주변의 변동을 계속 처리합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Still reactive.",
          "ko": "여전히 사후 대응입니다."
        },
        "B": {
          "en": "Wastes capacity all day and still reacts after the spike starts.",
          "ko": "하루 종일 용량을 낭비하고 여전히 급증이 시작된 뒤에야 반응합니다."
        },
        "C": {
          "en": "Does not provide 10x capacity.",
          "ko": "10배 용량을 주지 못합니다."
        }
      }
    },
    {
      "id": "real6-44",
      "number": 44,
      "domain": "performance",
      "tags": [
        "Amazon FSx for OpenZFS",
        "Low-Latency NFS",
        "Linux Workloads"
      ],
      "question": {
        "en": "A company is migrating Linux workloads that use an on-premises ZFS-based NFS server. The applications need sub-millisecond latency, hundreds of thousands of IOPS, and ZFS features such as instant snapshots and clones.\nWhich AWS storage service is the BEST fit?",
        "ko": "회사는 온프레미스 ZFS 기반 NFS 서버를 쓰는 Linux 워크로드를 마이그레이션합니다. 애플리케이션은 1ms 미만 지연, 수십만 IOPS, 즉시 스냅샷·클론 같은 ZFS 기능이 필요합니다.\n가장 적합한 AWS 스토리지 서비스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon EBS st1",
          "ko": "Amazon EBS st1"
        },
        {
          "k": "B",
          "en": "Amazon FSx for OpenZFS",
          "ko": "Amazon FSx for OpenZFS"
        },
        {
          "k": "C",
          "en": "Amazon FSx for Windows File Server",
          "ko": "Amazon FSx for Windows File Server"
        },
        {
          "k": "D",
          "en": "Amazon S3",
          "ko": "Amazon S3"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**FSx for OpenZFS** provides fully managed NFS file systems built on ZFS with sub-millisecond latency, high IOPS, and snapshots and clones, easing migration from ZFS servers.",
        "ko": "**FSx for OpenZFS**는 ZFS 기반 완전 관리형 NFS 파일 시스템으로 1ms 미만 지연, 높은 IOPS, 스냅샷과 클론을 제공해 ZFS 서버에서 마이그레이션하기 쉽습니다."
      },
      "why_wrong": {
        "A": {
          "en": "HDD block storage for one instance.",
          "ko": "인스턴스 하나에 붙는 HDD 블록 스토리지입니다."
        },
        "C": {
          "en": "SMB for Windows workloads.",
          "ko": "Windows 워크로드용 SMB입니다."
        },
        "D": {
          "en": "Object storage, not a low-latency NFS file system.",
          "ko": "객체 스토리지이지 저지연 NFS 파일 시스템이 아닙니다."
        }
      }
    },
    {
      "id": "real6-45",
      "number": 45,
      "domain": "secure",
      "tags": [
        "Systems Manager Parameter Store",
        "SecureString",
        "Configuration Secrets"
      ],
      "question": {
        "en": "An application needs a few encrypted configuration values, such as a webhook signing key, that never need automatic rotation. The company wants them encrypted with KMS, access controlled by IAM, and the lowest cost.\nWhich solution meets these requirements?",
        "ko": "애플리케이션에 웹훅 서명 키처럼 자동 교체가 전혀 필요 없는 암호화 구성 값 몇 개가 필요합니다. 회사는 KMS로 암호화하고, IAM으로 접근을 통제하며, 비용을 가장 낮추려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Systems Manager Parameter Store standard SecureString parameters",
          "ko": "Systems Manager Parameter Store 표준 SecureString 파라미터"
        },
        {
          "k": "B",
          "en": "Environment variables in plain text",
          "ko": "평문 환경 변수"
        },
        {
          "k": "C",
          "en": "An encrypted DynamoDB table with custom code",
          "ko": "사용자 지정 코드를 쓰는 암호화된 DynamoDB 테이블"
        },
        {
          "k": "D",
          "en": "AWS CloudHSM",
          "ko": "AWS CloudHSM"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**SecureString** parameters are encrypted with KMS, controlled by IAM, and standard parameters have no storage charge, which suits secrets that do not need rotation.",
        "ko": "**SecureString** 파라미터는 KMS로 암호화되고 IAM으로 통제되며, 표준 파라미터는 저장 요금이 없어 교체가 필요 없는 비밀에 맞습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Not encrypted at the application layer and visible in configuration.",
          "ko": "애플리케이션 계층에서 암호화되지 않고 구성에 그대로 보입니다."
        },
        "C": {
          "en": "Unnecessary custom work.",
          "ko": "불필요한 직접 개발입니다."
        },
        "D": {
          "en": "Expensive dedicated HSMs.",
          "ko": "비싼 전용 HSM입니다."
        }
      }
    },
    {
      "id": "real6-46",
      "number": 46,
      "domain": "resilient",
      "tags": [
        "EC2 Placement Groups",
        "Partition Placement Group",
        "Distributed Databases"
      ],
      "question": {
        "en": "A company runs a large Apache Cassandra cluster on EC2. It wants to reduce the chance that a single hardware rack failure takes down multiple replicas, and the application must know which instances share the same rack.\nWhich placement strategy should be used?",
        "ko": "회사는 EC2에서 대규모 Apache Cassandra 클러스터를 운영합니다. 하드웨어 랙 하나가 장애 나 여러 복제본이 동시에 내려갈 가능성을 줄이고 싶고, 애플리케이션은 어떤 인스턴스가 같은 랙을 공유하는지 알아야 합니다.\n어떤 배치 전략을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Dedicated Hosts",
          "ko": "전용 호스트"
        },
        {
          "k": "B",
          "en": "No placement group",
          "ko": "배치 그룹 없음"
        },
        {
          "k": "C",
          "en": "Partition placement group",
          "ko": "파티션 배치 그룹"
        },
        {
          "k": "D",
          "en": "Cluster placement group",
          "ko": "클러스터 배치 그룹"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **partition placement group** puts groups of instances on separate racks and exposes the **partition number**, so topology-aware systems like Cassandra, HDFS and Kafka can place replicas in different partitions.",
        "ko": "**파티션 배치 그룹**은 인스턴스 묶음을 서로 다른 랙에 두고 **파티션 번호**를 알려 주므로, Cassandra, HDFS, Kafka 같은 토폴로지 인식 시스템이 복제본을 다른 파티션에 둘 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "For licensing and host control, not rack separation.",
          "ko": "라이선스와 호스트 통제용이지 랙 분리용이 아닙니다."
        },
        "B": {
          "en": "No rack-level visibility or guarantees.",
          "ko": "랙 수준 정보나 보장이 없습니다."
        },
        "D": {
          "en": "Packs instances close together, increasing correlated failure.",
          "ko": "인스턴스를 가깝게 모아 동시 장애 위험이 커집니다."
        }
      }
    },
    {
      "id": "real6-47",
      "number": 47,
      "domain": "secure",
      "tags": [
        "AWS Lambda",
        "Resource-Based Policy",
        "Amazon S3 Trigger"
      ],
      "question": {
        "en": "A developer configured an S3 event notification to invoke a Lambda function, but the console reports that S3 does not have permission to invoke the function.\nWhat should be added?",
        "ko": "개발자가 Lambda 함수를 호출하는 S3 이벤트 알림을 구성했지만, 콘솔에 S3가 함수를 호출할 권한이 없다고 나옵니다.\n무엇을 추가해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A statement in the function's execution role that allows s3:*",
          "ko": "함수 실행 역할에 s3:*를 허용하는 문"
        },
        {
          "k": "B",
          "en": "A permission in the Lambda function's resource-based policy that allows s3.amazonaws.com to call lambda:InvokeFunction, scoped by source ARN and account",
          "ko": "s3.amazonaws.com이 lambda:InvokeFunction을 호출하도록, 소스 ARN과 계정으로 범위를 정해 허용하는 Lambda 함수 리소스 기반 정책 권한"
        },
        {
          "k": "C",
          "en": "A bucket policy that allows lambda:InvokeFunction",
          "ko": "lambda:InvokeFunction을 허용하는 버킷 정책"
        },
        {
          "k": "D",
          "en": "An IAM policy on the S3 bucket owner's user",
          "ko": "S3 버킷 소유자 사용자에 IAM 정책"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Services that invoke Lambda (S3, SNS, EventBridge) need permission in the **function's resource-based policy**. The execution role only controls what the function itself can do.",
        "ko": "Lambda를 호출하는 서비스(S3, SNS, EventBridge)에는 **함수의 리소스 기반 정책**에 권한이 필요합니다. 실행 역할은 함수 자신이 할 수 있는 일만 정합니다."
      },
      "why_wrong": {
        "A": {
          "en": "The execution role is about the function's outbound permissions.",
          "ko": "실행 역할은 함수가 밖으로 호출할 권한에 관한 것입니다."
        },
        "C": {
          "en": "Bucket policies control access to the bucket, not to functions.",
          "ko": "버킷 정책은 버킷 접근을 다룰 뿐 함수와 무관합니다."
        },
        "D": {
          "en": "S3 invokes the function as a service, not as a user.",
          "ko": "S3는 사용자가 아니라 서비스로서 함수를 호출합니다."
        }
      }
    },
    {
      "id": "real6-48",
      "number": 48,
      "domain": "cost",
      "tags": [
        "Database Migration",
        "AWS SCT",
        "License Cost"
      ],
      "question": {
        "en": "A company pays expensive commercial database licenses for an on-premises Oracle database used by an in-house application. It wants to cut licensing costs as part of moving to AWS and is willing to adjust some SQL code.\nWhich approach reduces cost the MOST?",
        "ko": "회사는 사내 애플리케이션이 쓰는 온프레미스 Oracle DB의 비싼 상용 라이선스 비용을 냅니다. AWS로 옮기면서 라이선스 비용을 줄이려 하며, SQL 코드 일부는 고칠 의향이 있습니다.\n비용을 가장 많이 줄이는 방식은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Convert the schema with AWS SCT (or DMS Schema Conversion) and migrate the data with AWS DMS to Aurora PostgreSQL",
          "ko": "AWS SCT(또는 DMS Schema Conversion)로 스키마를 변환하고 AWS DMS로 데이터를 Aurora PostgreSQL로 옮긴다"
        },
        {
          "k": "B",
          "en": "Use Amazon RDS for Oracle License Included",
          "ko": "Amazon RDS for Oracle 라이선스 포함을 쓴다"
        },
        {
          "k": "C",
          "en": "Lift and shift Oracle to EC2 with the same licenses",
          "ko": "같은 라이선스로 Oracle을 EC2로 그대로 옮긴다"
        },
        {
          "k": "D",
          "en": "Use Oracle on Dedicated Hosts",
          "ko": "전용 호스트에서 Oracle을 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Moving to **Aurora PostgreSQL** removes commercial license fees. **SCT** converts schema and code objects, and **DMS** migrates the data with minimal downtime.",
        "ko": "**Aurora PostgreSQL**로 옮기면 상용 라이선스 비용이 사라집니다. **SCT**가 스키마와 코드 객체를 변환하고 **DMS**가 중단을 최소화하며 데이터를 옮깁니다."
      },
      "why_wrong": {
        "B": {
          "en": "License cost is included in the hourly price.",
          "ko": "라이선스 비용이 시간당 요금에 포함될 뿐입니다."
        },
        "C": {
          "en": "Keeps license costs.",
          "ko": "라이선스 비용이 그대로입니다."
        },
        "D": {
          "en": "Keeps license costs and adds host cost.",
          "ko": "라이선스 비용은 그대로이고 호스트 비용이 추가됩니다."
        }
      }
    },
    {
      "id": "real6-49",
      "number": 49,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "EC2 Auto Scaling",
        "Instance Refresh",
        "Launch Template"
      ],
      "question": {
        "en": "A company must roll out a new AMI to an Auto Scaling group of 20 web instances behind an ALB. Capacity must never drop below 100% during the rollout, and the process should be automated.\nWhich actions should be taken? (Choose two.)",
        "ko": "회사는 ALB 뒤 웹 인스턴스 20대짜리 Auto Scaling 그룹에 새 AMI를 배포해야 합니다. 배포 중 용량이 100% 아래로 떨어지면 안 되고, 과정은 자동화되어야 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Detach the group from the ALB during the rollout",
          "ko": "배포 중 그룹을 ALB에서 분리한다"
        },
        {
          "k": "B",
          "en": "Terminate all instances at once so they are replaced",
          "ko": "교체되도록 모든 인스턴스를 한꺼번에 종료한다"
        },
        {
          "k": "C",
          "en": "Change the group's health check type to EC2",
          "ko": "그룹 상태 확인 유형을 EC2로 바꾼다"
        },
        {
          "k": "D",
          "en": "Create a new launch template version with the new AMI and set the group to use it",
          "ko": "새 AMI로 시작 템플릿 새 버전을 만들고 그룹이 그 버전을 쓰게 한다"
        },
        {
          "k": "E",
          "en": "Start an instance refresh with minimum healthy percentage 100% and maximum healthy percentage above 100%",
          "ko": "최소 정상 비율 100%, 최대 정상 비율 100% 초과로 인스턴스 새로 고침을 시작한다"
        }
      ],
      "answer": [
        "D",
        "E"
      ],
      "explanation": {
        "en": "Update the **launch template version**, then run an **instance refresh**. Setting minimum healthy to 100% with a maximum above 100% makes Auto Scaling launch replacements before terminating old instances.",
        "ko": "**시작 템플릿 버전**을 갱신한 뒤 **인스턴스 새로 고침**을 실행합니다. 최소 정상 100%, 최대 100% 초과로 두면 Auto Scaling이 옛 인스턴스를 종료하기 전에 교체 인스턴스를 먼저 띄웁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Takes the application offline.",
          "ko": "애플리케이션이 오프라인이 됩니다."
        },
        "B": {
          "en": "Causes an outage.",
          "ko": "중단이 생깁니다."
        },
        "C": {
          "en": "Weakens detection of unhealthy instances.",
          "ko": "비정상 인스턴스 감지가 약해집니다."
        }
      }
    },
    {
      "id": "real6-50",
      "number": 50,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Key Deletion",
        "Waiting Period"
      ],
      "question": {
        "en": "A team plans to delete a customer managed KMS key that they believe is no longer used. If any data is still encrypted with it, that data would become permanently unreadable.\nWhat is the SAFEST approach?",
        "ko": "팀은 더는 쓰이지 않는다고 생각하는 고객 관리형 KMS 키를 삭제하려 합니다. 아직 그 키로 암호화된 데이터가 있다면 그 데이터는 영구히 읽을 수 없게 됩니다.\n가장 안전한 방식은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Delete the key immediately",
          "ko": "키를 즉시 삭제한다"
        },
        {
          "k": "B",
          "en": "Remove the key policy",
          "ko": "키 정책을 제거한다"
        },
        {
          "k": "C",
          "en": "Disable the key first, monitor CloudTrail and CloudWatch for attempted use, then schedule deletion with the maximum waiting period",
          "ko": "먼저 키를 비활성화하고, CloudTrail과 CloudWatch로 사용 시도를 감시한 뒤, 최대 대기 기간으로 삭제를 예약한다"
        },
        {
          "k": "D",
          "en": "Rotate the key and then delete it",
          "ko": "키를 교체한 뒤 삭제한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "KMS keys can only be deleted after a **7–30 day waiting period**. **Disabling** first and watching for failed usage reveals hidden dependencies, and deletion can be canceled during the waiting period.",
        "ko": "KMS 키는 **7~30일 대기 기간** 뒤에만 삭제됩니다. 먼저 **비활성화**하고 실패한 사용 시도를 지켜보면 숨은 의존성이 드러나고, 대기 기간 중에는 삭제를 취소할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Keys cannot be deleted immediately, and doing so carelessly risks permanent data loss.",
          "ko": "키는 즉시 삭제할 수 없고, 함부로 삭제하면 데이터를 영구히 잃을 수 있습니다."
        },
        "B": {
          "en": "Can lock everyone out of managing the key.",
          "ko": "아무도 키를 관리할 수 없게 될 수 있습니다."
        },
        "D": {
          "en": "Rotation does not reveal usage, and old material is still needed to decrypt.",
          "ko": "교체로 사용 여부를 알 수 없고, 복호화에는 이전 구성 요소가 여전히 필요합니다."
        }
      }
    },
    {
      "id": "real6-51",
      "number": 51,
      "domain": "resilient",
      "tags": [
        "Amazon ECS",
        "Deployment Circuit Breaker",
        "Automatic Rollback"
      ],
      "question": {
        "en": "An ECS service is updated with rolling deployments several times a day. Sometimes a bad image causes new tasks to fail health checks repeatedly, and the deployment hangs while engineers roll back manually.\nWhich feature automates recovery from failed deployments?",
        "ko": "ECS 서비스는 하루에도 여러 번 롤링 배포로 업데이트됩니다. 가끔 잘못된 이미지 때문에 새 작업이 상태 확인에 계속 실패하고, 엔지니어가 수동으로 롤백할 때까지 배포가 멈춥니다.\n실패한 배포에서 자동으로 복구하는 기능은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Disable health checks during deployment",
          "ko": "배포 중 상태 확인을 끈다"
        },
        {
          "k": "B",
          "en": "ECS deployment circuit breaker with rollback enabled",
          "ko": "롤백을 켠 ECS 배포 회로 차단기"
        },
        {
          "k": "C",
          "en": "Increase the health check grace period",
          "ko": "상태 확인 유예 기간을 늘린다"
        },
        {
          "k": "D",
          "en": "Use a larger task size",
          "ko": "더 큰 작업 크기를 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "The **deployment circuit breaker** detects when new tasks keep failing to reach a steady state, stops the deployment, and with **rollback** reverts to the last completed deployment.",
        "ko": "**배포 회로 차단기**는 새 작업이 계속 안정 상태에 이르지 못하는 것을 감지해 배포를 멈추고, **롤백**을 켜면 마지막으로 완료된 배포로 되돌립니다."
      },
      "why_wrong": {
        "A": {
          "en": "Bad tasks would receive traffic.",
          "ko": "잘못된 작업이 트래픽을 받게 됩니다."
        },
        "C": {
          "en": "Only delays detection.",
          "ko": "감지만 늦출 뿐입니다."
        },
        "D": {
          "en": "Does not fix a bad image.",
          "ko": "잘못된 이미지는 고쳐지지 않습니다."
        }
      }
    },
    {
      "id": "real6-52",
      "number": 52,
      "domain": "performance",
      "tags": [
        "AWS Step Functions",
        "Express Workflows",
        "High-Volume Events"
      ],
      "question": {
        "en": "An IoT ingestion pipeline needs to orchestrate a short sequence of Lambda functions for each of 100,000 events per second. Each execution finishes in under 2 seconds and does not need exactly-once execution history.\nWhich solution is MOST suitable?",
        "ko": "IoT 수집 파이프라인은 초당 10만 개 이벤트마다 짧은 Lambda 함수 순서를 오케스트레이션해야 합니다. 실행마다 2초 안에 끝나고, 정확히 한 번 실행 이력은 필요 없습니다.\n가장 적합한 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon SWF",
          "ko": "Amazon SWF"
        },
        {
          "k": "B",
          "en": "Step Functions Standard workflows",
          "ko": "Step Functions 표준 워크플로"
        },
        {
          "k": "C",
          "en": "Step Functions Express workflows",
          "ko": "Step Functions Express 워크플로"
        },
        {
          "k": "D",
          "en": "AWS Batch",
          "ko": "AWS Batch"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Express workflows** are built for high-volume, short-duration (up to 5 minutes) event processing with very high start rates and lower per-execution cost; they use at-least-once semantics.",
        "ko": "**Express 워크플로**는 대용량·단시간(최대 5분) 이벤트 처리용으로, 시작 속도가 매우 높고 실행당 비용이 낮으며 최소 한 번 의미 체계를 씁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Legacy service.",
          "ko": "레거시 서비스입니다."
        },
        "B": {
          "en": "Lower start rate limits, priced per state transition; for long-running exactly-once workflows.",
          "ko": "시작 속도 한도가 낮고 상태 전환마다 과금되며, 오래 실행되는 정확히 한 번 워크플로용입니다."
        },
        "D": {
          "en": "For batch compute jobs, not millisecond orchestration.",
          "ko": "배치 컴퓨팅 작업용이지 밀리초 단위 오케스트레이션용이 아닙니다."
        }
      }
    },
    {
      "id": "real6-53",
      "number": 53,
      "domain": "performance",
      "tags": [
        "AWS Step Functions",
        "Distributed Map",
        "Large-Scale Parallel Processing"
      ],
      "question": {
        "en": "A company must process 5 million CSV files in an S3 bucket, applying the same Lambda function to each file, with high parallelism and per-item failure tracking. It wants to avoid building a custom queuing and tracking system.\nWhich solution meets these requirements?",
        "ko": "회사는 S3 버킷의 CSV 파일 500만 개에 같은 Lambda 함수를 적용해 처리해야 하며, 높은 병렬성과 항목별 실패 추적이 필요합니다. 사용자 지정 대기열·추적 시스템은 만들고 싶지 않습니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A Step Functions Distributed Map state that iterates over the S3 objects and invokes the Lambda function in parallel child workflows",
          "ko": "S3 객체를 순회하며 병렬 하위 워크플로에서 Lambda 함수를 호출하는 Step Functions 분산 맵 상태"
        },
        {
          "k": "B",
          "en": "A single Lambda function that loops over all files",
          "ko": "모든 파일을 반복 처리하는 Lambda 함수 하나"
        },
        {
          "k": "C",
          "en": "A cron job on one EC2 instance",
          "ko": "EC2 인스턴스 하나의 cron 작업"
        },
        {
          "k": "D",
          "en": "Amazon Athena",
          "ko": "Amazon Athena"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Distributed Map** reads items directly from S3 and runs up to 10,000 parallel child executions, with built-in failure thresholds and results written back to S3.",
        "ko": "**분산 맵**은 S3에서 항목을 직접 읽어 최대 10,000개의 병렬 하위 실행을 돌리며, 실패 임계값과 결과의 S3 기록을 기본으로 제공합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Hits the 15-minute limit and has no parallelism.",
          "ko": "15분 한도에 걸리고 병렬성이 없습니다."
        },
        "C": {
          "en": "Single host bottleneck.",
          "ko": "단일 호스트가 병목입니다."
        },
        "D": {
          "en": "Queries data; does not run per-file Lambda logic.",
          "ko": "데이터를 조회할 뿐 파일별 Lambda 로직을 실행하지 않습니다."
        }
      }
    },
    {
      "id": "real6-54",
      "number": 54,
      "domain": "secure",
      "tags": [
        "S3 Inventory",
        "Encryption Status",
        "Audit"
      ],
      "question": {
        "en": "Auditors want a report listing every object in a bucket with 500 million objects along with its encryption status, to prove that all objects are encrypted. The report must be produced without listing objects through the API in custom scripts.\nWhich feature should be used?",
        "ko": "감사인은 객체가 5억 개인 버킷에서 모든 객체와 그 암호화 상태를 나열한 보고서를 원합니다. 모든 객체가 암호화되어 있음을 증명하기 위해서이며, 사용자 지정 스크립트로 API를 호출해 객체를 나열하지 않아야 합니다.\n어떤 기능을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Inventory with the encryption status field, queried with Athena",
          "ko": "암호화 상태 필드를 포함한 S3 인벤토리를 Athena로 쿼리"
        },
        {
          "k": "B",
          "en": "S3 Storage Class Analysis",
          "ko": "S3 스토리지 클래스 분석"
        },
        {
          "k": "C",
          "en": "CloudTrail management events",
          "ko": "CloudTrail 관리 이벤트"
        },
        {
          "k": "D",
          "en": "S3 server access logs",
          "ko": "S3 서버 액세스 로그"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**S3 Inventory** produces scheduled CSV, ORC or Parquet listings of objects with metadata such as **encryption status**, which can be queried at scale with Athena.",
        "ko": "**S3 인벤토리**는 **암호화 상태** 같은 메타데이터가 포함된 객체 목록을 CSV, ORC, Parquet로 주기적으로 만들고, Athena로 대규모 쿼리할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Access patterns, not encryption.",
          "ko": "접근 패턴이지 암호화와 무관합니다."
        },
        "C": {
          "en": "Bucket-level API calls, not object listings.",
          "ko": "버킷 수준 API 호출이지 객체 목록이 아닙니다."
        },
        "D": {
          "en": "Log requests, not object metadata.",
          "ko": "요청을 기록할 뿐 객체 메타데이터가 아닙니다."
        }
      }
    },
    {
      "id": "real6-55",
      "number": 55,
      "domain": "cost",
      "tags": [
        "Amazon S3 Storage Lens",
        "Organization-Wide Visibility",
        "Cost Optimization"
      ],
      "question": {
        "en": "A company has 2,000 S3 buckets across 60 accounts. It wants an organization-wide view of storage usage and activity trends to find buckets with incomplete multipart uploads, no lifecycle rules, or large amounts of noncurrent versions.\nWhich feature should be used?",
        "ko": "회사에는 60개 계정에 걸쳐 S3 버킷 2,000개가 있습니다. 불완전 멀티파트 업로드, 수명 주기 규칙 없음, 많은 이전 버전이 있는 버킷을 찾기 위해 조직 전체의 스토리지 사용량과 활동 추세를 보고 싶어 합니다.\n어떤 기능을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Event Notifications",
          "ko": "S3 이벤트 알림"
        },
        {
          "k": "B",
          "en": "AWS CloudTrail",
          "ko": "AWS CloudTrail"
        },
        {
          "k": "C",
          "en": "Amazon S3 Storage Lens with an organization-level dashboard",
          "ko": "조직 수준 대시보드를 둔 Amazon S3 Storage Lens"
        },
        {
          "k": "D",
          "en": "S3 server access logs",
          "ko": "S3 서버 액세스 로그"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**S3 Storage Lens** aggregates usage and activity metrics across accounts and Regions in an organization and highlights cost optimization opportunities such as incomplete multipart uploads and noncurrent versions.",
        "ko": "**S3 Storage Lens**는 조직의 계정·리전 전체에서 사용량과 활동 지표를 모아, 불완전 멀티파트 업로드와 이전 버전 같은 비용 최적화 기회를 보여 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Event triggers, not usage analytics.",
          "ko": "이벤트 트리거이지 사용량 분석이 아닙니다."
        },
        "B": {
          "en": "API activity, not storage metrics.",
          "ko": "API 활동이지 스토리지 지표가 아닙니다."
        },
        "D": {
          "en": "Per-bucket request logs needing custom analysis.",
          "ko": "버킷별 요청 로그라 직접 분석해야 합니다."
        }
      }
    },
    {
      "id": "real6-56",
      "number": 56,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Deletion Protection",
        "Amazon DynamoDB",
        "Amazon RDS"
      ],
      "question": {
        "en": "After an engineer accidentally deleted a staging database with a script that targeted the wrong environment, the company wants to make it much harder to delete its production DynamoDB tables and RDS instances by mistake.\nWhich actions should be taken? (Choose two.)",
        "ko": "엔지니어가 잘못된 환경을 대상으로 한 스크립트로 스테이징 DB를 실수로 삭제한 뒤, 회사는 운영 DynamoDB 테이블과 RDS 인스턴스를 실수로 삭제하기 훨씬 어렵게 만들려 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable deletion protection on the production DynamoDB tables",
          "ko": "운영 DynamoDB 테이블에 삭제 방지를 켠다"
        },
        {
          "k": "B",
          "en": "Enable deletion protection on the production RDS instances",
          "ko": "운영 RDS 인스턴스에 삭제 방지를 켠다"
        },
        {
          "k": "C",
          "en": "Enable RDS Performance Insights",
          "ko": "RDS Performance Insights를 켠다"
        },
        {
          "k": "D",
          "en": "Increase the RDS backup retention to 35 days only",
          "ko": "RDS 백업 보존 기간만 35일로 늘린다"
        },
        {
          "k": "E",
          "en": "Enable DynamoDB Streams",
          "ko": "DynamoDB Streams를 켠다"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": {
        "en": "**Deletion protection** on DynamoDB tables and RDS instances blocks delete calls until the setting is explicitly turned off, preventing accidental deletion by scripts or users.",
        "ko": "DynamoDB 테이블과 RDS 인스턴스의 **삭제 방지**는 설정을 명시적으로 끄기 전까지 삭제 호출을 막아, 스크립트나 사용자의 실수 삭제를 방지합니다."
      },
      "why_wrong": {
        "C": {
          "en": "Performance monitoring.",
          "ko": "성능 모니터링입니다."
        },
        "D": {
          "en": "Helps recovery but does not prevent deletion, and automated backups can be deleted with the instance.",
          "ko": "복구에는 도움이 되지만 삭제를 막지 못하고, 자동 백업은 인스턴스와 함께 삭제될 수 있습니다."
        },
        "E": {
          "en": "Captures changes; does not prevent deletion.",
          "ko": "변경을 기록할 뿐 삭제를 막지 않습니다."
        }
      }
    },
    {
      "id": "real6-57",
      "number": 57,
      "domain": "resilient",
      "tags": [
        "AWS Lambda",
        "Amazon SQS",
        "Maximum Concurrency"
      ],
      "question": {
        "en": "A Lambda function processes messages from an SQS queue and writes to a database that can handle only about 20 concurrent connections. During large backlogs, Lambda scales out and overwhelms the database, causing failures.\nWhich change protects the database with the LEAST effort?",
        "ko": "Lambda 함수가 SQS 대기열 메시지를 처리해 동시 연결을 약 20개만 감당하는 DB에 씁니다. 백로그가 크면 Lambda가 확장되며 DB를 압도해 실패가 납니다.\n가장 적은 노력으로 DB를 보호하는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the function memory",
          "ko": "함수 메모리를 늘린다"
        },
        {
          "k": "B",
          "en": "Use a larger database instance only",
          "ko": "더 큰 DB 인스턴스만 쓴다"
        },
        {
          "k": "C",
          "en": "Set maximum concurrency on the SQS event source mapping to 20",
          "ko": "SQS 이벤트 소스 매핑의 최대 동시성을 20으로 설정한다"
        },
        {
          "k": "D",
          "en": "Increase the queue's visibility timeout",
          "ko": "대기열 가시성 제한 시간을 늘린다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "The SQS event source mapping's **maximum concurrency** setting caps how many concurrent invocations the queue drives; extra messages simply wait in the queue instead of being throttled and retried.",
        "ko": "SQS 이벤트 소스 매핑의 **최대 동시성** 설정은 대기열이 일으키는 동시 호출 수에 상한을 둡니다. 남는 메시지는 스로틀링·재시도 없이 대기열에서 기다립니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not limit concurrency.",
          "ko": "동시성을 제한하지 않습니다."
        },
        "B": {
          "en": "Costly and may not raise the connection limit enough.",
          "ko": "비싸고 연결 한도가 충분히 늘지 않을 수 있습니다."
        },
        "D": {
          "en": "Does not limit concurrency.",
          "ko": "동시성을 제한하지 않습니다."
        }
      }
    },
    {
      "id": "real6-58",
      "number": 58,
      "domain": "secure",
      "tags": [
        "Amazon RDS",
        "Managed Master User Password",
        "AWS Secrets Manager"
      ],
      "question": {
        "en": "When creating new Amazon RDS databases, administrators currently type a master password and store it in a shared document. The company wants the master password to be generated, stored and rotated automatically with no one needing to know it.\nWhich solution requires the LEAST effort?",
        "ko": "새 Amazon RDS DB를 만들 때 관리자가 마스터 암호를 직접 입력하고 공유 문서에 저장합니다. 회사는 아무도 알 필요 없이 마스터 암호가 자동으로 생성·저장·교체되기를 원합니다.\n가장 적은 노력이 드는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the password in Parameter Store and rotate it with a cron job",
          "ko": "암호를 Parameter Store에 두고 cron 작업으로 교체한다"
        },
        {
          "k": "B",
          "en": "Use the same strong password for all databases",
          "ko": "모든 DB에 같은 강력한 암호를 쓴다"
        },
        {
          "k": "C",
          "en": "Enable RDS integration with Secrets Manager to manage the master user password",
          "ko": "Secrets Manager로 마스터 사용자 암호를 관리하는 RDS 통합을 켠다"
        },
        {
          "k": "D",
          "en": "Disable the master user",
          "ko": "마스터 사용자를 비활성화한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "With **RDS-managed master passwords**, RDS generates the password, stores it in **Secrets Manager** and rotates it automatically (every 7 days by default).",
        "ko": "**RDS 관리형 마스터 암호**를 쓰면 RDS가 암호를 생성해 **Secrets Manager**에 저장하고 자동으로 교체합니다(기본 7일마다)."
      },
      "why_wrong": {
        "A": {
          "en": "Custom scripting and maintenance.",
          "ko": "스크립트를 직접 짜고 관리해야 합니다."
        },
        "B": {
          "en": "One leak compromises every database.",
          "ko": "한 번 유출되면 모든 DB가 위험합니다."
        },
        "D": {
          "en": "The master user cannot simply be disabled and is needed for administration.",
          "ko": "마스터 사용자는 그냥 비활성화할 수 없고 관리에 필요합니다."
        }
      }
    },
    {
      "id": "real6-59",
      "number": 59,
      "domain": "cost",
      "tags": [
        "EC2 Instance Savings Plans",
        "Commitment Discounts",
        "Stable Workload"
      ],
      "question": {
        "en": "A company has run the same fleet of M6i instances in eu-west-1 for two years and expects no changes to the instance family or Region for the next 3 years, though instance sizes and operating systems may change.\nWhich purchase option gives the LARGEST discount with this flexibility?",
        "ko": "회사는 2년 동안 eu-west-1에서 같은 M6i 인스턴스 집합을 운영했고, 향후 3년간 인스턴스 패밀리나 리전은 바뀌지 않을 것으로 봅니다. 다만 인스턴스 크기와 운영 체제는 바뀔 수 있습니다.\n이런 유연성을 유지하면서 할인이 가장 큰 구매 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Spot Instances",
          "ko": "스팟 인스턴스"
        },
        {
          "k": "B",
          "en": "Compute Savings Plans",
          "ko": "Compute Savings Plans"
        },
        {
          "k": "C",
          "en": "EC2 Instance Savings Plans for the M6i family in eu-west-1",
          "ko": "eu-west-1의 M6i 패밀리용 EC2 Instance Savings Plans"
        },
        {
          "k": "D",
          "en": "On-Demand Capacity Reservations",
          "ko": "온디맨드 용량 예약"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**EC2 Instance Savings Plans** commit to one instance family in one Region and give a larger discount than Compute Savings Plans, while still allowing changes in size, OS and tenancy.",
        "ko": "**EC2 Instance Savings Plans**는 한 리전의 한 인스턴스 패밀리에 약정하며, Compute Savings Plans보다 할인이 크면서도 크기, OS, 테넌시는 바꿀 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Interruptible; not suitable for a steady production fleet.",
          "ko": "중단될 수 있어 꾸준한 운영 집합에 맞지 않습니다."
        },
        "B": {
          "en": "More flexible but a smaller discount, and that flexibility is not needed.",
          "ko": "더 유연하지만 할인이 작고, 그 유연성은 필요 없습니다."
        },
        "D": {
          "en": "Reserve capacity without any discount on their own.",
          "ko": "그 자체로는 할인 없이 용량만 확보합니다."
        }
      }
    },
    {
      "id": "real6-60",
      "number": 60,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "Bucket Policy",
        "aws:SourceIp",
        "aws:SourceVpce"
      ],
      "question": {
        "en": "A bucket must accept requests only from EC2 instances in a VPC (through an S3 gateway endpoint) and from the corporate office's public IP range 203.0.113.0/24. All other requests must be denied.\nWhich bucket policy design meets this requirement?",
        "ko": "버킷은 VPC의 EC2 인스턴스(S3 게이트웨이 엔드포인트 경유)와 회사 사무실의 퍼블릭 IP 범위 203.0.113.0/24에서 오는 요청만 받아야 합니다. 나머지 요청은 모두 거부해야 합니다.\n이를 충족하는 버킷 정책 설계는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A Deny statement with aws:SourceVpce only",
          "ko": "aws:SourceVpce 조건만 있는 Deny 문"
        },
        {
          "k": "B",
          "en": "A Deny statement with aws:SourceIp NotIpAddress 203.0.113.0/24 only",
          "ko": "aws:SourceIp가 203.0.113.0/24가 아니면 거부하는 Deny 문만 둔다"
        },
        {
          "k": "C",
          "en": "A Deny statement that applies only when aws:SourceVpce does not match the endpoint AND aws:SourceIp is not in 203.0.113.0/24",
          "ko": "aws:SourceVpce가 엔드포인트와 다르고 동시에 aws:SourceIp가 203.0.113.0/24가 아닐 때만 적용되는 Deny 문을 둔다"
        },
        {
          "k": "D",
          "en": "An Allow statement for 0.0.0.0/0",
          "ko": "0.0.0.0/0에 대한 Allow 문"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Conditions in one statement are ANDed, so a single **Deny** that requires both \"not from the endpoint\" and \"not from the office IP\" blocks everything except those two paths. Requests through a gateway endpoint carry private IPs, so `aws:SourceIp` alone would block the VPC.",
        "ko": "한 문 안의 조건은 AND로 결합되므로, \"엔드포인트가 아님\"과 \"사무실 IP가 아님\"을 둘 다 요구하는 **Deny** 하나로 두 경로를 뺀 모든 요청을 막습니다. 게이트웨이 엔드포인트를 거친 요청은 프라이빗 IP를 가지므로 `aws:SourceIp`만 쓰면 VPC가 막힙니다."
      },
      "why_wrong": {
        "A": {
          "en": "Blocks the office.",
          "ko": "사무실이 막힙니다."
        },
        "B": {
          "en": "Blocks the VPC traffic, which arrives with private source IPs through the endpoint.",
          "ko": "엔드포인트를 거친 VPC 트래픽은 프라이빗 IP라 막혀 버립니다."
        },
        "D": {
          "en": "Opens the bucket to everyone.",
          "ko": "버킷을 모두에게 엽니다."
        }
      }
    },
    {
      "id": "real6-61",
      "number": 61,
      "domain": "performance",
      "tags": [
        "Amazon Kendra",
        "Intelligent Search",
        "Enterprise Documents"
      ],
      "question": {
        "en": "Employees struggle to find answers spread across SharePoint, Confluence, S3 PDFs and internal wikis. The company wants a natural-language search that returns precise answers from these sources, using managed connectors.\nWhich service should be used?",
        "ko": "직원들은 SharePoint, Confluence, S3 PDF, 내부 위키에 흩어진 답을 찾기 어려워합니다. 회사는 관리형 커넥터를 써서 이 소스들에서 정확한 답을 돌려주는 자연어 검색을 원합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Athena",
          "ko": "Amazon Athena"
        },
        {
          "k": "B",
          "en": "AWS Glue Data Catalog",
          "ko": "AWS Glue Data Catalog"
        },
        {
          "k": "C",
          "en": "Amazon Textract",
          "ko": "Amazon Textract"
        },
        {
          "k": "D",
          "en": "Amazon Kendra",
          "ko": "Amazon Kendra"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Amazon Kendra** is an ML-powered enterprise search service with connectors for common repositories that answers natural-language questions from indexed documents.",
        "ko": "**Amazon Kendra**는 흔한 저장소용 커넥터를 갖춘 ML 기반 엔터프라이즈 검색 서비스로, 색인된 문서에서 자연어 질문에 답합니다."
      },
      "why_wrong": {
        "A": {
          "en": "SQL queries over structured data.",
          "ko": "구조화 데이터에 대한 SQL 쿼리입니다."
        },
        "B": {
          "en": "Metadata catalog for data lakes.",
          "ko": "데이터 레이크 메타데이터 카탈로그입니다."
        },
        "C": {
          "en": "Extracts text from documents; does not search.",
          "ko": "문서에서 텍스트를 추출할 뿐 검색하지 않습니다."
        }
      }
    },
    {
      "id": "real6-62",
      "number": 62,
      "domain": "cost",
      "tags": [
        "Amazon EBS Snapshots",
        "Snapshot Archive",
        "Long-Term Retention"
      ],
      "question": {
        "en": "Compliance requires keeping monthly EBS snapshots of a database server for 7 years. Snapshots older than one year are almost never restored, and a restore time of up to 72 hours is acceptable for them.\nWhich solution reduces storage cost?",
        "ko": "규정상 DB 서버의 월간 EBS 스냅샷을 7년간 보관해야 합니다. 1년 넘은 스냅샷은 거의 복원하지 않으며, 복원에 최대 72시간 걸려도 괜찮습니다.\n스토리지 비용을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Copy snapshots to another Region",
          "ko": "스냅샷을 다른 리전으로 복사한다"
        },
        {
          "k": "B",
          "en": "Keep all snapshots in the standard tier",
          "ko": "모든 스냅샷을 표준 계층에 둔다"
        },
        {
          "k": "C",
          "en": "Create AMIs from the snapshots",
          "ko": "스냅샷으로 AMI를 만든다"
        },
        {
          "k": "D",
          "en": "Move snapshots older than one year to the EBS Snapshots Archive tier",
          "ko": "1년 넘은 스냅샷을 EBS 스냅샷 아카이브 계층으로 옮긴다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**EBS Snapshots Archive** stores full snapshots at up to about 75% lower cost for retention of 90 days or more; restoring takes up to 72 hours, which fits rarely accessed compliance snapshots.",
        "ko": "**EBS 스냅샷 아카이브**는 전체 스냅샷을 최대 약 75% 저렴하게 보관하며 90일 이상 보존에 맞습니다. 복원에는 최대 72시간이 걸려 거의 쓰지 않는 규정 준수용 스냅샷에 적합합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Doubles storage.",
          "ko": "스토리지가 두 배가 됩니다."
        },
        "B": {
          "en": "Highest cost.",
          "ko": "비용이 가장 높습니다."
        },
        "C": {
          "en": "Does not reduce snapshot storage.",
          "ko": "스냅샷 스토리지가 줄지 않습니다."
        }
      }
    },
    {
      "id": "real6-63",
      "number": 63,
      "domain": "resilient",
      "tags": [
        "Amazon Route 53",
        "Health Checks",
        "CloudWatch Alarm"
      ],
      "question": {
        "en": "An internal API runs in private subnets and is not reachable from the internet. The company wants Route 53 failover routing to switch to a standby when the API's error rate is too high, but Route 53 health checkers cannot reach private endpoints.\nHow should the health check be configured?",
        "ko": "내부 API가 프라이빗 서브넷에서 실행되어 인터넷에서 접근할 수 없습니다. 회사는 API 오류율이 너무 높으면 Route 53 장애 조치 라우팅으로 대기 시스템으로 전환하려 하지만, Route 53 상태 확인기는 프라이빗 엔드포인트에 닿을 수 없습니다.\n상태 확인을 어떻게 구성해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a TCP health check on the private IP",
          "ko": "프라이빗 IP에 TCP 상태 확인을 쓴다"
        },
        {
          "k": "B",
          "en": "Create a Route 53 health check that monitors a CloudWatch alarm on the API's error rate metric",
          "ko": "API 오류율 지표의 CloudWatch 경보를 감시하는 Route 53 상태 확인을 만든다"
        },
        {
          "k": "C",
          "en": "Give the API a public IP for the health checker",
          "ko": "상태 확인기용으로 API에 퍼블릭 IP를 준다"
        },
        {
          "k": "D",
          "en": "Use simple routing",
          "ko": "단순 라우팅을 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Route 53 health checks can be based on the state of a **CloudWatch alarm**, which works for private resources and for metrics such as error rate.",
        "ko": "Route 53 상태 확인은 **CloudWatch 경보** 상태를 기준으로 할 수 있어, 프라이빗 리소스와 오류율 같은 지표에도 쓸 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Health checkers cannot reach private IPs.",
          "ko": "상태 확인기는 프라이빗 IP에 닿을 수 없습니다."
        },
        "C": {
          "en": "Exposes an internal API.",
          "ko": "내부 API를 노출합니다."
        },
        "D": {
          "en": "No failover.",
          "ko": "장애 조치가 없습니다."
        }
      }
    },
    {
      "id": "real6-64",
      "number": 64,
      "domain": "performance",
      "tags": [
        "Application Load Balancer",
        "gRPC",
        "HTTP/2"
      ],
      "question": {
        "en": "A company is moving its internal microservices from REST to gRPC for lower latency. It needs a load balancer that can route gRPC calls by service and method and perform gRPC health checks.\nWhich solution meets these requirements?",
        "ko": "회사는 지연을 낮추려고 내부 마이크로서비스를 REST에서 gRPC로 바꾸고 있습니다. 서비스와 메서드별로 gRPC 호출을 라우팅하고 gRPC 상태 확인을 하는 로드 밸런서가 필요합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Route 53 weighted records",
          "ko": "Amazon Route 53 가중치 레코드"
        },
        {
          "k": "B",
          "en": "Gateway Load Balancer",
          "ko": "Gateway Load Balancer"
        },
        {
          "k": "C",
          "en": "An Application Load Balancer with target groups using the gRPC protocol version",
          "ko": "gRPC 프로토콜 버전을 쓰는 대상 그룹을 둔 Application Load Balancer"
        },
        {
          "k": "D",
          "en": "Classic Load Balancer",
          "ko": "Classic Load Balancer"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**ALB supports gRPC** end to end over HTTP/2: target groups with the gRPC protocol version, path-based routing on `/package.service/method`, and gRPC status code health checks.",
        "ko": "**ALB는 HTTP/2 기반 gRPC를 종단 간 지원**합니다. gRPC 프로토콜 버전 대상 그룹, `/package.service/method` 경로 기반 라우팅, gRPC 상태 코드 상태 확인을 제공합니다."
      },
      "why_wrong": {
        "A": {
          "en": "DNS cannot route by gRPC method.",
          "ko": "DNS는 gRPC 메서드로 라우팅할 수 없습니다."
        },
        "B": {
          "en": "For inserting third-party network appliances.",
          "ko": "서드파티 네트워크 어플라이언스 삽입용입니다."
        },
        "D": {
          "en": "Legacy, no gRPC support.",
          "ko": "구형이며 gRPC를 지원하지 않습니다."
        }
      }
    },
    {
      "id": "real6-65",
      "number": 65,
      "domain": "secure",
      "tags": [
        "Root User",
        "MFA",
        "Account Security"
      ],
      "question": {
        "en": "A new AWS account was created by the finance team. A security review finds that the root user has no MFA and has active access keys that are used by a nightly script.\nWhat should be done FIRST to follow best practices?",
        "ko": "재무팀이 새 AWS 계정을 만들었습니다. 보안 검토 결과 루트 사용자에 MFA가 없고, 야간 스크립트가 쓰는 활성 액세스 키가 있습니다.\n모범 사례를 따르려면 먼저 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Share the root password with the security team",
          "ko": "루트 암호를 보안팀과 공유한다"
        },
        {
          "k": "B",
          "en": "Rotate the root access keys monthly",
          "ko": "루트 액세스 키를 매월 교체한다"
        },
        {
          "k": "C",
          "en": "Rename the root user",
          "ko": "루트 사용자 이름을 바꾼다"
        },
        {
          "k": "D",
          "en": "Enable MFA on the root user, move the script to an IAM role with least privilege, and delete the root access keys",
          "ko": "루트 사용자에 MFA를 켜고, 스크립트를 최소 권한 IAM 역할로 옮긴 뒤, 루트 액세스 키를 삭제한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "The root user should have **MFA** and **no access keys**. Automation should use an IAM role with only the permissions it needs.",
        "ko": "루트 사용자에는 **MFA**가 있어야 하고 **액세스 키는 없어야** 합니다. 자동화는 필요한 권한만 있는 IAM 역할을 써야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Increases exposure.",
          "ko": "노출만 늘어납니다."
        },
        "B": {
          "en": "Root keys should not exist at all.",
          "ko": "루트 키는 아예 없어야 합니다."
        },
        "C": {
          "en": "The root user cannot be renamed and this adds nothing.",
          "ko": "루트 사용자 이름은 바꿀 수 없고 의미도 없습니다."
        }
      }
    }
  ]
});

/* 같은 문제를 실전 시험 세트 목록에도 노출한다 (mock-exams.js 다음에 로드되어야 함). */
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "real6",
  title: "실전 모의고사 17",
  note: "실전 난이도 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
