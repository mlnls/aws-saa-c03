/* 실전 모의고사 17
 * 실제 SAA-C03 출제 범위·난이도 분포를 따라 새로 만든 실전형 세트 (오답 통계와 무관하게 전 범위를 고르게 출제).
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 * 2026-12 개편: 덤프처럼 상황·제약을 주고 고르게 하며, 오답도 실제로 쓰이는 그럴듯한 해법(조건 하나를 못 맞춤)으로 구성.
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
      "id": "real6-v2-1",
      "number": 1,
      "domain": "performance",
      "tags": [
        "Amazon EBS",
        "Fast Snapshot Restore",
        "Volume Initialization"
      ],
      "question": {
        "en": "A company restores EBS volumes from snapshots to launch analytics instances. The first reads from each restored volume are very slow, which delays every job by about 30 minutes. The jobs must reach full volume performance immediately after launch.\nWhich solution will meet these requirements?",
        "ko": "회사는 분석 인스턴스를 띄우려고 스냅샷에서 EBS 볼륨을 복원합니다. 복원된 볼륨마다 첫 읽기가 매우 느려 작업이 30분씩 늦어집니다. 작업은 시작 직후부터 볼륨 성능을 온전히 내야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change the restored volumes from gp3 to io2 with higher provisioned IOPS.",
          "ko": "복원된 볼륨을 gp3에서 프로비저닝 IOPS가 더 높은 io2로 바꾼다."
        },
        {
          "k": "B",
          "en": "Copy the snapshots to the same Availability Zone before restoring them.",
          "ko": "복원하기 전에 스냅샷을 같은 가용 영역으로 복사한다."
        },
        {
          "k": "C",
          "en": "Enable EBS fast snapshot restore on the snapshots in the AZs used.",
          "ko": "사용하는 AZ에서 스냅샷에 EBS 빠른 스냅샷 복원을 켠다."
        },
        {
          "k": "D",
          "en": "Attach the volumes to larger, EBS-optimized instance types.",
          "ko": "더 큰 EBS 최적화 인스턴스 유형에 볼륨을 연결한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Volumes restored from snapshots load blocks lazily from S3, so first reads are slow. **Fast snapshot restore (FSR)** creates volumes that are fully initialized at creation and deliver full performance immediately.",
        "ko": "스냅샷에서 복원한 볼륨은 S3에서 블록을 필요할 때 불러오므로 첫 읽기가 느립니다. **빠른 스냅샷 복원(FSR)**은 생성 시점에 완전히 초기화된 볼륨을 만들어 바로 성능을 온전히 냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "More IOPS does not help, because the delay comes from blocks being fetched from S3 on first access.",
          "ko": "IOPS를 늘려도 소용없습니다. 지연은 첫 접근 때 S3에서 블록을 가져오는 데서 생깁니다."
        },
        "B": {
          "en": "Snapshots are stored regionally, not in an AZ, and copying them does not initialize volumes.",
          "ko": "스냅샷은 AZ가 아니라 리전 단위로 저장되며, 복사해도 볼륨이 초기화되지 않습니다."
        },
        "D": {
          "en": "A larger instance has more EBS bandwidth, but each block is still fetched from S3 on first read.",
          "ko": "큰 인스턴스는 EBS 대역폭이 크지만, 블록마다 첫 읽기에 여전히 S3에서 가져옵니다."
        }
      }
    },
    {
      "id": "real6-v2-2",
      "number": 2,
      "domain": "secure",
      "tags": [
        "EC2 Auto Scaling",
        "Encrypted EBS",
        "KMS Key Policy"
      ],
      "question": {
        "en": "After the security team turned on EBS encryption by default with a new customer managed KMS key, an Auto Scaling group stopped launching instances. The launch errors show that the key is not usable by the service.\nWhich solution will fix the problem?",
        "ko": "보안팀이 새 고객 관리형 KMS 키로 EBS 기본 암호화를 켠 뒤, Auto Scaling 그룹이 인스턴스를 더 이상 시작하지 못합니다. 시작 오류를 보면 서비스가 키를 쓸 수 없다고 나옵니다.\n어떤 솔루션이 문제를 해결합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Disable EBS encryption by default and encrypt the volumes after launch.",
          "ko": "EBS 기본 암호화를 끄고, 시작 후에 볼륨을 암호화한다."
        },
        {
          "k": "B",
          "en": "Allow the Auto Scaling service-linked role to use the key in the key policy.",
          "ko": "키 정책에서 Auto Scaling 서비스 연결 역할이 키를 쓰도록 허용한다."
        },
        {
          "k": "C",
          "en": "Grant kms:Decrypt on the key to the EC2 instance profile role.",
          "ko": "EC2 인스턴스 프로파일 역할에 그 키의 kms:Decrypt를 준다."
        },
        {
          "k": "D",
          "en": "Rotate the key so that a new key version is created.",
          "ko": "새 키 버전이 만들어지도록 키를 교체한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Auto Scaling launches instances by using its **service-linked role** (AWSServiceRoleForAutoScaling). That role must be allowed to use the customer managed key in the **key policy** (or through a grant) to create encrypted volumes.",
        "ko": "Auto Scaling은 **서비스 연결 역할**(AWSServiceRoleForAutoScaling)로 인스턴스를 시작합니다. 암호화된 볼륨을 만들려면 그 역할이 **키 정책**(또는 권한 부여)으로 고객 관리형 키를 쓸 수 있어야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "This removes the required protection, and volumes cannot be encrypted in place after launch.",
          "ko": "필요한 보호를 없애는 것이고, 볼륨은 시작 후 그 자리에서 암호화할 수 없습니다."
        },
        "C": {
          "en": "The instance profile is used by applications after launch, not by Auto Scaling when it creates the volumes.",
          "ko": "인스턴스 프로파일은 시작 후 애플리케이션이 쓰는 것이지, Auto Scaling이 볼륨을 만들 때 쓰는 것이 아닙니다."
        },
        "D": {
          "en": "Rotation does not change who is allowed to use the key.",
          "ko": "교체해도 누가 키를 쓸 수 있는지는 바뀌지 않습니다."
        }
      }
    },
    {
      "id": "real6-v2-3",
      "number": 3,
      "domain": "resilient",
      "tags": [
        "EC2 Auto Scaling",
        "Warm Pools",
        "Slow Boot"
      ],
      "question": {
        "en": "Instances in an Auto Scaling group take 12 minutes to boot and run initialization scripts before they can serve traffic. During spikes, new capacity arrives too late. The company wants faster scale-out without paying for running instances that are not serving traffic.\nWhich solution will meet these requirements?",
        "ko": "Auto Scaling 그룹의 인스턴스는 트래픽을 받기 전에 부팅과 초기화 스크립트에 12분이 걸립니다. 급증 때 새 용량이 너무 늦게 들어옵니다. 회사는 트래픽을 처리하지 않는 실행 중 인스턴스에 비용을 내지 않으면서 더 빨리 확장하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Raise the minimum capacity of the group to cover the largest spike.",
          "ko": "가장 큰 급증을 감당하도록 그룹의 최소 용량을 높인다."
        },
        {
          "k": "B",
          "en": "Lower the target value of the target tracking policy to 30% CPU.",
          "ko": "대상 추적 정책의 목표 값을 CPU 30%로 낮춘다."
        },
        {
          "k": "C",
          "en": "Increase the health check grace period to 15 minutes.",
          "ko": "상태 확인 유예 기간을 15분으로 늘린다."
        },
        {
          "k": "D",
          "en": "Add a warm pool of pre-initialized instances in the Stopped state.",
          "ko": "미리 초기화된 인스턴스를 중지 상태로 두는 웜 풀을 추가한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **warm pool** keeps instances that have already run their initialization in a **Stopped** state. Stopped instances incur only EBS charges, and they start much faster than new instances during scale-out.",
        "ko": "**웜 풀**은 초기화를 이미 마친 인스턴스를 **중지** 상태로 보관합니다. 중지된 인스턴스는 EBS 요금만 들고, 확장 때 새 인스턴스보다 훨씬 빨리 시작합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A higher minimum keeps extra instances running and billed all the time.",
          "ko": "최소 용량을 높이면 추가 인스턴스가 항상 실행되고 과금됩니다."
        },
        "B": {
          "en": "Scaling earlier helps somewhat, but it keeps more instances running and each one still takes 12 minutes.",
          "ko": "더 일찍 확장하면 조금 도움이 되지만 더 많은 인스턴스가 실행되고, 각 인스턴스는 여전히 12분이 걸립니다."
        },
        "C": {
          "en": "The grace period only delays health checks; it does not make instances ready sooner.",
          "ko": "유예 기간은 상태 확인을 늦출 뿐 인스턴스를 더 빨리 준비시키지 않습니다."
        }
      }
    },
    {
      "id": "real6-v2-4",
      "number": 4,
      "domain": "cost",
      "tags": [
        "Amazon EC2",
        "Stopped Instances",
        "Hidden Charges"
      ],
      "question": {
        "en": "Months ago, a team stopped 40 unused EC2 instances to save money, but the bill still shows related charges every month. The instances will never be needed again, but their data must be kept for one year.\nWhich solution will reduce costs the MOST?",
        "ko": "팀은 비용을 아끼려고 몇 달 전 사용하지 않는 EC2 인스턴스 40대를 중지했지만, 청구서에는 여전히 매월 관련 요금이 나옵니다. 인스턴스는 다시 필요 없지만, 데이터는 1년간 보관해야 합니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Archive EBS snapshots, terminate the instances, and release their Elastic IPs.",
          "ko": "EBS 스냅샷을 보관 계층에 두고, 인스턴스를 종료하며 탄력적 IP를 해제한다."
        },
        {
          "k": "B",
          "en": "Keep the instances stopped, and change all of the attached EBS volumes from gp3 to sc1.",
          "ko": "인스턴스는 중지 상태로 두고, 연결된 모든 EBS 볼륨을 gp3에서 sc1로 바꾼다."
        },
        {
          "k": "C",
          "en": "Create AMIs of the instances, and keep the instances stopped as a backup.",
          "ko": "인스턴스의 AMI를 만들고, 백업으로 인스턴스를 중지 상태로 둔다."
        },
        {
          "k": "D",
          "en": "Purchase Reserved Instances to lower the ongoing charges for the 40 stopped instances.",
          "ko": "중지된 인스턴스 40대의 지속 요금을 낮추도록 예약 인스턴스를 구매한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Stopped instances still pay for **EBS volumes** and any **Elastic IP addresses**. Taking snapshots, moving them to the **snapshot archive tier**, and terminating the instances leaves only low-cost archived snapshot storage.",
        "ko": "중지된 인스턴스도 **EBS 볼륨**과 **탄력적 IP 주소** 요금은 냅니다. 스냅샷을 만들어 **스냅샷 아카이브 계층**으로 옮기고 인스턴스를 종료하면, 저렴한 보관 스냅샷 스토리지만 남습니다."
      },
      "why_wrong": {
        "B": {
          "en": "The volumes and any Elastic IPs are still billed, and sc1 has a minimum volume size.",
          "ko": "볼륨과 탄력적 IP는 여전히 과금되고, sc1에는 최소 볼륨 크기가 있습니다."
        },
        "C": {
          "en": "The stopped instances keep paying for volumes, and the AMIs add snapshot charges on top.",
          "ko": "중지된 인스턴스가 계속 볼륨 비용을 내고, AMI가 스냅샷 요금을 더합니다."
        },
        "D": {
          "en": "Reservations discount running instance hours; they do not apply to storage and add a commitment.",
          "ko": "예약은 실행 중인 인스턴스 시간을 할인할 뿐 스토리지에는 적용되지 않고 약정만 늘어납니다."
        }
      }
    },
    {
      "id": "real6-v2-5",
      "number": 5,
      "domain": "secure",
      "tags": [
        "Cross-Account Access",
        "sts:AssumeRole",
        "Amazon DynamoDB"
      ],
      "question": {
        "en": "An application on EC2 in account A must write to a DynamoDB table in account B. Security requirements state that only temporary credentials may be used and that account B must control the permissions.\nWhich solution will meet these requirements?",
        "ko": "계정 A의 EC2 애플리케이션이 계정 B의 DynamoDB 테이블에 써야 합니다. 보안 요구 사항상 임시 자격 증명만 써야 하고, 권한은 계정 B가 통제해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an IAM user in account B, and store its access keys in Secrets Manager in account A.",
          "ko": "계정 B에 IAM 사용자를 만들고, 액세스 키를 계정 A의 Secrets Manager에 저장한다."
        },
        {
          "k": "B",
          "en": "Add a resource-based policy on the table in account B that allows the account A instance role.",
          "ko": "계정 B의 테이블에 계정 A 인스턴스 역할을 허용하는 리소스 기반 정책을 추가한다."
        },
        {
          "k": "C",
          "en": "Have the application assume a role in account B that trusts it.",
          "ko": "애플리케이션이 자신을 신뢰하는 계정 B의 역할을 맡게 한다."
        },
        {
          "k": "D",
          "en": "Replicate the table to account A with DynamoDB global tables.",
          "ko": "DynamoDB 글로벌 테이블로 테이블을 계정 A에 복제한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **cross-account role** in account B defines the permissions, and its **trust policy** lets the account A instance role call **sts:AssumeRole** to get temporary credentials.",
        "ko": "계정 B의 **교차 계정 역할**이 권한을 정하고, 그 **신뢰 정책**이 계정 A 인스턴스 역할에게 **sts:AssumeRole**로 임시 자격 증명을 받도록 허용합니다."
      },
      "why_wrong": {
        "A": {
          "en": "IAM user access keys are long-term credentials, which the requirement forbids.",
          "ko": "IAM 사용자 액세스 키는 장기 자격 증명이라 요구 사항이 금지합니다."
        },
        "B": {
          "en": "A resource policy works, but account A's own IAM policy also grants the permission, so account B does not fully control it.",
          "ko": "리소스 정책도 동작하지만 계정 A의 IAM 정책도 권한을 주어야 해서 계정 B가 온전히 통제하지 못합니다."
        },
        "D": {
          "en": "Global tables replicate across Regions within one account, not to another account.",
          "ko": "글로벌 테이블은 한 계정 안에서 리전 간에 복제할 뿐 다른 계정으로 복제하지 않습니다."
        }
      }
    },
    {
      "id": "real6-v2-6",
      "number": 6,
      "domain": "cost",
      "tags": [
        "AWS Step Functions",
        "Wait State",
        "Idle Compute"
      ],
      "question": {
        "en": "An order workflow uses an AWS Lambda function that polls a partner API for shipping status and sleeps for up to 10 minutes between checks. The company wants to stop paying for compute while the workflow is waiting.\nWhich solution will meet these requirements?",
        "ko": "주문 워크플로는 파트너 API의 배송 상태를 폴링하며, 확인 사이에 최대 10분간 잠들어 있는 AWS Lambda 함수를 씁니다. 회사는 워크플로가 기다리는 동안 컴퓨팅 비용을 내지 않으려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the memory of the Lambda function so that it sleeps for a shorter time.",
          "ko": "Lambda 함수의 메모리를 늘려 잠드는 시간을 줄인다."
        },
        {
          "k": "B",
          "en": "Use a Step Functions workflow with a Wait state between short Lambda status checks.",
          "ko": "짧은 Lambda 상태 확인 사이에 Wait 상태를 둔 Step Functions 워크플로를 쓴다."
        },
        {
          "k": "C",
          "en": "Run the polling loop in an ECS task on Fargate instead of Lambda.",
          "ko": "폴링 루프를 Lambda 대신 Fargate의 ECS 작업으로 실행한다."
        },
        {
          "k": "D",
          "en": "Configure provisioned concurrency so that the function stays warm while sleeping.",
          "ko": "잠자는 동안 함수가 데워져 있도록 프로비저닝된 동시성을 구성한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A Step Functions **Wait state** pauses the workflow without running compute. A short Lambda check runs only when needed, so the company no longer pays for Lambda time spent sleeping.",
        "ko": "Step Functions **Wait 상태**는 컴퓨팅을 실행하지 않고 워크플로를 멈춥니다. 짧은 Lambda 확인은 필요할 때만 실행되므로, 잠든 시간에 대한 Lambda 비용을 더 이상 내지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Lambda bills for the whole duration, including time spent sleeping, regardless of memory.",
          "ko": "Lambda는 메모리와 관계없이 잠든 시간을 포함한 전체 실행 시간을 과금합니다."
        },
        "C": {
          "en": "A Fargate task also bills while it sleeps.",
          "ko": "Fargate 작업도 잠든 동안 과금됩니다."
        },
        "D": {
          "en": "Provisioned concurrency adds charges and does not remove the billed sleep time.",
          "ko": "프로비저닝된 동시성은 요금을 더할 뿐 과금되는 잠든 시간을 없애지 않습니다."
        }
      }
    },
    {
      "id": "real6-v2-7",
      "number": 7,
      "domain": "resilient",
      "tags": [
        "AWS CloudFormation StackSets",
        "Multi-Account",
        "Multi-Region Deployment"
      ],
      "question": {
        "en": "A company must deploy the same baseline (IAM roles, a CloudTrail configuration, and an SNS alert topic) to 80 accounts in 3 Regions. New accounts added to the organization must receive the baseline automatically.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "회사는 같은 기본 구성(IAM 역할, CloudTrail 구성, SNS 알림 주제)을 3개 리전의 80개 계정에 배포해야 합니다. 조직에 추가되는 새 계정은 기본 구성을 자동으로 받아야 합니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use CloudFormation StackSets with service-managed permissions and automatic deployment to the OU.",
          "ko": "서비스 관리형 권한과 OU 자동 배포를 켠 CloudFormation StackSets를 쓴다."
        },
        {
          "k": "B",
          "en": "Run a CI/CD pipeline that loops through every account and Region and deploys a stack.",
          "ko": "모든 계정과 리전을 돌며 스택을 배포하는 CI/CD 파이프라인을 실행한다."
        },
        {
          "k": "C",
          "en": "Share the template through AWS Service Catalog, and ask each account owner to launch it.",
          "ko": "AWS Service Catalog로 템플릿을 공유하고, 계정 소유자마다 실행하도록 요청한다."
        },
        {
          "k": "D",
          "en": "Create the resources in the management account, and share them with AWS RAM.",
          "ko": "관리 계정에 리소스를 만들고, AWS RAM으로 공유한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**StackSets** with **service-managed permissions** deploy a stack to every account in target OUs and Regions, and **automatic deployment** adds the stack to accounts that join the OU later.",
        "ko": "**서비스 관리형 권한**을 쓰는 **StackSets**는 대상 OU의 모든 계정과 리전에 스택을 배포하고, **자동 배포**는 나중에 OU에 들어온 계정에도 스택을 추가합니다."
      },
      "why_wrong": {
        "B": {
          "en": "A custom pipeline must handle credentials, retries, and new accounts itself.",
          "ko": "직접 만든 파이프라인은 자격 증명, 재시도, 새 계정을 스스로 처리해야 합니다."
        },
        "C": {
          "en": "Each owner must act, so deployment is neither automatic nor consistent.",
          "ko": "소유자마다 직접 해야 해서 배포가 자동도 아니고 일관되지도 않습니다."
        },
        "D": {
          "en": "IAM roles, CloudTrail settings, and SNS topics in each account cannot be shared from another account with RAM.",
          "ko": "계정마다 필요한 IAM 역할, CloudTrail 설정, SNS 주제는 RAM으로 다른 계정에서 공유할 수 없습니다."
        }
      }
    },
    {
      "id": "real6-v2-8",
      "number": 8,
      "domain": "performance",
      "tags": [
        "Amazon API Gateway",
        "Edge-Optimized Endpoint",
        "Global Clients"
      ],
      "question": {
        "en": "An Amazon API Gateway REST API is deployed in one Region, but clients are spread around the world. Clients far from the Region see high latency, mostly from TCP and TLS setup. Responses are personalized and are not cached. The company wants the simplest change.\nWhich solution will meet these requirements?",
        "ko": "Amazon API Gateway REST API가 한 리전에 배포되어 있지만 클라이언트는 전 세계에 퍼져 있습니다. 리전에서 먼 클라이언트는 대부분 TCP와 TLS 연결 설정 때문에 지연이 큽니다. 응답은 개인화되어 있어 캐시하지 않습니다. 회사는 가장 간단한 변경을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable API caching on the stage with a 5-minute TTL.",
          "ko": "5분 TTL로 스테이지에 API 캐싱을 켠다."
        },
        {
          "k": "B",
          "en": "Deploy copies of the API in five Regions with latency-based routing.",
          "ko": "지연 시간 기반 라우팅으로 다섯 리전에 API 사본을 배포한다."
        },
        {
          "k": "C",
          "en": "Change the API to a private endpoint, and connect clients through a VPN.",
          "ko": "API를 프라이빗 엔드포인트로 바꾸고, 클라이언트가 VPN으로 연결하게 한다."
        },
        {
          "k": "D",
          "en": "Change the API endpoint type from Regional to edge-optimized.",
          "ko": "API 엔드포인트 유형을 리전에서 엣지 최적화로 바꾼다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "An **edge-optimized** endpoint routes requests through the nearest CloudFront point of presence, where TCP and TLS are terminated, and then over the AWS backbone to the API's Region.",
        "ko": "**엣지 최적화** 엔드포인트는 가장 가까운 CloudFront 접속 지점을 통해 요청을 보내 그곳에서 TCP와 TLS를 종료한 뒤, AWS 백본으로 API의 리전까지 전달합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Personalized responses cannot be cached, and caching does not shorten connection setup.",
          "ko": "개인화된 응답은 캐시할 수 없고, 캐싱으로 연결 설정 시간이 줄지도 않습니다."
        },
        "B": {
          "en": "Multi-Region deployment lowers latency but is far more complex and needs data replication.",
          "ko": "다중 리전 배포는 지연을 줄이지만 훨씬 복잡하고 데이터 복제가 필요합니다."
        },
        "C": {
          "en": "Private endpoints are reachable only from VPCs, and a VPN would add latency for global clients.",
          "ko": "프라이빗 엔드포인트는 VPC에서만 접근할 수 있고, VPN은 전 세계 클라이언트에 지연을 더합니다."
        }
      }
    },
    {
      "id": "real6-v2-9",
      "number": 9,
      "domain": "resilient",
      "tags": [
        "Route 53 Application Recovery Controller",
        "Routing Controls",
        "Regional Failover"
      ],
      "question": {
        "en": "A payments company runs active-passive in two Regions. Operators need a highly reliable manual control to shift traffic between Regions that does not depend on health check guesses, and the control must work even if the primary Region's control plane is impaired.\nWhich solution will meet these requirements?",
        "ko": "결제 회사는 두 리전에서 액티브-패시브로 운영합니다. 운영자에게는 상태 확인의 추측에 의존하지 않는, 매우 신뢰할 수 있는 리전 간 트래픽 전환용 수동 제어가 필요하며, 이 제어는 기본 리전의 컨트롤 플레인이 손상되어도 동작해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Edit the Route 53 record values manually in the console during an outage.",
          "ko": "장애 중에 콘솔에서 Route 53 레코드 값을 수동으로 수정한다."
        },
        {
          "k": "B",
          "en": "Use Route 53 Application Recovery Controller routing controls with safety rules.",
          "ko": "안전 규칙이 있는 Route 53 Application Recovery Controller 라우팅 제어를 쓴다."
        },
        {
          "k": "C",
          "en": "Use Route 53 failover records with health checks on the primary endpoints.",
          "ko": "기본 엔드포인트에 상태 확인이 있는 Route 53 장애 조치 레코드를 쓴다."
        },
        {
          "k": "D",
          "en": "Use AWS Global Accelerator endpoint weights updated by a Lambda function.",
          "ko": "Lambda 함수가 갱신하는 AWS Global Accelerator 엔드포인트 가중치를 쓴다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Application Recovery Controller routing controls** are simple on/off switches backed by a highly available cluster across five Regions. They drive Route 53 health checks, and **safety rules** prevent unsafe states such as both Regions off.",
        "ko": "**Application Recovery Controller 라우팅 제어**는 다섯 리전에 걸친 고가용성 클러스터가 뒷받침하는 단순한 켜기/끄기 스위치입니다. 이것이 Route 53 상태 확인을 움직이고, **안전 규칙**은 두 리전이 모두 꺼지는 것 같은 위험한 상태를 막습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Editing records depends on the Route 53 control plane, which is less available during large events.",
          "ko": "레코드 수정은 Route 53 컨트롤 플레인에 의존하는데, 대형 장애 중에는 가용성이 낮습니다."
        },
        "C": {
          "en": "Automatic health checks are exactly the guessing the operators want to avoid.",
          "ko": "자동 상태 확인이 바로 운영자가 피하려는 추측입니다."
        },
        "D": {
          "en": "Custom code adds a failure point, and updating weights uses a control plane in one Region.",
          "ko": "직접 코드는 장애 지점을 늘리고, 가중치 갱신은 한 리전의 컨트롤 플레인을 씁니다."
        }
      }
    },
    {
      "id": "real6-v2-10",
      "number": 10,
      "domain": "secure",
      "tags": [
        "AWS Organizations",
        "SCP Allow List",
        "Approved Services"
      ],
      "question": {
        "en": "A regulated company requires that member accounts in its \"Production\" OU can use only a short list of approved services (EC2, S3, RDS, CloudWatch, and IAM). New services must be blocked by default, even if an account administrator grants them.\nWhich solution will meet these requirements?",
        "ko": "규제 대상 회사는 \"Production\" OU의 멤버 계정이 승인된 짧은 서비스 목록(EC2, S3, RDS, CloudWatch, IAM)만 쓸 수 있게 하려 합니다. 계정 관리자가 권한을 주더라도 새 서비스는 기본으로 차단되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Attach an SCP that denies each unapproved service by name.",
          "ko": "승인되지 않은 서비스를 이름으로 하나씩 거부하는 SCP를 연결한다."
        },
        {
          "k": "B",
          "en": "Attach an IAM permissions boundary that allows only these services to every role.",
          "ko": "모든 역할에 이 서비스만 허용하는 IAM 권한 경계를 연결한다."
        },
        {
          "k": "C",
          "en": "Replace FullAWSAccess on the OU with an SCP that allows only these services.",
          "ko": "OU의 FullAWSAccess를 이 서비스만 허용하는 SCP로 바꾼다."
        },
        {
          "k": "D",
          "en": "Create AWS Config rules that detect resources of unapproved services.",
          "ko": "승인되지 않은 서비스의 리소스를 탐지하는 AWS Config 규칙을 만든다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **allow-list SCP** that replaces the default **FullAWSAccess** permits only the listed services. Anything not listed, including new services, is implicitly denied for every principal in the OU.",
        "ko": "기본 **FullAWSAccess**를 대신하는 **허용 목록 SCP**는 나열된 서비스만 허용합니다. 나열되지 않은 것은 새 서비스를 포함해 OU의 모든 주체에게 암묵적으로 거부됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "A deny list does not block new services until someone adds them.",
          "ko": "거부 목록은 누군가 추가하기 전까지 새 서비스를 막지 못합니다."
        },
        "B": {
          "en": "Account administrators can create roles without the boundary or remove it.",
          "ko": "계정 관리자는 경계 없이 역할을 만들거나 경계를 제거할 수 있습니다."
        },
        "D": {
          "en": "Config detects after resources exist and does not block API calls.",
          "ko": "Config는 리소스가 생긴 뒤에 탐지할 뿐 API 호출을 막지 않습니다."
        }
      }
    },
    {
      "id": "real6-v2-11",
      "number": 11,
      "domain": "cost",
      "tags": [
        "Amazon API Gateway",
        "HTTP API",
        "Cost Reduction"
      ],
      "question": {
        "en": "A company's API Gateway REST API is a simple proxy to Lambda functions with Amazon Cognito JWT authorization. It does not use API keys, usage plans, request validation, or caching. The API serves 2 billion requests each month.\nWhich solution will reduce costs the MOST with minimal changes?",
        "ko": "회사의 API Gateway REST API는 Amazon Cognito JWT 권한 부여를 쓰는 Lambda 함수용 단순 프록시입니다. API 키, 사용량 계획, 요청 검증, 캐싱은 쓰지 않습니다. API는 매월 20억 건의 요청을 처리합니다.\n최소한의 변경으로 비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Migrate the API to an API Gateway HTTP API with a JWT authorizer.",
          "ko": "JWT 권한 부여자가 있는 API Gateway HTTP API로 마이그레이션한다."
        },
        {
          "k": "B",
          "en": "Enable API caching on the REST API stage.",
          "ko": "REST API 스테이지에 API 캐싱을 켠다."
        },
        {
          "k": "C",
          "en": "Replace API Gateway with an Application Load Balancer and Lambda targets.",
          "ko": "API Gateway를 Application Load Balancer와 Lambda 대상으로 바꾼다."
        },
        {
          "k": "D",
          "en": "Change the REST API endpoint type from edge-optimized to Regional.",
          "ko": "REST API 엔드포인트 유형을 엣지 최적화에서 리전으로 바꾼다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**HTTP APIs** cost much less per request than REST APIs and natively support **JWT authorizers** and Lambda proxy integrations, so a simple proxy API can move with minimal changes.",
        "ko": "**HTTP API**는 REST API보다 요청당 비용이 훨씬 낮고 **JWT 권한 부여자**와 Lambda 프록시 통합을 기본 지원하므로, 단순 프록시 API는 최소한의 변경으로 옮길 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Caching adds an hourly charge, and personalized or authorized responses often cannot be cached.",
          "ko": "캐싱은 시간당 요금이 붙고, 개인화되거나 권한이 필요한 응답은 캐시할 수 없는 경우가 많습니다."
        },
        "C": {
          "en": "An ALB can be cheaper at scale, but it needs JWT validation moved into code or another service, which is a larger change.",
          "ko": "ALB가 대규모에서 더 쌀 수 있지만 JWT 검증을 코드나 다른 서비스로 옮겨야 해서 변경이 더 큽니다."
        },
        "D": {
          "en": "The endpoint type does not change the REST API request price.",
          "ko": "엔드포인트 유형은 REST API 요청 가격을 바꾸지 않습니다."
        }
      }
    },
    {
      "id": "real6-v2-12",
      "number": 12,
      "domain": "resilient",
      "tags": [
        "AWS Transit Gateway",
        "Inter-Region Peering",
        "Multi-Region Network"
      ],
      "question": {
        "en": "A company has a transit gateway in us-east-1 with 30 attached VPCs and another in eu-west-1 with 20 attached VPCs. VPCs in both Regions must communicate with each other over the AWS backbone, with traffic encrypted, without managing VPN appliances.\nWhich solution will meet these requirements?",
        "ko": "회사에는 VPC 30개가 연결된 us-east-1 전송 게이트웨이와 VPC 20개가 연결된 eu-west-1 전송 게이트웨이가 있습니다. 두 리전의 VPC는 VPN 어플라이언스를 관리하지 않고, 암호화된 트래픽으로 AWS 백본을 통해 서로 통신해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create VPC peering connections between every pair of VPCs in the two Regions.",
          "ko": "두 리전의 모든 VPC 쌍 사이에 VPC 피어링 연결을 만든다."
        },
        {
          "k": "B",
          "en": "Run software VPN appliances in a transit VPC in each Region.",
          "ko": "리전마다 전송 VPC에서 소프트웨어 VPN 어플라이언스를 실행한다."
        },
        {
          "k": "C",
          "en": "Connect both transit gateways to the same Direct Connect gateway.",
          "ko": "두 전송 게이트웨이를 같은 Direct Connect 게이트웨이에 연결한다."
        },
        {
          "k": "D",
          "en": "Create an inter-Region peering attachment between the two transit gateways.",
          "ko": "두 전송 게이트웨이 사이에 리전 간 피어링 연결을 만든다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Transit gateway inter-Region peering** connects transit gateways across Regions over the AWS global network with encrypted traffic, and static routes let all attached VPCs reach each other.",
        "ko": "**전송 게이트웨이 리전 간 피어링**은 AWS 글로벌 네트워크를 통해 리전 간 전송 게이트웨이를 암호화된 트래픽으로 연결하고, 정적 경로로 연결된 모든 VPC가 서로 통신하게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "600 peering connections are a large mesh to manage, which the transit gateways were meant to avoid.",
          "ko": "피어링 연결 600개는 관리하기 큰 메시이고, 전송 게이트웨이는 바로 그것을 피하려는 것입니다."
        },
        "B": {
          "en": "The company would manage VPN appliances, which it wants to avoid.",
          "ko": "회사가 피하려는 VPN 어플라이언스를 관리해야 합니다."
        },
        "C": {
          "en": "A Direct Connect gateway does not route traffic between two transit gateways.",
          "ko": "Direct Connect 게이트웨이는 두 전송 게이트웨이 사이에서 트래픽을 라우팅하지 않습니다."
        }
      }
    },
    {
      "id": "real6-v2-13",
      "number": 13,
      "domain": "secure",
      "tags": [
        "Amazon API Gateway",
        "Resource Policy",
        "IP Restriction"
      ],
      "question": {
        "en": "A partner-facing Amazon API Gateway REST API must be callable only from the partner's two public IP ranges. Requests from any other source must be rejected before they reach the backend.\nWhich solution will meet these requirements with the LEAST effort?",
        "ko": "파트너용 Amazon API Gateway REST API는 파트너의 퍼블릭 IP 범위 두 개에서만 호출할 수 있어야 합니다. 다른 출처의 요청은 백엔드에 닿기 전에 거부되어야 합니다.\n가장 적은 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add an IP check in the Lambda function that serves the API.",
          "ko": "API를 처리하는 Lambda 함수에 IP 확인 코드를 추가한다."
        },
        {
          "k": "B",
          "en": "Attach an API Gateway resource policy that denies requests from outside the two IP ranges.",
          "ko": "두 IP 범위 밖의 요청을 거부하는 API Gateway 리소스 정책을 연결한다."
        },
        {
          "k": "C",
          "en": "Require an API key, and give the key only to the partner.",
          "ko": "API 키를 요구하고, 파트너에게만 키를 준다."
        },
        {
          "k": "D",
          "en": "Put the API in a VPC with a security group that allows only the partner's IP ranges.",
          "ko": "API를 VPC에 두고, 파트너 IP 범위만 허용하는 보안 그룹을 쓴다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "An API Gateway **resource policy** with an **aws:SourceIp** condition rejects requests from other addresses at the API layer, before any integration is invoked.",
        "ko": "**aws:SourceIp** 조건이 있는 API Gateway **리소스 정책**은 다른 주소의 요청을 API 계층에서, 통합이 호출되기 전에 거부합니다."
      },
      "why_wrong": {
        "A": {
          "en": "The backend is still invoked for every request, which the requirement forbids.",
          "ko": "모든 요청에 대해 여전히 백엔드가 호출되어 요구 사항에 어긋납니다."
        },
        "C": {
          "en": "API keys are not a security control on their own, and a leaked key works from anywhere.",
          "ko": "API 키 자체는 보안 통제가 아니고, 유출된 키는 어디서든 동작합니다."
        },
        "D": {
          "en": "API Gateway APIs are not placed in VPC security groups; private APIs are reached only through VPC endpoints.",
          "ko": "API Gateway API는 VPC 보안 그룹에 두지 않으며, 프라이빗 API는 VPC 엔드포인트로만 접근합니다."
        }
      }
    },
    {
      "id": "real6-v2-14",
      "number": 14,
      "domain": "performance",
      "tags": [
        "AWS Lambda",
        "Amazon EFS",
        "Large Shared Files"
      ],
      "question": {
        "en": "Many concurrent AWS Lambda functions must read the same 6 GB set of reference files for inference. Downloading the files from S3 on every cold start is slow, and the files exceed the size limit for Lambda layers and the function package.\nWhich solution will improve performance?",
        "ko": "동시에 실행되는 AWS Lambda 함수 다수가 추론을 위해 같은 6GB 참조 파일 세트를 읽어야 합니다. 콜드 스타트마다 S3에서 파일을 내려받으면 느리고, 파일은 Lambda 계층과 함수 패키지의 크기 한도를 넘습니다.\n성능을 개선하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the files in /tmp after downloading them once per execution environment.",
          "ko": "실행 환경마다 한 번 내려받아 /tmp에 저장한다."
        },
        {
          "k": "B",
          "en": "Put the files into several Lambda layers of 250 MB each.",
          "ko": "파일을 250MB짜리 Lambda 계층 여러 개에 나눠 넣는다."
        },
        {
          "k": "C",
          "en": "Mount an Amazon EFS file system that holds the files to the functions.",
          "ko": "파일이 있는 Amazon EFS 파일 시스템을 함수에 마운트한다."
        },
        {
          "k": "D",
          "en": "Store the files in DynamoDB items and read them on each invocation.",
          "ko": "파일을 DynamoDB 항목에 저장하고 호출마다 읽는다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Lambda can mount an **Amazon EFS** file system, giving all concurrent functions shared, low-latency access to large files without downloading them on each cold start.",
        "ko": "Lambda는 **Amazon EFS** 파일 시스템을 마운트할 수 있어, 동시에 실행되는 모든 함수가 콜드 스타트마다 내려받지 않고 큰 파일에 공유로 빠르게 접근합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Each new environment still downloads 6 GB on its cold start, which is the slow part.",
          "ko": "새 환경마다 콜드 스타트에 여전히 6GB를 내려받는데, 바로 그것이 느린 부분입니다."
        },
        "B": {
          "en": "The total unzipped size of a function and all its layers is limited to 250 MB.",
          "ko": "함수와 모든 계층의 압축 해제 크기 합계는 250MB로 제한됩니다."
        },
        "D": {
          "en": "DynamoDB items are limited to 400 KB, so 6 GB of files does not fit practically.",
          "ko": "DynamoDB 항목은 400KB로 제한되어 6GB 파일은 현실적으로 들어가지 않습니다."
        }
      }
    },
    {
      "id": "real6-v2-15",
      "number": 15,
      "domain": "secure",
      "tags": [
        "AWS WAF",
        "IP Sets",
        "Threat Intelligence"
      ],
      "question": {
        "en": "A company receives a list of malicious IP addresses from a threat intelligence vendor every day. The website, protected by Amazon CloudFront, must automatically block these IP addresses with the least operational overhead.\nWhich solution will meet these requirements?",
        "ko": "회사는 위협 인텔리전스 업체로부터 매일 악성 IP 목록을 받습니다. Amazon CloudFront로 보호하는 웹사이트는 운영 오버헤드를 최소화하면서 이 IP를 자동으로 차단해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Update the network ACLs of the origin subnets every day with the new IP addresses.",
          "ko": "매일 새 IP 주소로 원본 서브넷의 네트워크 ACL을 갱신한다."
        },
        {
          "k": "B",
          "en": "Update the origin's security groups every day with deny rules for the IP addresses.",
          "ko": "매일 그 IP 주소에 대한 거부 규칙으로 원본 보안 그룹을 갱신한다."
        },
        {
          "k": "C",
          "en": "Configure CloudFront geo restriction to block the countries where the IPs are located.",
          "ko": "IP가 있는 국가를 차단하도록 CloudFront 지리적 제한을 구성한다."
        },
        {
          "k": "D",
          "en": "Use a Lambda function to update an AWS WAF IP set that a blocking rule references.",
          "ko": "Lambda 함수로 차단 규칙이 참조하는 AWS WAF IP 세트를 갱신한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "An **AWS WAF IP set** referenced by a block rule in the web ACL on CloudFront can be updated automatically by a scheduled **Lambda** function with the new list, blocking traffic at the edge.",
        "ko": "CloudFront 웹 ACL의 차단 규칙이 참조하는 **AWS WAF IP 세트**는 예약된 **Lambda** 함수가 새 목록으로 자동 갱신할 수 있어, 엣지에서 트래픽을 막습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Behind CloudFront, the origin sees CloudFront addresses, not the client IPs, and network ACLs have small rule limits.",
          "ko": "CloudFront 뒤의 원본에는 클라이언트 IP가 아니라 CloudFront 주소가 보이고, 네트워크 ACL은 규칙 수 한도가 작습니다."
        },
        "B": {
          "en": "Security groups support only allow rules and also see CloudFront addresses instead of client IPs.",
          "ko": "보안 그룹은 허용 규칙만 지원하고, 클라이언트 IP가 아니라 CloudFront 주소를 봅니다."
        },
        "C": {
          "en": "Blocking whole countries blocks legitimate users and misses malicious IPs in other countries.",
          "ko": "나라 전체를 막으면 정상 사용자까지 차단되고 다른 나라의 악성 IP는 놓칩니다."
        }
      }
    },
    {
      "id": "real6-v2-16",
      "number": 16,
      "domain": "resilient",
      "tags": [
        "S3 Same-Region Replication",
        "Log Aggregation",
        "Separate Account"
      ],
      "question": {
        "en": "For compliance, a company must keep an independent copy of objects written to an application bucket in a separate AWS account in the same Region. The copy must be owned by the destination account, and the application must not be changed.\nWhich solution will meet these requirements?",
        "ko": "규정 준수를 위해 회사는 애플리케이션 버킷에 쓰이는 객체의 독립 사본을 같은 리전의 별도 AWS 계정에 두어야 합니다. 사본은 대상 계정이 소유해야 하고, 애플리케이션은 바꾸면 안 됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure S3 Same-Region Replication to a bucket in the other account, with owner override.",
          "ko": "소유자 재정의를 켜고 다른 계정의 버킷으로 S3 동일 리전 복제를 구성한다."
        },
        {
          "k": "B",
          "en": "Configure S3 Cross-Region Replication to a bucket in another Region of the same account.",
          "ko": "같은 계정의 다른 리전 버킷으로 S3 교차 리전 복제를 구성한다."
        },
        {
          "k": "C",
          "en": "Change the application to write every object to both buckets.",
          "ko": "애플리케이션이 모든 객체를 두 버킷에 쓰도록 바꾼다."
        },
        {
          "k": "D",
          "en": "Run a nightly AWS DataSync task from the bucket to the other account.",
          "ko": "매일 밤 버킷에서 다른 계정으로 AWS DataSync 작업을 실행한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Same-Region Replication** copies new objects automatically to a bucket in another account in the same Region, and the **owner override** option makes the destination account the owner of the replicas.",
        "ko": "**동일 리전 복제**는 새 객체를 같은 리전의 다른 계정 버킷으로 자동 복사하고, **소유자 재정의** 옵션은 대상 계정을 복제본의 소유자로 만듭니다."
      },
      "why_wrong": {
        "B": {
          "en": "The copy would be in another Region of the same account, not a separate account in the same Region.",
          "ko": "사본이 같은 리전의 별도 계정이 아니라 같은 계정의 다른 리전에 생깁니다."
        },
        "C": {
          "en": "The application must not be changed.",
          "ko": "애플리케이션은 바꾸면 안 됩니다."
        },
        "D": {
          "en": "A nightly copy lags by up to a day and adds a task to manage.",
          "ko": "야간 복사는 최대 하루 늦고, 관리할 작업이 늘어납니다."
        }
      }
    },
    {
      "id": "real6-v2-17",
      "number": 17,
      "domain": "secure",
      "tags": [
        "Amazon GuardDuty",
        "Amazon EventBridge",
        "Automated Response"
      ],
      "question": {
        "en": "When Amazon GuardDuty reports that an EC2 instance is communicating with a known command-and-control server, the security team wants the instance isolated within one minute, before a person responds, while keeping the instance for forensics.\nWhich solution will meet these requirements?",
        "ko": "Amazon GuardDuty가 EC2 인스턴스가 알려진 명령 제어 서버와 통신한다고 보고하면, 보안팀은 사람이 대응하기 전에 1분 안에 인스턴스를 격리하되, 포렌식을 위해 인스턴스는 남겨 두려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Have GuardDuty send findings by email, and have the on-call engineer stop the instance.",
          "ko": "GuardDuty가 결과를 이메일로 보내고, 당직 엔지니어가 인스턴스를 중지하게 한다."
        },
        {
          "k": "B",
          "en": "Use an EventBridge rule and Lambda to swap in an isolation security group.",
          "ko": "EventBridge 규칙과 Lambda로 격리 보안 그룹으로 바꾼다."
        },
        {
          "k": "C",
          "en": "Use an EventBridge rule for the finding to invoke a Lambda function that terminates the instance.",
          "ko": "그 결과에 대한 EventBridge 규칙으로, 인스턴스를 종료하는 Lambda 함수를 호출한다."
        },
        {
          "k": "D",
          "en": "Enable GuardDuty suppression rules for findings of this type.",
          "ko": "이 유형의 결과에 대해 GuardDuty 억제 규칙을 켠다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "GuardDuty findings are published to **EventBridge**. A rule can invoke a **Lambda** function that replaces the instance's security groups with an **isolation security group**, cutting network access while preserving the instance for investigation.",
        "ko": "GuardDuty 결과는 **EventBridge**에 게시됩니다. 규칙이 인스턴스의 보안 그룹을 **격리 보안 그룹**으로 바꾸는 **Lambda** 함수를 호출하면, 조사를 위해 인스턴스를 보존하면서 네트워크 접근을 끊습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A manual response does not meet the one-minute requirement.",
          "ko": "수동 대응으로는 1분 요구 사항을 맞출 수 없습니다."
        },
        "C": {
          "en": "Terminating the instance destroys the evidence needed for forensics.",
          "ko": "인스턴스를 종료하면 포렌식에 필요한 증거가 사라집니다."
        },
        "D": {
          "en": "Suppression hides the findings and takes no action.",
          "ko": "억제는 결과를 숨길 뿐 아무 조치도 하지 않습니다."
        }
      }
    },
    {
      "id": "real6-v2-18",
      "number": 18,
      "domain": "performance",
      "tags": [
        "Amazon Kinesis Data Streams",
        "Enhanced Fan-Out",
        "Multiple Consumers"
      ],
      "question": {
        "en": "Six different applications read from the same Amazon Kinesis data stream. Because they share each shard's 2 MB/s of read throughput, the consumers fall behind and see high latency. The incoming data rate is well within the shards' write capacity.\nWhich solution will meet these requirements?",
        "ko": "서로 다른 애플리케이션 6개가 같은 Amazon Kinesis 데이터 스트림을 읽습니다. 샤드마다 2MB/s 읽기 처리량을 나눠 쓰는 바람에 소비자가 뒤처지고 지연이 큽니다. 들어오는 데이터 속도는 샤드의 쓰기 용량 안에 여유 있게 들어옵니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Register the consumers for enhanced fan-out.",
          "ko": "소비자를 향상된 팬아웃으로 등록한다."
        },
        {
          "k": "B",
          "en": "Increase the data retention period of the stream.",
          "ko": "스트림의 데이터 보존 기간을 늘린다."
        },
        {
          "k": "C",
          "en": "Lower the GetRecords polling interval for every consumer to 50 milliseconds.",
          "ko": "소비자마다 GetRecords 폴링 간격을 50밀리초로 낮춘다."
        },
        {
          "k": "D",
          "en": "Split the stream into six streams, and have the producer write to all of them.",
          "ko": "스트림을 여섯 개로 나누고, 생산자가 모두에 쓰게 한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "With **enhanced fan-out**, each registered consumer gets its own **2 MB/s per shard** through a push (SubscribeToShard) connection, so consumers no longer compete for read throughput, and latency drops to about 70 ms.",
        "ko": "**향상된 팬아웃**을 쓰면 등록된 소비자마다 푸시(SubscribeToShard) 연결로 **샤드당 2MB/s**를 따로 받아 읽기 처리량을 두고 경쟁하지 않고, 지연이 약 70ms로 줄어듭니다."
      },
      "why_wrong": {
        "B": {
          "en": "Retention keeps data longer but does not add read throughput.",
          "ko": "보존 기간은 데이터를 더 오래 둘 뿐 읽기 처리량을 늘리지 않습니다."
        },
        "C": {
          "en": "Faster polling hits the 5 reads per second per shard limit and still shares 2 MB/s.",
          "ko": "더 잦은 폴링은 샤드당 초당 읽기 5회 한도에 걸리고 여전히 2MB/s를 나눠 씁니다."
        },
        "D": {
          "en": "Writing to six streams multiplies costs and changes the producer.",
          "ko": "스트림 여섯 개에 쓰면 비용이 몇 배가 되고 생산자를 바꿔야 합니다."
        }
      }
    },
    {
      "id": "real6-v2-19",
      "number": 19,
      "domain": "performance",
      "tags": [
        "Amazon CloudFront",
        "Automatic Compression",
        "Text Assets"
      ],
      "question": {
        "en": "A single-page web application served by Amazon CloudFront from an S3 origin has large uncompressed JavaScript, CSS, and JSON files. Users on slow mobile networks see long load times. The company wants the simplest change that reduces transfer size.\nWhich solution will meet these requirements?",
        "ko": "S3 원본에서 Amazon CloudFront로 제공되는 단일 페이지 웹 애플리케이션에 압축되지 않은 큰 JavaScript, CSS, JSON 파일이 있습니다. 느린 모바일 네트워크 사용자는 로딩이 오래 걸립니다. 회사는 전송 크기를 줄이는 가장 간단한 변경을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Transfer Acceleration on the origin bucket for faster delivery.",
          "ko": "더 빠른 전달을 위해 원본 버킷에 S3 Transfer Acceleration을 켠다."
        },
        {
          "k": "B",
          "en": "Increase the default and maximum TTL of the cache behavior to one year.",
          "ko": "캐시 동작의 기본·최대 TTL을 1년으로 늘린다."
        },
        {
          "k": "C",
          "en": "Add a Lambda@Edge function that compresses each response with gzip.",
          "ko": "응답마다 gzip으로 압축하는 Lambda@Edge 함수를 추가한다."
        },
        {
          "k": "D",
          "en": "Turn on automatic compression in the cache behavior (Brotli and Gzip).",
          "ko": "캐시 동작에서 자동 압축(Brotli, Gzip)을 켠다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "CloudFront **automatic compression** compresses eligible text files with **Brotli or Gzip** when the viewer supports it, reducing transfer size without changing the origin files.",
        "ko": "CloudFront **자동 압축**은 뷰어가 지원하면 해당 텍스트 파일을 **Brotli나 Gzip**으로 압축해, 원본 파일을 바꾸지 않고 전송 크기를 줄입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Transfer Acceleration speeds uploads and downloads to S3 directly; it does not compress what CloudFront serves.",
          "ko": "Transfer Acceleration은 S3와 직접 주고받는 전송을 빠르게 할 뿐 CloudFront가 제공하는 것을 압축하지 않습니다."
        },
        "B": {
          "en": "A longer TTL improves caching but does not reduce file size for users.",
          "ko": "TTL을 늘리면 캐싱은 좋아지지만 사용자가 받는 파일 크기는 줄지 않습니다."
        },
        "C": {
          "en": "It works, but it is custom code and per-request cost for something CloudFront does natively.",
          "ko": "동작은 하지만 CloudFront가 기본으로 하는 일에 직접 코드와 요청당 비용을 들이는 것입니다."
        }
      }
    },
    {
      "id": "real6-v2-20",
      "number": 20,
      "domain": "cost",
      "tags": [
        "Choose two",
        "Amazon ElastiCache",
        "Reserved Nodes",
        "AWS Graviton"
      ],
      "question": {
        "en": "A company runs a large ElastiCache for Redis OSS cluster on r5 nodes 24 hours a day and will keep it for at least 3 more years. Memory needs are stable, and the application has no dependency on the processor architecture.\nWhich combination of actions will reduce costs the MOST? (Choose two.)",
        "ko": "회사는 r5 노드로 구성한 대규모 ElastiCache for Redis OSS 클러스터를 24시간 운영하며, 최소 3년 더 유지할 예정입니다. 메모리 요구량은 안정적이고, 애플리케이션은 프로세서 아키텍처에 의존하지 않습니다.\n비용을 가장 많이 줄이는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Move the cluster to ElastiCache Serverless.",
          "ko": "클러스터를 ElastiCache Serverless로 옮긴다."
        },
        {
          "k": "B",
          "en": "Change the nodes to Graviton-based r7g nodes.",
          "ko": "노드를 Graviton 기반 r7g 노드로 바꾼다."
        },
        {
          "k": "C",
          "en": "Add read replicas so that smaller nodes can be used.",
          "ko": "더 작은 노드를 쓸 수 있도록 읽기 전용 복제본을 추가한다."
        },
        {
          "k": "D",
          "en": "Purchase 3-year reserved nodes for the new node type.",
          "ko": "새 노드 유형에 대해 3년 예약 노드를 구매한다."
        },
        {
          "k": "E",
          "en": "Turn on data tiering on the existing r5 nodes.",
          "ko": "기존 r5 노드에서 데이터 계층화를 켠다."
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": {
        "en": "**Graviton-based** nodes such as r7g offer better price performance, and **3-year reserved nodes** give the largest discount for a cluster that runs steadily for years.",
        "ko": "r7g 같은 **Graviton 기반** 노드는 가격 대비 성능이 좋고, **3년 예약 노드**는 몇 년간 꾸준히 실행되는 클러스터에 가장 큰 할인을 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Serverless is priced for variable workloads; a large, steady cluster is usually cheaper on reserved nodes.",
          "ko": "Serverless는 변동하는 워크로드에 맞춘 가격이라, 크고 꾸준한 클러스터는 보통 예약 노드가 더 쌉니다."
        },
        "C": {
          "en": "Replicas add nodes and do not reduce the memory each primary needs.",
          "ko": "복제본은 노드를 늘릴 뿐 기본 노드마다 필요한 메모리를 줄이지 않습니다."
        },
        "E": {
          "en": "Data tiering is available only on r6gd nodes with local SSDs, not on r5 nodes.",
          "ko": "데이터 계층화는 로컬 SSD가 있는 r6gd 노드에서만 쓸 수 있고 r5 노드에서는 안 됩니다."
        }
      }
    },
    {
      "id": "real6-v2-21",
      "number": 21,
      "domain": "resilient",
      "tags": [
        "Amazon Aurora",
        "Backtrack",
        "Fast Recovery"
      ],
      "question": {
        "en": "Ten minutes ago, a developer accidentally ran an UPDATE without a WHERE clause on a production Aurora MySQL database. The company wants to return the database to the state just before the mistake as quickly as possible, without creating a new cluster. Backtrack was enabled when the cluster was created.\nWhich solution will meet these requirements?",
        "ko": "개발자가 10분 전 운영 Aurora MySQL 데이터베이스에서 WHERE 절 없는 UPDATE를 실수로 실행했습니다. 회사는 새 클러스터를 만들지 않고 가능한 한 빨리 실수 직전 상태로 데이터베이스를 되돌리려 합니다. 클러스터를 만들 때 Backtrack을 켜 두었습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Perform a point-in-time restore to a new cluster, and switch the application to it.",
          "ko": "새 클러스터로 특정 시점 복원을 하고, 애플리케이션을 그쪽으로 바꾼다."
        },
        {
          "k": "B",
          "en": "Restore the most recent automated snapshot to the existing cluster.",
          "ko": "가장 최근 자동 스냅샷을 기존 클러스터에 복원한다."
        },
        {
          "k": "C",
          "en": "Backtrack the cluster to a time just before the UPDATE.",
          "ko": "UPDATE 직전 시점으로 클러스터를 Backtrack한다."
        },
        {
          "k": "D",
          "en": "Promote an Aurora Replica to become the new writer.",
          "ko": "Aurora 복제본을 새 쓰기 인스턴스로 승격한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Aurora Backtrack** rewinds the existing cluster in place to a chosen point in time, usually within minutes, without restoring a new cluster.",
        "ko": "**Aurora Backtrack**은 기존 클러스터를 그 자리에서 선택한 시점으로 되감으며, 새 클러스터를 복원하지 않고 보통 몇 분 안에 끝납니다."
      },
      "why_wrong": {
        "A": {
          "en": "Point-in-time restore always creates a new cluster and takes longer, which the company wants to avoid.",
          "ko": "특정 시점 복원은 항상 새 클러스터를 만들고 더 오래 걸려 회사가 피하려는 방식입니다."
        },
        "B": {
          "en": "Snapshots are restored to a new cluster, and the latest snapshot may be hours old.",
          "ko": "스냅샷은 새 클러스터로 복원되고, 최근 스냅샷이 몇 시간 전 것일 수 있습니다."
        },
        "D": {
          "en": "Replicas share the same storage, so they already contain the bad update.",
          "ko": "복제본은 같은 스토리지를 공유해 잘못된 업데이트가 이미 반영되어 있습니다."
        }
      }
    },
    {
      "id": "real6-v2-22",
      "number": 22,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Asynchronous Processing",
        "Amazon SQS",
        "Responsiveness"
      ],
      "question": {
        "en": "When users upload a document, a web application converts it to PDF synchronously, which takes 30 to 90 seconds. During busy periods, requests time out and the web servers are overloaded. Users can receive the PDF a little later.\nWhich combination of changes will improve responsiveness? (Choose two.)",
        "ko": "사용자가 문서를 올리면 웹 애플리케이션이 이를 동기식으로 PDF로 변환하는데 30~90초가 걸립니다. 바쁜 시간에는 요청이 시간 초과되고 웹 서버가 과부하됩니다. 사용자는 PDF를 조금 나중에 받아도 됩니다.\n응답성을 개선하는 변경 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Return a job ID immediately and send a conversion message to an Amazon SQS queue.",
          "ko": "작업 ID를 즉시 돌려주고, 변환 메시지를 Amazon SQS 대기열로 보낸다."
        },
        {
          "k": "B",
          "en": "Increase the idle timeout of the load balancer to 5 minutes.",
          "ko": "로드 밸런서의 유휴 제한 시간을 5분으로 늘린다."
        },
        {
          "k": "C",
          "en": "Move the web servers to larger instance types.",
          "ko": "웹 서버를 더 큰 인스턴스 유형으로 옮긴다."
        },
        {
          "k": "D",
          "en": "Enable sticky sessions so that users return to the same server for the result.",
          "ko": "사용자가 결과를 받으러 같은 서버로 돌아오도록 고정 세션을 켠다."
        },
        {
          "k": "E",
          "en": "Run conversion workers in an Auto Scaling group that scales on the queue backlog.",
          "ko": "대기열 백로그에 따라 확장되는 Auto Scaling 그룹에서 변환 워커를 실행한다."
        }
      ],
      "answer": [
        "A",
        "E"
      ],
      "explanation": {
        "en": "Decoupling with **SQS** lets the web tier respond immediately, and a separate **worker fleet** that scales on the **queue backlog** absorbs busy periods without overloading the web servers.",
        "ko": "**SQS**로 분리하면 웹 계층이 즉시 응답하고, **대기열 백로그**에 따라 확장되는 별도 **워커 플릿**이 웹 서버를 과부하시키지 않고 바쁜 시간을 흡수합니다."
      },
      "why_wrong": {
        "B": {
          "en": "A longer timeout lets slow requests hang longer and does not reduce load.",
          "ko": "제한 시간을 늘리면 느린 요청이 더 오래 붙어 있을 뿐 부하는 줄지 않습니다."
        },
        "C": {
          "en": "Larger servers help a little, but conversions still block web requests.",
          "ko": "큰 서버는 조금 도움이 되지만 변환이 여전히 웹 요청을 막습니다."
        },
        "D": {
          "en": "Sticky sessions do not shorten conversion time or reduce load.",
          "ko": "고정 세션은 변환 시간을 줄이거나 부하를 낮추지 않습니다."
        }
      }
    },
    {
      "id": "real6-v2-23",
      "number": 23,
      "domain": "secure",
      "tags": [
        "Amazon Cognito",
        "SAML Federation",
        "B2B Application"
      ],
      "question": {
        "en": "A SaaS company's web app uses an Amazon Cognito user pool. Large enterprise customers want their employees to sign in with their own SAML identity provider instead of creating new passwords, and each customer uses a different IdP.\nWhich solution will meet these requirements with the LEAST effort?",
        "ko": "SaaS 회사 웹 앱은 Amazon Cognito 사용자 풀을 씁니다. 대기업 고객은 직원이 새 암호를 만들지 않고 자사 SAML 자격 증명 공급자로 로그인하기를 원하며, 고객마다 다른 IdP를 씁니다.\n가장 적은 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add each customer's IdP as a SAML identity provider in the user pool.",
          "ko": "고객마다 IdP를 사용자 풀의 SAML 자격 증명 공급자로 추가한다."
        },
        {
          "k": "B",
          "en": "Create IAM SAML identity providers for each customer in the AWS account.",
          "ko": "AWS 계정에 고객마다 IAM SAML 자격 증명 공급자를 만든다."
        },
        {
          "k": "C",
          "en": "Ask each customer to sync employee passwords into the user pool.",
          "ko": "고객마다 직원 암호를 사용자 풀로 동기화하도록 요청한다."
        },
        {
          "k": "D",
          "en": "Build a custom SAML service provider in the application code.",
          "ko": "애플리케이션 코드에 사용자 지정 SAML 서비스 공급자를 만든다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A Cognito **user pool** can federate with multiple external **SAML 2.0 IdPs**. Users sign in through their company's IdP, and the app still receives standard Cognito tokens.",
        "ko": "Cognito **사용자 풀**은 여러 외부 **SAML 2.0 IdP**와 페더레이션할 수 있습니다. 사용자는 회사 IdP로 로그인하고, 앱은 여전히 표준 Cognito 토큰을 받습니다."
      },
      "why_wrong": {
        "B": {
          "en": "IAM SAML providers grant access to AWS resources, not sign-in to the company's own application.",
          "ko": "IAM SAML 공급자는 AWS 리소스 접근용이지 회사 자체 애플리케이션 로그인용이 아닙니다."
        },
        "C": {
          "en": "Syncing passwords is insecure and is the opposite of what customers asked for.",
          "ko": "암호 동기화는 안전하지 않고 고객이 요청한 것과 정반대입니다."
        },
        "D": {
          "en": "Custom SAML code is significant work, and Cognito already provides it.",
          "ko": "직접 SAML 코드를 짜는 것은 상당한 작업이고, Cognito가 이미 제공합니다."
        }
      }
    },
    {
      "id": "real6-v2-24",
      "number": 24,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Multi-AZ DB Cluster",
        "Readable Standbys"
      ],
      "question": {
        "en": "A company runs RDS for MySQL as a Multi-AZ DB instance deployment. It wants faster failovers (typically under 35 seconds) and wants to use the standby capacity to serve read traffic, while staying on RDS for MySQL.\nWhich solution will meet these requirements?",
        "ko": "회사는 다중 AZ DB 인스턴스 배포로 RDS for MySQL을 운영합니다. 더 빠른 장애 조치(보통 35초 미만)를 원하고, 대기 용량을 읽기 트래픽 처리에 쓰려 하며, RDS for MySQL에 계속 머물려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add two read replicas in other AZs, and keep the Multi-AZ DB instance deployment.",
          "ko": "다른 AZ에 읽기 전용 복제본 두 개를 추가하고, 다중 AZ DB 인스턴스 배포를 유지한다."
        },
        {
          "k": "B",
          "en": "Migrate to Aurora MySQL with two Aurora Replicas.",
          "ko": "Aurora 복제본 두 개를 둔 Aurora MySQL로 마이그레이션한다."
        },
        {
          "k": "C",
          "en": "Enable RDS Proxy in front of the existing deployment.",
          "ko": "기존 배포 앞에 RDS Proxy를 켠다."
        },
        {
          "k": "D",
          "en": "Convert to a Multi-AZ DB cluster deployment with two readable standbys.",
          "ko": "읽을 수 있는 대기 인스턴스 두 개가 있는 다중 AZ DB 클러스터 배포로 바꾼다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **Multi-AZ DB cluster** has a writer and **two readable standbys** in different AZs, with failover typically under 35 seconds, and it stays on RDS for MySQL.",
        "ko": "**다중 AZ DB 클러스터**는 서로 다른 AZ에 쓰기 인스턴스 하나와 **읽을 수 있는 대기 인스턴스 두 개**를 두며, 장애 조치가 보통 35초 미만이고 RDS for MySQL에 그대로 머뭅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Replicas add read capacity, but the standby still cannot serve reads, and failover time does not improve.",
          "ko": "복제본은 읽기 용량을 늘리지만 대기 인스턴스는 여전히 읽기를 처리하지 못하고 장애 조치 시간도 나아지지 않습니다."
        },
        "B": {
          "en": "Aurora is a different engine, which the company wants to avoid.",
          "ko": "Aurora는 다른 엔진이라 회사가 피하려는 선택입니다."
        },
        "C": {
          "en": "RDS Proxy shortens application reconnection, but the standby still cannot serve reads.",
          "ko": "RDS Proxy는 애플리케이션 재연결을 줄일 뿐, 대기 인스턴스는 여전히 읽기를 처리하지 못합니다."
        }
      }
    },
    {
      "id": "real6-v2-25",
      "number": 25,
      "domain": "cost",
      "tags": [
        "Amazon CloudWatch Logs",
        "Infrequent Access Log Class",
        "Ingestion Cost"
      ],
      "question": {
        "en": "An application writes 20 TB of debug logs to CloudWatch Logs each month. The logs are queried only occasionally with CloudWatch Logs Insights for troubleshooting, and no metric filters, subscriptions, or alarms use them.\nWhich solution will reduce costs the MOST?",
        "ko": "애플리케이션이 매월 20TB의 디버그 로그를 CloudWatch Logs에 씁니다. 로그는 문제 해결을 위해 가끔 CloudWatch Logs Insights로 쿼리할 뿐이고, 지표 필터, 구독, 경보는 쓰지 않습니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Shorten the log retention period to 1 day.",
          "ko": "로그 보존 기간을 1일로 줄인다."
        },
        {
          "k": "B",
          "en": "Create the log groups with the Infrequent Access log class.",
          "ko": "Infrequent Access 로그 클래스로 로그 그룹을 만든다."
        },
        {
          "k": "C",
          "en": "Export the logs to S3 every day, and query them with Athena.",
          "ko": "매일 로그를 S3로 내보내고, Athena로 쿼리한다."
        },
        {
          "k": "D",
          "en": "Enable data protection policies on the log groups.",
          "ko": "로그 그룹에 데이터 보호 정책을 켠다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "The **Infrequent Access log class** has a much lower ingestion price than Standard, and it still supports Logs Insights queries. It suits logs that do not need metric filters, subscriptions, or alarms.",
        "ko": "**Infrequent Access 로그 클래스**는 Standard보다 수집 가격이 훨씬 낮고, Logs Insights 쿼리도 그대로 지원합니다. 지표 필터, 구독, 경보가 필요 없는 로그에 맞습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Most of the cost is ingestion, not storage, and 1 day leaves no time for troubleshooting.",
          "ko": "비용 대부분은 저장이 아니라 수집이고, 1일이면 문제 해결할 시간이 없습니다."
        },
        "C": {
          "en": "The logs are still ingested into CloudWatch at the Standard price before export.",
          "ko": "내보내기 전에 로그가 여전히 Standard 가격으로 CloudWatch에 수집됩니다."
        },
        "D": {
          "en": "Data protection masks sensitive data and adds charges.",
          "ko": "데이터 보호는 민감 데이터를 마스킹할 뿐 요금을 더합니다."
        }
      }
    },
    {
      "id": "real6-v2-26",
      "number": 26,
      "domain": "secure",
      "tags": [
        "Amazon Cognito",
        "Identity Pool",
        "Guest Access"
      ],
      "question": {
        "en": "A public mobile app must let visitors who are not signed in view an image gallery stored in a private S3 bucket, while signed-in users can also upload images. The app must call S3 directly with temporary AWS credentials and different permissions for each group.\nWhich solution will meet these requirements?",
        "ko": "공개 모바일 앱은 로그인하지 않은 방문자도 비공개 S3 버킷의 이미지 갤러리를 볼 수 있게 하고, 로그인한 사용자는 이미지 업로드도 할 수 있어야 합니다. 앱은 임시 AWS 자격 증명으로 S3를 직접 호출하며, 그룹마다 권한이 달라야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Make the gallery prefix public, and use presigned URLs for uploads.",
          "ko": "갤러리 접두사를 공개하고, 업로드에는 미리 서명된 URL을 쓴다."
        },
        {
          "k": "B",
          "en": "Embed an IAM user's access keys in the app with read and write permissions.",
          "ko": "읽기·쓰기 권한이 있는 IAM 사용자 액세스 키를 앱에 넣는다."
        },
        {
          "k": "C",
          "en": "Use a Cognito identity pool with unauthenticated and authenticated roles.",
          "ko": "인증되지 않은 역할과 인증된 역할이 있는 Cognito 자격 증명 풀을 쓴다."
        },
        {
          "k": "D",
          "en": "Use only a Cognito user pool, and call S3 with the user pool ID token.",
          "ko": "Cognito 사용자 풀만 쓰고, 사용자 풀 ID 토큰으로 S3를 호출한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **Cognito identity pool** exchanges identities for temporary AWS credentials. Its **unauthenticated (guest) role** can allow read-only access, and its **authenticated role** can add upload permissions.",
        "ko": "**Cognito 자격 증명 풀**은 신원을 임시 AWS 자격 증명으로 바꿔 줍니다. **인증되지 않은(게스트) 역할**에는 읽기 전용을, **인증된 역할**에는 업로드 권한까지 줄 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Making the prefix public removes the private bucket requirement.",
          "ko": "접두사를 공개하면 비공개 버킷 요구 사항이 깨집니다."
        },
        "B": {
          "en": "Long-term keys in a public app can be extracted and misused.",
          "ko": "공개 앱의 장기 키는 추출되어 악용될 수 있습니다."
        },
        "D": {
          "en": "User pool tokens are not AWS credentials, so S3 does not accept them, and guests have no token.",
          "ko": "사용자 풀 토큰은 AWS 자격 증명이 아니라 S3가 받지 않고, 게스트에게는 토큰이 없습니다."
        }
      }
    },
    {
      "id": "real6-v2-27",
      "number": 27,
      "domain": "performance",
      "tags": [
        "Choose two",
        "AWS Elemental MediaConvert",
        "Amazon CloudFront",
        "Video on Demand"
      ],
      "question": {
        "en": "An e-learning company uploads high-resolution lecture videos to Amazon S3. Viewers around the world on phones and slow networks experience buffering because they download the large original files. The company wants playback that adapts to each viewer's bandwidth.\nWhich combination of steps will meet these requirements? (Choose two.)",
        "ko": "이러닝 회사는 고해상도 강의 동영상을 Amazon S3에 올립니다. 전 세계의 휴대폰·느린 네트워크 시청자가 원본 대용량 파일을 받느라 버퍼링을 겪습니다. 회사는 시청자마다 대역폭에 맞춰 조절되는 재생을 원합니다.\n이 요구 사항을 충족하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Transfer Acceleration, and serve the original files from the accelerate endpoint.",
          "ko": "S3 Transfer Acceleration을 켜고, 가속 엔드포인트로 원본 파일을 제공한다."
        },
        {
          "k": "B",
          "en": "Transcode the videos with AWS Elemental MediaConvert into HLS with multiple bitrates.",
          "ko": "AWS Elemental MediaConvert로 여러 비트레이트의 HLS로 동영상을 트랜스코딩한다."
        },
        {
          "k": "C",
          "en": "Move the original files to S3 Intelligent-Tiering.",
          "ko": "원본 파일을 S3 Intelligent-Tiering으로 옮긴다."
        },
        {
          "k": "D",
          "en": "Deliver the HLS output through an Amazon CloudFront distribution.",
          "ko": "HLS 출력물을 Amazon CloudFront 배포로 전달한다."
        },
        {
          "k": "E",
          "en": "Compress the original files into ZIP archives before upload.",
          "ko": "업로드 전에 원본 파일을 ZIP 아카이브로 압축한다."
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": {
        "en": "**MediaConvert** creates **adaptive bitrate** renditions (such as HLS) so the player switches quality to match bandwidth, and **CloudFront** caches the segments near viewers for fast delivery.",
        "ko": "**MediaConvert**는 **적응형 비트레이트** 변환본(HLS 등)을 만들어 플레이어가 대역폭에 맞게 화질을 바꾸게 하고, **CloudFront**는 세그먼트를 시청자 가까이 캐시해 빠르게 전달합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Acceleration does not reduce the size of the original files or adapt quality.",
          "ko": "가속은 원본 파일 크기를 줄이거나 화질을 조절하지 않습니다."
        },
        "C": {
          "en": "Storage class does not affect playback quality or delivery speed.",
          "ko": "스토리지 클래스는 재생 화질이나 전달 속도에 영향을 주지 않습니다."
        },
        "E": {
          "en": "Videos are already compressed, and ZIP files cannot be streamed by players.",
          "ko": "동영상은 이미 압축되어 있고, 플레이어는 ZIP 파일을 스트리밍할 수 없습니다."
        }
      }
    },
    {
      "id": "real6-v2-28",
      "number": 28,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Three-Tier Architecture",
        "Security Groups",
        "Least Privilege"
      ],
      "question": {
        "en": "A three-tier application has an internet-facing ALB, application instances in private subnets on port 8080, and an Aurora PostgreSQL cluster on port 5432. The company wants least-privilege network access that keeps working as instances scale in and out.\nWhich combination of security group rules will meet these requirements? (Choose two.)",
        "ko": "3계층 애플리케이션은 인터넷용 ALB, 8080번 포트의 프라이빗 서브넷 애플리케이션 인스턴스, 5432번 포트의 Aurora PostgreSQL 클러스터로 되어 있습니다. 회사는 인스턴스가 늘고 줄어도 계속 동작하는 최소 권한 네트워크 접근을 원합니다.\n이 요구 사항을 충족하는 보안 그룹 규칙 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "On the application security group, allow port 8080 only from the ALB security group.",
          "ko": "애플리케이션 보안 그룹에서 8080 포트를 ALB 보안 그룹에서만 허용한다."
        },
        {
          "k": "B",
          "en": "On the application security group, allow port 8080 from 0.0.0.0/0.",
          "ko": "애플리케이션 보안 그룹에서 8080 포트를 0.0.0.0/0에서 허용한다."
        },
        {
          "k": "C",
          "en": "On the database security group, allow port 5432 only from the application security group.",
          "ko": "데이터베이스 보안 그룹에서 5432 포트를 애플리케이션 보안 그룹에서만 허용한다."
        },
        {
          "k": "D",
          "en": "On the database security group, allow port 5432 from the VPC CIDR range.",
          "ko": "데이터베이스 보안 그룹에서 5432 포트를 VPC CIDR 범위에서 허용한다."
        },
        {
          "k": "E",
          "en": "On the database security group, allow port 5432 from each instance's private IP.",
          "ko": "데이터베이스 보안 그룹에서 5432 포트를 인스턴스마다 프라이빗 IP에서 허용한다."
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "**Security group references** allow traffic from any member of another security group, so rules stay correct as instances change. ALB → application on 8080 and application → database on 5432 is least privilege.",
        "ko": "**보안 그룹 참조**는 다른 보안 그룹의 모든 구성원에서 오는 트래픽을 허용하므로, 인스턴스가 바뀌어도 규칙이 계속 맞습니다. ALB → 애플리케이션 8080, 애플리케이션 → 데이터베이스 5432가 최소 권한입니다."
      },
      "why_wrong": {
        "B": {
          "en": "Allowing the whole internet is not least privilege, even in private subnets.",
          "ko": "프라이빗 서브넷이라도 인터넷 전체를 허용하는 것은 최소 권한이 아닙니다."
        },
        "D": {
          "en": "The VPC CIDR allows every resource in the VPC to reach the database.",
          "ko": "VPC CIDR은 VPC의 모든 리소스가 데이터베이스에 접근하게 합니다."
        },
        "E": {
          "en": "Private IPs change as instances scale, so the rules would constantly break.",
          "ko": "인스턴스가 확장되면 프라이빗 IP가 바뀌어 규칙이 계속 깨집니다."
        }
      }
    },
    {
      "id": "real6-v2-29",
      "number": 29,
      "domain": "cost",
      "tags": [
        "Amazon EFS",
        "One Zone Storage Class",
        "Development Environments"
      ],
      "question": {
        "en": "A development team uses an Amazon EFS Standard file system for build caches and temporary data. The data can easily be recreated, and the build servers all run in one Availability Zone. The team wants to reduce storage costs.\nWhich solution will meet these requirements?",
        "ko": "개발팀은 빌드 캐시와 임시 데이터용으로 Amazon EFS Standard 파일 시스템을 씁니다. 데이터는 쉽게 다시 만들 수 있고, 빌드 서버는 모두 한 가용 영역에서 실행됩니다. 팀은 스토리지 비용을 줄이려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable EFS replication to another Region.",
          "ko": "다른 리전으로 EFS 복제를 켠다."
        },
        {
          "k": "B",
          "en": "Switch the file system to Provisioned Throughput mode.",
          "ko": "파일 시스템을 프로비저닝된 처리량 모드로 바꾼다."
        },
        {
          "k": "C",
          "en": "Move the data to an S3 bucket and mount it with Mountpoint for Amazon S3.",
          "ko": "데이터를 S3 버킷으로 옮기고 Mountpoint for Amazon S3로 마운트한다."
        },
        {
          "k": "D",
          "en": "Move the data to an EFS file system that uses One Zone storage classes.",
          "ko": "데이터를 One Zone 스토리지 클래스를 쓰는 EFS 파일 시스템으로 옮긴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**EFS One Zone** stores data in a single AZ at a lower price than the Standard (multi-AZ) classes. That is acceptable for easily recreated data used from one AZ.",
        "ko": "**EFS One Zone**은 데이터를 단일 AZ에 Standard(다중 AZ) 클래스보다 낮은 가격으로 저장합니다. 한 AZ에서 쓰는, 쉽게 다시 만들 수 있는 데이터라면 괜찮습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Replication adds a second copy and more cost.",
          "ko": "복제는 두 번째 사본을 만들어 비용을 늘립니다."
        },
        "B": {
          "en": "Provisioned Throughput adds throughput charges and does not lower storage prices.",
          "ko": "프로비저닝된 처리량은 처리량 요금을 더할 뿐 저장 가격을 낮추지 않습니다."
        },
        "C": {
          "en": "Mountpoint does not support all file operations that build tools need, such as in-place edits and file locking.",
          "ko": "Mountpoint는 빌드 도구에 필요한 제자리 수정, 파일 잠금 같은 모든 파일 작업을 지원하지 않습니다."
        }
      }
    },
    {
      "id": "real6-v2-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Cross-Region Automated Backups",
        "Disaster Recovery"
      ],
      "question": {
        "en": "A company's RDS for PostgreSQL database in ap-northeast-2 must be recoverable in ap-northeast-1 if the primary Region fails, to any point in time within the last 7 days. The company does not want to pay for a running replica in the DR Region.\nWhich solution will meet these requirements?",
        "ko": "회사의 ap-northeast-2 RDS for PostgreSQL 데이터베이스는 기본 리전이 장애 나면 ap-northeast-1에서 최근 7일 안의 어느 시점으로든 복구할 수 있어야 합니다. 회사는 DR 리전에서 실행되는 복제본 비용을 내고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a cross-Region read replica in ap-northeast-1.",
          "ko": "ap-northeast-1에 리전 간 읽기 전용 복제본을 만든다."
        },
        {
          "k": "B",
          "en": "Enable cross-Region automated backup replication to ap-northeast-1.",
          "ko": "ap-northeast-1로 리전 간 자동 백업 복제를 켠다."
        },
        {
          "k": "C",
          "en": "Copy a manual DB snapshot to ap-northeast-1 every day with a scheduled job.",
          "ko": "예약 작업으로 매일 수동 DB 스냅샷을 ap-northeast-1로 복사한다."
        },
        {
          "k": "D",
          "en": "Convert the DB instance to a Multi-AZ deployment with a standby.",
          "ko": "DB 인스턴스를 대기 인스턴스가 있는 다중 AZ 배포로 바꾼다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Cross-Region automated backup replication** copies snapshots and transaction logs to another Region, so the database can be restored there to **any point in time** within the retention period, without a running instance.",
        "ko": "**리전 간 자동 백업 복제**는 스냅샷과 트랜잭션 로그를 다른 리전으로 복사하므로, 실행 중인 인스턴스 없이도 그곳에서 보존 기간 안의 **어느 시점으로든** 복원할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A read replica is a running instance that the company would pay for.",
          "ko": "읽기 전용 복제본은 회사가 비용을 내야 하는 실행 중인 인스턴스입니다."
        },
        "C": {
          "en": "Daily snapshots restore only to the snapshot time, not to any point in time.",
          "ko": "일일 스냅샷은 특정 시점이 아니라 스냅샷 시점으로만 복원됩니다."
        },
        "D": {
          "en": "Multi-AZ protects within one Region, not against a Regional failure.",
          "ko": "다중 AZ는 한 리전 안에서만 보호할 뿐 리전 장애는 막지 못합니다."
        }
      }
    },
    {
      "id": "real6-v2-31",
      "number": 31,
      "domain": "performance",
      "tags": [
        "Amazon Transcribe",
        "Speech to Text",
        "Call Center Analytics"
      ],
      "question": {
        "en": "A call center records 50,000 customer calls each day. It must automatically convert the recordings to text, separate the speakers, and redact personal information in the text, without building ML models.\nWhich solution will meet these requirements?",
        "ko": "콜센터는 하루 5만 건의 고객 통화를 녹음합니다. ML 모델을 만들지 않고, 녹음을 자동으로 텍스트로 바꾸고, 화자를 구분하며, 텍스트의 개인 정보를 가려야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Amazon Transcribe with speaker diarization and PII redaction.",
          "ko": "화자 분리와 PII 가림 기능으로 Amazon Transcribe를 쓴다."
        },
        {
          "k": "B",
          "en": "Use Amazon Polly to convert the recordings to text.",
          "ko": "Amazon Polly로 녹음을 텍스트로 바꾼다."
        },
        {
          "k": "C",
          "en": "Use Amazon Comprehend to detect speakers in the audio files.",
          "ko": "Amazon Comprehend로 오디오 파일의 화자를 탐지한다."
        },
        {
          "k": "D",
          "en": "Use Amazon Lex to process each recording as a conversation.",
          "ko": "Amazon Lex로 녹음마다 대화로 처리한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Amazon Transcribe** converts speech to text and supports **speaker diarization** and automatic **PII redaction**. Transcribe Call Analytics adds call-specific insights.",
        "ko": "**Amazon Transcribe**는 음성을 텍스트로 바꾸고 **화자 분리**와 자동 **PII 가림**을 지원합니다. Transcribe Call Analytics는 통화에 특화된 인사이트를 더합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Polly converts text to speech, the opposite direction.",
          "ko": "Polly는 텍스트를 음성으로 바꾸므로 방향이 반대입니다."
        },
        "C": {
          "en": "Comprehend analyzes text; it does not process audio.",
          "ko": "Comprehend는 텍스트를 분석할 뿐 오디오는 처리하지 않습니다."
        },
        "D": {
          "en": "Lex builds conversational bots; it does not transcribe recorded calls in bulk.",
          "ko": "Lex는 대화형 봇을 만드는 것이지 녹음된 통화를 대량으로 전사하지 않습니다."
        }
      }
    },
    {
      "id": "real6-v2-32",
      "number": 32,
      "domain": "secure",
      "tags": [
        "Choose two",
        "AWS CloudFormation",
        "Termination Protection",
        "DeletionPolicy"
      ],
      "question": {
        "en": "A production database and an S3 bucket are managed by a CloudFormation stack. The company wants to prevent the stack from being deleted by accident and to keep the database and bucket even if the stack is deleted or the resources are removed from the template.\nWhich combination of actions will meet these requirements? (Choose two.)",
        "ko": "운영 데이터베이스와 S3 버킷이 CloudFormation 스택으로 관리됩니다. 회사는 스택이 실수로 삭제되지 않게 하고, 스택이 삭제되거나 템플릿에서 리소스가 빠지더라도 데이터베이스와 버킷을 유지하려 합니다.\n이 요구 사항을 충족하는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable drift detection on the stack.",
          "ko": "스택에 드리프트 감지를 켠다."
        },
        {
          "k": "B",
          "en": "Add a stack policy that denies Update:* on all resources.",
          "ko": "모든 리소스에 Update:*를 거부하는 스택 정책을 추가한다."
        },
        {
          "k": "C",
          "en": "Enable termination protection on the stack.",
          "ko": "스택에 종료 방지를 켠다."
        },
        {
          "k": "D",
          "en": "Set DeletionPolicy: Retain on the database and the bucket.",
          "ko": "데이터베이스와 버킷에 DeletionPolicy: Retain을 설정한다."
        },
        {
          "k": "E",
          "en": "Enable rollback on failure for every stack update.",
          "ko": "모든 스택 업데이트에 실패 시 롤백을 켠다."
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": {
        "en": "**Termination protection** blocks stack deletion until it is turned off. **DeletionPolicy: Retain** keeps the resource when the stack is deleted or the resource is removed from the template.",
        "ko": "**종료 방지**는 꺼지기 전까지 스택 삭제를 막습니다. **DeletionPolicy: Retain**은 스택이 삭제되거나 템플릿에서 리소스가 빠져도 리소스를 유지합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Drift detection reports changes made outside CloudFormation; it does not prevent deletion.",
          "ko": "드리프트 감지는 CloudFormation 밖에서의 변경을 보고할 뿐 삭제를 막지 않습니다."
        },
        "B": {
          "en": "A stack policy protects resources during updates, but it does not stop the stack from being deleted.",
          "ko": "스택 정책은 업데이트 중 리소스를 보호할 뿐 스택 삭제는 막지 않습니다."
        },
        "E": {
          "en": "Rollback reverses failed updates; it does not protect against deletion.",
          "ko": "롤백은 실패한 업데이트를 되돌릴 뿐 삭제로부터 보호하지 않습니다."
        }
      }
    },
    {
      "id": "real6-v2-33",
      "number": 33,
      "domain": "secure",
      "tags": [
        "Amazon CloudFront",
        "Geo Restriction",
        "Content Licensing"
      ],
      "question": {
        "en": "A video streaming company signed a license that allows its content to be shown only in South Korea and Japan. The content is delivered through Amazon CloudFront from an S3 origin. Viewers in other countries must receive an error, with the least operational overhead.\nWhich solution will meet these requirements?",
        "ko": "동영상 스트리밍 회사는 콘텐츠를 한국과 일본에서만 보여 줄 수 있는 라이선스 계약을 맺었습니다. 콘텐츠는 S3 원본에서 Amazon CloudFront로 전달됩니다. 다른 국가의 시청자는 운영 오버헤드를 최소화하면서 오류를 받아야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a bucket policy on the origin that allows only Korean and Japanese IP ranges.",
          "ko": "원본 버킷 정책에서 한국과 일본 IP 범위만 허용한다."
        },
        {
          "k": "B",
          "en": "Configure CloudFront geographic restrictions with an allow list of KR and JP.",
          "ko": "KR과 JP 허용 목록으로 CloudFront 지리적 제한을 구성한다."
        },
        {
          "k": "C",
          "en": "Use Route 53 geolocation records that return no answer for other countries.",
          "ko": "다른 국가에는 응답을 주지 않는 Route 53 지리적 위치 레코드를 쓴다."
        },
        {
          "k": "D",
          "en": "Write a Lambda@Edge function that looks up each viewer's IP in a country database.",
          "ko": "시청자 IP를 국가 데이터베이스에서 조회하는 Lambda@Edge 함수를 작성한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "CloudFront **geographic restrictions** use an **allow list** of countries and return HTTP 403 to viewers from anywhere else, with no code to maintain.",
        "ko": "CloudFront **지리적 제한**은 국가 **허용 목록**을 써서 다른 곳의 시청자에게 HTTP 403을 반환하며, 유지할 코드가 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Requests reach S3 from CloudFront, not from viewers, so viewer IPs are not visible to the bucket policy.",
          "ko": "요청은 시청자가 아니라 CloudFront에서 S3로 오므로, 버킷 정책에서는 시청자 IP가 보이지 않습니다."
        },
        "C": {
          "en": "DNS restrictions are easy to bypass with another resolver and do not block requests to CloudFront.",
          "ko": "DNS 제한은 다른 리졸버로 쉽게 우회되고, CloudFront로 가는 요청을 막지 않습니다."
        },
        "D": {
          "en": "It works, but it is custom code and a database to maintain for a built-in feature.",
          "ko": "동작은 하지만 기본 기능을 위해 직접 코드와 데이터베이스를 유지해야 합니다."
        }
      }
    },
    {
      "id": "real6-v2-34",
      "number": 34,
      "domain": "cost",
      "tags": [
        "Amazon EKS",
        "Karpenter",
        "Spot and Consolidation"
      ],
      "question": {
        "en": "An EKS cluster runs stateless, fault-tolerant batch and web workloads on a fixed set of large On-Demand nodes whose average utilization is about 35%. The company wants to cut compute costs and avoid managing node groups for each instance type.\nWhich solution will reduce costs the MOST?",
        "ko": "EKS 클러스터가 상태 비저장·내결함성 배치·웹 워크로드를, 평균 사용률이 약 35%인 큰 온디맨드 노드 고정 집합에서 실행합니다. 회사는 컴퓨팅 비용을 줄이고 인스턴스 유형마다 노드 그룹을 관리하지 않으려 합니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Purchase Compute Savings Plans for the current node fleet.",
          "ko": "현재 노드 집합에 대해 Compute Savings Plans를 구매한다."
        },
        {
          "k": "B",
          "en": "Add the Cluster Autoscaler with one managed node group per instance type.",
          "ko": "인스턴스 유형마다 관리형 노드 그룹을 하나씩 두고 Cluster Autoscaler를 추가한다."
        },
        {
          "k": "C",
          "en": "Increase the pod resource requests so that the scheduler spreads pods evenly.",
          "ko": "스케줄러가 파드를 고르게 퍼뜨리도록 파드 리소스 요청을 늘린다."
        },
        {
          "k": "D",
          "en": "Use Karpenter with Spot capacity and consolidation enabled.",
          "ko": "스팟 용량과 통합 기능을 켠 Karpenter를 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Karpenter** launches right-sized nodes from many instance types without node groups, can use **Spot** for fault-tolerant pods, and **consolidation** removes or replaces underused nodes.",
        "ko": "**Karpenter**는 노드 그룹 없이 여러 인스턴스 유형에서 알맞은 크기의 노드를 띄우고, 내결함성 파드에는 **스팟**을 쓰며, **통합**으로 덜 쓰이는 노드를 제거하거나 교체합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A commitment discounts the price but keeps paying for 65% idle capacity.",
          "ko": "약정은 가격을 할인할 뿐 65%의 유휴 용량 비용은 계속 냅니다."
        },
        "B": {
          "en": "This still requires managing many node groups and does not use Spot or pack pods tightly.",
          "ko": "여전히 노드 그룹을 많이 관리해야 하고, 스팟을 쓰거나 파드를 촘촘히 배치하지 않습니다."
        },
        "C": {
          "en": "Higher requests reserve more capacity per pod, which increases waste.",
          "ko": "요청을 늘리면 파드마다 더 많은 용량이 예약되어 낭비가 커집니다."
        }
      }
    },
    {
      "id": "real6-v2-35",
      "number": 35,
      "domain": "resilient",
      "tags": [
        "AWS Snowball Edge",
        "Edge Computing",
        "Disconnected Environment"
      ],
      "question": {
        "en": "A research vessel spends months at sea without reliable internet. It must run EC2-compatible instances on board to process sensor data, store about 60 TB locally, and later move the data into Amazon S3.\nWhich solution will meet these requirements?",
        "ko": "연구선은 안정적인 인터넷 없이 몇 달간 바다에 있습니다. 선상에서 센서 데이터를 처리할 EC2 호환 인스턴스를 실행하고, 약 60TB를 로컬에 저장한 뒤 나중에 Amazon S3로 옮겨야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Deploy an AWS Outposts rack on the vessel.",
          "ko": "선박에 AWS Outposts 랙을 배포한다."
        },
        {
          "k": "B",
          "en": "Install an AWS Storage Gateway File Gateway appliance on the vessel.",
          "ko": "선박에 AWS Storage Gateway 파일 게이트웨이 어플라이언스를 설치한다."
        },
        {
          "k": "C",
          "en": "Use an AWS Snowball Edge Compute Optimized device.",
          "ko": "AWS Snowball Edge Compute Optimized 디바이스를 쓴다."
        },
        {
          "k": "D",
          "en": "Use AWS DataSync with an agent on a server on the vessel.",
          "ko": "선박 서버의 에이전트로 AWS DataSync를 쓴다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Snowball Edge** runs EC2-compatible instances and provides local storage without network connectivity. The device is shipped back to AWS, and the data is imported into S3.",
        "ko": "**Snowball Edge**는 네트워크 연결 없이 EC2 호환 인스턴스를 실행하고 로컬 스토리지를 제공합니다. 디바이스를 AWS로 보내면 데이터가 S3로 가져와집니다."
      },
      "why_wrong": {
        "A": {
          "en": "Outposts requires a constant connection to its AWS Region.",
          "ko": "Outposts는 AWS 리전과의 지속적인 연결이 필요합니다."
        },
        "B": {
          "en": "File Gateway needs a network connection to upload data to S3 and does not run EC2 instances.",
          "ko": "파일 게이트웨이는 S3에 데이터를 올리려면 네트워크 연결이 필요하고, EC2 인스턴스를 실행하지 않습니다."
        },
        "D": {
          "en": "DataSync transfers over a network, which the vessel does not have.",
          "ko": "DataSync는 네트워크로 전송하는데, 선박에는 네트워크가 없습니다."
        }
      }
    },
    {
      "id": "real6-v2-36",
      "number": 36,
      "domain": "resilient",
      "tags": [
        "Amazon SQS",
        "Extended Client Library",
        "Large Messages"
      ],
      "question": {
        "en": "A workflow must pass payloads of up to 50 MB between producers and consumers through Amazon SQS. The payloads are larger than the SQS message size limit, and the company wants to keep using SQS semantics with minimal code changes.\nWhich solution will meet these requirements?",
        "ko": "워크플로가 Amazon SQS를 통해 생산자와 소비자 사이에 최대 50MB 페이로드를 전달해야 합니다. 페이로드가 SQS 메시지 크기 한도보다 크고, 회사는 최소한의 코드 변경으로 SQS 방식을 계속 쓰려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use the Amazon SQS Extended Client Library to store payloads in S3.",
          "ko": "Amazon SQS Extended Client Library로 페이로드를 S3에 저장한다."
        },
        {
          "k": "B",
          "en": "Compress each payload with gzip before sending it to the queue.",
          "ko": "대기열로 보내기 전에 페이로드마다 gzip으로 압축한다."
        },
        {
          "k": "C",
          "en": "Split each payload into many messages, and reassemble them in the consumer.",
          "ko": "페이로드마다 여러 메시지로 나누고, 소비자에서 다시 조립한다."
        },
        {
          "k": "D",
          "en": "Replace SQS with Amazon Kinesis Data Streams for the large payloads.",
          "ko": "큰 페이로드에 대해 SQS를 Amazon Kinesis Data Streams로 바꾼다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "The **SQS Extended Client Library** stores the payload in **Amazon S3** and sends a reference in the message. Consumers retrieve the object transparently, so large payloads work with minimal code changes.",
        "ko": "**SQS Extended Client Library**는 페이로드를 **Amazon S3**에 저장하고 메시지에 참조를 보냅니다. 소비자는 객체를 투명하게 가져오므로 최소한의 코드 변경으로 큰 페이로드를 다룰 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Compression may not bring 50 MB down below the limit, especially for binary data.",
          "ko": "압축해도 50MB가 한도 아래로 줄지 않을 수 있고, 바이너리 데이터라면 더욱 그렇습니다."
        },
        "C": {
          "en": "Splitting needs custom ordering and reassembly logic, which is a large code change.",
          "ko": "나누려면 직접 순서와 재조립 로직이 필요해 코드 변경이 큽니다."
        },
        "D": {
          "en": "Kinesis records are limited to a few MB and change the messaging model.",
          "ko": "Kinesis 레코드는 몇 MB로 제한되고, 메시징 모델도 바뀝니다."
        }
      }
    },
    {
      "id": "real6-v2-37",
      "number": 37,
      "domain": "secure",
      "tags": [
        "Interface VPC Endpoints",
        "AWS Systems Manager",
        "No Internet Access"
      ],
      "question": {
        "en": "Instances in isolated private subnets with no NAT gateway or internet gateway must be managed with Systems Manager Session Manager. The company must not add any path to the internet.\nWhich solution will meet these requirements?",
        "ko": "NAT 게이트웨이도 인터넷 게이트웨이도 없는 격리된 프라이빗 서브넷의 인스턴스를 Systems Manager Session Manager로 관리해야 합니다. 회사는 인터넷으로 가는 경로를 하나도 추가하면 안 됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a NAT gateway, and restrict its outbound traffic with a network ACL.",
          "ko": "NAT 게이트웨이를 추가하고, 네트워크 ACL로 아웃바운드 트래픽을 제한한다."
        },
        {
          "k": "B",
          "en": "Create a gateway VPC endpoint for Systems Manager.",
          "ko": "Systems Manager용 게이트웨이 VPC 엔드포인트를 만든다."
        },
        {
          "k": "C",
          "en": "Deploy a bastion host in a public subnet, and connect to the instances over SSH.",
          "ko": "퍼블릭 서브넷에 배스천 호스트를 두고, SSH로 인스턴스에 연결한다."
        },
        {
          "k": "D",
          "en": "Create interface endpoints for ssm, ssmmessages, and ec2messages.",
          "ko": "ssm, ssmmessages, ec2messages용 인터페이스 엔드포인트를 만든다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Session Manager reaches instances through **interface VPC endpoints** for **ssm**, **ssmmessages**, and **ec2messages**, with an instance profile that allows Systems Manager. No internet path is needed.",
        "ko": "Session Manager는 Systems Manager를 허용하는 인스턴스 프로파일과 함께 **ssm**, **ssmmessages**, **ec2messages**용 **인터페이스 VPC 엔드포인트**를 통해 인스턴스에 닿습니다. 인터넷 경로는 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A NAT gateway adds a path to the internet, which is not allowed.",
          "ko": "NAT 게이트웨이는 인터넷으로 가는 경로를 추가하므로 허용되지 않습니다."
        },
        "B": {
          "en": "Gateway endpoints exist only for S3 and DynamoDB.",
          "ko": "게이트웨이 엔드포인트는 S3와 DynamoDB에만 있습니다."
        },
        "C": {
          "en": "A bastion in a public subnet needs an internet gateway and SSH access.",
          "ko": "퍼블릭 서브넷의 배스천에는 인터넷 게이트웨이와 SSH 접근이 필요합니다."
        }
      }
    },
    {
      "id": "real6-v2-38",
      "number": 38,
      "domain": "performance",
      "tags": [
        "Amazon Aurora",
        "Custom Endpoints",
        "Workload Isolation"
      ],
      "question": {
        "en": "An Aurora PostgreSQL cluster has five replicas. Heavy analytical queries from the BI team slow down customer-facing reads, because the reader endpoint spreads all reads across every replica. The company wants to isolate the two workloads without adding a new cluster.\nWhich solution will meet these requirements?",
        "ko": "Aurora PostgreSQL 클러스터에 복제본이 5개 있습니다. 리더 엔드포인트가 모든 읽기를 모든 복제본에 분산하기 때문에, BI팀의 무거운 분석 쿼리가 고객용 읽기를 느리게 합니다. 회사는 새 클러스터를 추가하지 않고 두 워크로드를 분리하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create custom endpoints for the BI replicas and for the others.",
          "ko": "BI 복제본용과 나머지용 사용자 지정 엔드포인트를 만든다."
        },
        {
          "k": "B",
          "en": "Increase the instance size of all five Aurora Replicas in the cluster.",
          "ko": "클러스터의 Aurora 복제본 5개 인스턴스 크기를 모두 키운다."
        },
        {
          "k": "C",
          "en": "Point the BI team at the cluster (writer) endpoint.",
          "ko": "BI팀이 클러스터(쓰기) 엔드포인트를 쓰게 한다."
        },
        {
          "k": "D",
          "en": "Put RDS Proxy in front of the reader endpoint to pool connections.",
          "ko": "연결을 풀링하도록 리더 엔드포인트 앞에 RDS Proxy를 둔다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Aurora custom endpoints** group specific replicas. BI queries go to a custom endpoint with dedicated (often larger) replicas, and application reads go to another endpoint, so the workloads no longer interfere.",
        "ko": "**Aurora 사용자 지정 엔드포인트**는 특정 복제본을 묶습니다. BI 쿼리는 전용(대개 더 큰) 복제본이 있는 엔드포인트로, 애플리케이션 읽기는 다른 엔드포인트로 가므로 워크로드가 더 이상 간섭하지 않습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Bigger replicas add cost, but the reader endpoint still mixes both workloads on every replica.",
          "ko": "큰 복제본은 비용을 늘릴 뿐, 리더 엔드포인트는 여전히 모든 복제본에서 두 워크로드를 섞습니다."
        },
        "C": {
          "en": "Heavy BI queries on the writer would slow down writes for the whole application.",
          "ko": "쓰기 인스턴스의 무거운 BI 쿼리는 애플리케이션 전체의 쓰기를 느리게 합니다."
        },
        "D": {
          "en": "RDS Proxy pools connections but still routes reads to every replica.",
          "ko": "RDS Proxy는 연결을 풀링할 뿐 여전히 읽기를 모든 복제본으로 보냅니다."
        }
      }
    },
    {
      "id": "real6-v2-39",
      "number": 39,
      "domain": "cost",
      "tags": [
        "EC2 Dedicated Hosts",
        "BYOL",
        "Per-Socket Licensing"
      ],
      "question": {
        "en": "A company is moving database servers to EC2 and wants to reuse existing software licenses that are licensed per physical socket and core. The license terms require visibility of the physical server and the ability to keep instances on the same physical server over time.\nWhich solution will meet these requirements at the LOWEST cost?",
        "ko": "회사는 데이터베이스 서버를 EC2로 옮기면서 물리 소켓·코어 단위로 라이선스된 기존 소프트웨어 라이선스를 재사용하려 합니다. 라이선스 조건상 물리 서버를 확인할 수 있어야 하고, 시간이 지나도 인스턴스를 같은 물리 서버에 유지할 수 있어야 합니다.\n가장 낮은 비용으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Launch Dedicated Instances, and bring the licenses.",
          "ko": "전용 인스턴스를 시작하고, 라이선스를 가져온다."
        },
        {
          "k": "B",
          "en": "Launch Default tenancy instances, and buy license-included AMIs.",
          "ko": "기본 테넌시 인스턴스를 시작하고, 라이선스 포함 AMI를 구매한다."
        },
        {
          "k": "C",
          "en": "Use EC2 Dedicated Hosts with host affinity, and bring the licenses.",
          "ko": "호스트 선호도를 켠 EC2 전용 호스트를 쓰고, 라이선스를 가져온다."
        },
        {
          "k": "D",
          "en": "Launch instances in a cluster placement group, and bring the licenses.",
          "ko": "클러스터 배치 그룹에서 인스턴스를 시작하고, 라이선스를 가져온다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Dedicated Hosts** expose sockets and physical cores for **BYOL** licensing, and **host affinity** keeps an instance on the same host when it restarts.",
        "ko": "**전용 호스트**는 **BYOL** 라이선스용으로 소켓과 물리 코어를 보여 주고, **호스트 선호도**는 인스턴스가 다시 시작해도 같은 호스트에 머물게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Dedicated Instances run on single-tenant hardware but do not expose sockets or keep instances on the same host.",
          "ko": "전용 인스턴스는 단일 테넌트 하드웨어에서 실행되지만 소켓을 보여 주거나 같은 호스트를 유지하지 않습니다."
        },
        "B": {
          "en": "License-included pricing means paying again for licenses the company already owns.",
          "ko": "라이선스 포함 가격은 이미 가진 라이선스에 다시 돈을 내는 것입니다."
        },
        "D": {
          "en": "Placement groups place instances close together but give no host visibility or dedicated hardware.",
          "ko": "배치 그룹은 인스턴스를 가까이 둘 뿐 호스트 가시성이나 전용 하드웨어를 주지 않습니다."
        }
      }
    },
    {
      "id": "real6-v2-40",
      "number": 40,
      "domain": "secure",
      "tags": [
        "AWS Lambda",
        "Amazon RDS",
        "Security Group Chaining"
      ],
      "question": {
        "en": "A VPC-connected AWS Lambda function must connect to an Amazon RDS for MySQL instance in the same VPC. No other resource should be able to reach the database, and the rule must keep working as Lambda scales and its IP addresses change.\nWhich solution will meet these requirements?",
        "ko": "VPC에 연결된 AWS Lambda 함수가 같은 VPC의 Amazon RDS for MySQL 인스턴스에 연결해야 합니다. 그 밖의 리소스는 데이터베이스에 닿으면 안 되고, Lambda가 확장되어 IP 주소가 바뀌어도 규칙이 계속 동작해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Allow port 3306 on the database security group from the private subnet CIDR ranges.",
          "ko": "데이터베이스 보안 그룹에서 프라이빗 서브넷 CIDR 범위의 3306 포트를 허용한다."
        },
        {
          "k": "B",
          "en": "Allow port 3306 on the database security group from the Lambda function's security group.",
          "ko": "데이터베이스 보안 그룹에서 Lambda 함수 보안 그룹의 3306 포트를 허용한다."
        },
        {
          "k": "C",
          "en": "Make the database publicly accessible, and require IAM database authentication.",
          "ko": "데이터베이스를 퍼블릭으로 공개하고, IAM 데이터베이스 인증을 요구한다."
        },
        {
          "k": "D",
          "en": "Add the Lambda function's ARN as an allowed principal on the DB instance.",
          "ko": "DB 인스턴스에 Lambda 함수 ARN을 허용된 주체로 추가한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Assigning a **security group** to the Lambda function and referencing it in the database security group's inbound rule allows only that function, regardless of which ENI IP addresses it uses.",
        "ko": "Lambda 함수에 **보안 그룹**을 지정하고 데이터베이스 보안 그룹의 인바운드 규칙에서 그것을 참조하면, 어떤 ENI IP 주소를 쓰든 그 함수만 허용됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "The subnet CIDRs allow every resource in those subnets to reach the database.",
          "ko": "서브넷 CIDR은 그 서브넷의 모든 리소스가 데이터베이스에 닿게 합니다."
        },
        "C": {
          "en": "Making the database public widens network exposure, which is the opposite of the goal.",
          "ko": "데이터베이스를 공개하면 네트워크 노출이 커져 목표와 정반대입니다."
        },
        "D": {
          "en": "RDS instances do not have resource-based policies that control network access.",
          "ko": "RDS 인스턴스에는 네트워크 접근을 통제하는 리소스 기반 정책이 없습니다."
        }
      }
    },
    {
      "id": "real6-v2-41",
      "number": 41,
      "domain": "cost",
      "tags": [
        "Amazon DynamoDB",
        "Standard-IA Table Class",
        "Storage-Heavy Tables"
      ],
      "question": {
        "en": "A DynamoDB table holds 40 TB of order history. Most items are rarely read after 90 days, but the application must still be able to read any item with the same API and single-digit millisecond latency. Storage is the largest part of the table's cost.\nWhich solution will reduce costs the MOST?",
        "ko": "DynamoDB 테이블에 40TB의 주문 이력이 있습니다. 대부분 항목은 90일이 지나면 거의 읽히지 않지만, 애플리케이션은 같은 API와 한 자릿수 밀리초 지연으로 어느 항목이든 읽을 수 있어야 합니다. 스토리지가 테이블 비용의 가장 큰 부분입니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Export items older than 90 days to S3 Glacier, and delete them from the table.",
          "ko": "90일이 지난 항목을 S3 Glacier로 내보내고, 테이블에서 삭제한다."
        },
        {
          "k": "B",
          "en": "Switch the table to on-demand capacity mode.",
          "ko": "테이블을 온디맨드 용량 모드로 바꾼다."
        },
        {
          "k": "C",
          "en": "Add a DAX cluster in front of the table.",
          "ko": "테이블 앞에 DAX 클러스터를 추가한다."
        },
        {
          "k": "D",
          "en": "Change the table to the DynamoDB Standard-IA table class.",
          "ko": "테이블을 DynamoDB Standard-IA 테이블 클래스로 바꾼다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "The **Standard-IA table class** has much lower storage prices with slightly higher read/write prices. It suits storage-heavy tables and keeps the same API and performance.",
        "ko": "**Standard-IA 테이블 클래스**는 읽기/쓰기 가격이 조금 높은 대신 스토리지 가격이 훨씬 낮습니다. 스토리지 비중이 큰 테이블에 맞고, 같은 API와 성능을 유지합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Archived items could no longer be read from the table with the same API and latency.",
          "ko": "보관된 항목은 같은 API와 지연으로 테이블에서 더 이상 읽을 수 없습니다."
        },
        "B": {
          "en": "Capacity mode changes throughput pricing, not storage pricing.",
          "ko": "용량 모드는 처리량 가격을 바꿀 뿐 스토리지 가격은 바꾸지 않습니다."
        },
        "C": {
          "en": "DAX adds cost and helps read latency, not storage cost.",
          "ko": "DAX는 비용을 더하고 읽기 지연에 도움이 될 뿐 스토리지 비용과는 무관합니다."
        }
      }
    },
    {
      "id": "real6-v2-42",
      "number": 42,
      "domain": "resilient",
      "tags": [
        "Amazon EBS",
        "io2 Multi-Attach",
        "Clustered Applications"
      ],
      "question": {
        "en": "A clustered Linux application uses a cluster-aware file system and needs several EC2 instances in the same AZ to share one block volume for fast failover between nodes. The volume needs high, consistent IOPS.\nWhich solution will meet these requirements?",
        "ko": "클러스터형 Linux 애플리케이션은 클러스터 인식 파일 시스템을 쓰며, 노드 간 빠른 장애 조치를 위해 같은 AZ의 EC2 인스턴스 여러 대가 블록 볼륨 하나를 공유해야 합니다. 볼륨에는 높고 일정한 IOPS가 필요합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Attach a gp3 volume to all of the instances.",
          "ko": "모든 인스턴스에 gp3 볼륨 하나를 연결한다."
        },
        {
          "k": "B",
          "en": "Mount an Amazon EFS file system on all of the instances.",
          "ko": "모든 인스턴스에 Amazon EFS 파일 시스템을 마운트한다."
        },
        {
          "k": "C",
          "en": "Use an io2 volume with Multi-Attach enabled.",
          "ko": "Multi-Attach를 켠 io2 볼륨을 쓴다."
        },
        {
          "k": "D",
          "en": "Copy snapshots of the volume to each instance every minute.",
          "ko": "매분 볼륨 스냅샷을 인스턴스마다 복사한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**EBS Multi-Attach** lets one **io1/io2** volume be attached to multiple Nitro instances in the same AZ. A cluster-aware file system coordinates writes.",
        "ko": "**EBS Multi-Attach**는 **io1/io2** 볼륨 하나를 같은 AZ의 여러 Nitro 인스턴스에 연결할 수 있게 합니다. 쓰기는 클러스터 인식 파일 시스템이 조율합니다."
      },
      "why_wrong": {
        "A": {
          "en": "gp3 volumes do not support Multi-Attach.",
          "ko": "gp3 볼륨은 Multi-Attach를 지원하지 않습니다."
        },
        "B": {
          "en": "EFS is a shared NFS file system, not a shared block volume for a cluster-aware file system.",
          "ko": "EFS는 공유 NFS 파일 시스템이지, 클러스터 인식 파일 시스템용 공유 블록 볼륨이 아닙니다."
        },
        "D": {
          "en": "Snapshot copies create separate volumes that are not shared and are already out of date.",
          "ko": "스냅샷 복사는 공유되지 않고 이미 오래된 별도 볼륨을 만듭니다."
        }
      }
    },
    {
      "id": "real6-v2-43",
      "number": 43,
      "domain": "performance",
      "tags": [
        "EC2 Auto Scaling",
        "Scheduled Scaling",
        "Known Peaks"
      ],
      "question": {
        "en": "A ticketing site opens sales every weekday at exactly 10:00, and traffic jumps 10 times within one minute. The target tracking policy adds instances only after the spike starts, and users see errors for several minutes.\nWhich solution will improve performance at the start of each sale?",
        "ko": "티켓 판매 사이트는 매주 평일 오전 10시 정각에 판매를 열고, 1분 만에 트래픽이 10배로 뜁니다. 목표 추적 정책은 급증이 시작된 뒤에야 인스턴스를 추가해, 사용자가 몇 분간 오류를 봅니다.\n매 판매 시작 시점의 성능을 개선하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Lower the target tracking value so that the group scales out earlier.",
          "ko": "그룹이 더 일찍 확장되도록 목표 추적 값을 낮춘다."
        },
        {
          "k": "B",
          "en": "Add a scheduled action that raises capacity at 09:45 on weekdays.",
          "ko": "평일 09:45에 용량을 늘리는 예약된 작업을 추가한다."
        },
        {
          "k": "C",
          "en": "Shorten the default instance warmup of the group.",
          "ko": "그룹의 기본 인스턴스 워밍업을 줄인다."
        },
        {
          "k": "D",
          "en": "Add a step scaling policy that adds more instances per alarm.",
          "ko": "경보마다 더 많은 인스턴스를 추가하는 단계 조정 정책을 추가한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "For a known, recurring peak, **scheduled scaling** raises the minimum or desired capacity before 10:00, so instances are ready when traffic arrives. Target tracking still handles the rest of the day.",
        "ko": "알려진 반복 피크에는 **예약된 조정**으로 10시 전에 최소 또는 원하는 용량을 올려 트래픽이 올 때 인스턴스가 준비되게 합니다. 나머지 시간은 여전히 목표 추적이 처리합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A lower target keeps more instances all day, and the group still reacts after the spike starts.",
          "ko": "목표를 낮추면 하루 종일 인스턴스가 더 많고, 그룹은 여전히 급증이 시작된 뒤에 반응합니다."
        },
        "C": {
          "en": "Warmup affects how metrics are counted; instances still launch after the spike begins.",
          "ko": "워밍업은 지표를 세는 방식에 영향을 줄 뿐, 인스턴스는 여전히 급증이 시작된 뒤에 시작됩니다."
        },
        "D": {
          "en": "Step scaling is also reactive, so instances launch only after the alarm fires.",
          "ko": "단계 조정도 사후 대응이라 경보가 울린 뒤에야 인스턴스가 시작됩니다."
        }
      }
    },
    {
      "id": "real6-v2-44",
      "number": 44,
      "domain": "performance",
      "tags": [
        "Amazon FSx for OpenZFS",
        "Low-Latency NFS",
        "Linux Workloads"
      ],
      "question": {
        "en": "A company is migrating Linux workloads that use an on-premises ZFS-based NFS server. The applications need sub-millisecond latency, snapshots, and data compression, and the company wants a fully managed file system with minimal changes.\nWhich solution will meet these requirements?",
        "ko": "회사는 온프레미스 ZFS 기반 NFS 서버를 쓰는 Linux 워크로드를 마이그레이션합니다. 애플리케이션은 1ms 미만 지연, 스냅샷, 데이터 압축이 필요하고, 회사는 최소한의 변경으로 완전 관리형 파일 시스템을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon FSx for OpenZFS",
          "ko": "Amazon FSx for OpenZFS"
        },
        {
          "k": "B",
          "en": "Amazon FSx for Windows File Server",
          "ko": "Amazon FSx for Windows File Server"
        },
        {
          "k": "C",
          "en": "Amazon S3 with Mountpoint for Amazon S3",
          "ko": "Mountpoint for Amazon S3를 쓰는 Amazon S3"
        },
        {
          "k": "D",
          "en": "A self-managed ZFS server on an EC2 instance with EBS volumes",
          "ko": "EBS 볼륨을 쓰는 EC2 인스턴스의 자체 관리형 ZFS 서버"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**FSx for OpenZFS** is a fully managed NFS file system built on ZFS, with sub-millisecond latency, **snapshots**, and **compression**, so ZFS-based workloads move with minimal changes.",
        "ko": "**FSx for OpenZFS**는 ZFS 기반의 완전 관리형 NFS 파일 시스템으로, 1ms 미만 지연, **스냅샷**, **압축**을 제공해 ZFS 기반 워크로드를 최소한의 변경으로 옮길 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "FSx for Windows File Server is SMB-focused for Windows workloads, not a ZFS-based NFS server.",
          "ko": "FSx for Windows File Server는 Windows 워크로드용 SMB 중심이지 ZFS 기반 NFS 서버가 아닙니다."
        },
        "C": {
          "en": "S3 is object storage, and Mountpoint does not provide full NFS semantics or ZFS features.",
          "ko": "S3는 객체 스토리지이고, Mountpoint는 완전한 NFS 의미나 ZFS 기능을 제공하지 않습니다."
        },
        "D": {
          "en": "A self-managed server is not fully managed, which the company wants to avoid.",
          "ko": "자체 관리형 서버는 완전 관리형이 아니라 회사가 피하려는 방식입니다."
        }
      }
    },
    {
      "id": "real6-v2-45",
      "number": 45,
      "domain": "secure",
      "tags": [
        "Systems Manager Parameter Store",
        "SecureString",
        "Configuration Secrets"
      ],
      "question": {
        "en": "An application needs a few encrypted configuration values, such as a webhook signing key, that never need automatic rotation. The company wants the values encrypted with KMS, access controlled by IAM, and the lowest possible cost.\nWhich solution will meet these requirements?",
        "ko": "애플리케이션에 웹훅 서명 키처럼 자동 교체가 전혀 필요 없는 암호화 구성 값 몇 개가 필요합니다. 회사는 KMS로 암호화하고, IAM으로 접근을 통제하며, 가능한 한 가장 낮은 비용을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the values as secrets in AWS Secrets Manager.",
          "ko": "값을 AWS Secrets Manager의 보안 암호로 저장한다."
        },
        {
          "k": "B",
          "en": "Store the values in environment variables of the Lambda function in plain text.",
          "ko": "값을 Lambda 함수 환경 변수에 평문으로 저장한다."
        },
        {
          "k": "C",
          "en": "Store the values as standard SecureString parameters in Parameter Store.",
          "ko": "값을 Parameter Store의 표준 SecureString 파라미터로 저장한다."
        },
        {
          "k": "D",
          "en": "Store the values in an encrypted S3 object, and download it at startup.",
          "ko": "값을 암호화된 S3 객체에 두고, 시작할 때 내려받는다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Parameter Store SecureString** parameters are encrypted with KMS and controlled by IAM. **Standard** parameters have no storage charge, which fits values that do not need rotation.",
        "ko": "**Parameter Store SecureString** 파라미터는 KMS로 암호화되고 IAM으로 통제됩니다. **표준** 파라미터는 저장 요금이 없어 교체가 필요 없는 값에 맞습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Secrets Manager works, but it charges per secret each month for rotation features that are not needed.",
          "ko": "Secrets Manager도 동작하지만, 필요 없는 교체 기능 때문에 보안 암호마다 매월 요금을 받습니다."
        },
        "B": {
          "en": "Plain text values are visible to anyone who can read the function configuration.",
          "ko": "평문 값은 함수 구성을 읽을 수 있는 누구에게나 보입니다."
        },
        "D": {
          "en": "It works, but it adds custom loading code and object management for a simple need.",
          "ko": "동작은 하지만 단순한 요구에 직접 로딩 코드와 객체 관리를 더합니다."
        }
      }
    },
    {
      "id": "real6-v2-46",
      "number": 46,
      "domain": "resilient",
      "tags": [
        "EC2 Placement Groups",
        "Partition Placement Group",
        "Distributed Databases"
      ],
      "question": {
        "en": "A company runs a large Apache Cassandra cluster on EC2. It wants to reduce the chance that a single hardware rack failure takes down several replicas at once, and the application can use rack information to place replicas.\nWhich solution will meet these requirements?",
        "ko": "회사는 EC2에서 대규모 Apache Cassandra 클러스터를 운영합니다. 하드웨어 랙 하나가 장애 나 여러 복제본이 동시에 내려갈 가능성을 줄이려 하며, 애플리케이션은 랙 정보를 써서 복제본을 배치할 수 있습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Launch all nodes in a cluster placement group.",
          "ko": "모든 노드를 클러스터 배치 그룹에서 시작한다."
        },
        {
          "k": "B",
          "en": "Launch all nodes in a spread placement group.",
          "ko": "모든 노드를 분산 배치 그룹에서 시작한다."
        },
        {
          "k": "C",
          "en": "Launch all nodes on one Dedicated Host.",
          "ko": "모든 노드를 전용 호스트 하나에서 시작한다."
        },
        {
          "k": "D",
          "en": "Launch the nodes in a partition placement group.",
          "ko": "노드를 파티션 배치 그룹에서 시작한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **partition placement group** puts each partition on separate racks and exposes the partition number, so Cassandra can place replicas in different partitions. It supports hundreds of instances.",
        "ko": "**파티션 배치 그룹**은 파티션마다 다른 랙에 두고 파티션 번호를 알려 주므로, Cassandra가 복제본을 서로 다른 파티션에 둘 수 있습니다. 수백 개 인스턴스를 지원합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A cluster placement group packs instances close together, which increases shared hardware risk.",
          "ko": "클러스터 배치 그룹은 인스턴스를 가까이 모아 하드웨어 공유 위험을 키웁니다."
        },
        "B": {
          "en": "Spread placement groups are limited to 7 instances per AZ, which is too few for a large cluster.",
          "ko": "분산 배치 그룹은 AZ당 인스턴스 7개로 제한되어 대규모 클러스터에는 너무 적습니다."
        },
        "C": {
          "en": "One host is a single point of failure for every node.",
          "ko": "호스트 하나는 모든 노드의 단일 장애 지점입니다."
        }
      }
    },
    {
      "id": "real6-v2-47",
      "number": 47,
      "domain": "secure",
      "tags": [
        "AWS Lambda",
        "Resource-Based Policy",
        "Amazon S3 Trigger"
      ],
      "question": {
        "en": "A developer configured an S3 event notification that invokes a Lambda function, but the console reports that S3 does not have permission to invoke the function. The function's execution role already allows s3:GetObject.\nWhich change will fix the problem?",
        "ko": "개발자가 Lambda 함수를 호출하는 S3 이벤트 알림을 구성했지만, 콘솔에 S3가 함수를 호출할 권한이 없다고 나옵니다. 함수의 실행 역할은 이미 s3:GetObject를 허용합니다.\n어떤 변경이 문제를 해결합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Allow s3.amazonaws.com in the function's resource-based policy.",
          "ko": "함수의 리소스 기반 정책에서 s3.amazonaws.com을 허용한다."
        },
        {
          "k": "B",
          "en": "Add the lambda:InvokeFunction action to the function's execution role.",
          "ko": "함수 실행 역할에 lambda:InvokeFunction 작업을 추가한다."
        },
        {
          "k": "C",
          "en": "Add a bucket policy that allows the function's role to read objects.",
          "ko": "함수 역할이 객체를 읽을 수 있게 하는 버킷 정책을 추가한다."
        },
        {
          "k": "D",
          "en": "Turn on S3 Event Notifications to EventBridge for the bucket.",
          "ko": "버킷에 대해 EventBridge로의 S3 이벤트 알림을 켠다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "S3 invokes a function directly, so the function's **resource-based policy** must allow the **s3.amazonaws.com** principal to call lambda:InvokeFunction, usually limited by source ARN and account.",
        "ko": "S3는 함수를 직접 호출하므로, 함수의 **리소스 기반 정책**이 **s3.amazonaws.com** 주체에게 lambda:InvokeFunction을 허용해야 하며, 보통 원본 ARN과 계정으로 제한합니다."
      },
      "why_wrong": {
        "B": {
          "en": "The execution role is what the function uses; it does not let S3 invoke the function.",
          "ko": "실행 역할은 함수가 쓰는 것이지, S3가 함수를 호출하게 하지 않습니다."
        },
        "C": {
          "en": "The problem is invoking the function, not reading objects.",
          "ko": "문제는 객체 읽기가 아니라 함수 호출입니다."
        },
        "D": {
          "en": "EventBridge is a different delivery path and needs its own rule and target permissions.",
          "ko": "EventBridge는 다른 전달 경로이고, 별도의 규칙과 대상 권한이 필요합니다."
        }
      }
    },
    {
      "id": "real6-v2-48",
      "number": 48,
      "domain": "cost",
      "tags": [
        "Database Migration",
        "AWS SCT",
        "License Cost"
      ],
      "question": {
        "en": "A company pays high commercial license costs for an on-premises Oracle database used by an internal application. It wants to remove the license cost when moving to AWS, and it is willing to change some database code.\nWhich solution will reduce costs the MOST?",
        "ko": "회사는 사내 애플리케이션이 쓰는 온프레미스 Oracle 데이터베이스의 비싼 상용 라이선스 비용을 냅니다. AWS로 옮기면서 라이선스 비용을 없애려 하며, 일부 데이터베이스 코드는 바꿀 의향이 있습니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Migrate to Amazon RDS for Oracle with the License Included model.",
          "ko": "라이선스 포함 모델로 Amazon RDS for Oracle로 마이그레이션한다."
        },
        {
          "k": "B",
          "en": "Use AWS SCT and AWS DMS to migrate to Aurora PostgreSQL.",
          "ko": "AWS SCT와 AWS DMS로 Aurora PostgreSQL로 마이그레이션한다."
        },
        {
          "k": "C",
          "en": "Rehost Oracle on EC2 Dedicated Hosts with the existing licenses.",
          "ko": "기존 라이선스로 EC2 전용 호스트에 Oracle을 재호스팅한다."
        },
        {
          "k": "D",
          "en": "Migrate to Amazon RDS Custom for Oracle with the existing licenses.",
          "ko": "기존 라이선스로 Amazon RDS Custom for Oracle로 마이그레이션한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "The **AWS Schema Conversion Tool** converts Oracle schemas and code to PostgreSQL, and **DMS** moves the data. **Aurora PostgreSQL** is open source, so Oracle license costs disappear.",
        "ko": "**AWS Schema Conversion Tool**은 Oracle 스키마와 코드를 PostgreSQL로 변환하고, **DMS**가 데이터를 옮깁니다. **Aurora PostgreSQL**은 오픈 소스라 Oracle 라이선스 비용이 사라집니다."
      },
      "why_wrong": {
        "A": {
          "en": "License Included still pays for Oracle licenses through the hourly price.",
          "ko": "라이선스 포함 모델도 시간당 가격으로 Oracle 라이선스 비용을 냅니다."
        },
        "C": {
          "en": "The company keeps paying for Oracle licenses and also manages the database.",
          "ko": "회사가 계속 Oracle 라이선스 비용을 내고 데이터베이스도 직접 관리합니다."
        },
        "D": {
          "en": "RDS Custom keeps the Oracle license cost.",
          "ko": "RDS Custom은 Oracle 라이선스 비용이 그대로입니다."
        }
      }
    },
    {
      "id": "real6-v2-49",
      "number": 49,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "EC2 Auto Scaling",
        "Instance Refresh",
        "Launch Template"
      ],
      "question": {
        "en": "A company must roll out a new AMI to an Auto Scaling group of 20 web instances behind an ALB. Capacity must never drop below 100% during the rollout, and the rollout must stop automatically if new instances fail health checks.\nWhich combination of steps will meet these requirements? (Choose two.)",
        "ko": "회사는 ALB 뒤 웹 인스턴스 20대짜리 Auto Scaling 그룹에 새 AMI를 배포해야 합니다. 배포 중 용량이 100% 아래로 내려가면 안 되고, 새 인스턴스가 상태 확인에 실패하면 배포가 자동으로 멈춰야 합니다.\n이 요구 사항을 충족하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Terminate the old instances manually in batches of five.",
          "ko": "기존 인스턴스를 5대씩 수동으로 종료한다."
        },
        {
          "k": "B",
          "en": "Create a new launch template version with the new AMI.",
          "ko": "새 AMI로 새 시작 템플릿 버전을 만든다."
        },
        {
          "k": "C",
          "en": "Change the health check type of the group from ELB to EC2.",
          "ko": "그룹의 상태 확인 유형을 ELB에서 EC2로 바꾼다."
        },
        {
          "k": "D",
          "en": "Start an instance refresh with a minimum healthy percentage of 100% and auto rollback.",
          "ko": "최소 정상 비율 100%와 자동 롤백으로 인스턴스 새로 고침을 시작한다."
        },
        {
          "k": "E",
          "en": "Suspend the Launch process of the group during the rollout.",
          "ko": "배포 중 그룹의 Launch 프로세스를 일시 중지한다."
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": {
        "en": "A new **launch template version** carries the AMI. An **instance refresh** with **minimum healthy percentage 100%** launches replacements before terminating old instances, and **auto rollback** reverts if the refresh fails.",
        "ko": "새 **시작 템플릿 버전**에 AMI를 담습니다. **최소 정상 비율 100%**의 **인스턴스 새로 고침**은 기존 인스턴스를 종료하기 전에 대체 인스턴스를 띄우고, **자동 롤백**은 새로 고침이 실패하면 되돌립니다."
      },
      "why_wrong": {
        "A": {
          "en": "Manual termination drops capacity and has no automatic stop or rollback.",
          "ko": "수동 종료는 용량을 떨어뜨리고, 자동 중지나 롤백이 없습니다."
        },
        "C": {
          "en": "EC2 checks ignore application health, so broken instances would look healthy.",
          "ko": "EC2 확인은 애플리케이션 상태를 무시해 고장 난 인스턴스도 정상처럼 보입니다."
        },
        "E": {
          "en": "Suspending Launch stops replacement instances from starting at all.",
          "ko": "Launch를 중지하면 대체 인스턴스가 아예 시작되지 않습니다."
        }
      }
    },
    {
      "id": "real6-v2-50",
      "number": 50,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Key Deletion",
        "Waiting Period"
      ],
      "question": {
        "en": "A team wants to delete a customer managed KMS key that it believes is no longer used. If any data is still encrypted with the key, that data would become unrecoverable. The team wants a safe way to confirm that nothing still depends on the key.\nWhich solution will meet these requirements?",
        "ko": "팀은 더는 쓰이지 않는다고 생각하는 고객 관리형 KMS 키를 삭제하려 합니다. 아직 그 키로 암호화된 데이터가 있다면 그 데이터는 복구할 수 없게 됩니다. 팀은 키에 의존하는 것이 없음을 안전하게 확인할 방법을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Schedule deletion with the minimum 7-day waiting period, and cancel if errors appear.",
          "ko": "최소 7일 대기 기간으로 삭제를 예약하고, 오류가 보이면 취소한다."
        },
        {
          "k": "B",
          "en": "Delete the key immediately, and restore it from AWS Backup if needed.",
          "ko": "키를 즉시 삭제하고, 필요하면 AWS Backup에서 복원한다."
        },
        {
          "k": "C",
          "en": "Rotate the key, and delete the old key material.",
          "ko": "키를 교체하고, 이전 키 자료를 삭제한다."
        },
        {
          "k": "D",
          "en": "Disable the key first, and watch CloudTrail for failed requests before deletion.",
          "ko": "먼저 키를 비활성화하고, 삭제 전에 CloudTrail에서 실패한 요청을 지켜본다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Disabling** a key is reversible. Failed requests that use the disabled key appear in **CloudTrail** and can trigger alarms. Deletion is scheduled only after nothing fails, with a waiting period of 7 to 30 days.",
        "ko": "키 **비활성화**는 되돌릴 수 있습니다. 비활성화된 키를 쓰는 실패한 요청은 **CloudTrail**에 남고 경보를 일으킬 수 있습니다. 실패가 없을 때만 7~30일 대기 기간으로 삭제를 예약합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Seven days may be too short to catch monthly or quarterly jobs that use the key.",
          "ko": "7일은 그 키를 쓰는 월간·분기 작업을 잡기에 너무 짧을 수 있습니다."
        },
        "B": {
          "en": "KMS keys cannot be deleted immediately or restored from backups.",
          "ko": "KMS 키는 즉시 삭제할 수 없고 백업에서 복원할 수도 없습니다."
        },
        "C": {
          "en": "KMS keeps old key material after rotation, and rotation does not show who uses the key.",
          "ko": "KMS는 교체 후에도 이전 키 자료를 보관하며, 교체로 누가 키를 쓰는지 알 수 없습니다."
        }
      }
    },
    {
      "id": "real6-v2-51",
      "number": 51,
      "domain": "resilient",
      "tags": [
        "Amazon ECS",
        "Deployment Circuit Breaker",
        "Automatic Rollback"
      ],
      "question": {
        "en": "An ECS service is updated with rolling deployments several times a day. Sometimes a bad image makes new tasks fail health checks repeatedly, and the deployment keeps retrying for hours until someone notices. The company wants failed deployments to be reverted automatically.\nWhich solution will meet these requirements?",
        "ko": "ECS 서비스는 하루에도 여러 번 롤링 배포로 업데이트됩니다. 가끔 잘못된 이미지 때문에 새 작업이 상태 확인에 계속 실패하고, 누군가 알아챌 때까지 배포가 몇 시간이나 재시도합니다. 회사는 실패한 배포가 자동으로 되돌려지기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the health check grace period for the service.",
          "ko": "서비스의 상태 확인 유예 기간을 늘린다."
        },
        {
          "k": "B",
          "en": "Set the minimum healthy percent of the service to 100%.",
          "ko": "서비스의 최소 정상 비율을 100%로 설정한다."
        },
        {
          "k": "C",
          "en": "Enable the deployment circuit breaker with rollback.",
          "ko": "롤백이 있는 배포 회로 차단기를 켠다."
        },
        {
          "k": "D",
          "en": "Add a CloudWatch alarm that emails the team when tasks stop.",
          "ko": "작업이 중지되면 팀에 이메일을 보내는 CloudWatch 경보를 추가한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "The ECS **deployment circuit breaker** detects when new tasks cannot reach a steady state and marks the deployment as failed. With **rollback** enabled, ECS returns the service to the last completed deployment.",
        "ko": "ECS **배포 회로 차단기**는 새 작업이 안정 상태에 이르지 못하면 배포를 실패로 표시합니다. **롤백**을 켜면 ECS가 서비스를 마지막으로 완료된 배포로 되돌립니다."
      },
      "why_wrong": {
        "A": {
          "en": "A longer grace period hides failures for longer and does not roll back.",
          "ko": "유예 기간을 늘리면 실패를 더 오래 숨길 뿐 롤백하지 않습니다."
        },
        "B": {
          "en": "This keeps old tasks running, but the deployment still retries forever without rolling back.",
          "ko": "기존 작업은 유지되지만 배포는 여전히 롤백 없이 계속 재시도합니다."
        },
        "D": {
          "en": "An email still needs someone to act, so it is not automatic.",
          "ko": "이메일은 여전히 누군가 조치해야 해서 자동이 아닙니다."
        }
      }
    },
    {
      "id": "real6-v2-52",
      "number": 52,
      "domain": "performance",
      "tags": [
        "AWS Step Functions",
        "Express Workflows",
        "High-Volume Events"
      ],
      "question": {
        "en": "An IoT ingestion pipeline must orchestrate a short sequence of Lambda functions for each of 100,000 events per second. Each execution finishes in under 2 seconds, and at-least-once execution is acceptable. Standard workflows are too expensive at this volume.\nWhich solution will meet these requirements?",
        "ko": "IoT 수집 파이프라인은 초당 10만 개 이벤트마다 짧은 Lambda 함수 순서를 오케스트레이션해야 합니다. 실행마다 2초 안에 끝나고, 최소 한 번 실행이면 충분합니다. 이 규모에서 Standard 워크플로는 너무 비쌉니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Step Functions Express Workflows.",
          "ko": "Step Functions Express 워크플로를 쓴다."
        },
        {
          "k": "B",
          "en": "Use Step Functions Standard Workflows with a Map state.",
          "ko": "Map 상태가 있는 Step Functions Standard 워크플로를 쓴다."
        },
        {
          "k": "C",
          "en": "Chain the Lambda functions with Amazon SQS queues between them.",
          "ko": "Lambda 함수 사이에 Amazon SQS 대기열을 두어 연결한다."
        },
        {
          "k": "D",
          "en": "Use Amazon MWAA to run a DAG for each event.",
          "ko": "Amazon MWAA로 이벤트마다 DAG를 실행한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Express Workflows** are built for high-volume, short-duration (up to 5 minutes) workloads with **at-least-once** execution, and they are billed by executions and duration instead of state transitions.",
        "ko": "**Express 워크플로**는 **최소 한 번** 실행으로 대량·단시간(최대 5분) 워크로드용으로 만들어졌고, 상태 전환이 아니라 실행 횟수와 시간으로 과금됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Standard Workflows bill per state transition, which is the expensive part at this volume.",
          "ko": "Standard 워크플로는 상태 전환마다 과금되는데, 이 규모에서는 그 부분이 비쌉니다."
        },
        "C": {
          "en": "Queues between functions add latency and custom error handling instead of orchestration.",
          "ko": "함수 사이의 대기열은 오케스트레이션 대신 지연과 직접 오류 처리를 더합니다."
        },
        "D": {
          "en": "MWAA is for scheduled batch workflows, not 100,000 short executions per second.",
          "ko": "MWAA는 예약 배치 워크플로용이지 초당 10만 건의 짧은 실행용이 아닙니다."
        }
      }
    },
    {
      "id": "real6-v2-53",
      "number": 53,
      "domain": "performance",
      "tags": [
        "AWS Step Functions",
        "Distributed Map",
        "Large-Scale Parallel Processing"
      ],
      "question": {
        "en": "A company must process 5 million CSV files in an S3 bucket by applying the same Lambda function to each file. It needs high parallelism, per-item failure tracking, and minimal custom orchestration code.\nWhich solution will meet these requirements?",
        "ko": "회사는 S3 버킷의 CSV 파일 500만 개에 같은 Lambda 함수를 적용해 처리해야 하며, 높은 병렬성, 항목별 실패 추적, 최소한의 직접 오케스트레이션 코드가 필요합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Write a script that lists the bucket and invokes the function for each file.",
          "ko": "버킷을 나열하고 파일마다 함수를 호출하는 스크립트를 작성한다."
        },
        {
          "k": "B",
          "en": "Use a Step Functions Map state in inline mode.",
          "ko": "인라인 모드의 Step Functions Map 상태를 쓴다."
        },
        {
          "k": "C",
          "en": "Configure an S3 event notification for existing objects.",
          "ko": "기존 객체에 대한 S3 이벤트 알림을 구성한다."
        },
        {
          "k": "D",
          "en": "Use a Step Functions Distributed Map state that reads the S3 objects.",
          "ko": "S3 객체를 읽는 Step Functions Distributed Map 상태를 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **Distributed Map** state iterates over millions of S3 objects, runs up to 10,000 parallel child executions, and records failed items, with no custom orchestration code.",
        "ko": "**Distributed Map** 상태는 수백만 개 S3 객체를 순회하며 최대 1만 개의 병렬 하위 실행을 돌리고, 실패한 항목을 기록하며, 직접 오케스트레이션 코드가 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A custom script must handle parallelism, retries, and failure tracking itself.",
          "ko": "직접 만든 스크립트는 병렬성, 재시도, 실패 추적을 스스로 처리해야 합니다."
        },
        "B": {
          "en": "Inline Map is limited to 40 concurrent iterations and to the execution's history size.",
          "ko": "인라인 Map은 동시 반복 40개와 실행 기록 크기로 제한됩니다."
        },
        "C": {
          "en": "Event notifications fire only for new events, not for objects that already exist.",
          "ko": "이벤트 알림은 새 이벤트에만 발생하고 이미 있는 객체에는 발생하지 않습니다."
        }
      }
    },
    {
      "id": "real6-v2-54",
      "number": 54,
      "domain": "secure",
      "tags": [
        "S3 Inventory",
        "Encryption Status",
        "Audit"
      ],
      "question": {
        "en": "An auditor wants a report that lists every object and its encryption status in a bucket with 500 million objects, to prove that all objects are encrypted. The company wants the lowest-cost, least-effort way to produce the report every week.\nWhich solution will meet these requirements?",
        "ko": "감사인은 객체가 5억 개인 버킷에서 모든 객체와 그 암호화 상태를 나열한 보고서를 원하며, 모든 객체가 암호화되어 있음을 증명하려 합니다. 회사는 매주 보고서를 만드는 가장 저렴하고 노력이 적은 방법을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run a script every week that calls HeadObject on every object.",
          "ko": "매주 모든 객체에 HeadObject를 호출하는 스크립트를 실행한다."
        },
        {
          "k": "B",
          "en": "Configure a weekly S3 Inventory report that includes the encryption status field.",
          "ko": "암호화 상태 필드를 포함한 주간 S3 Inventory 보고서를 구성한다."
        },
        {
          "k": "C",
          "en": "Enable CloudTrail data events for the bucket, and query them with Athena.",
          "ko": "버킷에 CloudTrail 데이터 이벤트를 켜고, Athena로 쿼리한다."
        },
        {
          "k": "D",
          "en": "Use Amazon Macie to scan every object in the bucket each week.",
          "ko": "Amazon Macie로 매주 버킷의 모든 객체를 스캔한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**S3 Inventory** delivers a scheduled CSV, ORC, or Parquet list of objects with metadata such as **encryption status**, at a low per-object price and without API calls for each object.",
        "ko": "**S3 Inventory**는 **암호화 상태** 같은 메타데이터가 있는 객체 목록을 CSV, ORC, Parquet로 정기적으로 전달하며, 객체당 가격이 낮고 객체마다 API를 호출하지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "500 million HeadObject requests every week cost much more and take a long time.",
          "ko": "매주 HeadObject 요청 5억 건은 훨씬 비싸고 오래 걸립니다."
        },
        "C": {
          "en": "Data events record only new requests, not the current state of all existing objects.",
          "ko": "데이터 이벤트는 새 요청만 기록할 뿐 기존 모든 객체의 현재 상태는 기록하지 않습니다."
        },
        "D": {
          "en": "Macie finds sensitive data and is expensive for scanning all objects every week.",
          "ko": "Macie는 민감 데이터를 찾는 서비스이고, 매주 모든 객체를 스캔하면 비쌉니다."
        }
      }
    },
    {
      "id": "real6-v2-55",
      "number": 55,
      "domain": "cost",
      "tags": [
        "Amazon S3 Storage Lens",
        "Organization-Wide Visibility",
        "Cost Optimization"
      ],
      "question": {
        "en": "A company has 2,000 S3 buckets across 60 accounts. It wants one dashboard that shows cost-saving opportunities, such as incomplete multipart uploads, buckets without lifecycle rules, and many noncurrent versions, across the whole organization.\nWhich solution will meet these requirements with the LEAST effort?",
        "ko": "회사에는 60개 계정에 걸쳐 S3 버킷 2,000개가 있습니다. 회사는 조직 전체에 걸쳐 불완전 멀티파트 업로드, 수명 주기 규칙 없음, 많은 이전 버전 같은 비용 절감 기회를 보여 주는 대시보드 하나를 원합니다.\n가장 적은 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable an organization-level S3 Storage Lens dashboard with advanced metrics.",
          "ko": "고급 지표를 켠 조직 수준 S3 Storage Lens 대시보드를 켠다."
        },
        {
          "k": "B",
          "en": "Enable S3 Inventory on every bucket, and query the reports with Athena.",
          "ko": "모든 버킷에 S3 Inventory를 켜고, Athena로 보고서를 쿼리한다."
        },
        {
          "k": "C",
          "en": "Build a CloudWatch dashboard from the BucketSizeBytes metric of each bucket.",
          "ko": "버킷마다 BucketSizeBytes 지표로 CloudWatch 대시보드를 만든다."
        },
        {
          "k": "D",
          "en": "Review the S3 line items in Cost Explorer for each account.",
          "ko": "계정마다 Cost Explorer에서 S3 항목을 검토한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**S3 Storage Lens** gives an **organization-wide** view of storage usage and activity, and its metrics and recommendations show issues such as incomplete multipart uploads and noncurrent versions.",
        "ko": "**S3 Storage Lens**는 스토리지 사용과 활동을 **조직 전체**로 보여 주며, 지표와 권장 사항으로 불완전 멀티파트 업로드나 이전 버전 같은 문제를 드러냅니다."
      },
      "why_wrong": {
        "B": {
          "en": "Inventory on 2,000 buckets plus custom queries is a lot of setup to build the same view.",
          "ko": "2,000개 버킷의 Inventory와 직접 쿼리로 같은 화면을 만드는 것은 설정이 많습니다."
        },
        "C": {
          "en": "Bucket size alone does not show multipart uploads, lifecycle rules, or version counts.",
          "ko": "버킷 크기만으로는 멀티파트 업로드, 수명 주기 규칙, 버전 수를 알 수 없습니다."
        },
        "D": {
          "en": "Cost Explorer shows spending, not storage issues inside buckets, and must be checked per account.",
          "ko": "Cost Explorer는 지출만 보여 줄 뿐 버킷 안의 스토리지 문제를 보여 주지 않고, 계정마다 확인해야 합니다."
        }
      }
    },
    {
      "id": "real6-v2-56",
      "number": 56,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Deletion Protection",
        "Amazon DynamoDB",
        "Amazon RDS"
      ],
      "question": {
        "en": "After an engineer accidentally deleted a staging database with a script that targeted the wrong environment, the company wants to prevent accidental deletion of its production DynamoDB tables and RDS databases, even by users who have delete permissions.\nWhich combination of actions will meet these requirements? (Choose two.)",
        "ko": "엔지니어가 잘못된 환경을 대상으로 한 스크립트로 스테이징 데이터베이스를 실수로 삭제한 뒤, 회사는 삭제 권한이 있는 사용자라도 운영 DynamoDB 테이블과 RDS 데이터베이스를 실수로 삭제하지 못하게 하려 합니다.\n이 요구 사항을 충족하는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable point-in-time recovery on the DynamoDB tables.",
          "ko": "DynamoDB 테이블에 특정 시점 복구를 켠다."
        },
        {
          "k": "B",
          "en": "Enable Multi-AZ on the RDS databases.",
          "ko": "RDS 데이터베이스에 다중 AZ를 켠다."
        },
        {
          "k": "C",
          "en": "Enable deletion protection on the DynamoDB tables.",
          "ko": "DynamoDB 테이블에 삭제 방지를 켠다."
        },
        {
          "k": "D",
          "en": "Increase the automated backup retention of the RDS databases to 35 days.",
          "ko": "RDS 데이터베이스의 자동 백업 보존 기간을 35일로 늘린다."
        },
        {
          "k": "E",
          "en": "Enable deletion protection on the RDS databases.",
          "ko": "RDS 데이터베이스에 삭제 방지를 켠다."
        }
      ],
      "answer": [
        "C",
        "E"
      ],
      "explanation": {
        "en": "**Deletion protection** on DynamoDB tables and RDS databases blocks delete requests until the setting is turned off, even for users with delete permissions.",
        "ko": "DynamoDB 테이블과 RDS 데이터베이스의 **삭제 방지**는 설정을 끄기 전까지, 삭제 권한이 있는 사용자의 삭제 요청도 막습니다."
      },
      "why_wrong": {
        "A": {
          "en": "PITR helps recover data but does not prevent the table from being deleted.",
          "ko": "PITR은 데이터 복구에 도움이 될 뿐 테이블 삭제를 막지 않습니다."
        },
        "B": {
          "en": "Multi-AZ protects against infrastructure failure, not against deletion.",
          "ko": "다중 AZ는 인프라 장애를 막을 뿐 삭제는 막지 않습니다."
        },
        "D": {
          "en": "Backups help recovery but do not prevent deletion.",
          "ko": "백업은 복구에 도움이 될 뿐 삭제를 막지 않습니다."
        }
      }
    },
    {
      "id": "real6-v2-57",
      "number": 57,
      "domain": "resilient",
      "tags": [
        "AWS Lambda",
        "Amazon SQS",
        "Maximum Concurrency"
      ],
      "question": {
        "en": "A Lambda function processes messages from an SQS queue and writes them to a database that can handle only about 20 concurrent connections. When the backlog is large, Lambda scales out, the database runs out of connections, and errors increase. Other functions in the account must not be limited.\nWhich solution will meet these requirements?",
        "ko": "Lambda 함수가 SQS 대기열의 메시지를 처리해, 동시 연결을 약 20개만 감당하는 데이터베이스에 씁니다. 백로그가 크면 Lambda가 확장되어 데이터베이스 연결이 바닥나고 오류가 늘어납니다. 계정의 다른 함수는 제한되면 안 됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Lower the account-level concurrency limit to 20.",
          "ko": "계정 수준 동시성 한도를 20으로 낮춘다."
        },
        {
          "k": "B",
          "en": "Set the maximum concurrency of the SQS event source mapping to 20.",
          "ko": "SQS 이벤트 소스 매핑의 최대 동시성을 20으로 설정한다."
        },
        {
          "k": "C",
          "en": "Increase the visibility timeout of the queue.",
          "ko": "대기열의 표시 제한 시간을 늘린다."
        },
        {
          "k": "D",
          "en": "Increase the batch size of the event source mapping to 10,000.",
          "ko": "이벤트 소스 매핑의 배치 크기를 10,000으로 늘린다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Maximum concurrency** on an SQS event source mapping caps how many concurrent invocations that queue can drive, without throttling messages back to the queue or affecting other functions.",
        "ko": "SQS 이벤트 소스 매핑의 **최대 동시성**은 그 대기열이 일으킬 수 있는 동시 호출 수에 상한을 두며, 메시지를 대기열로 되돌리는 제한이나 다른 함수에 대한 영향이 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "The account limit applies to every function in the account.",
          "ko": "계정 한도는 계정의 모든 함수에 적용됩니다."
        },
        "C": {
          "en": "Visibility timeout controls retries, not how many functions run at once.",
          "ko": "표시 제한 시간은 재시도를 정할 뿐 동시에 실행되는 함수 수는 정하지 않습니다."
        },
        "D": {
          "en": "Larger batches do not cap concurrency and still open many connections.",
          "ko": "배치를 키워도 동시성은 제한되지 않고 여전히 연결이 많이 열립니다."
        }
      }
    },
    {
      "id": "real6-v2-58",
      "number": 58,
      "domain": "secure",
      "tags": [
        "Amazon RDS",
        "Managed Master User Password",
        "AWS Secrets Manager"
      ],
      "question": {
        "en": "When a new Amazon RDS database is created, an administrator types the master password and stores it in a shared document. The company wants a password that no one needs to know, that is stored securely, and that is rotated automatically, with the least effort.\nWhich solution will meet these requirements?",
        "ko": "새 Amazon RDS 데이터베이스를 만들 때 관리자가 마스터 암호를 직접 입력하고 공유 문서에 저장합니다. 회사는 아무도 알 필요 없고, 안전하게 저장되며, 자동으로 교체되는 암호를 가장 적은 노력으로 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the password in Parameter Store, and update it with a scheduled script.",
          "ko": "암호를 Parameter Store에 저장하고, 예약 스크립트로 갱신한다."
        },
        {
          "k": "B",
          "en": "Turn on IAM database authentication, and remove the master user.",
          "ko": "IAM 데이터베이스 인증을 켜고, 마스터 사용자를 제거한다."
        },
        {
          "k": "C",
          "en": "Encrypt the shared document with a customer managed KMS key.",
          "ko": "공유 문서를 고객 관리형 KMS 키로 암호화한다."
        },
        {
          "k": "D",
          "en": "Enable RDS integration with Secrets Manager to manage the master user password.",
          "ko": "마스터 사용자 암호를 관리하도록 RDS와 Secrets Manager 통합을 켠다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "With **RDS-managed master user passwords**, RDS generates the password, stores it in **Secrets Manager**, and rotates it automatically, so no one needs to see or record it.",
        "ko": "**RDS 관리형 마스터 사용자 암호**를 쓰면 RDS가 암호를 생성해 **Secrets Manager**에 저장하고 자동으로 교체하므로, 아무도 보거나 기록할 필요가 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A custom script must change the password in the database and the parameter in sync.",
          "ko": "직접 만든 스크립트가 데이터베이스 암호와 파라미터를 함께 바꿔야 합니다."
        },
        "B": {
          "en": "The master user cannot be removed, and it still has a password.",
          "ko": "마스터 사용자는 제거할 수 없고, 여전히 암호가 있습니다."
        },
        "C": {
          "en": "People still know the password, and it is never rotated.",
          "ko": "사람들은 여전히 암호를 알고, 암호는 교체되지 않습니다."
        }
      }
    },
    {
      "id": "real6-v2-59",
      "number": 59,
      "domain": "cost",
      "tags": [
        "EC2 Instance Savings Plans",
        "Commitment Discounts",
        "Stable Workload"
      ],
      "question": {
        "en": "For 2 years, a company has run the same fleet of M6i instances in eu-west-1, and it does not expect the instance family or Region to change in the next 3 years. It wants the largest possible discount with a commitment.\nWhich purchase option will provide the LOWEST cost?",
        "ko": "회사는 2년 동안 eu-west-1에서 같은 M6i 인스턴스 집합을 운영했고, 향후 3년간 인스턴스 패밀리나 리전은 바뀌지 않을 것으로 봅니다. 약정으로 가능한 가장 큰 할인을 원합니다.\n가장 낮은 비용을 제공하는 구매 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A 3-year Compute Savings Plan with no upfront payment",
          "ko": "선결제 없는 3년 Compute Savings Plan"
        },
        {
          "k": "B",
          "en": "A 1-year EC2 Instance Savings Plan with all upfront payment",
          "ko": "전체 선결제 1년 EC2 Instance Savings Plan"
        },
        {
          "k": "C",
          "en": "A 3-year, all upfront EC2 Instance Savings Plan",
          "ko": "전체 선결제 3년 EC2 Instance Savings Plan"
        },
        {
          "k": "D",
          "en": "Spot Instances with a capacity-optimized allocation strategy across instance types",
          "ko": "인스턴스 유형 전반에 용량 최적화 할당 전략을 쓰는 스팟 인스턴스"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **EC2 Instance Savings Plan** gives a larger discount than a Compute Savings Plan in exchange for a fixed family and Region. A **3-year, all upfront** term gives the deepest discount.",
        "ko": "**EC2 Instance Savings Plan**은 패밀리와 리전을 고정하는 대신 Compute Savings Plan보다 할인이 큽니다. **3년 전체 선결제** 조건이 가장 큰 할인을 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Compute Savings Plans are more flexible, but they give a smaller discount and no upfront lowers it further.",
          "ko": "Compute Savings Plans는 더 유연하지만 할인이 작고, 선결제가 없으면 더 낮아집니다."
        },
        "B": {
          "en": "A 1-year term gives a smaller discount than a 3-year term.",
          "ko": "1년 약정은 3년 약정보다 할인이 작습니다."
        },
        "D": {
          "en": "Spot can be interrupted and is not a commitment for a steady fleet that must stay running.",
          "ko": "스팟은 중단될 수 있고, 계속 실행되어야 하는 꾸준한 집합을 위한 약정이 아닙니다."
        }
      }
    },
    {
      "id": "real6-v2-60",
      "number": 60,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "Bucket Policy",
        "aws:SourceIp",
        "aws:SourceVpce"
      ],
      "question": {
        "en": "A bucket must be reachable only by EC2 instances in a VPC (through an S3 gateway endpoint) and from the company office's public IP range 203.0.113.0/24. All other requests must be denied, even with valid credentials.\nWhich bucket policy will meet these requirements?",
        "ko": "버킷은 VPC의 EC2 인스턴스(S3 게이트웨이 엔드포인트 경유)와 회사 사무실의 퍼블릭 IP 범위 203.0.113.0/24에서만 접근할 수 있어야 합니다. 그 밖의 모든 요청은 유효한 자격 증명이 있어도 거부되어야 합니다.\n어떤 버킷 정책이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Deny when aws:SourceVpce is not the endpoint and aws:SourceIp is not the office range.",
          "ko": "aws:SourceVpce가 엔드포인트가 아니고 aws:SourceIp가 사무실 범위가 아니면 거부한다."
        },
        {
          "k": "B",
          "en": "Deny requests when aws:SourceIp is not 203.0.113.0/24, the office range.",
          "ko": "aws:SourceIp가 사무실 범위인 203.0.113.0/24가 아니면 요청을 거부한다."
        },
        {
          "k": "C",
          "en": "Deny requests when aws:SourceVpce is not the ID of the S3 gateway endpoint.",
          "ko": "aws:SourceVpce가 S3 게이트웨이 엔드포인트 ID가 아니면 요청을 거부한다."
        },
        {
          "k": "D",
          "en": "Deny requests when aws:SourceIp is not the VPC CIDR range or the office range.",
          "ko": "aws:SourceIp가 VPC CIDR 범위나 사무실 범위가 아니면 요청을 거부한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Requests through a gateway endpoint carry **aws:SourceVpce** but not a public **aws:SourceIp**. Conditions in one Deny statement are ANDed, so denying only when the request matches neither allows both paths.",
        "ko": "게이트웨이 엔드포인트를 거친 요청에는 **aws:SourceVpce**가 있지만 퍼블릭 **aws:SourceIp**는 없습니다. Deny 문 하나의 조건은 AND로 묶이므로, 둘 다 해당하지 않을 때만 거부하면 두 경로가 모두 허용됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "VPC endpoint requests do not come from the office range, so the instances would be denied.",
          "ko": "VPC 엔드포인트 요청은 사무실 범위에서 오지 않으므로 인스턴스가 거부됩니다."
        },
        "C": {
          "en": "Office requests do not come through the endpoint, so the office would be denied.",
          "ko": "사무실 요청은 엔드포인트를 거치지 않으므로 사무실이 거부됩니다."
        },
        "D": {
          "en": "aws:SourceIp is not populated with private VPC addresses for endpoint requests, so the instances would be denied.",
          "ko": "엔드포인트 요청에는 aws:SourceIp에 프라이빗 VPC 주소가 채워지지 않아 인스턴스가 거부됩니다."
        }
      }
    },
    {
      "id": "real6-v2-61",
      "number": 61,
      "domain": "performance",
      "tags": [
        "Amazon Kendra",
        "Intelligent Search",
        "Enterprise Documents"
      ],
      "question": {
        "en": "Employees struggle to find answers spread across SharePoint, Confluence, PDFs in S3, and an internal wiki. The company wants a managed service that understands natural-language questions and returns precise answers from all of these sources, with minimal custom development.\nWhich solution will meet these requirements?",
        "ko": "직원들은 SharePoint, Confluence, S3의 PDF, 내부 위키에 흩어진 답을 찾기 어려워합니다. 회사는 자연어 질문을 이해하고 이 모든 원본에서 정확한 답을 돌려주는 관리형 서비스를 최소한의 직접 개발로 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Load all documents into Amazon OpenSearch Service, and build keyword search.",
          "ko": "모든 문서를 Amazon OpenSearch Service에 넣고, 키워드 검색을 만든다."
        },
        {
          "k": "B",
          "en": "Use Amazon Kendra with connectors for each source.",
          "ko": "원본마다 커넥터를 쓰는 Amazon Kendra를 쓴다."
        },
        {
          "k": "C",
          "en": "Use Amazon Comprehend to classify each document by topic.",
          "ko": "Amazon Comprehend로 문서마다 주제를 분류한다."
        },
        {
          "k": "D",
          "en": "Catalog the documents with AWS Glue, and query them with Athena.",
          "ko": "AWS Glue로 문서를 카탈로그하고, Athena로 쿼리한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Amazon Kendra** is a managed intelligent search service with built-in **connectors** for SharePoint, Confluence, S3, and more. It answers natural-language questions with relevant passages.",
        "ko": "**Amazon Kendra**는 SharePoint, Confluence, S3 등에 대한 기본 **커넥터**가 있는 관리형 지능형 검색 서비스입니다. 자연어 질문에 관련 구절로 답합니다."
      },
      "why_wrong": {
        "A": {
          "en": "OpenSearch requires building ingestion for each source and tuning relevance yourself.",
          "ko": "OpenSearch는 원본마다 수집을 만들고 관련성을 직접 조정해야 합니다."
        },
        "C": {
          "en": "Comprehend classifies text but does not provide a search experience.",
          "ko": "Comprehend는 텍스트를 분류할 뿐 검색 기능을 제공하지 않습니다."
        },
        "D": {
          "en": "Athena runs SQL on structured data, not natural-language search over documents.",
          "ko": "Athena는 구조화된 데이터에 SQL을 실행할 뿐 문서에 대한 자연어 검색이 아닙니다."
        }
      }
    },
    {
      "id": "real6-v2-62",
      "number": 62,
      "domain": "cost",
      "tags": [
        "Amazon EBS Snapshots",
        "Snapshot Archive",
        "Long-Term Retention"
      ],
      "question": {
        "en": "Regulations require monthly EBS snapshots of database servers to be kept for 7 years. Snapshots older than 1 year are almost never restored, and a restore can take up to 72 hours.\nWhich solution will reduce snapshot storage costs the MOST?",
        "ko": "규정상 데이터베이스 서버의 월간 EBS 스냅샷을 7년간 보관해야 합니다. 1년 넘은 스냅샷은 거의 복원하지 않으며, 복원에 최대 72시간이 걸려도 됩니다.\n스냅샷 스토리지 비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Copy the snapshots to another Region with lower prices.",
          "ko": "가격이 더 낮은 다른 리전으로 스냅샷을 복사한다."
        },
        {
          "k": "B",
          "en": "Create AMIs from the snapshots, and deregister the old ones.",
          "ko": "스냅샷에서 AMI를 만들고, 오래된 것은 등록 취소한다."
        },
        {
          "k": "C",
          "en": "Export the snapshots to S3 Glacier Deep Archive with a custom tool.",
          "ko": "직접 만든 도구로 스냅샷을 S3 Glacier Deep Archive로 내보낸다."
        },
        {
          "k": "D",
          "en": "Move snapshots older than 1 year to the EBS Snapshots Archive tier.",
          "ko": "1년 넘은 스냅샷을 EBS 스냅샷 아카이브 계층으로 옮긴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "The **EBS Snapshots Archive** tier stores full snapshots at a much lower price than the standard tier. Restoring takes up to 72 hours, which the requirement allows.",
        "ko": "**EBS 스냅샷 아카이브** 계층은 표준 계층보다 훨씬 낮은 가격으로 전체 스냅샷을 저장합니다. 복원에 최대 72시간이 걸리며, 요구 사항이 이를 허용합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Copies add a second set of snapshots and transfer charges.",
          "ko": "복사는 두 번째 스냅샷 세트와 전송 요금을 더합니다."
        },
        "B": {
          "en": "AMIs are backed by the same snapshots and do not lower storage prices.",
          "ko": "AMI는 같은 스냅샷을 기반으로 하므로 저장 가격이 낮아지지 않습니다."
        },
        "C": {
          "en": "EBS snapshots cannot be exported to Glacier directly, and a custom tool adds work.",
          "ko": "EBS 스냅샷은 Glacier로 바로 내보낼 수 없고, 직접 도구를 만들면 작업이 늘어납니다."
        }
      }
    },
    {
      "id": "real6-v2-63",
      "number": 63,
      "domain": "resilient",
      "tags": [
        "Amazon Route 53",
        "Health Checks",
        "CloudWatch Alarm"
      ],
      "question": {
        "en": "An internal API runs in private subnets and cannot be reached from the internet. The company wants Route 53 DNS failover to a secondary Region when the API's error rate is too high.\nWhich solution will meet these requirements?",
        "ko": "내부 API는 프라이빗 서브넷에서 실행되어 인터넷에서 접근할 수 없습니다. 회사는 API 오류율이 너무 높으면 보조 리전으로 Route 53 DNS 장애 조치를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a Route 53 health check that monitors a CloudWatch alarm on the API's error rate.",
          "ko": "API 오류율에 대한 CloudWatch 경보를 모니터링하는 Route 53 상태 확인을 만든다."
        },
        {
          "k": "B",
          "en": "Create a Route 53 health check that sends HTTPS requests to the API's private IP address.",
          "ko": "API의 프라이빗 IP 주소로 HTTPS 요청을 보내는 Route 53 상태 확인을 만든다."
        },
        {
          "k": "C",
          "en": "Create a calculated health check with no child health checks.",
          "ko": "하위 상태 확인이 없는 계산된 상태 확인을 만든다."
        },
        {
          "k": "D",
          "en": "Use latency-based routing so that slow endpoints receive less traffic.",
          "ko": "느린 엔드포인트가 트래픽을 덜 받도록 지연 시간 기반 라우팅을 쓴다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Route 53 health checkers run on the internet and cannot reach private endpoints. A health check that **monitors a CloudWatch alarm** reflects the API's error-rate metric instead, and drives DNS failover.",
        "ko": "Route 53 상태 확인기는 인터넷에서 실행되어 프라이빗 엔드포인트에 닿지 못합니다. 대신 **CloudWatch 경보를 모니터링하는** 상태 확인은 API 오류율 지표를 반영해 DNS 장애 조치를 일으킵니다."
      },
      "why_wrong": {
        "B": {
          "en": "Route 53 health checkers cannot reach private IP addresses.",
          "ko": "Route 53 상태 확인기는 프라이빗 IP 주소에 닿을 수 없습니다."
        },
        "C": {
          "en": "A calculated health check needs child checks to evaluate.",
          "ko": "계산된 상태 확인은 평가할 하위 확인이 필요합니다."
        },
        "D": {
          "en": "Latency routing does not react to error rates and is not failover.",
          "ko": "지연 시간 라우팅은 오류율에 반응하지 않고 장애 조치도 아닙니다."
        }
      }
    },
    {
      "id": "real6-v2-64",
      "number": 64,
      "domain": "performance",
      "tags": [
        "Application Load Balancer",
        "gRPC",
        "HTTP/2"
      ],
      "question": {
        "en": "To lower latency, a company is moving internal microservices from REST to gRPC. It needs a load balancer that can route gRPC calls by service and method, run gRPC health checks, and keep using path-based routing for the remaining REST services.\nWhich solution will meet these requirements?",
        "ko": "회사는 지연을 낮추려고 내부 마이크로서비스를 REST에서 gRPC로 바꾸고 있습니다. 서비스와 메서드별로 gRPC 호출을 라우팅하고, gRPC 상태 확인을 하며, 남은 REST 서비스에는 경로 기반 라우팅을 계속 쓸 수 있는 로드 밸런서가 필요합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A Network Load Balancer with TCP listeners and TLS passthrough",
          "ko": "TCP 리스너와 TLS 패스스루를 쓰는 Network Load Balancer"
        },
        {
          "k": "B",
          "en": "A Gateway Load Balancer with GENEVE encapsulation",
          "ko": "GENEVE 캡슐화를 쓰는 Gateway Load Balancer"
        },
        {
          "k": "C",
          "en": "An Application Load Balancer with gRPC target groups",
          "ko": "gRPC 대상 그룹이 있는 Application Load Balancer"
        },
        {
          "k": "D",
          "en": "A Classic Load Balancer with HTTPS listeners and sticky sessions",
          "ko": "HTTPS 리스너와 고정 세션을 쓰는 Classic Load Balancer"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **ALB** supports **gRPC** target groups over HTTP/2. It routes by path (service/method), supports gRPC health checks with status codes, and keeps path-based routing for REST services.",
        "ko": "**ALB**는 HTTP/2 위의 **gRPC** 대상 그룹을 지원합니다. 경로(서비스/메서드)로 라우팅하고, 상태 코드로 gRPC 상태 확인을 하며, REST 서비스에는 경로 기반 라우팅을 계속 씁니다."
      },
      "why_wrong": {
        "A": {
          "en": "An NLB works at layer 4, so it cannot route by gRPC service or method.",
          "ko": "NLB는 4계층에서 동작해 gRPC 서비스나 메서드로 라우팅할 수 없습니다."
        },
        "B": {
          "en": "Gateway Load Balancers are for inline network appliances, not application routing.",
          "ko": "Gateway Load Balancer는 인라인 네트워크 어플라이언스용이지 애플리케이션 라우팅용이 아닙니다."
        },
        "D": {
          "en": "Classic Load Balancers do not support HTTP/2 to targets or gRPC.",
          "ko": "Classic Load Balancer는 대상으로의 HTTP/2나 gRPC를 지원하지 않습니다."
        }
      }
    },
    {
      "id": "real6-v2-65",
      "number": 65,
      "domain": "secure",
      "tags": [
        "Root User",
        "MFA",
        "Account Security"
      ],
      "question": {
        "en": "The finance team created a new AWS account. A security review found that the root user has no MFA and has an active access key used by a nightly script. The company wants to secure the root user while keeping the script working.\nWhich solution will meet these requirements?",
        "ko": "재무팀이 새 AWS 계정을 만들었습니다. 보안 검토 결과 루트 사용자에 MFA가 없고, 야간 스크립트가 쓰는 활성 액세스 키가 있었습니다. 회사는 스크립트를 계속 동작시키면서 루트 사용자를 보호하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Rotate the root access key every 90 days, and store it in Secrets Manager.",
          "ko": "루트 액세스 키를 90일마다 교체하고, Secrets Manager에 저장한다."
        },
        {
          "k": "B",
          "en": "Enable root MFA, delete the root access key, and use an IAM role for the script.",
          "ko": "루트 MFA를 켜고, 루트 액세스 키를 삭제하며, 스크립트에는 IAM 역할을 쓴다."
        },
        {
          "k": "C",
          "en": "Attach an SCP to the account that denies the root user all actions.",
          "ko": "루트 사용자의 모든 작업을 거부하는 SCP를 계정에 연결한다."
        },
        {
          "k": "D",
          "en": "Enable MFA on the root user, and keep the access key for the script.",
          "ko": "루트 사용자에 MFA를 켜고, 스크립트용 액세스 키는 유지한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Best practice is to protect the root user with **MFA**, **delete root access keys**, and run automation with a least-privilege **IAM role** that uses temporary credentials.",
        "ko": "모범 사례는 루트 사용자를 **MFA**로 보호하고, **루트 액세스 키를 삭제**하며, 자동화는 임시 자격 증명을 쓰는 최소 권한 **IAM 역할**로 실행하는 것입니다."
      },
      "why_wrong": {
        "A": {
          "en": "The script still uses the root user, which has unrestricted access.",
          "ko": "스크립트가 여전히 제한 없는 권한의 루트 사용자를 씁니다."
        },
        "C": {
          "en": "The SCP would also break the script, which uses the root user.",
          "ko": "루트 사용자를 쓰는 스크립트까지 SCP 때문에 동작하지 않습니다."
        },
        "D": {
          "en": "MFA does not protect API calls made with the root access key.",
          "ko": "MFA는 루트 액세스 키로 하는 API 호출을 보호하지 않습니다."
        }
      }
    }
  ]
});

// 실전 시험 세트로도 등록 (문항 순서 그대로)
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "real6",
  title: "실전 모의고사 17",
  note: "실전 난이도 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
