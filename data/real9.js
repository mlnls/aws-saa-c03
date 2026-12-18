/* 실전 모의고사 20
 * 실제 SAA-C03 출제 범위·난이도 분포를 따라 새로 만든 실전형 세트 (오답 통계와 무관하게 전 범위를 고르게 출제).
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 * 2026-12 개편: 덤프처럼 상황·제약을 주고 고르게 하며, 오답도 실제로 쓰이는 그럴듯한 해법(조건 하나를 못 맞춤)으로 구성.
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
      "id": "real9-v2-1",
      "number": 1,
      "domain": "secure",
      "tags": [
        "AWS Certificate Manager",
        "Public Certificates",
        "TLS Termination"
      ],
      "question": {
        "en": "A team wants to use a free public certificate from AWS Certificate Manager on an Apache web server that runs directly on an EC2 instance. It cannot find a way to export the certificate to the instance. The site must serve HTTPS with automatic certificate renewal.\nWhich solution will meet these requirements?",
        "ko": "팀은 EC2 인스턴스에서 직접 실행되는 Apache 웹 서버에 AWS Certificate Manager의 무료 공인 인증서를 쓰려 합니다. 인증서를 인스턴스로 내보낼 방법을 찾지 못했습니다. 사이트는 인증서 자동 갱신과 함께 HTTPS를 제공해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Download the ACM certificate and private key from the console, and install them on Apache.",
          "ko": "콘솔에서 ACM 인증서와 개인 키를 내려받아 Apache에 설치한다."
        },
        {
          "k": "B",
          "en": "Import a self-signed certificate into ACM, and attach it to the instance.",
          "ko": "자체 서명 인증서를 ACM으로 가져와 인스턴스에 연결한다."
        },
        {
          "k": "C",
          "en": "Use the ACM certificate on an ALB in front of the instance.",
          "ko": "인스턴스 앞의 ALB에 ACM 인증서를 쓴다."
        },
        {
          "k": "D",
          "en": "Use an ACM Private CA certificate, and copy it to the instance every year.",
          "ko": "ACM Private CA 인증서를 쓰고, 매년 인스턴스로 복사한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Public ACM certificates **cannot be exported**. They are used on integrated services such as **ALB**, CloudFront, and API Gateway, where ACM **renews them automatically**.",
        "ko": "ACM 공인 인증서는 **내보낼 수 없습니다**. **ALB**, CloudFront, API Gateway 같은 통합 서비스에서 쓰며, 그곳에서 ACM이 **자동으로 갱신**합니다."
      },
      "why_wrong": {
        "A": {
          "en": "The private key of a public ACM certificate cannot be downloaded.",
          "ko": "ACM 공인 인증서의 개인 키는 내려받을 수 없습니다."
        },
        "B": {
          "en": "Browsers do not trust self-signed certificates, and ACM does not attach certificates to instances.",
          "ko": "브라우저는 자체 서명 인증서를 신뢰하지 않고, ACM은 인스턴스에 인증서를 연결하지 않습니다."
        },
        "D": {
          "en": "Private CA certificates are not trusted by public browsers and cost extra, and manual copying is not automatic renewal.",
          "ko": "Private CA 인증서는 일반 브라우저가 신뢰하지 않고 비용이 들며, 수동 복사는 자동 갱신이 아닙니다."
        }
      }
    },
    {
      "id": "real9-v2-2",
      "number": 2,
      "domain": "performance",
      "tags": [
        "AWS Inferentia",
        "Inf2 Instances",
        "ML Inference"
      ],
      "question": {
        "en": "A company serves real-time inference for a large transformer model on GPU instances. It wants the best price performance for inference only (no training), and the model is supported by the AWS Neuron SDK.\nWhich instance family should the company use?",
        "ko": "회사는 GPU 인스턴스에서 대형 트랜스포머 모델로 실시간 추론을 제공합니다. 추론에 한해(학습 없음) 달러당 성능이 가장 좋기를 원하고, 모델은 AWS Neuron SDK가 지원합니다.\n회사는 어떤 인스턴스 패밀리를 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Trn1 instances with AWS Trainium",
          "ko": "AWS Trainium을 쓰는 Trn1 인스턴스"
        },
        {
          "k": "B",
          "en": "Inf2 instances with AWS Inferentia2",
          "ko": "AWS Inferentia2를 쓰는 Inf2 인스턴스"
        },
        {
          "k": "C",
          "en": "C7g instances with AWS Graviton3",
          "ko": "AWS Graviton3를 쓰는 C7g 인스턴스"
        },
        {
          "k": "D",
          "en": "P5 instances with NVIDIA H100 GPUs",
          "ko": "NVIDIA H100 GPU를 쓰는 P5 인스턴스"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Inf2** instances use **AWS Inferentia2** chips that are designed for deep learning **inference**, giving better price performance than comparable GPU instances for supported models.",
        "ko": "**Inf2** 인스턴스는 딥러닝 **추론**용으로 설계된 **AWS Inferentia2** 칩을 써서, 지원되는 모델에 대해 비슷한 GPU 인스턴스보다 가격 대비 성능이 좋습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Trainium is optimized for training, not for inference-only workloads.",
          "ko": "Trainium은 학습용으로 최적화되어 있고 추론 전용 워크로드용이 아닙니다."
        },
        "C": {
          "en": "General-purpose CPUs are much slower for large transformer inference.",
          "ko": "범용 CPU는 대형 트랜스포머 추론에 훨씬 느립니다."
        },
        "D": {
          "en": "P5 is a high-end GPU family mainly for training and is the most expensive option.",
          "ko": "P5는 주로 학습용 최상위 GPU 패밀리이고 가장 비싼 선택지입니다."
        }
      }
    },
    {
      "id": "real9-v2-3",
      "number": 3,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Multi-AZ vs Read Replicas",
        "Automatic Failover"
      ],
      "question": {
        "en": "A team added an RDS for PostgreSQL read replica in another AZ and now says the database is highly available. During a test, the primary failed, and the application stayed down until someone promoted the replica manually.\nWhich solution will provide automatic failover?",
        "ko": "팀은 다른 AZ에 RDS for PostgreSQL 읽기 전용 복제본을 추가하고 이제 데이터베이스가 고가용성이라고 말합니다. 테스트 중 기본 인스턴스가 장애 나자, 누군가 복제본을 수동으로 승격할 때까지 애플리케이션이 다운되었습니다.\n자동 장애 조치를 제공하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a second read replica in a third AZ.",
          "ko": "세 번째 AZ에 두 번째 읽기 전용 복제본을 추가한다."
        },
        {
          "k": "B",
          "en": "Write a Lambda function that promotes the replica when an alarm fires.",
          "ko": "경보가 울리면 복제본을 승격하는 Lambda 함수를 작성한다."
        },
        {
          "k": "C",
          "en": "Point the application at the read replica's endpoint.",
          "ko": "애플리케이션이 읽기 전용 복제본 엔드포인트를 가리키게 한다."
        },
        {
          "k": "D",
          "en": "Enable Multi-AZ on the primary DB instance.",
          "ko": "기본 DB 인스턴스에 다중 AZ를 켠다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Read replicas** are for read scaling, and promotion is manual. **Multi-AZ** keeps a synchronous standby and **fails over automatically**, updating the endpoint DNS.",
        "ko": "**읽기 전용 복제본**은 읽기 확장용이고 승격은 수동입니다. **다중 AZ**는 동기식 대기 인스턴스를 두고 **자동으로 장애 조치**하며 엔드포인트 DNS를 갱신합니다."
      },
      "why_wrong": {
        "A": {
          "en": "More replicas still require manual promotion.",
          "ko": "복제본을 늘려도 여전히 수동 승격이 필요합니다."
        },
        "B": {
          "en": "Custom promotion code is fragile, and replicas are asynchronous, so data can be lost.",
          "ko": "직접 만든 승격 코드는 불안정하고, 복제본은 비동기라 데이터를 잃을 수 있습니다."
        },
        "C": {
          "en": "Replicas are read-only, so writes would fail.",
          "ko": "복제본은 읽기 전용이라 쓰기가 실패합니다."
        }
      }
    },
    {
      "id": "real9-v2-4",
      "number": 4,
      "domain": "cost",
      "tags": [
        "AWS Lambda",
        "Provisioned Concurrency",
        "Scheduled Scaling"
      ],
      "question": {
        "en": "To avoid cold starts during business hours (08:00–20:00), a Lambda function keeps 200 provisioned concurrency, but the setting stays on 24/7. Overnight traffic is very low, and occasional cold starts at night are acceptable.\nWhich solution will reduce costs the MOST?",
        "ko": "Lambda 함수는 업무 시간(8:00~20:00) 콜드 스타트를 피하려고 프로비저닝된 동시성 200을 두지만, 이 설정이 24시간 켜져 있습니다. 야간 트래픽은 매우 적고, 밤의 가끔 콜드 스타트는 괜찮습니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Schedule provisioned concurrency down to 0 at night.",
          "ko": "밤에는 프로비저닝된 동시성을 0으로 예약 조정한다."
        },
        {
          "k": "B",
          "en": "Reduce the function's memory so that provisioned concurrency costs less.",
          "ko": "프로비저닝된 동시성 비용이 줄도록 함수 메모리를 줄인다."
        },
        {
          "k": "C",
          "en": "Replace provisioned concurrency with reserved concurrency of 200.",
          "ko": "프로비저닝된 동시성을 예약된 동시성 200으로 바꾼다."
        },
        {
          "k": "D",
          "en": "Purchase a Compute Savings Plan that covers the provisioned concurrency.",
          "ko": "프로비저닝된 동시성을 감당하는 Compute Savings Plan을 구매한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Scheduled scaling** with Application Auto Scaling can raise provisioned concurrency before 08:00 and lower it after 20:00, so the company pays only during business hours.",
        "ko": "Application Auto Scaling의 **예약된 조정**으로 8시 전에 프로비저닝된 동시성을 올리고 20시 후 내리면, 업무 시간에만 비용을 냅니다."
      },
      "why_wrong": {
        "B": {
          "en": "Less memory can slow the function and still pays for 200 environments all night.",
          "ko": "메모리를 줄이면 함수가 느려질 수 있고, 여전히 밤새 환경 200개 비용을 냅니다."
        },
        "C": {
          "en": "Reserved concurrency only caps concurrency and does not prevent cold starts.",
          "ko": "예약된 동시성은 동시성 상한일 뿐 콜드 스타트를 막지 않습니다."
        },
        "D": {
          "en": "A Savings Plan discounts the cost but keeps paying for unused hours at night.",
          "ko": "Savings Plan은 비용을 할인할 뿐 밤에 쓰지 않는 시간의 비용은 계속 냅니다."
        }
      }
    },
    {
      "id": "real9-v2-5",
      "number": 5,
      "domain": "secure",
      "tags": [
        "Amazon DynamoDB",
        "Encryption at Rest",
        "Key Options"
      ],
      "question": {
        "en": "A new compliance rule requires all DynamoDB data to be encrypted at rest. For one sensitive table, the company must also control the key policy and see every use of the key in CloudTrail.\nWhich solution will meet these requirements with the LEAST effort?",
        "ko": "새 규정 준수 규칙에 따르면 모든 DynamoDB 데이터는 저장 시 암호화되어야 합니다. 민감한 테이블 하나에 대해서는 회사가 키 정책도 통제하고 CloudTrail에서 키의 모든 사용을 확인해야 합니다.\n가장 적은 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable encryption at rest on every table, because it is off by default.",
          "ko": "기본으로 꺼져 있으므로 모든 테이블에 저장 시 암호화를 켠다."
        },
        {
          "k": "B",
          "en": "Encrypt the sensitive attributes in the application before writing them.",
          "ko": "쓰기 전에 애플리케이션에서 민감한 속성을 암호화한다."
        },
        {
          "k": "C",
          "en": "Use a customer managed key for the sensitive table only.",
          "ko": "민감한 테이블에만 고객 관리형 키를 쓴다."
        },
        {
          "k": "D",
          "en": "Use the AWS managed key aws/dynamodb for the sensitive table.",
          "ko": "민감한 테이블에 AWS 관리형 키 aws/dynamodb를 쓴다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "DynamoDB **always encrypts data at rest** (by default with an AWS owned key). A **customer managed key** gives the company control of the key policy and full CloudTrail visibility.",
        "ko": "DynamoDB는 **항상 저장 데이터를 암호화**합니다(기본은 AWS 소유 키). **고객 관리형 키**를 쓰면 회사가 키 정책을 통제하고 CloudTrail에서 사용을 모두 볼 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Encryption at rest is always on for DynamoDB and cannot be turned off.",
          "ko": "DynamoDB의 저장 시 암호화는 항상 켜져 있고 끌 수 없습니다."
        },
        "B": {
          "en": "Client-side encryption is more effort and is not needed for this requirement.",
          "ko": "클라이언트 측 암호화는 노력이 더 들고 이 요구 사항에는 필요 없습니다."
        },
        "D": {
          "en": "The policy of an AWS managed key cannot be controlled by the company.",
          "ko": "AWS 관리형 키의 정책은 회사가 통제할 수 없습니다."
        }
      }
    },
    {
      "id": "real9-v2-6",
      "number": 6,
      "domain": "cost",
      "tags": [
        "S3 Glacier Deep Archive",
        "Minimum Storage Duration",
        "Early Deletion"
      ],
      "question": {
        "en": "A lifecycle rule moves temporary export files to S3 Glacier Deep Archive after 1 day, and another rule deletes them after 30 days. The bill shows unexpected early deletion charges.\nWhich change will reduce costs the MOST?",
        "ko": "수명 주기 규칙이 임시 내보내기 파일을 1일 후 S3 Glacier Deep Archive로 옮기고, 다른 규칙이 30일 후 삭제합니다. 청구서에 예상하지 못한 조기 삭제 요금이 나옵니다.\n비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move the files to Glacier Flexible Retrieval instead of Deep Archive.",
          "ko": "Deep Archive 대신 Glacier Flexible Retrieval로 파일을 옮긴다."
        },
        {
          "k": "B",
          "en": "Keep the files in S3 Standard until they expire.",
          "ko": "만료될 때까지 파일을 S3 Standard에 둔다."
        },
        {
          "k": "C",
          "en": "Move the files to S3 Standard-IA after 1 day.",
          "ko": "1일 후 파일을 S3 Standard-IA로 옮긴다."
        },
        {
          "k": "D",
          "en": "Extend the expiration to 179 days to avoid the charge.",
          "ko": "요금을 피하도록 만료를 179일로 늘린다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Deep Archive has a **180-day minimum storage duration**, so files deleted after 30 days are billed for 180 days. For files that live only 30 days, staying in **S3 Standard** is cheapest.",
        "ko": "Deep Archive는 **최소 보관 기간이 180일**이라, 30일 후 삭제된 파일도 180일 치가 과금됩니다. 30일만 사는 파일은 **S3 Standard**에 두는 것이 가장 쌉니다."
      },
      "why_wrong": {
        "A": {
          "en": "Flexible Retrieval has a 90-day minimum, so early deletion charges remain.",
          "ko": "Flexible Retrieval은 최소 90일이라 조기 삭제 요금이 남습니다."
        },
        "C": {
          "en": "Standard-IA has a 30-day minimum and a 128 KB minimum size, plus a transition charge.",
          "ko": "Standard-IA는 최소 30일과 최소 128KB 크기가 있고, 전환 요금도 붙습니다."
        },
        "D": {
          "en": "Keeping files longer than needed adds storage cost and still falls short of 180 days.",
          "ko": "필요 이상으로 오래 두면 스토리지 비용이 늘고, 여전히 180일에 못 미칩니다."
        }
      }
    },
    {
      "id": "real9-v2-7",
      "number": 7,
      "domain": "resilient",
      "tags": [
        "Amazon SQS FIFO",
        "Dead-Letter Queue",
        "Queue Type Matching"
      ],
      "question": {
        "en": "A team tried to configure a standard SQS queue as the dead-letter queue of a FIFO queue that processes payment events, but the configuration was rejected.\nWhich solution will meet these requirements?",
        "ko": "팀이 결제 이벤트를 처리하는 FIFO 대기열의 배달 못한 편지 대기열로 표준 SQS 대기열을 구성하려 했는데, 구성이 거부되었습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a FIFO queue to act as the dead-letter queue.",
          "ko": "배달 못한 편지 대기열 역할을 할 FIFO 대기열을 만든다."
        },
        {
          "k": "B",
          "en": "Change the payment queue from FIFO to standard.",
          "ko": "결제 대기열을 FIFO에서 표준으로 바꾼다."
        },
        {
          "k": "C",
          "en": "Use an SNS topic as the dead-letter queue.",
          "ko": "SNS 주제를 배달 못한 편지 대기열로 쓴다."
        },
        {
          "k": "D",
          "en": "Increase the maxReceiveCount of the redrive policy.",
          "ko": "재드라이브 정책의 maxReceiveCount를 늘린다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "The **dead-letter queue of a FIFO queue must also be a FIFO queue** (and a standard queue's DLQ must be standard), in the same account and Region.",
        "ko": "**FIFO 대기열의 배달 못한 편지 대기열도 FIFO 대기열이어야** 합니다(표준 대기열의 DLQ는 표준). 같은 계정과 리전에 있어야 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Payment events need FIFO ordering and deduplication.",
          "ko": "결제 이벤트에는 FIFO 순서와 중복 제거가 필요합니다."
        },
        "C": {
          "en": "An SQS redrive policy can target only an SQS queue.",
          "ko": "SQS 재드라이브 정책은 SQS 대기열만 대상으로 할 수 있습니다."
        },
        "D": {
          "en": "The receive count does not change which queue types are allowed.",
          "ko": "수신 횟수는 허용되는 대기열 유형을 바꾸지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-8",
      "number": 8,
      "domain": "performance",
      "tags": [
        "Cluster Placement Group",
        "Insufficient Capacity",
        "Launch Strategy"
      ],
      "question": {
        "en": "An HPC team adds instances one at a time over several days to an existing cluster placement group and increasingly receives insufficient capacity errors. The job needs all 32 instances with low-latency networking.\nWhich solution will meet these requirements?",
        "ko": "HPC팀이 기존 클러스터 배치 그룹에 며칠에 걸쳐 인스턴스를 한 대씩 추가하다가 용량 부족 오류를 점점 더 자주 받습니다. 작업에는 지연이 낮은 네트워크로 32대가 모두 필요합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change the placement group strategy to spread.",
          "ko": "배치 그룹 전략을 분산으로 바꾼다."
        },
        {
          "k": "B",
          "en": "Add instances of several different families to the group over time.",
          "ko": "여러 패밀리의 인스턴스를 시간을 두고 그룹에 추가한다."
        },
        {
          "k": "C",
          "en": "Retry the single launches every hour until they succeed.",
          "ko": "성공할 때까지 매시간 한 대씩 시작을 재시도한다."
        },
        {
          "k": "D",
          "en": "Launch all 32 instances in one request.",
          "ko": "32대를 모두 한 번의 요청으로 시작한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A cluster placement group places instances close together. Launching **all instances in a single request** (optionally with an **On-Demand Capacity Reservation**) gives the best chance of getting enough capacity.",
        "ko": "클러스터 배치 그룹은 인스턴스를 가까이 둡니다. **한 번의 요청으로 모든 인스턴스를 시작**하면(필요하면 **온디맨드 용량 예약**과 함께) 충분한 용량을 얻을 가능성이 가장 높습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A spread group places instances on separate hardware, which removes low-latency networking and allows only 7 per AZ.",
          "ko": "분산 그룹은 인스턴스를 다른 하드웨어에 두어 저지연 네트워크가 사라지고, AZ당 7대만 허용합니다."
        },
        "B": {
          "en": "Mixing families over time makes capacity errors more likely.",
          "ko": "패밀리를 섞어 시간을 두고 추가하면 용량 오류가 더 잦아집니다."
        },
        "C": {
          "en": "Retries one at a time may never find space near the existing instances.",
          "ko": "한 대씩 재시도하면 기존 인스턴스 근처에서 자리를 끝내 못 찾을 수 있습니다."
        }
      }
    },
    {
      "id": "real9-v2-9",
      "number": 9,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Incident Response",
        "Compromised Access Keys",
        "AWS CloudTrail"
      ],
      "question": {
        "en": "GitHub secret scanning notifies the company that an IAM user's access key was committed to a public repository 1 hour ago. The security team must stop further misuse right away and find out what the key was used for.\nWhich combination of actions should the team take FIRST? (Choose two.)",
        "ko": "GitHub 비밀 스캔이 1시간 전 IAM 사용자의 액세스 키가 공개 저장소에 커밋되었다고 회사에 알립니다. 보안팀은 추가 오용을 즉시 막고 키가 무엇에 쓰였는지 알아내야 합니다.\n팀이 가장 먼저 해야 할 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Deactivate the exposed access key, and create a new key for the legitimate user.",
          "ko": "노출된 액세스 키를 비활성화하고, 정상 사용자를 위해 새 키를 만든다."
        },
        {
          "k": "B",
          "en": "Delete the IAM user, including its CloudTrail history.",
          "ko": "CloudTrail 기록을 포함해 IAM 사용자를 삭제한다."
        },
        {
          "k": "C",
          "en": "Make the GitHub repository private, and keep using the key.",
          "ko": "GitHub 저장소를 비공개로 바꾸고, 키는 계속 쓴다."
        },
        {
          "k": "D",
          "en": "Rotate the passwords of all other IAM users in the account.",
          "ko": "계정의 다른 모든 IAM 사용자의 암호를 교체한다."
        },
        {
          "k": "E",
          "en": "Search CloudTrail for API calls made with the access key ID.",
          "ko": "그 액세스 키 ID로 한 API 호출을 CloudTrail에서 검색한다."
        }
      ],
      "answer": [
        "A",
        "E"
      ],
      "explanation": {
        "en": "**Deactivating the key** stops further use immediately. **CloudTrail** records the access key ID of each call, so searching it shows what the attacker did and which resources to check.",
        "ko": "**키를 비활성화**하면 추가 사용이 즉시 멈춥니다. **CloudTrail**은 호출마다 액세스 키 ID를 기록하므로, 검색하면 공격자가 무엇을 했고 어떤 리소스를 확인해야 할지 알 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Deleting the user does not delete CloudTrail logs, and it removes context needed for the investigation.",
          "ko": "사용자를 삭제해도 CloudTrail 로그는 지워지지 않고, 조사에 필요한 맥락만 사라집니다."
        },
        "C": {
          "en": "The key is already exposed, so it must not stay active.",
          "ko": "키는 이미 노출되었으므로 활성 상태로 두면 안 됩니다."
        },
        "D": {
          "en": "Other users' passwords were not exposed, so this does not stop the misuse.",
          "ko": "다른 사용자 암호는 노출되지 않았으므로 오용을 막지 못합니다."
        }
      }
    },
    {
      "id": "real9-v2-10",
      "number": 10,
      "domain": "resilient",
      "tags": [
        "DynamoDB Global Tables",
        "Conflict Resolution",
        "Multi-Region Writes"
      ],
      "question": {
        "en": "An application writes to a DynamoDB global table in two Regions. When the same item is updated in both Regions at nearly the same time, the team wants to know which write is kept.\nHow does DynamoDB resolve this conflict?",
        "ko": "애플리케이션이 DynamoDB 글로벌 테이블에 두 리전에서 씁니다. 같은 항목이 두 리전에서 거의 동시에 업데이트되면 어떤 쓰기가 남는지 팀이 알고 싶어 합니다.\nDynamoDB는 이 충돌을 어떻게 해결합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Both writes are rejected, and the application must retry them.",
          "ko": "두 쓰기가 모두 거부되고, 애플리케이션이 재시도해야 한다."
        },
        {
          "k": "B",
          "en": "The last writer wins, based on the timestamp of the write.",
          "ko": "쓰기 타임스탬프를 기준으로 마지막에 쓴 쪽이 이긴다."
        },
        {
          "k": "C",
          "en": "The write from the Region that created the table always wins.",
          "ko": "테이블을 만든 리전의 쓰기가 항상 이긴다."
        },
        {
          "k": "D",
          "en": "DynamoDB merges the attributes from both writes into one item.",
          "ko": "DynamoDB가 두 쓰기의 속성을 항목 하나로 병합한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "For multi-Region eventually consistent global tables, DynamoDB uses **last writer wins** reconciliation, so the most recent write overwrites the other.",
        "ko": "다중 리전 최종 일관성 글로벌 테이블에서 DynamoDB는 **마지막 쓰기 우선** 조정을 써서, 가장 최근 쓰기가 다른 쓰기를 덮어씁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Writes are accepted in each Region and reconciled afterward.",
          "ko": "쓰기는 리전마다 받아들여진 뒤 나중에 조정됩니다."
        },
        "C": {
          "en": "No Region has priority; the timestamp decides.",
          "ko": "어떤 리전도 우선권이 없고, 타임스탬프가 결정합니다."
        },
        "D": {
          "en": "Attributes are not merged; one whole write wins.",
          "ko": "속성은 병합되지 않고, 쓰기 하나 전체가 이깁니다."
        }
      }
    },
    {
      "id": "real9-v2-11",
      "number": 11,
      "domain": "performance",
      "tags": [
        "EC2 Auto Scaling",
        "Instance Warmup",
        "Scaling Accuracy"
      ],
      "question": {
        "en": "New instances in an Auto Scaling group take 3 minutes to warm their caches, and their CPU is very high during that time. The target tracking policy counts this CPU and launches too many extra instances.\nWhich solution will meet these requirements?",
        "ko": "Auto Scaling 그룹의 새 인스턴스는 캐시를 데우는 데 3분이 걸리고, 그동안 CPU가 매우 높게 보입니다. 목표 추적 정책이 이 CPU를 반영해 추가 인스턴스를 너무 많이 띄웁니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the health check grace period to 3 minutes.",
          "ko": "상태 확인 유예 기간을 3분으로 늘린다."
        },
        {
          "k": "B",
          "en": "Lower the target CPU value of the policy.",
          "ko": "정책의 목표 CPU 값을 낮춘다."
        },
        {
          "k": "C",
          "en": "Set a 180-second default instance warmup.",
          "ko": "기본 인스턴스 워밍업을 180초로 설정한다."
        },
        {
          "k": "D",
          "en": "Add a scale-in cooldown of 10 minutes.",
          "ko": "10분의 축소 휴지 기간을 추가한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Default instance warmup** tells Auto Scaling not to include a new instance's metrics in the group's aggregate until warmup ends, which prevents over-scaling from start-up CPU spikes.",
        "ko": "**기본 인스턴스 워밍업**은 워밍업이 끝날 때까지 새 인스턴스의 지표를 그룹 집계에 넣지 않도록 해, 시작 시 CPU 급증으로 인한 과잉 확장을 막습니다."
      },
      "why_wrong": {
        "A": {
          "en": "The grace period affects health checks, not the metrics used for scaling.",
          "ko": "유예 기간은 상태 확인에 영향을 줄 뿐 확장에 쓰는 지표와는 무관합니다."
        },
        "B": {
          "en": "A lower target makes the group scale out even more.",
          "ko": "목표를 낮추면 그룹이 더 많이 확장됩니다."
        },
        "D": {
          "en": "A scale-in cooldown slows removals; it does not stop extra launches.",
          "ko": "축소 휴지 기간은 제거를 늦출 뿐 추가 시작을 막지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-12",
      "number": 12,
      "domain": "secure",
      "tags": [
        "AWS Nitro Enclaves",
        "Isolated Processing",
        "Sensitive Data"
      ],
      "question": {
        "en": "A fintech company processes decrypted card data on EC2. Even administrators with root access to the parent instance must not be able to read the data during processing, and only the approved processing code may receive the decryption key.\nWhich solution will meet these requirements?",
        "ko": "핀테크 회사가 EC2에서 복호화된 카드 데이터를 처리합니다. 상위 인스턴스에 루트 권한이 있는 관리자조차 처리 중 데이터를 읽을 수 없어야 하고, 승인된 처리 코드만 복호화 키를 받을 수 있어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run the processing on a Dedicated Host with restricted SSH access.",
          "ko": "SSH 접근을 제한한 전용 호스트에서 처리를 실행한다."
        },
        {
          "k": "B",
          "en": "Encrypt the instance's EBS volumes with a customer managed KMS key.",
          "ko": "인스턴스의 EBS 볼륨을 고객 관리형 KMS 키로 암호화한다."
        },
        {
          "k": "C",
          "en": "Use Systems Manager Session Manager to log all administrator sessions.",
          "ko": "Session Manager로 관리자 세션을 모두 기록한다."
        },
        {
          "k": "D",
          "en": "Use Nitro Enclaves with attestation-based KMS policies.",
          "ko": "증명 기반 KMS 정책과 함께 Nitro Enclaves를 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Nitro Enclaves** are isolated environments with no persistent storage, interactive access, or external networking. **KMS attestation** conditions release keys only to an enclave with the approved code measurement.",
        "ko": "**Nitro Enclaves**는 영구 스토리지, 대화형 접근, 외부 네트워크가 없는 격리 환경입니다. **KMS 증명** 조건은 승인된 코드 측정값을 가진 엔클레이브에만 키를 내줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Root users on the instance can still read memory and data.",
          "ko": "인스턴스의 루트 사용자는 여전히 메모리와 데이터를 읽을 수 있습니다."
        },
        "B": {
          "en": "Data is decrypted in memory during processing, where root can still read it.",
          "ko": "처리 중 데이터는 메모리에서 복호화되어, 루트가 여전히 읽을 수 있습니다."
        },
        "C": {
          "en": "Logging records actions but does not prevent administrators from reading data.",
          "ko": "로깅은 행위를 기록할 뿐 관리자가 데이터를 읽는 것을 막지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-13",
      "number": 13,
      "domain": "cost",
      "tags": [
        "AWS Fargate",
        "Amazon EC2",
        "Large Steady Clusters"
      ],
      "question": {
        "en": "A company runs 600 containers with very stable usage on Fargate 24/7. The tasks are well packed, and the team already has the skills to manage EC2 capacity. Compute is the largest cost.\nWhich solution will reduce costs the MOST?",
        "ko": "회사는 사용량이 매우 안정적인 컨테이너 600개를 Fargate에서 24시간 실행합니다. 작업은 잘 배치되어 있고, 팀은 이미 EC2 용량을 관리할 역량이 있습니다. 컴퓨팅이 가장 큰 비용입니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move to ECS on EC2 with Savings Plans.",
          "ko": "Savings Plans와 함께 EC2의 ECS로 옮긴다."
        },
        {
          "k": "B",
          "en": "Move all tasks to Fargate Spot capacity.",
          "ko": "모든 작업을 Fargate Spot 용량으로 옮긴다."
        },
        {
          "k": "C",
          "en": "Increase the vCPU and memory of each Fargate task.",
          "ko": "Fargate 작업마다 vCPU와 메모리를 늘린다."
        },
        {
          "k": "D",
          "en": "Move the containers to AWS App Runner.",
          "ko": "컨테이너를 AWS App Runner로 옮긴다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "For large, steady, well-packed workloads, **ECS on EC2** with committed discounts (**Savings Plans or Reserved Instances**) is usually cheaper than Fargate, and the team can manage the capacity.",
        "ko": "크고 꾸준하며 잘 배치된 워크로드에는 약정 할인(**Savings Plans나 예약 인스턴스**)을 쓴 **EC2의 ECS**가 보통 Fargate보다 싸고, 팀이 용량을 관리할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Fargate Spot can interrupt tasks, which steady services may not tolerate.",
          "ko": "Fargate Spot은 작업을 중단할 수 있어 꾸준한 서비스가 견디지 못할 수 있습니다."
        },
        "C": {
          "en": "Larger tasks cost more.",
          "ko": "작업을 키우면 비용이 늘어납니다."
        },
        "D": {
          "en": "App Runner is simpler but is not cheaper for a large, steady fleet.",
          "ko": "App Runner는 더 단순하지만 크고 꾸준한 집합에는 더 싸지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-14",
      "number": 14,
      "domain": "performance",
      "tags": [
        "Amazon FSx for Lustre",
        "Scratch File Systems",
        "Short-Term Processing"
      ],
      "question": {
        "en": "A genomics team runs 2-day analysis jobs that need hundreds of GB/s of throughput on temporary data. The results are written to S3 at the end, and the temporary data does not need to be replicated or kept.\nWhich solution will meet these requirements at the LOWEST cost?",
        "ko": "유전체 분석팀은 임시 데이터에 수백 GB/s 처리량이 필요한 2일짜리 분석 작업을 실행합니다. 결과는 마지막에 S3에 쓰이고, 임시 데이터는 복제하거나 보관할 필요가 없습니다.\n가장 낮은 비용으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "An FSx for Lustre persistent file system with HDD storage",
          "ko": "HDD 스토리지의 FSx for Lustre 영구 파일 시스템"
        },
        {
          "k": "B",
          "en": "An FSx for Lustre scratch file system linked to the S3 bucket",
          "ko": "S3 버킷과 연결된 FSx for Lustre 스크래치 파일 시스템"
        },
        {
          "k": "C",
          "en": "An Amazon EFS file system with Elastic throughput",
          "ko": "Elastic 처리량의 Amazon EFS 파일 시스템"
        },
        {
          "k": "D",
          "en": "An Amazon FSx for Windows File Server file system",
          "ko": "Amazon FSx for Windows File Server 파일 시스템"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**FSx for Lustre scratch** file systems provide very high throughput at the lowest cost for temporary data, with no replication. An **S3 link** lets the job load input and export results.",
        "ko": "**FSx for Lustre 스크래치** 파일 시스템은 복제 없이 임시 데이터에 가장 낮은 비용으로 매우 높은 처리량을 제공합니다. **S3 연결**로 입력을 불러오고 결과를 내보냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Persistent storage replicates data and costs more for temporary jobs, and HDD lowers throughput.",
          "ko": "영구 스토리지는 데이터를 복제해 임시 작업에 더 비싸고, HDD는 처리량이 낮습니다."
        },
        "C": {
          "en": "EFS does not reach hundreds of GB/s for a single job at a low cost.",
          "ko": "EFS는 단일 작업에 수백 GB/s를 저렴하게 내지 못합니다."
        },
        "D": {
          "en": "FSx for Windows is for SMB workloads, not high-throughput HPC.",
          "ko": "FSx for Windows는 SMB 워크로드용이지 고처리량 HPC용이 아닙니다."
        }
      }
    },
    {
      "id": "real9-v2-15",
      "number": 15,
      "domain": "resilient",
      "tags": [
        "Service Quotas",
        "Scaling Failures",
        "Proactive Monitoring"
      ],
      "question": {
        "en": "During a large sale, the account reached its On-Demand vCPU quota, and the Auto Scaling group could not launch instances, even though the scaling policy worked. The company wants to prevent this before the next event.\nWhich combination of actions will meet these requirements?",
        "ko": "대형 세일 행사 중 조정 정책은 동작했는데도 계정이 온디맨드 vCPU 할당량에 도달해 Auto Scaling 그룹이 인스턴스를 띄우지 못했습니다. 회사는 다음 행사 전에 이를 막으려 합니다.\n이 요구 사항을 충족하는 작업 조합은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Raise the Auto Scaling group's maximum capacity to 500.",
          "ko": "Auto Scaling 그룹의 최대 용량을 500으로 올린다."
        },
        {
          "k": "B",
          "en": "Switch the group to Spot Instances to avoid On-Demand limits.",
          "ko": "온디맨드 한도를 피하도록 그룹을 스팟 인스턴스로 바꾼다."
        },
        {
          "k": "C",
          "en": "Move the instances to a larger instance family.",
          "ko": "인스턴스를 더 큰 인스턴스 패밀리로 옮긴다."
        },
        {
          "k": "D",
          "en": "Request a quota increase, and set a CloudWatch alarm on quota usage.",
          "ko": "할당량 증가를 요청하고, 할당량 사용률에 CloudWatch 경보를 설정한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Service Quotas** lets the company request a higher vCPU limit ahead of the event, and **CloudWatch alarms on quota usage** warn before the limit is reached again.",
        "ko": "**Service Quotas**로 행사 전에 더 높은 vCPU 한도를 요청하고, **할당량 사용률에 대한 CloudWatch 경보**로 한도에 다시 닿기 전에 경고를 받습니다."
      },
      "why_wrong": {
        "A": {
          "en": "The group's maximum is not the limit that was hit.",
          "ko": "부딪힌 한도는 그룹의 최대 용량이 아닙니다."
        },
        "B": {
          "en": "Spot has its own vCPU quotas and can be interrupted during the sale.",
          "ko": "스팟에도 자체 vCPU 할당량이 있고, 세일 중 중단될 수 있습니다."
        },
        "C": {
          "en": "Larger instances use more vCPUs, so the same quota is reached sooner.",
          "ko": "큰 인스턴스는 vCPU를 더 써서 같은 할당량에 더 빨리 닿습니다."
        }
      }
    },
    {
      "id": "real9-v2-16",
      "number": 16,
      "domain": "secure",
      "tags": [
        "Confused Deputy",
        "aws:SourceArn",
        "Service Principals"
      ],
      "question": {
        "en": "A Lambda function's resource policy allows s3.amazonaws.com to invoke it. A security review warns that S3 buckets in other AWS accounts could also trigger the function. Only the company's own bucket should be able to invoke it.\nWhich change will meet these requirements?",
        "ko": "Lambda 함수 리소스 정책이 s3.amazonaws.com의 호출을 허용합니다. 보안 검토에서 다른 AWS 계정의 S3 버킷도 함수를 트리거할 수 있다고 경고합니다. 회사 자체 버킷만 함수를 호출할 수 있어야 합니다.\n어떤 변경이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add aws:SourceArn for the bucket ARN and aws:SourceAccount for the account to the policy.",
          "ko": "정책에 버킷 ARN의 aws:SourceArn과 계정의 aws:SourceAccount를 추가한다."
        },
        {
          "k": "B",
          "en": "Remove the resource policy, and grant lambda:InvokeFunction to the execution role.",
          "ko": "리소스 정책을 없애고, 실행 역할에 lambda:InvokeFunction을 준다."
        },
        {
          "k": "C",
          "en": "Put the function in a VPC with no internet access.",
          "ko": "함수를 인터넷 접근이 없는 VPC에 둔다."
        },
        {
          "k": "D",
          "en": "Turn on S3 Block Public Access for the company's bucket.",
          "ko": "회사 버킷에 S3 퍼블릭 액세스 차단을 켠다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Adding **aws:SourceArn** and **aws:SourceAccount** conditions to a service principal grant prevents the **confused deputy** problem, so only the company's bucket can make S3 invoke the function.",
        "ko": "서비스 주체 허용에 **aws:SourceArn**과 **aws:SourceAccount** 조건을 더하면 **혼동된 대리자** 문제를 막아, 회사 버킷만 S3가 함수를 호출하게 할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "S3 does not use the function's execution role to invoke it, so S3 triggers would stop working.",
          "ko": "S3는 함수 실행 역할로 호출하지 않으므로 S3 트리거가 동작하지 않게 됩니다."
        },
        "C": {
          "en": "Invocation from S3 does not depend on the function's network placement.",
          "ko": "S3의 호출은 함수의 네트워크 위치와 무관합니다."
        },
        "D": {
          "en": "Block Public Access protects the bucket, not who can invoke the function.",
          "ko": "퍼블릭 액세스 차단은 버킷을 보호할 뿐 함수를 누가 호출하는지와는 무관합니다."
        }
      }
    },
    {
      "id": "real9-v2-17",
      "number": 17,
      "domain": "cost",
      "tags": [
        "AWS Lambda",
        "Synchronous Chaining",
        "Idle Wait Cost"
      ],
      "question": {
        "en": "A Lambda function synchronously invokes a second Lambda function, waits up to 2 minutes for the result, and then invokes a third function. The first function is billed for the whole time it waits.\nWhich solution will reduce costs while keeping the same flow?",
        "ko": "Lambda 함수가 두 번째 Lambda 함수를 동기 호출해 최대 2분간 결과를 기다린 뒤 세 번째 함수를 호출합니다. 첫 번째 함수는 기다리는 내내 과금됩니다.\n같은 흐름을 유지하면서 비용을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the memory of the first function so that it waits less.",
          "ko": "덜 기다리도록 첫 번째 함수의 메모리를 늘린다."
        },
        {
          "k": "B",
          "en": "Merge all three functions into one larger function.",
          "ko": "세 함수를 하나의 큰 함수로 합친다."
        },
        {
          "k": "C",
          "en": "Orchestrate the three functions with a Step Functions workflow.",
          "ko": "세 함수를 Step Functions 워크플로로 오케스트레이션한다."
        },
        {
          "k": "D",
          "en": "Add provisioned concurrency to the second function.",
          "ko": "두 번째 함수에 프로비저닝된 동시성을 추가한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "With **Step Functions**, the workflow calls each function in turn, and no function is billed while it waits for another. This removes the cost of the idle wait.",
        "ko": "**Step Functions**를 쓰면 워크플로가 함수를 차례로 호출하고, 어떤 함수도 다른 함수를 기다리는 동안 과금되지 않습니다. 유휴 대기 비용이 사라집니다."
      },
      "why_wrong": {
        "A": {
          "en": "The wait time depends on the second function, not on the first function's memory.",
          "ko": "대기 시간은 첫 번째 함수의 메모리가 아니라 두 번째 함수에 달려 있습니다."
        },
        "B": {
          "en": "One larger function still runs for the full duration and is harder to maintain.",
          "ko": "큰 함수 하나도 여전히 전체 시간 동안 실행되고 유지 관리가 더 어렵습니다."
        },
        "D": {
          "en": "Provisioned concurrency adds cost and does not remove the waiting.",
          "ko": "프로비저닝된 동시성은 비용을 더할 뿐 대기를 없애지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-18",
      "number": 18,
      "domain": "performance",
      "tags": [
        "AWS Direct Connect",
        "Link Aggregation Group",
        "Bandwidth"
      ],
      "question": {
        "en": "A company's 10 Gbps dedicated Direct Connect connection is saturated during nightly data replication. The company wants to combine a second 10 Gbps connection at the same location into one logical 20 Gbps connection.\nWhich solution will meet these requirements?",
        "ko": "회사의 10Gbps Direct Connect 전용 연결이 야간 데이터 복제 때 포화됩니다. 회사는 같은 로케이션의 두 번째 10Gbps 연결과 합쳐 논리적 20Gbps 연결 하나로 쓰려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable SiteLink on the Direct Connect gateway.",
          "ko": "Direct Connect 게이트웨이에서 SiteLink를 켠다."
        },
        {
          "k": "B",
          "en": "Bundle both connections into a link aggregation group (LAG).",
          "ko": "두 연결을 링크 집계 그룹(LAG)으로 묶는다."
        },
        {
          "k": "C",
          "en": "Create a Site-to-Site VPN over the Direct Connect connection.",
          "ko": "Direct Connect 연결 위에 Site-to-Site VPN을 만든다."
        },
        {
          "k": "D",
          "en": "Order a hosted connection of 10 Gbps from a partner.",
          "ko": "파트너에게서 10Gbps 호스팅 연결을 주문한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **link aggregation group (LAG)** uses LACP to combine multiple dedicated connections of the same speed at the same location into one logical connection.",
        "ko": "**링크 집계 그룹(LAG)**은 LACP로 같은 로케이션의 같은 속도 전용 연결 여러 개를 논리적 연결 하나로 합칩니다."
      },
      "why_wrong": {
        "A": {
          "en": "SiteLink connects on-premises sites through AWS; it does not add bandwidth to a connection.",
          "ko": "SiteLink는 AWS를 거쳐 온프레미스 사이트를 연결할 뿐 연결 대역폭을 늘리지 않습니다."
        },
        "C": {
          "en": "A VPN adds encryption overhead and does not add bandwidth.",
          "ko": "VPN은 암호화 오버헤드를 더할 뿐 대역폭을 늘리지 않습니다."
        },
        "D": {
          "en": "A separate hosted connection is not combined into one logical connection.",
          "ko": "별도 호스팅 연결은 논리적 연결 하나로 합쳐지지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-19",
      "number": 19,
      "domain": "resilient",
      "tags": [
        "Route 53 ARC",
        "Zonal Shift",
        "AZ Impairment"
      ],
      "question": {
        "en": "An application behind an ALB spans three AZs. During a partial AZ impairment (a gray failure), health checks still passed, but requests to targets in one AZ had high error rates. Operators want to move traffic away from that AZ quickly and temporarily.\nWhich solution will meet these requirements?",
        "ko": "ALB 뒤 애플리케이션이 세 AZ에 걸쳐 있습니다. 부분적인 AZ 장애(회색 장애) 중 상태 확인은 통과했지만, 한 AZ의 대상으로 가는 요청은 오류율이 높았습니다. 운영자는 그 AZ에서 트래픽을 빠르고 일시적으로 빼내려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Deregister every target in the impaired AZ by hand.",
          "ko": "장애 AZ의 모든 대상을 손으로 등록 해제한다."
        },
        {
          "k": "B",
          "en": "Turn off cross-zone load balancing on the ALB.",
          "ko": "ALB에서 교차 영역 로드 밸런싱을 끈다."
        },
        {
          "k": "C",
          "en": "Change the Route 53 record to point to a different Region.",
          "ko": "Route 53 레코드가 다른 리전을 가리키도록 바꾼다."
        },
        {
          "k": "D",
          "en": "Start a Route 53 ARC zonal shift for the ALB away from that AZ.",
          "ko": "그 AZ에서 벗어나도록 ALB에 대한 Route 53 ARC 영역 이동을 시작한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **zonal shift** in Route 53 Application Recovery Controller moves load balancer traffic away from one AZ for a set time, even when health checks pass, and it can be undone at any time.",
        "ko": "Route 53 Application Recovery Controller의 **영역 이동**은 상태 확인이 통과해도 정해진 시간 동안 로드 밸런서 트래픽을 한 AZ에서 빼내며, 언제든 되돌릴 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Manual deregistration is slow, error-prone, and must be reversed by hand.",
          "ko": "수동 등록 해제는 느리고 실수가 잦으며, 손으로 되돌려야 합니다."
        },
        "B": {
          "en": "This does not stop traffic from reaching targets in the impaired AZ.",
          "ko": "장애 AZ의 대상으로 트래픽이 가는 것을 막지 않습니다."
        },
        "C": {
          "en": "A Regional failover is too large a move for a single impaired AZ.",
          "ko": "리전 장애 조치는 AZ 하나의 장애에 비해 너무 큰 조치입니다."
        }
      }
    },
    {
      "id": "real9-v2-20",
      "number": 20,
      "domain": "secure",
      "tags": [
        "AWS WAF",
        "Bot Control",
        "Scraping"
      ],
      "question": {
        "en": "An e-commerce site is being scraped by automated bots that copy prices, but legitimate search engine crawlers must still be allowed. The company wants a managed solution without writing detection logic.\nWhich solution will meet these requirements?",
        "ko": "전자상거래 사이트가 가격을 복사하는 자동화 봇에게 스크래핑당하고 있지만, 정상 검색 엔진 크롤러는 계속 허용해야 합니다. 회사는 탐지 로직을 작성하지 않는 관리형 솔루션을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a rate-based rule that blocks any IP above 100 requests per 5 minutes.",
          "ko": "5분에 100건을 넘는 IP를 차단하는 속도 기반 규칙을 추가한다."
        },
        {
          "k": "B",
          "en": "Block all requests whose User-Agent header contains the word bot.",
          "ko": "User-Agent 헤더에 bot이 들어간 모든 요청을 차단한다."
        },
        {
          "k": "C",
          "en": "Add the AWS WAF Bot Control managed rule group to the web ACL.",
          "ko": "웹 ACL에 AWS WAF Bot Control 관리형 규칙 그룹을 추가한다."
        },
        {
          "k": "D",
          "en": "Enable AWS Shield Advanced for the distribution.",
          "ko": "배포에 AWS Shield Advanced를 켠다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS WAF Bot Control** identifies common and targeted bots, lets **verified bots** such as search engines through, and blocks or challenges scrapers without custom logic.",
        "ko": "**AWS WAF Bot Control**은 일반·표적 봇을 식별하고, 검색 엔진 같은 **검증된 봇**은 통과시키며, 직접 로직 없이 스크래퍼를 차단하거나 챌린지합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Scrapers can spread requests over many IPs, and crawlers may be rate-limited.",
          "ko": "스크래퍼는 여러 IP로 요청을 나눌 수 있고, 크롤러가 제한될 수 있습니다."
        },
        "B": {
          "en": "Scrapers can fake the User-Agent, and this would also block search engines.",
          "ko": "스크래퍼는 User-Agent를 위조할 수 있고, 검색 엔진까지 막힙니다."
        },
        "D": {
          "en": "Shield Advanced focuses on DDoS attacks, not price scraping.",
          "ko": "Shield Advanced는 DDoS 공격에 초점을 둘 뿐 가격 스크래핑과는 다릅니다."
        }
      }
    },
    {
      "id": "real9-v2-21",
      "number": 21,
      "domain": "secure",
      "tags": [
        "Choose two",
        "AWS Secrets Manager",
        "Cross-Account Secrets",
        "Resource Policy"
      ],
      "question": {
        "en": "An application in account B must read a database secret stored in Secrets Manager in account A. The secret is encrypted with a customer managed KMS key in account A.\nWhich combination of steps will meet these requirements? (Choose two.)",
        "ko": "계정 B의 애플리케이션이 계정 A의 Secrets Manager에 저장된 데이터베이스 보안 암호를 읽어야 합니다. 보안 암호는 계정 A의 고객 관리형 KMS 키로 암호화되어 있습니다.\n이 요구 사항을 충족하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Replicate the secret to account B with Secrets Manager replication.",
          "ko": "Secrets Manager 복제로 보안 암호를 계정 B에 복제한다."
        },
        {
          "k": "B",
          "en": "Attach a resource policy to the secret that allows the role in account B.",
          "ko": "계정 B의 역할을 허용하는 리소스 정책을 보안 암호에 연결한다."
        },
        {
          "k": "C",
          "en": "Change the secret's encryption to the AWS managed key aws/secretsmanager.",
          "ko": "보안 암호 암호화를 AWS 관리형 키 aws/secretsmanager로 바꾼다."
        },
        {
          "k": "D",
          "en": "Allow the role in account B to use kms:Decrypt in the key policy.",
          "ko": "키 정책에서 계정 B의 역할이 kms:Decrypt를 쓰도록 허용한다."
        },
        {
          "k": "E",
          "en": "Store a copy of the password in a Parameter Store parameter in account B.",
          "ko": "계정 B의 Parameter Store 파라미터에 암호 사본을 저장한다."
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": {
        "en": "Cross-account access needs a **resource policy on the secret** that allows the account B role, and the **KMS key policy** must allow that role to decrypt. The role's IAM policy must also allow both actions.",
        "ko": "교차 계정 접근에는 계정 B 역할을 허용하는 **보안 암호 리소스 정책**이 필요하고, **KMS 키 정책**도 그 역할의 복호화를 허용해야 합니다. 역할의 IAM 정책도 두 작업을 허용해야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Secrets Manager replication copies secrets to other Regions, not other accounts.",
          "ko": "Secrets Manager 복제는 다른 리전으로 복사할 뿐 다른 계정으로는 아닙니다."
        },
        "C": {
          "en": "Secrets encrypted with the AWS managed key cannot be shared across accounts.",
          "ko": "AWS 관리형 키로 암호화된 보안 암호는 계정 간에 공유할 수 없습니다."
        },
        "E": {
          "en": "A manual copy breaks rotation and duplicates the secret.",
          "ko": "수동 사본은 교체를 깨뜨리고 보안 암호를 중복시킵니다."
        }
      }
    },
    {
      "id": "real9-v2-22",
      "number": 22,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Amazon SQS",
        "Dead-Letter Queue Redrive",
        "Reprocessing"
      ],
      "question": {
        "en": "Because of a bug in a downstream system, orders that failed processing are piling up in a dead-letter queue. After fixing the bug, the team wants to send the messages back to the source queue for processing without writing custom code, and to keep them from failing again for the same reason.\nWhich combination of steps will meet these requirements? (Choose two.)",
        "ko": "하위 시스템 버그로 처리에 실패한 주문이 배달 못한 편지 대기열에 쌓입니다. 버그를 고친 뒤 팀은 사용자 지정 코드 없이 메시지를 원본 대기열로 다시 보내 처리하고, 같은 이유로 다시 실패하지 않게 하려 합니다.\n이 요구 사항을 충족하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Deploy the fix to the consumers before moving the messages.",
          "ko": "메시지를 옮기기 전에 소비자에 수정 사항을 배포한다."
        },
        {
          "k": "B",
          "en": "Purge the dead-letter queue, and ask customers to resubmit.",
          "ko": "배달 못한 편지 대기열을 비우고, 고객에게 다시 제출하도록 요청한다."
        },
        {
          "k": "C",
          "en": "Increase the retention period of the source queue.",
          "ko": "원본 대기열의 보존 기간을 늘린다."
        },
        {
          "k": "D",
          "en": "Start a dead-letter queue redrive to the source queue.",
          "ko": "원본 대기열로 배달 못한 편지 대기열 재드라이브를 시작한다."
        },
        {
          "k": "E",
          "en": "Increase the maxReceiveCount of the redrive policy to 1,000.",
          "ko": "재드라이브 정책의 maxReceiveCount를 1,000으로 늘린다."
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "Deploying the fix first makes sure the messages succeed this time. **DLQ redrive** then moves the messages back to the **source queue** from the console or API, with no custom code.",
        "ko": "먼저 수정 사항을 배포해야 이번에는 메시지가 성공합니다. 그다음 **DLQ 재드라이브**가 콘솔이나 API로 메시지를 **원본 대기열**로 되돌리며, 직접 코드가 필요 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Purging deletes the orders, which loses data.",
          "ko": "비우면 주문이 삭제되어 데이터를 잃습니다."
        },
        "C": {
          "en": "Retention does not move the messages back for processing.",
          "ko": "보존 기간은 메시지를 처리하도록 되돌리지 않습니다."
        },
        "E": {
          "en": "A higher receive count lets bad messages retry longer; it does not reprocess the DLQ.",
          "ko": "수신 횟수를 늘리면 잘못된 메시지가 더 오래 재시도될 뿐 DLQ를 재처리하지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-23",
      "number": 23,
      "domain": "cost",
      "tags": [
        "Amazon EBS",
        "Volume Shrinking",
        "Overprovisioned Storage"
      ],
      "question": {
        "en": "A 4 TB gp3 data volume on an EC2 instance holds only 300 GB of data and grows very little. The team tried to shrink the volume with ModifyVolume to save money, but the request failed.\nWhich solution will reduce costs?",
        "ko": "EC2 인스턴스의 4TB gp3 데이터 볼륨에는 데이터가 300GB뿐이고 증가도 거의 없습니다. 팀은 비용을 아끼려고 ModifyVolume으로 볼륨을 줄이려 했지만, 요청이 실패했습니다.\n비용을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Take a snapshot, and restore it to a 500 GB volume.",
          "ko": "스냅샷을 만들고, 500GB 볼륨으로 복원한다."
        },
        {
          "k": "B",
          "en": "Copy the data to a new 500 GB volume.",
          "ko": "새 500GB 볼륨으로 데이터를 복사한다."
        },
        {
          "k": "C",
          "en": "Change the volume type to sc1 with the same size.",
          "ko": "같은 크기로 볼륨 유형을 sc1로 바꾼다."
        },
        {
          "k": "D",
          "en": "Reduce the provisioned IOPS and throughput of the volume.",
          "ko": "볼륨의 프로비저닝 IOPS와 처리량을 줄인다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "EBS volumes **cannot be shrunk**, and a snapshot cannot be restored to a smaller volume. The data must be **copied to a new, smaller volume** at the file level.",
        "ko": "EBS 볼륨은 **줄일 수 없고**, 스냅샷도 더 작은 볼륨으로 복원할 수 없습니다. 데이터를 파일 수준에서 **더 작은 새 볼륨으로 복사**해야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A snapshot can only be restored to a volume of the same size or larger.",
          "ko": "스냅샷은 같은 크기 이상의 볼륨으로만 복원할 수 있습니다."
        },
        "C": {
          "en": "sc1 lowers the price per GB but still pays for 4 TB and has much lower performance.",
          "ko": "sc1은 GB당 가격을 낮추지만 여전히 4TB 비용을 내고, 성능이 훨씬 낮습니다."
        },
        "D": {
          "en": "Size, not performance, is the main cost here, and the baseline is already included.",
          "ko": "여기서 주된 비용은 성능이 아니라 크기이고, 기본 성능은 이미 포함되어 있습니다."
        }
      }
    },
    {
      "id": "real9-v2-24",
      "number": 24,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "SSE-C",
        "Customer-Provided Keys"
      ],
      "question": {
        "en": "Company policy states that encryption keys must not be stored in any AWS service, but the company still wants S3 to perform the encryption and decryption of stored objects. The application can send the key with each request.\nWhich solution will meet these requirements?",
        "ko": "회사 정책상 암호화 키를 어떤 AWS 서비스에도 저장하면 안 되지만, 회사는 여전히 저장 객체의 암호화·복호화를 S3가 하기를 원합니다. 애플리케이션은 요청마다 키를 보낼 수 있습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use SSE-KMS with a customer managed key that has imported key material.",
          "ko": "가져온 키 구성 요소가 있는 고객 관리형 키로 SSE-KMS를 쓴다."
        },
        {
          "k": "B",
          "en": "Use SSE-S3 with S3 Bucket Keys enabled.",
          "ko": "S3 버킷 키를 켠 SSE-S3를 쓴다."
        },
        {
          "k": "C",
          "en": "Encrypt objects on the client side before uploading them.",
          "ko": "업로드하기 전에 클라이언트 측에서 객체를 암호화한다."
        },
        {
          "k": "D",
          "en": "Use SSE-C, and provide the key in each request.",
          "ko": "SSE-C를 쓰고, 요청마다 키를 제공한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "With **SSE-C**, the customer provides the key in each request. S3 encrypts or decrypts the object and **does not store the key**, only a salted HMAC to validate future requests.",
        "ko": "**SSE-C**에서는 고객이 요청마다 키를 제공합니다. S3는 객체를 암호화·복호화하고 **키를 저장하지 않으며**, 이후 요청을 검증할 솔트된 HMAC만 보관합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Imported key material is still stored in AWS KMS.",
          "ko": "가져온 키 구성 요소도 여전히 AWS KMS에 저장됩니다."
        },
        "B": {
          "en": "SSE-S3 keys are managed and stored by AWS.",
          "ko": "SSE-S3 키는 AWS가 관리하고 저장합니다."
        },
        "C": {
          "en": "Client-side encryption means S3 does not perform the encryption, which the company wants.",
          "ko": "클라이언트 측 암호화는 회사가 원하는 것과 달리 S3가 암호화하지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-25",
      "number": 25,
      "domain": "resilient",
      "tags": [
        "AWS Backup",
        "Cross-Account Copy",
        "Ransomware Recovery"
      ],
      "question": {
        "en": "A company fears that an attacker who gains administrator access to the production account could delete both the resources and their backups. Backups must remain recoverable even if the production account is fully compromised.\nWhich solution will meet these requirements?",
        "ko": "회사는 운영 계정의 관리자 권한을 얻은 공격자가 리소스와 그 백업을 모두 지울까 걱정합니다. 운영 계정이 완전히 손상되어도 백업은 복구 가능해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Versioning on the bucket that stores the backups in the production account.",
          "ko": "운영 계정에서 백업을 저장하는 버킷에 S3 버전 관리를 켠다."
        },
        {
          "k": "B",
          "en": "Copy backups to a vault in a separate account, and lock that vault with Vault Lock.",
          "ko": "백업을 별도 계정의 볼트로 복사하고, 그 볼트를 Vault Lock으로 잠근다."
        },
        {
          "k": "C",
          "en": "Take more frequent backups in the production account.",
          "ko": "운영 계정에서 백업을 더 자주 만든다."
        },
        {
          "k": "D",
          "en": "Encrypt the backups with a customer managed key in the production account.",
          "ko": "운영 계정의 고객 관리형 키로 백업을 암호화한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "AWS Backup **cross-account copy** places backups in a vault in another account, and **Vault Lock** prevents anyone, including administrators, from deleting them before retention ends.",
        "ko": "AWS Backup **교차 계정 복사**는 다른 계정의 볼트에 백업을 두고, **Vault Lock**은 관리자를 포함한 누구도 보존 기간이 끝나기 전에 백업을 지우지 못하게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "An administrator in the same account can remove the versions and the bucket.",
          "ko": "같은 계정의 관리자가 버전과 버킷을 지울 수 있습니다."
        },
        "C": {
          "en": "More backups in the same account can all be deleted by the same attacker.",
          "ko": "같은 계정의 백업은 많아도 같은 공격자가 모두 지울 수 있습니다."
        },
        "D": {
          "en": "An attacker in the account could disable or schedule deletion of the key.",
          "ko": "계정의 공격자가 키를 비활성화하거나 삭제를 예약할 수 있습니다."
        }
      }
    },
    {
      "id": "real9-v2-26",
      "number": 26,
      "domain": "performance",
      "tags": [
        "DynamoDB Streams",
        "Precomputed Aggregates",
        "Read Performance"
      ],
      "question": {
        "en": "A dashboard shows each customer's total spending and order count. Today, every page view queries all of the customer's orders and adds them up, and large customers have thousands of orders, making the page slow.\nWhich solution will improve read performance the MOST?",
        "ko": "대시보드가 고객별 총지출과 주문 수를 보여 줍니다. 지금은 페이지를 볼 때마다 고객의 모든 주문을 조회해 합산하는데, 큰 고객은 주문이 수천 건이라 페이지가 느립니다.\n읽기 성능을 가장 많이 개선하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a DAX cluster in front of the orders table.",
          "ko": "주문 테이블 앞에 DAX 클러스터를 추가한다."
        },
        {
          "k": "B",
          "en": "Increase the read capacity of the orders table.",
          "ko": "주문 테이블의 읽기 용량을 늘린다."
        },
        {
          "k": "C",
          "en": "Maintain per-customer totals via DynamoDB Streams.",
          "ko": "DynamoDB Streams로 고객별 합계를 유지한다."
        },
        {
          "k": "D",
          "en": "Use a parallel Scan to compute the totals faster.",
          "ko": "병렬 Scan으로 합계를 더 빨리 계산한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Precomputing aggregates turns many reads into one. A **Lambda function** triggered by **DynamoDB Streams** updates a **summary item** for each customer whenever an order is written.",
        "ko": "집계를 미리 계산하면 많은 읽기가 하나로 줄어듭니다. **DynamoDB Streams**로 트리거되는 **Lambda 함수**가 주문이 쓰일 때마다 고객별 **요약 항목**을 갱신합니다."
      },
      "why_wrong": {
        "A": {
          "en": "DAX makes each read faster, but thousands of items are still read and summed per view.",
          "ko": "DAX는 읽기마다 빠르게 하지만, 여전히 조회마다 수천 개 항목을 읽고 합산합니다."
        },
        "B": {
          "en": "More capacity avoids throttling but does not reduce the work per page view.",
          "ko": "용량을 늘리면 제한을 피할 뿐 페이지 조회당 작업은 줄지 않습니다."
        },
        "D": {
          "en": "A Scan reads the whole table, which is even slower.",
          "ko": "Scan은 테이블 전체를 읽어 더 느립니다."
        }
      }
    },
    {
      "id": "real9-v2-27",
      "number": 27,
      "domain": "secure",
      "tags": [
        "AWS Lambda",
        "Function URLs",
        "IAM Authentication"
      ],
      "question": {
        "en": "Internal services in another AWS account call a Lambda function URL. The URL's auth type is currently NONE, so anyone on the internet who knows the URL can invoke it. Only specific IAM roles should be able to call it.\nWhich solution will meet these requirements?",
        "ko": "다른 AWS 계정의 내부 서비스가 Lambda 함수 URL을 호출합니다. URL 인증 유형이 현재 NONE이라, URL을 아는 인터넷의 누구나 호출할 수 있습니다. 특정 IAM 역할만 호출할 수 있어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use AWS_IAM auth, and allow the roles in the resource policy.",
          "ko": "AWS_IAM 인증을 쓰고, 리소스 정책에서 역할을 허용한다."
        },
        {
          "k": "B",
          "en": "Keep NONE, and check a shared secret header in the function code.",
          "ko": "NONE을 유지하고, 함수 코드에서 공유 비밀 헤더를 확인한다."
        },
        {
          "k": "C",
          "en": "Change the URL to a random value, and share it only with the other account.",
          "ko": "URL을 무작위 값으로 바꾸고, 다른 계정과만 공유한다."
        },
        {
          "k": "D",
          "en": "Configure CORS on the function URL to allow only the other account.",
          "ko": "함수 URL에 다른 계정만 허용하는 CORS를 구성한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "With **AWS_IAM** auth, callers must sign requests with SigV4. The function's **resource-based policy** then allows lambda:InvokeFunctionUrl only for the specified roles.",
        "ko": "**AWS_IAM** 인증에서는 호출자가 SigV4로 요청에 서명해야 합니다. 그다음 함수의 **리소스 기반 정책**이 지정된 역할에만 lambda:InvokeFunctionUrl을 허용합니다."
      },
      "why_wrong": {
        "B": {
          "en": "The function is still invoked and billed for every request, and the secret can leak.",
          "ko": "함수는 여전히 모든 요청에 호출·과금되고, 비밀이 유출될 수 있습니다."
        },
        "C": {
          "en": "Obscurity is not access control; the URL can be discovered or shared.",
          "ko": "숨기는 것은 접근 통제가 아니며, URL은 발견되거나 공유될 수 있습니다."
        },
        "D": {
          "en": "CORS controls browsers, not server-to-server callers.",
          "ko": "CORS는 브라우저를 통제할 뿐 서버 간 호출자는 통제하지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-28",
      "number": 28,
      "domain": "cost",
      "tags": [
        "AWS Pricing Calculator",
        "Cost Estimation",
        "New Architecture"
      ],
      "question": {
        "en": "Before a migration, a company wants to estimate the monthly cost of a proposed architecture made up of EC2, RDS, S3, and data transfer, and share the estimate with finance. Nothing has been deployed yet.\nWhich tool should the company use?",
        "ko": "마이그레이션 전에 회사는 EC2, RDS, S3, 데이터 전송으로 구성된 제안 아키텍처의 월 비용을 추정하고, 재무팀과 공유하려 합니다. 아직 아무것도 배포하지 않았습니다.\n회사는 어떤 도구를 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Cost Explorer forecasts",
          "ko": "AWS Cost Explorer 예측"
        },
        {
          "k": "B",
          "en": "AWS Budgets with alerts",
          "ko": "알림이 있는 AWS Budgets"
        },
        {
          "k": "C",
          "en": "AWS Compute Optimizer recommendations",
          "ko": "AWS Compute Optimizer 권장 사항"
        },
        {
          "k": "D",
          "en": "AWS Pricing Calculator",
          "ko": "AWS Pricing Calculator"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**AWS Pricing Calculator** estimates the cost of services before they are deployed and produces a shareable estimate.",
        "ko": "**AWS Pricing Calculator**는 배포 전에 서비스 비용을 추정하고, 공유할 수 있는 견적을 만듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Cost Explorer forecasts are based on existing usage history.",
          "ko": "Cost Explorer 예측은 기존 사용 이력을 기반으로 합니다."
        },
        "B": {
          "en": "Budgets track actual or forecast spending against a limit, not new designs.",
          "ko": "Budgets는 실제나 예상 지출을 한도와 비교할 뿐 새 설계를 추정하지 않습니다."
        },
        "C": {
          "en": "Compute Optimizer analyzes running resources.",
          "ko": "Compute Optimizer는 실행 중인 리소스를 분석합니다."
        }
      }
    },
    {
      "id": "real9-v2-29",
      "number": 29,
      "domain": "performance",
      "tags": [
        "Amazon DynamoDB",
        "Warm Throughput",
        "Launch Events"
      ],
      "question": {
        "en": "A new on-demand DynamoDB table must handle 100,000 writes per second at a product launch tomorrow, far above any traffic it has received so far. The team is worried about throttling in the first minutes.\nWhich solution will meet these requirements?",
        "ko": "새 온디맨드 DynamoDB 테이블이 내일 제품 출시 때 지금까지의 트래픽을 훨씬 넘는 초당 10만 건의 쓰기를 처리해야 합니다. 팀은 처음 몇 분간의 제한을 걱정합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Set the table's warm throughput to the peak.",
          "ko": "테이블의 웜 처리량을 피크로 설정한다."
        },
        {
          "k": "B",
          "en": "Add a DAX cluster in front of the table.",
          "ko": "테이블 앞에 DAX 클러스터를 추가한다."
        },
        {
          "k": "C",
          "en": "Create a global secondary index to spread the writes.",
          "ko": "쓰기를 분산하도록 글로벌 보조 인덱스를 만든다."
        },
        {
          "k": "D",
          "en": "Enable DynamoDB Streams on the table.",
          "ko": "테이블에 DynamoDB Streams를 켠다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Setting **warm throughput** prepares the table's partitions in advance for the expected read and write rates, so it can handle a sudden peak without waiting for on-demand scaling.",
        "ko": "**웜 처리량**을 설정하면 예상 읽기·쓰기 속도에 맞게 테이블 파티션을 미리 준비하므로, 온디맨드 확장을 기다리지 않고 갑작스러운 피크를 처리할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "DAX caches reads and does not increase write capacity.",
          "ko": "DAX는 읽기를 캐시할 뿐 쓰기 용량을 늘리지 않습니다."
        },
        "C": {
          "en": "A GSI adds write work and does not increase the base table's capacity.",
          "ko": "GSI는 쓰기 작업을 더할 뿐 기본 테이블 용량을 늘리지 않습니다."
        },
        "D": {
          "en": "Streams capture changes and do not affect write capacity.",
          "ko": "Streams는 변경을 캡처할 뿐 쓰기 용량에 영향을 주지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "Amazon EBS",
        "Availability Zone Scope",
        "Snapshot Restore"
      ],
      "question": {
        "en": "An EC2 instance with a 2 TB data volume in us-east-1a must move to us-east-1c because of a new subnet design. The team tried to attach the existing volume to a new instance in us-east-1c, but the volume does not appear.\nWhich solution will meet these requirements?",
        "ko": "us-east-1a에 있는 2TB 데이터 볼륨의 EC2 인스턴스를 새 서브넷 설계에 따라 us-east-1c로 옮겨야 합니다. 팀이 기존 볼륨을 us-east-1c의 새 인스턴스에 연결하려 했는데 볼륨이 보이지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Multi-Attach on the volume to attach it across AZs.",
          "ko": "AZ 간에 연결하도록 볼륨에 Multi-Attach를 켠다."
        },
        {
          "k": "B",
          "en": "Modify the volume's Availability Zone attribute to us-east-1c.",
          "ko": "볼륨의 가용 영역 속성을 us-east-1c로 수정한다."
        },
        {
          "k": "C",
          "en": "Snapshot the volume, and create a new volume from it in us-east-1c.",
          "ko": "볼륨 스냅샷을 만들고, 그것으로 us-east-1c에 새 볼륨을 만든다."
        },
        {
          "k": "D",
          "en": "Copy the volume to us-east-1c with AWS DataSync.",
          "ko": "AWS DataSync로 볼륨을 us-east-1c에 복사한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "EBS volumes exist in **one AZ**. To move one, create a **snapshot** (which is stored Regionally) and **create a volume from it in the target AZ**.",
        "ko": "EBS 볼륨은 **한 AZ**에 있습니다. 옮기려면 **스냅샷**(리전 단위 저장)을 만들고, **대상 AZ에서 그 스냅샷으로 볼륨을 만듭니다**."
      },
      "why_wrong": {
        "A": {
          "en": "Multi-Attach works only within the same AZ.",
          "ko": "Multi-Attach는 같은 AZ 안에서만 동작합니다."
        },
        "B": {
          "en": "A volume's AZ cannot be changed.",
          "ko": "볼륨의 AZ는 바꿀 수 없습니다."
        },
        "D": {
          "en": "DataSync copies files between storage services, not EBS volumes between AZs.",
          "ko": "DataSync는 스토리지 서비스 간에 파일을 복사할 뿐 EBS 볼륨을 AZ 간에 옮기지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-31",
      "number": 31,
      "domain": "secure",
      "tags": [
        "AWS Transit Gateway",
        "Route Table Segmentation",
        "Network Isolation"
      ],
      "question": {
        "en": "Production, development, and shared services VPCs are attached to one transit gateway. Development VPCs must not reach production VPCs, but both must reach shared services. Today, all attachments use the default route table.\nWhich solution will meet these requirements?",
        "ko": "운영, 개발, 공유 서비스 VPC가 전송 게이트웨이 하나에 연결되어 있습니다. 개발 VPC는 운영 VPC에 닿으면 안 되지만, 둘 다 공유 서비스에는 닿아야 합니다. 지금은 모든 연결이 기본 라우팅 테이블을 씁니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add network ACL rules in every subnet to block the other environment's CIDR ranges.",
          "ko": "서브넷마다 다른 환경 CIDR 범위를 막는 네트워크 ACL 규칙을 추가한다."
        },
        {
          "k": "B",
          "en": "Use separate TGW route tables for prod and dev with shared-services routes.",
          "ko": "공유 서비스 경로만 있는 운영·개발용 별도 TGW 라우팅 테이블을 쓴다."
        },
        {
          "k": "C",
          "en": "Create a second transit gateway for development VPCs.",
          "ko": "개발 VPC용 두 번째 전송 게이트웨이를 만든다."
        },
        {
          "k": "D",
          "en": "Replace the transit gateway with VPC peering between all VPCs.",
          "ko": "전송 게이트웨이를 모든 VPC 간 VPC 피어링으로 바꾼다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Transit gateway route tables** segment traffic. Prod and dev attachments are associated with separate route tables that contain only routes to **shared services**, and the shared services table has routes to both.",
        "ko": "**전송 게이트웨이 라우팅 테이블**은 트래픽을 분리합니다. 운영과 개발 연결을 **공유 서비스** 경로만 있는 별도 라우팅 테이블에 연결하고, 공유 서비스 테이블에는 둘 다로 가는 경로를 둡니다."
      },
      "why_wrong": {
        "A": {
          "en": "NACL rules in every subnet are hard to manage and easy to get wrong.",
          "ko": "서브넷마다 NACL 규칙은 관리하기 어렵고 틀리기 쉽습니다."
        },
        "C": {
          "en": "Another transit gateway adds cost and still needs shared services connectivity.",
          "ko": "전송 게이트웨이를 더하면 비용이 늘고, 여전히 공유 서비스 연결이 필요합니다."
        },
        "D": {
          "en": "A full mesh of peering connections is much harder to manage.",
          "ko": "전체 메시 피어링은 관리가 훨씬 어렵습니다."
        }
      }
    },
    {
      "id": "real9-v2-32",
      "number": 32,
      "domain": "performance",
      "tags": [
        "AWS Step Functions",
        "Parallel State",
        "Latency Reduction"
      ],
      "question": {
        "en": "A Step Functions order workflow runs a fraud check (4 seconds), an inventory check (3 seconds), and address validation (2 seconds) one after another. The three checks are independent, and the workflow must finish faster.\nWhich solution will reduce latency the MOST?",
        "ko": "Step Functions 주문 워크플로가 서로 독립적인 사기 검사(4초), 재고 확인(3초), 주소 검증(2초)을 차례로 실행합니다. 세 검사는 독립적이고, 워크플로는 더 빨리 끝나야 합니다.\n지연을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change the workflow from Standard to Express.",
          "ko": "워크플로를 Standard에서 Express로 바꾼다."
        },
        {
          "k": "B",
          "en": "Increase the memory of all three Lambda functions.",
          "ko": "세 Lambda 함수의 메모리를 모두 늘린다."
        },
        {
          "k": "C",
          "en": "Merge the three checks into one Lambda function.",
          "ko": "세 검사를 Lambda 함수 하나로 합친다."
        },
        {
          "k": "D",
          "en": "Run the three checks in a Parallel state.",
          "ko": "세 검사를 Parallel 상태에서 실행한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **Parallel state** runs independent branches at the same time, so the total time drops from about 9 seconds to about 4 seconds, the length of the longest check.",
        "ko": "**Parallel 상태**는 독립적인 분기를 동시에 실행하므로, 총시간이 약 9초에서 가장 긴 검사의 길이인 약 4초로 줄어듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Express changes the billing and limits, not the order in which steps run.",
          "ko": "Express는 과금과 한도를 바꿀 뿐 단계 실행 순서는 바꾸지 않습니다."
        },
        "B": {
          "en": "More memory helps only if the checks are CPU-bound; they still run one after another.",
          "ko": "메모리는 검사가 CPU 위주일 때만 도움이 되고, 여전히 차례로 실행됩니다."
        },
        "C": {
          "en": "One function still runs the checks one after another unless the code is rewritten.",
          "ko": "함수 하나도 코드를 다시 쓰지 않는 한 검사를 차례로 실행합니다."
        }
      }
    },
    {
      "id": "real9-v2-33",
      "number": 33,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Storage Autoscaling",
        "Storage Full"
      ],
      "question": {
        "en": "During an unexpected data load, an RDS for MySQL database reached the storage-full state and went down. Data growth is hard to predict, and the company wants to prevent this without overprovisioning storage.\nWhich solution will meet these requirements?",
        "ko": "예상치 못한 데이터 적재 중 RDS for MySQL 데이터베이스가 스토리지 가득 참 상태가 되어 다운되었습니다. 데이터 증가는 예측하기 어렵고, 회사는 스토리지를 과다 프로비저닝하지 않고 이를 막으려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Allocate three times the current storage now.",
          "ko": "지금 현재 스토리지의 세 배를 할당한다."
        },
        {
          "k": "B",
          "en": "Enable RDS storage autoscaling with a maximum storage threshold.",
          "ko": "최대 스토리지 임계값과 함께 RDS 스토리지 자동 확장을 켠다."
        },
        {
          "k": "C",
          "en": "Create a CloudWatch alarm on FreeStorageSpace that emails the DBA.",
          "ko": "FreeStorageSpace에 DBA에게 메일을 보내는 CloudWatch 경보를 만든다."
        },
        {
          "k": "D",
          "en": "Add a read replica to share the storage load.",
          "ko": "스토리지 부하를 나누도록 읽기 전용 복제본을 추가한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**RDS storage autoscaling** increases allocated storage automatically when free space runs low, up to a **maximum threshold**, so the database does not reach the storage-full state.",
        "ko": "**RDS 스토리지 자동 확장**은 여유 공간이 부족해지면 **최대 임계값**까지 할당 스토리지를 자동으로 늘려, 데이터베이스가 스토리지 가득 참 상태에 이르지 않게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "This is the overprovisioning the company wants to avoid.",
          "ko": "이것이 회사가 피하려는 과다 프로비저닝입니다."
        },
        "C": {
          "en": "An email still needs someone to act in time.",
          "ko": "메일은 여전히 누군가 제때 조치해야 합니다."
        },
        "D": {
          "en": "A replica holds a full copy of the data and does not add space to the primary.",
          "ko": "복제본은 데이터 전체 사본을 가질 뿐 기본 인스턴스에 공간을 더하지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-34",
      "number": 34,
      "domain": "secure",
      "tags": [
        "IAM Credential Report",
        "Unused Credentials",
        "Access Key Hygiene"
      ],
      "question": {
        "en": "Before an audit, the security team needs one report that lists, for every IAM user in the account, whether a password and MFA are enabled, and when each access key was last used and rotated.\nWhich solution will meet these requirements with the LEAST effort?",
        "ko": "감사 전에 보안팀은 계정의 모든 IAM 사용자에 대해 암호와 MFA 사용 여부, 액세스 키를 마지막으로 쓰고 교체한 시점을 나열한 보고서 하나가 필요합니다.\n가장 적은 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Query CloudTrail for the last API call of every user.",
          "ko": "사용자마다 마지막 API 호출을 CloudTrail에서 쿼리한다."
        },
        {
          "k": "B",
          "en": "Use IAM Access Analyzer to list external access findings.",
          "ko": "IAM Access Analyzer로 외부 접근 결과를 나열한다."
        },
        {
          "k": "C",
          "en": "Check each user's Security credentials tab in the console.",
          "ko": "콘솔에서 사용자마다 보안 자격 증명 탭을 확인한다."
        },
        {
          "k": "D",
          "en": "Generate and download the IAM credential report.",
          "ko": "IAM 자격 증명 보고서를 생성해 내려받는다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "The **IAM credential report** is a CSV that lists all users and the status of their passwords, MFA devices, and access keys, including **last used** and **last rotated** dates.",
        "ko": "**IAM 자격 증명 보고서**는 모든 사용자와 그 암호, MFA 기기, 액세스 키 상태를 **마지막 사용**과 **마지막 교체** 날짜까지 나열한 CSV입니다."
      },
      "why_wrong": {
        "A": {
          "en": "CloudTrail does not show MFA status or key rotation dates.",
          "ko": "CloudTrail은 MFA 상태나 키 교체 날짜를 보여 주지 않습니다."
        },
        "B": {
          "en": "Access Analyzer reports resources shared outside the account, not user credential status.",
          "ko": "Access Analyzer는 계정 밖과 공유된 리소스를 보고할 뿐 사용자 자격 증명 상태는 아닙니다."
        },
        "C": {
          "en": "Checking each user by hand is slow and error-prone.",
          "ko": "사용자마다 손으로 확인하면 느리고 실수가 잦습니다."
        }
      }
    },
    {
      "id": "real9-v2-35",
      "number": 35,
      "domain": "cost",
      "tags": [
        "On-Demand Capacity Reservations",
        "Unused Reservations",
        "Billing"
      ],
      "question": {
        "en": "Months ago, a team created On-Demand Capacity Reservations for 50 instances ahead of a migration that was later canceled. The reservations are still active, but no instances match them.\nHow are these reservations billed, and what should the team do?",
        "ko": "몇 달 전 팀이 나중에 취소된 마이그레이션을 앞두고 인스턴스 50대분 온디맨드 용량 예약을 만들었습니다. 예약은 여전히 활성 상태지만, 맞는 인스턴스는 없습니다.\n이 예약은 어떻게 과금되며, 팀은 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "They are billed at On-Demand rates even when unused; cancel them.",
          "ko": "쓰지 않아도 온디맨드 요금으로 과금되므로, 취소한다."
        },
        {
          "k": "B",
          "en": "They are free until instances launch into them; keep them.",
          "ko": "인스턴스가 들어가기 전까지 무료이므로, 유지한다."
        },
        {
          "k": "C",
          "en": "They are billed only for the first month; ignore them.",
          "ko": "첫 달만 과금되므로, 무시한다."
        },
        {
          "k": "D",
          "en": "They are billed at Spot prices; convert them to Spot Instances.",
          "ko": "스팟 가격으로 과금되므로, 스팟 인스턴스로 바꾼다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**On-Demand Capacity Reservations** are billed at the On-Demand rate whether or not instances run in them. Unused reservations should be **canceled** to stop the charges.",
        "ko": "**온디맨드 용량 예약**은 인스턴스가 그 안에서 실행되든 아니든 온디맨드 요금으로 과금됩니다. 쓰지 않는 예약은 **취소**해야 요금이 멈춥니다."
      },
      "why_wrong": {
        "B": {
          "en": "Unused reserved capacity is billed.",
          "ko": "쓰지 않은 예약 용량도 과금됩니다."
        },
        "C": {
          "en": "Billing continues for as long as the reservation is active.",
          "ko": "예약이 활성인 동안 과금은 계속됩니다."
        },
        "D": {
          "en": "Capacity Reservations are not priced at Spot rates and cannot be converted.",
          "ko": "용량 예약은 스팟 가격이 아니고 변환할 수도 없습니다."
        }
      }
    },
    {
      "id": "real9-v2-36",
      "number": 36,
      "domain": "resilient",
      "tags": [
        "AWS Elastic Beanstalk",
        "Decoupled Database",
        "Environment Lifecycle"
      ],
      "question": {
        "en": "A team created an RDS database inside an Elastic Beanstalk environment. It now wants blue/green deployments that swap environment URLs, but terminating the old environment would delete the database.\nWhich solution will meet these requirements?",
        "ko": "팀은 Elastic Beanstalk 환경 안에 RDS 데이터베이스를 만들었습니다. 이제 환경 URL을 교체하는 블루/그린 배포를 하려 하지만, 이전 환경을 종료하면 데이터베이스가 삭제됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable deletion protection on the environment.",
          "ko": "환경에 삭제 방지를 켠다."
        },
        {
          "k": "B",
          "en": "Never terminate the old environment after the swap.",
          "ko": "교체 후 이전 환경을 절대 종료하지 않는다."
        },
        {
          "k": "C",
          "en": "Decouple the database from the environment, and connect both environments to it.",
          "ko": "데이터베이스를 환경에서 분리하고, 두 환경 모두 그것에 연결한다."
        },
        {
          "k": "D",
          "en": "Take a snapshot before each swap, and restore it in the new environment.",
          "ko": "교체 전마다 스냅샷을 만들고, 새 환경에서 복원한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A database created inside an environment is tied to its lifecycle. **Decoupling** the database (keeping it outside the environment) lets blue and green environments share it.",
        "ko": "환경 안에서 만든 데이터베이스는 그 수명 주기에 묶입니다. 데이터베이스를 **분리**해(환경 밖에 두어) 블루와 그린 환경이 공유하게 해야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Environments do not have a deletion protection setting for this.",
          "ko": "환경에는 이를 위한 삭제 방지 설정이 없습니다."
        },
        "B": {
          "en": "Keeping old environments forever wastes money and does not share the database.",
          "ko": "이전 환경을 영원히 두면 돈이 낭비되고, 데이터베이스도 공유되지 않습니다."
        },
        "D": {
          "en": "Restoring for every swap causes downtime and loses recent writes.",
          "ko": "교체마다 복원하면 중단이 생기고 최근 쓰기를 잃습니다."
        }
      }
    },
    {
      "id": "real9-v2-37",
      "number": 37,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "aws:PrincipalOrgID",
        "Organization-Wide Access"
      ],
      "question": {
        "en": "A shared artifact bucket must allow read access to IAM principals in all current and future accounts in the company's AWS organization. Listing every account ID in the bucket policy is no longer practical.\nWhich solution will meet these requirements?",
        "ko": "공유 아티팩트 버킷은 회사 AWS 조직의 현재와 미래 모든 계정의 IAM 주체에게 읽기 접근을 허용해야 합니다. 버킷 정책에 계정 ID를 모두 나열하는 것은 더 이상 현실적이지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Allow s3:GetObject for all principals with an aws:PrincipalOrgID condition.",
          "ko": "aws:PrincipalOrgID 조건으로 모든 주체에게 s3:GetObject를 허용한다."
        },
        {
          "k": "B",
          "en": "Make the bucket public, and rely on the obscurity of the bucket name.",
          "ko": "버킷을 공개하고, 버킷 이름이 알려지지 않은 것에 의존한다."
        },
        {
          "k": "C",
          "en": "Create an IAM user in the bucket account for each member account.",
          "ko": "멤버 계정마다 버킷 계정에 IAM 사용자를 만든다."
        },
        {
          "k": "D",
          "en": "Replicate the bucket to every member account with S3 replication.",
          "ko": "S3 복제로 모든 멤버 계정에 버킷을 복제한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "The **aws:PrincipalOrgID** condition allows any principal whose account belongs to the specified organization, so new accounts get access automatically.",
        "ko": "**aws:PrincipalOrgID** 조건은 지정한 조직에 속한 계정의 모든 주체를 허용하므로, 새 계정도 자동으로 접근할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "A public bucket exposes artifacts to the entire internet.",
          "ko": "공개 버킷은 아티팩트를 인터넷 전체에 노출합니다."
        },
        "C": {
          "en": "Per-account IAM users are long-term credentials and hard to manage.",
          "ko": "계정별 IAM 사용자는 장기 자격 증명이고 관리하기 어렵습니다."
        },
        "D": {
          "en": "Replicating to every account multiplies storage and must be updated for new accounts.",
          "ko": "모든 계정으로 복제하면 스토리지가 몇 배가 되고, 새 계정마다 갱신해야 합니다."
        }
      }
    },
    {
      "id": "real9-v2-38",
      "number": 38,
      "domain": "performance",
      "tags": [
        "Amazon EBS",
        "RAID 0",
        "Aggregate Throughput"
      ],
      "question": {
        "en": "A self-managed database on EC2 needs more IOPS and throughput than a single EBS io2 volume can deliver. The database replicates data at the application level, so losing a single volume does not lose data.\nWhich solution will meet these requirements?",
        "ko": "EC2의 자체 관리형 데이터베이스가 EBS io2 볼륨 하나로는 낼 수 없는 IOPS와 처리량이 필요합니다. 데이터베이스는 애플리케이션 수준에서 데이터를 복제하므로, 볼륨 하나를 잃어도 데이터가 사라지지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure RAID 1 across two io2 volumes.",
          "ko": "io2 볼륨 두 개에 RAID 1을 구성한다."
        },
        {
          "k": "B",
          "en": "Increase the size of the single io2 volume to 64 TB.",
          "ko": "io2 볼륨 하나의 크기를 64TB로 늘린다."
        },
        {
          "k": "C",
          "en": "Change the volume to gp3 with maximum IOPS.",
          "ko": "볼륨을 최대 IOPS의 gp3로 바꾼다."
        },
        {
          "k": "D",
          "en": "Stripe several io2 volumes with RAID 0.",
          "ko": "io2 볼륨 여러 개를 RAID 0으로 스트라이핑한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**RAID 0** stripes data across volumes, so IOPS and throughput add up. It has no redundancy, which is acceptable because the database replicates data itself. The instance must have enough EBS bandwidth.",
        "ko": "**RAID 0**은 데이터를 볼륨에 걸쳐 스트라이핑해 IOPS와 처리량이 합산됩니다. 중복성은 없지만 데이터베이스가 스스로 복제하므로 괜찮습니다. 인스턴스에는 충분한 EBS 대역폭이 있어야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "RAID 1 mirrors data and does not increase write performance.",
          "ko": "RAID 1은 데이터를 미러링할 뿐 쓰기 성능을 늘리지 않습니다."
        },
        "B": {
          "en": "A larger volume does not raise the per-volume IOPS maximum.",
          "ko": "볼륨을 키워도 볼륨당 최대 IOPS는 오르지 않습니다."
        },
        "C": {
          "en": "gp3 has lower maximum IOPS and throughput than io2.",
          "ko": "gp3는 io2보다 최대 IOPS와 처리량이 낮습니다."
        }
      }
    },
    {
      "id": "real9-v2-39",
      "number": 39,
      "domain": "cost",
      "tags": [
        "Choose two",
        "VPC Flow Logs",
        "Amazon S3",
        "Log Delivery Costs"
      ],
      "question": {
        "en": "A company publishes VPC Flow Logs from 200 VPCs to CloudWatch Logs, and ingestion charges are high. The logs are used only for occasional investigations with SQL queries.\nWhich combination of changes will reduce costs the MOST? (Choose two.)",
        "ko": "회사는 VPC 200개의 VPC 흐름 로그를 CloudWatch Logs로 게시하는데 수집 요금이 큽니다. 로그는 SQL 쿼리로 가끔 조사할 때만 씁니다.\n비용을 가장 많이 줄이는 변경 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Shorten the CloudWatch Logs retention period to 1 day.",
          "ko": "CloudWatch Logs 보존 기간을 1일로 줄인다."
        },
        {
          "k": "B",
          "en": "Publish the flow logs directly to Amazon S3 in Parquet format.",
          "ko": "흐름 로그를 Parquet 형식으로 Amazon S3에 직접 게시한다."
        },
        {
          "k": "C",
          "en": "Enable flow logs at the subnet level instead of the VPC level.",
          "ko": "VPC 수준 대신 서브넷 수준에서 흐름 로그를 켠다."
        },
        {
          "k": "D",
          "en": "Add metric filters to the log groups.",
          "ko": "로그 그룹에 지표 필터를 추가한다."
        },
        {
          "k": "E",
          "en": "Query the logs in S3 with Amazon Athena when needed.",
          "ko": "필요할 때 Amazon Athena로 S3의 로그를 쿼리한다."
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "Delivering flow logs **directly to S3** costs much less than CloudWatch Logs ingestion, and **Parquet** reduces storage and query costs. **Athena** runs SQL on the logs only when needed.",
        "ko": "흐름 로그를 **S3로 직접** 전달하면 CloudWatch Logs 수집보다 훨씬 싸고, **Parquet**는 저장·쿼리 비용을 줄입니다. **Athena**는 필요할 때만 로그에 SQL을 실행합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Ingestion, not storage, is the main cost, so short retention saves little.",
          "ko": "주된 비용은 저장이 아니라 수집이므로, 짧은 보존은 절감이 적습니다."
        },
        "C": {
          "en": "Subnet-level logs still capture the same traffic into CloudWatch Logs.",
          "ko": "서브넷 수준 로그도 같은 트래픽을 CloudWatch Logs로 수집합니다."
        },
        "D": {
          "en": "Metric filters add processing and do not reduce ingestion.",
          "ko": "지표 필터는 처리를 더할 뿐 수집을 줄이지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-40",
      "number": 40,
      "domain": "resilient",
      "tags": [
        "S3 Replication",
        "Delete Marker Replication",
        "Replication Behavior"
      ],
      "question": {
        "en": "A company replicates a bucket to another Region for DR. During a test, an engineer deleted an object in the source bucket (without specifying a version), and the object disappeared from the destination bucket too. The DR copy must not be affected by deletes in the source.\nWhich solution will meet these requirements?",
        "ko": "회사는 DR을 위해 버킷을 다른 리전으로 복제합니다. 테스트 중 엔지니어가 원본 버킷에서 (버전 지정 없이) 객체를 삭제했더니 대상 버킷에서도 객체가 사라졌습니다. DR 사본은 원본의 삭제에 영향을 받으면 안 됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Disable delete marker replication in the replication rule.",
          "ko": "복제 규칙에서 삭제 마커 복제를 끈다."
        },
        {
          "k": "B",
          "en": "Enable S3 Replication Time Control on the rule.",
          "ko": "규칙에 S3 Replication Time Control을 켠다."
        },
        {
          "k": "C",
          "en": "Turn off versioning on the destination bucket.",
          "ko": "대상 버킷의 버전 관리를 끈다."
        },
        {
          "k": "D",
          "en": "Add a lifecycle rule that expires delete markers in the source bucket.",
          "ko": "원본 버킷의 삭제 마커를 만료하는 수명 주기 규칙을 추가한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A delete without a version ID creates a **delete marker**. When **delete marker replication** is enabled, the marker is copied and hides the object in the destination. Disabling it keeps the destination object visible.",
        "ko": "버전 ID 없는 삭제는 **삭제 마커**를 만듭니다. **삭제 마커 복제**가 켜져 있으면 마커가 복사되어 대상에서도 객체가 숨겨집니다. 이를 끄면 대상 객체가 계속 보입니다."
      },
      "why_wrong": {
        "B": {
          "en": "RTC speeds up replication; it does not change delete behavior.",
          "ko": "RTC는 복제를 빠르게 할 뿐 삭제 동작을 바꾸지 않습니다."
        },
        "C": {
          "en": "Replication requires versioning on both buckets.",
          "ko": "복제에는 두 버킷 모두 버전 관리가 필요합니다."
        },
        "D": {
          "en": "Expiring source markers does not undo markers already replicated.",
          "ko": "원본 마커를 만료해도 이미 복제된 마커는 되돌려지지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-41",
      "number": 41,
      "domain": "secure",
      "tags": [
        "Amazon CloudWatch Logs",
        "Data Protection Policies",
        "PII Masking"
      ],
      "question": {
        "en": "Application logs sent to CloudWatch Logs sometimes contain email addresses and credit card numbers. Developers must not see this data when they read logs, but the security team must be able to see it during investigations. The application code cannot be changed quickly.\nWhich solution will meet these requirements?",
        "ko": "CloudWatch Logs로 보내는 애플리케이션 로그에 가끔 이메일 주소와 신용카드 번호가 들어갑니다. 개발자는 로그를 읽을 때 이 데이터를 보면 안 되지만, 보안팀은 조사 중 볼 수 있어야 합니다. 애플리케이션 코드는 빨리 바꿀 수 없습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Delete the log groups that contain sensitive data.",
          "ko": "민감한 데이터가 있는 로그 그룹을 삭제한다."
        },
        {
          "k": "B",
          "en": "Encrypt the log groups with a customer managed KMS key.",
          "ko": "고객 관리형 KMS 키로 로그 그룹을 암호화한다."
        },
        {
          "k": "C",
          "en": "Use a data protection policy with logs:Unmask for security only.",
          "ko": "보안팀에만 logs:Unmask를 주는 데이터 보호 정책을 쓴다."
        },
        {
          "k": "D",
          "en": "Send the logs to S3, and scan them with Amazon Macie.",
          "ko": "로그를 S3로 보내고, Amazon Macie로 스캔한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A CloudWatch Logs **data protection policy** detects and **masks** sensitive data such as emails and card numbers. Only principals with **logs:Unmask** can see the original values.",
        "ko": "CloudWatch Logs **데이터 보호 정책**은 이메일, 카드 번호 같은 민감 데이터를 탐지해 **마스킹**합니다. **logs:Unmask** 권한이 있는 주체만 원래 값을 볼 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Deleting logs removes data needed for troubleshooting and investigations.",
          "ko": "로그를 지우면 문제 해결과 조사에 필요한 데이터가 사라집니다."
        },
        "B": {
          "en": "Anyone with access to read the logs still sees the values in plain text.",
          "ko": "로그를 읽을 수 있는 누구나 여전히 값을 평문으로 봅니다."
        },
        "D": {
          "en": "Macie finds sensitive data in S3 but does not mask it for developers.",
          "ko": "Macie는 S3의 민감 데이터를 찾을 뿐 개발자를 위해 마스킹하지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-42",
      "number": 42,
      "domain": "performance",
      "tags": [
        "AWS Lambda",
        "Ephemeral Storage",
        "Large Temporary Files"
      ],
      "question": {
        "en": "A Lambda function unzips archives of up to 6 GB, processes the files, and uploads the results to S3. It fails with \"No space left on device\" when it writes to /tmp.\nWhich solution will meet these requirements with the LEAST change?",
        "ko": "Lambda 함수가 최대 6GB 압축 파일을 풀어 처리하고 결과를 S3에 올립니다. /tmp에 쓸 때 \"No space left on device\"로 실패합니다.\n가장 적은 변경으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the function's memory to 10,240 MB.",
          "ko": "함수 메모리를 10,240MB로 늘린다."
        },
        {
          "k": "B",
          "en": "Increase the function's ephemeral storage to up to 10,240 MB.",
          "ko": "함수의 임시 스토리지를 최대 10,240MB까지 늘린다."
        },
        {
          "k": "C",
          "en": "Move the processing to an EC2 instance with a large EBS volume.",
          "ko": "처리를 큰 EBS 볼륨이 있는 EC2 인스턴스로 옮긴다."
        },
        {
          "k": "D",
          "en": "Package the archive inside a Lambda layer.",
          "ko": "압축 파일을 Lambda 계층 안에 넣는다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Lambda **ephemeral storage** (/tmp) defaults to 512 MB and can be configured **up to 10,240 MB** without other code changes.",
        "ko": "Lambda **임시 스토리지**(/tmp)는 기본 512MB이며, 다른 코드 변경 없이 **최대 10,240MB**까지 설정할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Memory and /tmp storage are configured separately.",
          "ko": "메모리와 /tmp 스토리지는 따로 설정합니다."
        },
        "C": {
          "en": "Moving to EC2 is a much larger change and adds servers to manage.",
          "ko": "EC2로 옮기는 것은 훨씬 큰 변경이고 관리할 서버가 늘어납니다."
        },
        "D": {
          "en": "Layers are limited to 250 MB unzipped and are for code, not input data.",
          "ko": "계층은 압축 해제 250MB로 제한되고, 입력 데이터가 아니라 코드용입니다."
        }
      }
    },
    {
      "id": "real9-v2-43",
      "number": 43,
      "domain": "secure",
      "tags": [
        "AWS IAM Identity Center",
        "External Identity Provider",
        "SCIM Provisioning"
      ],
      "question": {
        "en": "A company uses Okta as its workforce identity provider. Employees should sign in once and access multiple AWS accounts with role-based permission sets, and users and groups should be created and removed in AWS automatically when they change in Okta.\nWhich solution will meet these requirements?",
        "ko": "회사는 직원 자격 증명 공급자로 Okta를 씁니다. 직원이 한 번 로그인해 역할 기반 권한 세트로 여러 AWS 계정에 접근하고, Okta에서 사용자와 그룹이 바뀌면 AWS에서도 자동으로 만들어지고 제거되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create IAM users in each account, and sync passwords from Okta.",
          "ko": "계정마다 IAM 사용자를 만들고, Okta에서 암호를 동기화한다."
        },
        {
          "k": "B",
          "en": "Create an IAM SAML identity provider in each account, and manage roles by hand.",
          "ko": "계정마다 IAM SAML 자격 증명 공급자를 만들고, 역할을 손으로 관리한다."
        },
        {
          "k": "C",
          "en": "Use an Amazon Cognito user pool with Okta as a SAML provider.",
          "ko": "Okta를 SAML 공급자로 둔 Amazon Cognito 사용자 풀을 쓴다."
        },
        {
          "k": "D",
          "en": "Connect Okta to IAM Identity Center as an external IdP with SCIM provisioning.",
          "ko": "SCIM 프로비저닝과 함께 Okta를 IAM Identity Center의 외부 IdP로 연결한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**IAM Identity Center** can use Okta as an **external identity provider** for single sign-on, and **SCIM** automatically provisions users and groups. **Permission sets** give role-based access across accounts.",
        "ko": "**IAM Identity Center**는 Okta를 Single Sign-On용 **외부 자격 증명 공급자**로 쓸 수 있고, **SCIM**이 사용자와 그룹을 자동으로 프로비저닝합니다. **권한 세트**가 계정 전반에 역할 기반 접근을 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "IAM users in every account are long-term credentials and are not single sign-on.",
          "ko": "계정마다 IAM 사용자는 장기 자격 증명이고 Single Sign-On이 아닙니다."
        },
        "B": {
          "en": "Per-account SAML setup does not provision users and needs a lot of manual work.",
          "ko": "계정별 SAML 설정은 사용자를 프로비저닝하지 않고 수작업이 많습니다."
        },
        "C": {
          "en": "Cognito is for customer-facing applications, not workforce access to AWS accounts.",
          "ko": "Cognito는 고객용 애플리케이션용이지 AWS 계정에 대한 직원 접근용이 아닙니다."
        }
      }
    },
    {
      "id": "real9-v2-44",
      "number": 44,
      "domain": "cost",
      "tags": [
        "Amazon Redshift",
        "Reserved Nodes",
        "Steady Usage"
      ],
      "question": {
        "en": "A provisioned Redshift cluster with eight ra3.4xlarge nodes runs 24/7 for operational reporting, and its size has been stable for two years. The company expects the same usage for at least 3 more years.\nWhich solution will reduce costs the MOST?",
        "ko": "ra3.4xlarge 노드 8개짜리 프로비저닝된 Redshift 클러스터가 운영 보고용으로 24시간 실행되며, 2년 동안 크기가 안정적이었습니다. 회사는 최소 3년 더 같은 사용량을 예상합니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Purchase 3-year Redshift reserved nodes for the cluster.",
          "ko": "클러스터에 대해 3년 Redshift 예약 노드를 구매한다."
        },
        {
          "k": "B",
          "en": "Pause the cluster every night, and resume it every morning.",
          "ko": "매일 밤 클러스터를 일시 중지하고, 매일 아침 재개한다."
        },
        {
          "k": "C",
          "en": "Move the cluster to Redshift Serverless with a high base capacity.",
          "ko": "기본 용량이 높은 Redshift Serverless로 클러스터를 옮긴다."
        },
        {
          "k": "D",
          "en": "Purchase a Compute Savings Plan that covers the cluster.",
          "ko": "클러스터를 감당하는 Compute Savings Plan을 구매한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "For a cluster that runs steadily for years, **Redshift reserved nodes** provide the largest discount, especially with a **3-year** term.",
        "ko": "몇 년간 꾸준히 실행되는 클러스터에는 **Redshift 예약 노드**가 가장 큰 할인을 주며, 특히 **3년** 약정이 그렇습니다."
      },
      "why_wrong": {
        "B": {
          "en": "The cluster is used 24/7 for operational reporting, so it cannot be paused.",
          "ko": "클러스터는 운영 보고용으로 24시간 쓰이므로 일시 중지할 수 없습니다."
        },
        "C": {
          "en": "Serverless suits variable workloads; a steady 24/7 cluster is cheaper reserved.",
          "ko": "Serverless는 변동 워크로드에 맞고, 꾸준한 24시간 클러스터는 예약하는 것이 더 쌉니다."
        },
        "D": {
          "en": "Savings Plans do not apply to Redshift.",
          "ko": "Savings Plans는 Redshift에 적용되지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-45",
      "number": 45,
      "domain": "resilient",
      "tags": [
        "AWS Resilience Hub",
        "RTO and RPO",
        "Resilience Assessment"
      ],
      "question": {
        "en": "A company has defined RTO and RPO targets for 30 applications and wants to check regularly whether each application's AWS architecture can meet them, with recommendations for gaps and tracking over time.\nWhich solution will meet these requirements with the LEAST effort?",
        "ko": "회사는 애플리케이션 30개의 RTO·RPO 목표를 정했고, 각 애플리케이션의 AWS 아키텍처가 이를 충족하는지 정기적으로 확인하며, 부족한 점에 대한 권장 사항과 시간에 따른 추적을 원합니다.\n가장 적은 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run a manual architecture review for each application every quarter.",
          "ko": "분기마다 애플리케이션마다 수동 아키텍처 검토를 한다."
        },
        {
          "k": "B",
          "en": "Use AWS Trusted Advisor fault tolerance checks.",
          "ko": "AWS Trusted Advisor 내결함성 검사를 쓴다."
        },
        {
          "k": "C",
          "en": "Define resiliency policies and run assessments in AWS Resilience Hub.",
          "ko": "AWS Resilience Hub에서 복원력 정책을 정의하고 평가를 실행한다."
        },
        {
          "k": "D",
          "en": "Run chaos experiments with AWS FIS on each application.",
          "ko": "애플리케이션마다 AWS FIS로 카오스 실험을 실행한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS Resilience Hub** assesses applications against **resiliency policies** with RTO and RPO targets, gives recommendations, and tracks resilience over time.",
        "ko": "**AWS Resilience Hub**는 RTO·RPO 목표가 있는 **복원력 정책**을 기준으로 애플리케이션을 평가하고, 권장 사항을 주며, 시간에 따라 복원력을 추적합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Manual reviews of 30 applications are slow and inconsistent.",
          "ko": "애플리케이션 30개를 수동 검토하면 느리고 일관성이 없습니다."
        },
        "B": {
          "en": "Trusted Advisor checks individual resources, not application RTO and RPO targets.",
          "ko": "Trusted Advisor는 개별 리소스를 점검할 뿐 애플리케이션 RTO·RPO 목표는 보지 않습니다."
        },
        "D": {
          "en": "FIS tests behavior under faults but does not assess RTO and RPO against policies.",
          "ko": "FIS는 장애 상황의 동작을 시험할 뿐 정책 대비 RTO·RPO를 평가하지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-46",
      "number": 46,
      "domain": "secure",
      "tags": [
        "IPv6",
        "Egress-Only Internet Gateway",
        "Outbound-Only Access"
      ],
      "question": {
        "en": "Instances in a private subnet use only IPv6 addresses. They must call external APIs over IPv6, but no one on the internet may start connections to them.\nWhich solution will meet these requirements?",
        "ko": "프라이빗 서브넷의 인스턴스는 IPv6 주소만 씁니다. IPv6로 외부 API를 호출할 수 있어야 하지만, 인터넷의 누구도 인스턴스로 연결을 시작할 수 없어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Route IPv6 traffic through a NAT gateway.",
          "ko": "IPv6 트래픽을 NAT 게이트웨이로 라우팅한다."
        },
        {
          "k": "B",
          "en": "Route IPv6 traffic (::/0) to an egress-only internet gateway.",
          "ko": "IPv6 트래픽(::/0)을 외부 전용 인터넷 게이트웨이로 라우팅한다."
        },
        {
          "k": "C",
          "en": "Route IPv6 traffic to an internet gateway, and remove all inbound rules.",
          "ko": "IPv6 트래픽을 인터넷 게이트웨이로 라우팅하고, 인바운드 규칙을 모두 제거한다."
        },
        {
          "k": "D",
          "en": "Create an interface VPC endpoint for the external APIs.",
          "ko": "외부 API용 인터페이스 VPC 엔드포인트를 만든다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "An **egress-only internet gateway** allows outbound IPv6 connections and their responses, but it blocks connections that start from the internet.",
        "ko": "**외부 전용 인터넷 게이트웨이**는 아웃바운드 IPv6 연결과 그 응답을 허용하지만, 인터넷에서 시작하는 연결은 막습니다."
      },
      "why_wrong": {
        "A": {
          "en": "NAT gateways translate IPv4 (and NAT64 for IPv6 to IPv4), not native IPv6 outbound access.",
          "ko": "NAT 게이트웨이는 IPv4(그리고 IPv6→IPv4용 NAT64)를 변환할 뿐 기본 IPv6 아웃바운드 접근용이 아닙니다."
        },
        "C": {
          "en": "An internet gateway allows inbound IPv6 connections, so one rule change would expose the instances.",
          "ko": "인터넷 게이트웨이는 인바운드 IPv6 연결을 허용해, 규칙 하나만 바뀌어도 인스턴스가 노출됩니다."
        },
        "D": {
          "en": "Interface endpoints reach AWS and PrivateLink services, not arbitrary external APIs.",
          "ko": "인터페이스 엔드포인트는 AWS와 PrivateLink 서비스에 닿을 뿐 임의의 외부 API는 아닙니다."
        }
      }
    },
    {
      "id": "real9-v2-47",
      "number": 47,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon S3",
        "EC2 Network Bandwidth",
        "Parallel Transfers"
      ],
      "question": {
        "en": "A single EC2 instance downloads a 3 TB dataset from S3 in the same Region with one sequential GET stream and reaches only about 90 MB/s. The instance has 25 Gbps of network bandwidth.\nWhich combination of changes will increase download throughput? (Choose two.)",
        "ko": "EC2 인스턴스 한 대가 같은 리전의 S3에서 3TB 데이터 세트를 순차 GET 스트림 하나로 내려받아 약 90MB/s밖에 못 냅니다. 인스턴스의 네트워크 대역폭은 25Gbps입니다.\n다운로드 처리량을 높이는 변경 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Use byte-range GETs to download parts of each object in parallel.",
          "ko": "바이트 범위 GET으로 객체마다 부분을 병렬로 내려받는다."
        },
        {
          "k": "B",
          "en": "Enable S3 Transfer Acceleration on the bucket.",
          "ko": "버킷에 S3 Transfer Acceleration을 켠다."
        },
        {
          "k": "C",
          "en": "Move the objects to S3 One Zone-IA.",
          "ko": "객체를 S3 One Zone-IA로 옮긴다."
        },
        {
          "k": "D",
          "en": "Download many objects at the same time over multiple connections.",
          "ko": "여러 연결로 많은 객체를 동시에 내려받는다."
        },
        {
          "k": "E",
          "en": "Route the traffic through a NAT gateway for more bandwidth.",
          "ko": "더 많은 대역폭을 위해 트래픽을 NAT 게이트웨이로 라우팅한다."
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "S3 scales with **parallel requests**. **Byte-range GETs** split large objects, and **multiple concurrent connections** across objects use more of the instance's network bandwidth.",
        "ko": "S3는 **병렬 요청**으로 확장됩니다. **바이트 범위 GET**은 큰 객체를 나누고, 객체 전반의 **여러 동시 연결**은 인스턴스 네트워크 대역폭을 더 많이 씁니다."
      },
      "why_wrong": {
        "B": {
          "en": "Transfer Acceleration helps distant clients, not same-Region transfers.",
          "ko": "Transfer Acceleration은 먼 클라이언트에 도움이 될 뿐 같은 리전 전송에는 아닙니다."
        },
        "C": {
          "en": "The storage class does not increase per-request throughput.",
          "ko": "스토리지 클래스는 요청당 처리량을 늘리지 않습니다."
        },
        "E": {
          "en": "A NAT gateway adds cost and is not needed; a gateway endpoint is better for S3.",
          "ko": "NAT 게이트웨이는 비용만 더하고 필요 없으며, S3에는 게이트웨이 엔드포인트가 낫습니다."
        }
      }
    },
    {
      "id": "real9-v2-48",
      "number": 48,
      "domain": "resilient",
      "tags": [
        "Amazon Route 53",
        "Weighted Routing",
        "Active-Active"
      ],
      "question": {
        "en": "A company runs identical stacks in two Regions and wants to split traffic 50/50. If one Region becomes unhealthy, all traffic must go to the other Region automatically.\nWhich solution will meet these requirements?",
        "ko": "회사는 두 리전에서 동일한 스택을 운영하며 트래픽을 50/50으로 나누려 합니다. 한 리전이 비정상이 되면 모든 트래픽이 자동으로 다른 리전으로 가야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Failover routing with a primary and a secondary record",
          "ko": "기본·보조 레코드를 쓰는 장애 조치 라우팅"
        },
        {
          "k": "B",
          "en": "Simple routing with both endpoints in one record",
          "ko": "레코드 하나에 두 엔드포인트를 둔 단순 라우팅"
        },
        {
          "k": "C",
          "en": "Geolocation routing with a default record",
          "ko": "기본 레코드가 있는 지리적 위치 라우팅"
        },
        {
          "k": "D",
          "en": "Weighted routing with equal weights and health checks",
          "ko": "같은 가중치와 상태 확인을 쓰는 가중치 기반 라우팅"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Weighted routing** with equal weights splits traffic evenly, and **health checks** remove an unhealthy Region's record so that all traffic goes to the healthy one.",
        "ko": "같은 가중치의 **가중치 기반 라우팅**은 트래픽을 고르게 나누고, **상태 확인**이 비정상 리전의 레코드를 빼서 모든 트래픽이 정상 리전으로 가게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Failover routing is active-passive, so it does not split traffic 50/50.",
          "ko": "장애 조치 라우팅은 액티브-패시브라 50/50으로 나누지 않습니다."
        },
        "B": {
          "en": "Simple routing does not support health checks.",
          "ko": "단순 라우팅은 상태 확인을 지원하지 않습니다."
        },
        "C": {
          "en": "Geolocation routes by user location, not by an even split.",
          "ko": "지리적 위치는 사용자 위치로 라우팅할 뿐 균등 분할이 아닙니다."
        }
      }
    },
    {
      "id": "real9-v2-49",
      "number": 49,
      "domain": "cost",
      "tags": [
        "Amazon RDS Multi-AZ",
        "Data Transfer",
        "Replication Charges"
      ],
      "question": {
        "en": "A finance analyst worries that enabling Multi-AZ on a busy RDS database will add large inter-AZ data transfer charges for replicating writes to the standby.\nWhich statement about this cost is correct?",
        "ko": "재무 분석가는 바쁜 RDS 데이터베이스에 다중 AZ를 켜면 대기 인스턴스로 쓰기를 복제하느라 AZ 간 데이터 전송 요금이 크게 늘까 걱정합니다.\n이 비용에 대한 설명 중 맞는 것은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Replication is billed at the normal inter-AZ rate for every GB written.",
          "ko": "쓰인 GB마다 일반 AZ 간 요금으로 복제가 과금된다."
        },
        {
          "k": "B",
          "en": "There is no data transfer charge for replicating data to the Multi-AZ standby.",
          "ko": "다중 AZ 대기 인스턴스로의 데이터 복제에는 데이터 전송 요금이 없다."
        },
        {
          "k": "C",
          "en": "Replication is billed at the inter-Region rate.",
          "ko": "복제는 리전 간 요금으로 과금된다."
        },
        {
          "k": "D",
          "en": "Replication is free only if the instance uses Provisioned IOPS storage.",
          "ko": "인스턴스가 프로비저닝된 IOPS 스토리지를 쓸 때만 복제가 무료다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "AWS does **not charge for data transfer** used to replicate data between the primary and the **Multi-AZ standby**. The main added cost is the standby instance and its storage.",
        "ko": "AWS는 기본 인스턴스와 **다중 AZ 대기 인스턴스** 사이의 데이터 복제에 **데이터 전송 요금을 받지 않습니다**. 주된 추가 비용은 대기 인스턴스와 그 스토리지입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Multi-AZ replication traffic is not billed.",
          "ko": "다중 AZ 복제 트래픽은 과금되지 않습니다."
        },
        "C": {
          "en": "The standby is in the same Region, so inter-Region rates do not apply.",
          "ko": "대기 인스턴스는 같은 리전에 있어 리전 간 요금이 적용되지 않습니다."
        },
        "D": {
          "en": "Storage type does not affect replication charges.",
          "ko": "스토리지 유형은 복제 요금에 영향을 주지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-50",
      "number": 50,
      "domain": "secure",
      "tags": [
        "IAM Conditions",
        "ec2:ResourceTag",
        "Scoped Permissions"
      ],
      "question": {
        "en": "Developers must be able to start, stop, and reboot only EC2 instances tagged Environment=Dev, and they must not be able to change that tag. Instances are added and removed every day.\nWhich solution will meet these requirements?",
        "ko": "개발자는 Environment=Dev 태그가 붙은 EC2 인스턴스만 시작, 중지, 재부팅할 수 있어야 하고, 그 태그를 바꿀 수 없어야 합니다. 인스턴스는 매일 추가되고 제거됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "List the instance ARNs in the developers' policy, and update it daily.",
          "ko": "개발자 정책에 인스턴스 ARN을 나열하고, 매일 갱신한다."
        },
        {
          "k": "B",
          "en": "Put the dev instances in a separate VPC, and allow EC2 actions in that VPC.",
          "ko": "개발 인스턴스를 별도 VPC에 두고, 그 VPC에서 EC2 작업을 허용한다."
        },
        {
          "k": "C",
          "en": "Allow the actions on ec2:ResourceTag/Environment=Dev, and deny tagging.",
          "ko": "ec2:ResourceTag/Environment=Dev에 작업을 허용하고, 태깅은 거부한다."
        },
        {
          "k": "D",
          "en": "Use an SCP that allows EC2 actions only in the development account.",
          "ko": "개발 계정에서만 EC2 작업을 허용하는 SCP를 쓴다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An IAM policy with an **ec2:ResourceTag/Environment** condition applies to any instance with that tag, including new ones. Denying **ec2:CreateTags** and **ec2:DeleteTags** stops developers from retagging instances.",
        "ko": "**ec2:ResourceTag/Environment** 조건이 있는 IAM 정책은 새 인스턴스를 포함해 그 태그가 있는 모든 인스턴스에 적용됩니다. **ec2:CreateTags**와 **ec2:DeleteTags**를 거부하면 개발자가 태그를 바꾸지 못합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Daily policy updates are manual work and easy to get wrong.",
          "ko": "매일 정책을 갱신하는 것은 수작업이고 틀리기 쉽습니다."
        },
        "B": {
          "en": "Most EC2 start, stop, and reboot actions do not support a VPC condition key.",
          "ko": "대부분의 EC2 시작·중지·재부팅 작업은 VPC 조건 키를 지원하지 않습니다."
        },
        "D": {
          "en": "The instances may be in the same account, and SCPs do not grant permissions.",
          "ko": "인스턴스가 같은 계정에 있을 수 있고, SCP는 권한을 부여하지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-51",
      "number": 51,
      "domain": "performance",
      "tags": [
        "Amazon API Gateway",
        "Regional Endpoint",
        "Same-Region Clients"
      ],
      "question": {
        "en": "An API Gateway API is called almost entirely by EC2 and Lambda clients in the same Region. It currently uses an edge-optimized endpoint, and requests take an unnecessary path through CloudFront.\nWhich change will reduce latency for these clients?",
        "ko": "API Gateway API를 거의 전부 같은 리전의 EC2와 Lambda 클라이언트가 호출합니다. 지금은 엣지 최적화 엔드포인트를 써서, 요청이 불필요하게 CloudFront를 거칩니다.\n이 클라이언트의 지연을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change the API endpoint type to Regional.",
          "ko": "API 엔드포인트 유형을 리전으로 바꾼다."
        },
        {
          "k": "B",
          "en": "Enable API caching on the stage.",
          "ko": "스테이지에 API 캐싱을 켠다."
        },
        {
          "k": "C",
          "en": "Put a separate CloudFront distribution in front of the API.",
          "ko": "API 앞에 별도의 CloudFront 배포를 둔다."
        },
        {
          "k": "D",
          "en": "Increase the stage's throttling limits.",
          "ko": "스테이지의 제한 한도를 늘린다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **Regional endpoint** serves clients in the same Region directly, without the extra hop through CloudFront edge locations that edge-optimized endpoints add.",
        "ko": "**리전 엔드포인트**는 엣지 최적화 엔드포인트가 더하는 CloudFront 엣지 로케이션 경유 없이, 같은 리전의 클라이언트에게 직접 응답합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Caching helps repeated identical requests but does not remove the edge hop.",
          "ko": "캐싱은 같은 요청의 반복에 도움이 될 뿐 엣지 경유를 없애지 않습니다."
        },
        "C": {
          "en": "Another CloudFront layer adds more hops for same-Region clients.",
          "ko": "CloudFront 계층을 더하면 같은 리전 클라이언트에게 경유가 더 늘어납니다."
        },
        "D": {
          "en": "Throttling limits affect capacity, not the network path.",
          "ko": "제한 한도는 용량에 영향을 줄 뿐 네트워크 경로와는 무관합니다."
        }
      }
    },
    {
      "id": "real9-v2-52",
      "number": 52,
      "domain": "cost",
      "tags": [
        "Amazon RDS",
        "Reserved Instances",
        "Multi-AZ Matching"
      ],
      "question": {
        "en": "A company bought a Single-AZ Reserved Instance for its db.r6g.xlarge RDS for PostgreSQL database, but later converted the database to Multi-AZ. The bill now shows On-Demand charges for part of the usage.\nWhich solution will make the reservation fully cover the database?",
        "ko": "회사는 db.r6g.xlarge RDS for PostgreSQL 데이터베이스용으로 단일 AZ 예약 인스턴스를 샀지만, 나중에 데이터베이스를 다중 AZ로 바꿨습니다. 이제 청구서에 사용량 일부가 온디맨드로 과금됩니다.\n예약이 데이터베이스를 온전히 감당하게 하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Convert the database back to Single-AZ.",
          "ko": "데이터베이스를 다시 단일 AZ로 바꾼다."
        },
        {
          "k": "B",
          "en": "Exchange the Single-AZ RI for a Multi-AZ RI in the console.",
          "ko": "콘솔에서 단일 AZ RI를 다중 AZ RI로 교환한다."
        },
        {
          "k": "C",
          "en": "Buy a Compute Savings Plan to cover the difference.",
          "ko": "차이를 감당하도록 Compute Savings Plan을 구매한다."
        },
        {
          "k": "D",
          "en": "Buy an additional Single-AZ RI of the same size, or a Multi-AZ RI.",
          "ko": "같은 크기의 단일 AZ RI를 하나 더 사거나, 다중 AZ RI를 산다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A Multi-AZ deployment uses about **twice** the instance hours of Single-AZ. Buying a **second Single-AZ RI** of the same size (or a **Multi-AZ RI**) covers the standby as well.",
        "ko": "다중 AZ 배포는 단일 AZ의 약 **두 배** 인스턴스 시간을 씁니다. 같은 크기의 **단일 AZ RI를 하나 더** 사거나(**다중 AZ RI**를 사면) 대기 인스턴스까지 감당합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Going back to Single-AZ removes the required availability.",
          "ko": "단일 AZ로 되돌리면 필요한 가용성이 사라집니다."
        },
        "B": {
          "en": "RDS Reserved Instances cannot be exchanged.",
          "ko": "RDS 예약 인스턴스는 교환할 수 없습니다."
        },
        "C": {
          "en": "Compute Savings Plans do not apply to RDS.",
          "ko": "Compute Savings Plans는 RDS에 적용되지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-53",
      "number": 53,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon Redshift",
        "COPY Command",
        "Data Loading"
      ],
      "question": {
        "en": "Each night, a team loads 200 GB into Redshift from an application by using millions of single-row INSERT statements, and the load takes 9 hours. The data can be staged in S3 first.\nWhich combination of changes will speed up the load the MOST? (Choose two.)",
        "ko": "팀이 매일 밤 애플리케이션에서 단일 행 INSERT 문 수백만 개로 Redshift에 200GB를 적재하는데, 9시간이 걸립니다. 데이터는 먼저 S3에 둘 수 있습니다.\n적재를 가장 많이 빠르게 하는 변경 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Write the data to S3 as multiple compressed files.",
          "ko": "데이터를 여러 개의 압축 파일로 S3에 쓴다."
        },
        {
          "k": "B",
          "en": "Add more nodes to the cluster, and keep the INSERT statements.",
          "ko": "클러스터에 노드를 더 추가하고, INSERT 문은 유지한다."
        },
        {
          "k": "C",
          "en": "Turn on concurrency scaling for the load queue.",
          "ko": "적재 대기열에 동시성 확장을 켠다."
        },
        {
          "k": "D",
          "en": "Load the files with a single COPY command.",
          "ko": "파일을 COPY 명령 하나로 적재한다."
        },
        {
          "k": "E",
          "en": "Run VACUUM after every 1,000 INSERT statements.",
          "ko": "INSERT 문 1,000개마다 VACUUM을 실행한다."
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "The **COPY command** loads data from S3 in parallel across all slices. Splitting the data into **multiple compressed files** lets every slice work at once, which is far faster than single-row INSERTs.",
        "ko": "**COPY 명령**은 S3의 데이터를 모든 슬라이스에서 병렬로 적재합니다. 데이터를 **여러 압축 파일**로 나누면 모든 슬라이스가 동시에 일해, 단일 행 INSERT보다 훨씬 빠릅니다."
      },
      "why_wrong": {
        "B": {
          "en": "Single-row INSERTs stay slow no matter how many nodes there are.",
          "ko": "단일 행 INSERT는 노드가 몇 개든 느립니다."
        },
        "C": {
          "en": "Concurrency scaling helps many concurrent queries, not slow write patterns.",
          "ko": "동시성 확장은 동시 쿼리가 많을 때 도움이 될 뿐 느린 쓰기 방식에는 아닙니다."
        },
        "E": {
          "en": "Frequent VACUUM adds more work and slows the load further.",
          "ko": "잦은 VACUUM은 작업을 더해 적재를 더 느리게 합니다."
        }
      }
    },
    {
      "id": "real9-v2-54",
      "number": 54,
      "domain": "resilient",
      "tags": [
        "EC2 Auto Scaling",
        "AZ Rebalancing",
        "Capacity Distribution"
      ],
      "question": {
        "en": "After an AZ outage, an Auto Scaling group launched replacement instances in the two remaining AZs. When the failed AZ recovered, the team wondered whether the group would stay unbalanced.\nWhat happens next?",
        "ko": "AZ 장애 뒤 Auto Scaling 그룹이 남은 두 AZ에 교체 인스턴스를 띄웠습니다. 장애 AZ가 복구되자, 팀은 그룹이 계속 불균형한 상태로 남을지 궁금해합니다.\n다음에 무슨 일이 일어납니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "The group stays unbalanced until the team updates the subnets.",
          "ko": "팀이 서브넷을 갱신할 때까지 그룹은 불균형한 상태로 남는다."
        },
        {
          "k": "B",
          "en": "The group rebalances automatically, launching new instances before terminating old ones.",
          "ko": "그룹이 자동으로 재조정하며, 기존 인스턴스를 종료하기 전에 새 인스턴스를 띄운다."
        },
        {
          "k": "C",
          "en": "The group terminates instances in the larger AZs first, which briefly reduces capacity.",
          "ko": "그룹이 큰 AZ의 인스턴스를 먼저 종료해 잠깐 용량이 줄어든다."
        },
        {
          "k": "D",
          "en": "The group moves running instances live to the recovered AZ.",
          "ko": "그룹이 실행 중인 인스턴스를 복구된 AZ로 라이브 이동한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "With **AZRebalance** enabled (the default), Auto Scaling evens out instances across AZs. It **launches new instances first** and then terminates extras, so capacity is not reduced.",
        "ko": "**AZRebalance**가 켜져 있으면(기본값) Auto Scaling이 AZ 간 인스턴스 수를 맞춥니다. **새 인스턴스를 먼저 띄운** 뒤 남는 것을 종료하므로 용량이 줄지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "No manual step is needed; rebalancing is automatic.",
          "ko": "수동 단계는 필요 없고, 재조정은 자동입니다."
        },
        "C": {
          "en": "Rebalancing launches first to avoid reducing capacity.",
          "ko": "재조정은 용량이 줄지 않도록 먼저 띄웁니다."
        },
        "D": {
          "en": "EC2 instances cannot be moved live between AZs.",
          "ko": "EC2 인스턴스는 AZ 간에 라이브로 옮길 수 없습니다."
        }
      }
    },
    {
      "id": "real9-v2-55",
      "number": 55,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Imported Key Material",
        "Key Rotation"
      ],
      "question": {
        "en": "Because of a policy that the company must generate its own key material, it created a KMS key with imported key material (BYOK). The team then tried to enable automatic yearly rotation, but the option is not available.\nWhich solution will meet these requirements?",
        "ko": "회사가 키 구성 요소를 직접 생성해야 한다는 정책 때문에, 가져온 키 구성 요소(BYOK)로 KMS 키를 만들었습니다. 그다음 팀이 연간 자동 교체를 켜려 했지만 옵션이 없습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Switch the key to a KMS-generated key, and enable automatic rotation.",
          "ko": "키를 KMS 생성 키로 바꾸고, 자동 교체를 켠다."
        },
        {
          "k": "B",
          "en": "Re-import the same key material every year.",
          "ko": "매년 같은 키 구성 요소를 다시 가져온다."
        },
        {
          "k": "C",
          "en": "Rotate manually: create a new imported key every year, and update the alias.",
          "ko": "수동으로 교체한다. 매년 새로 가져온 키를 만들고, 별칭을 갱신한다."
        },
        {
          "k": "D",
          "en": "Enable rotation by setting an expiration date on the key material.",
          "ko": "키 구성 요소에 만료일을 설정해 교체를 켠다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Automatic rotation is not supported for keys with **imported key material**. Rotate **manually** by creating a new KMS key with new material and pointing the **alias** to it.",
        "ko": "**가져온 키 구성 요소**가 있는 키는 자동 교체를 지원하지 않습니다. 새 구성 요소로 새 KMS 키를 만들고 **별칭**을 그쪽으로 바꿔 **수동으로** 교체합니다."
      },
      "why_wrong": {
        "A": {
          "en": "KMS-generated material breaks the policy that the company must generate the key material itself.",
          "ko": "KMS가 생성한 구성 요소는 회사가 직접 생성해야 한다는 정책에 어긋납니다."
        },
        "B": {
          "en": "Re-importing the same material does not change the key, so it is not rotation.",
          "ko": "같은 구성 요소를 다시 가져와도 키가 바뀌지 않아 교체가 아닙니다."
        },
        "D": {
          "en": "Expiration deletes the key material; it does not rotate the key.",
          "ko": "만료는 키 구성 요소를 삭제할 뿐 키를 교체하지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-56",
      "number": 56,
      "domain": "resilient",
      "tags": [
        "Amazon Route 53",
        "TTL",
        "Planned Cutover"
      ],
      "question": {
        "en": "Next Saturday, a company will move its website from on premises to AWS by changing a DNS record whose current TTL is 86,400 seconds. It wants most users to switch within minutes of the change and to be able to roll back quickly.\nWhich solution will meet these requirements?",
        "ko": "회사는 다음 주 토요일 현재 TTL이 86,400초인 DNS 레코드를 바꿔 웹사이트를 온프레미스에서 AWS로 옮깁니다. 변경 후 몇 분 안에 대부분 사용자가 전환되고, 빠르게 롤백할 수 있기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Lower the record's TTL to about 60 seconds at least a day before the cutover.",
          "ko": "전환 최소 하루 전에 레코드 TTL을 약 60초로 낮춘다."
        },
        {
          "k": "B",
          "en": "Change the record on Saturday, and lower the TTL at the same time.",
          "ko": "토요일에 레코드를 바꾸면서 동시에 TTL을 낮춘다."
        },
        {
          "k": "C",
          "en": "Raise the TTL to 7 days so that the change propagates more consistently.",
          "ko": "변경이 더 일관되게 전파되도록 TTL을 7일로 높인다."
        },
        {
          "k": "D",
          "en": "Create a second hosted zone for the domain with the new record.",
          "ko": "새 레코드가 있는 도메인용 두 번째 호스팅 영역을 만든다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Resolvers cache a record for its **TTL**. Lowering the TTL **well before** the cutover (at least the old TTL ahead) ensures that caches expire quickly when the record changes and when a rollback is needed.",
        "ko": "리졸버는 레코드를 **TTL** 동안 캐시합니다. 전환 **훨씬 전에**(최소 이전 TTL만큼 앞서) TTL을 낮추면, 레코드가 바뀔 때와 롤백할 때 캐시가 빨리 만료됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Resolvers still hold the old record for up to a day from before the change.",
          "ko": "리졸버는 변경 전부터 최대 하루 동안 이전 레코드를 계속 가집니다."
        },
        "C": {
          "en": "A longer TTL makes users keep the old record for even longer.",
          "ko": "TTL을 늘리면 사용자가 이전 레코드를 더 오래 씁니다."
        },
        "D": {
          "en": "A second hosted zone has no effect until the domain's name servers are changed.",
          "ko": "두 번째 호스팅 영역은 도메인 네임 서버를 바꾸기 전까지 효과가 없습니다."
        }
      }
    },
    {
      "id": "real9-v2-57",
      "number": 57,
      "domain": "secure",
      "tags": [
        "IAM",
        "iam:PassRole",
        "Privilege Escalation"
      ],
      "question": {
        "en": "Developers can launch EC2 instances and attach any IAM role. A security review found that one developer launched an instance with an administrator role and used it to gain administrator access. Developers must be able to attach only the app-instance-role.\nWhich solution will meet these requirements?",
        "ko": "개발자는 EC2 인스턴스를 띄우고 어떤 IAM 역할이든 붙일 수 있습니다. 보안 검토에서 한 개발자가 관리자 역할로 인스턴스를 띄워 관리자 권한을 얻은 사실이 나왔습니다. 개발자는 app-instance-role만 붙일 수 있어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Remove ec2:RunInstances from the developers' policy.",
          "ko": "개발자 정책에서 ec2:RunInstances를 제거한다."
        },
        {
          "k": "B",
          "en": "Require MFA for all EC2 API calls.",
          "ko": "모든 EC2 API 호출에 MFA를 요구한다."
        },
        {
          "k": "C",
          "en": "Attach a permissions boundary to the administrator role.",
          "ko": "관리자 역할에 권한 경계를 연결한다."
        },
        {
          "k": "D",
          "en": "Limit iam:PassRole to the app-instance-role.",
          "ko": "iam:PassRole을 app-instance-role로 제한한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Attaching a role to an instance requires **iam:PassRole** on that role. Limiting PassRole to the **app-instance-role ARN** prevents developers from passing more powerful roles.",
        "ko": "인스턴스에 역할을 붙이려면 그 역할에 대한 **iam:PassRole**이 필요합니다. PassRole을 **app-instance-role ARN**으로 제한하면 개발자가 더 강력한 역할을 넘기지 못합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Developers still need to launch instances.",
          "ko": "개발자는 여전히 인스턴스를 띄워야 합니다."
        },
        "B": {
          "en": "MFA confirms identity but does not limit which role is passed.",
          "ko": "MFA는 신원을 확인할 뿐 어떤 역할을 넘기는지는 제한하지 않습니다."
        },
        "C": {
          "en": "A boundary on the administrator role weakens that role for its real users.",
          "ko": "관리자 역할에 경계를 두면 실제 사용자에게도 그 역할이 약해집니다."
        }
      }
    },
    {
      "id": "real9-v2-58",
      "number": 58,
      "domain": "performance",
      "tags": [
        "Amazon Kinesis Video Streams",
        "Camera Ingestion",
        "Video Analytics"
      ],
      "question": {
        "en": "A smart city project must ingest live video from 5,000 traffic cameras, store it durably for playback, and feed it to computer vision analysis, without building or managing video ingestion servers.\nWhich solution will meet these requirements?",
        "ko": "스마트 시티 프로젝트는 교통 카메라 5,000대의 실시간 영상을 수집하고, 재생을 위해 내구성 있게 저장하며, 컴퓨터 비전 분석으로 보내야 합니다. 영상 수집 서버를 만들거나 관리하지 않으려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Stream video into Kinesis Data Streams, with each frame as a record.",
          "ko": "프레임마다 레코드로 Kinesis Data Streams에 영상을 스트리밍한다."
        },
        {
          "k": "B",
          "en": "Ingest the cameras with Amazon Kinesis Video Streams.",
          "ko": "Amazon Kinesis Video Streams로 카메라 영상을 수집한다."
        },
        {
          "k": "C",
          "en": "Upload one-minute video files from each camera directly to S3.",
          "ko": "카메라마다 1분짜리 영상 파일을 S3에 직접 올린다."
        },
        {
          "k": "D",
          "en": "Run RTSP servers on an EC2 Auto Scaling group.",
          "ko": "EC2 Auto Scaling 그룹에서 RTSP 서버를 실행한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Kinesis Video Streams** securely ingests live video from millions of devices, stores it durably with indexing for playback, and integrates with analytics such as Amazon Rekognition Video.",
        "ko": "**Kinesis Video Streams**는 수백만 대 기기의 실시간 영상을 안전하게 수집하고, 재생용 인덱싱과 함께 내구성 있게 저장하며, Amazon Rekognition Video 같은 분석과 통합됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Kinesis Data Streams records are small and not designed for video media.",
          "ko": "Kinesis Data Streams 레코드는 작고 영상 미디어용으로 설계되지 않았습니다."
        },
        "C": {
          "en": "File uploads are not live streaming and need custom indexing for playback.",
          "ko": "파일 업로드는 실시간 스트리밍이 아니고, 재생을 위해 직접 인덱싱해야 합니다."
        },
        "D": {
          "en": "RTSP servers are video ingestion servers the project wants to avoid.",
          "ko": "RTSP 서버는 프로젝트가 피하려는 영상 수집 서버입니다."
        }
      }
    },
    {
      "id": "real9-v2-59",
      "number": 59,
      "domain": "cost",
      "tags": [
        "Amazon EFS",
        "EFS Archive",
        "Cold Data"
      ],
      "question": {
        "en": "An EFS file system holds 80 TB of research data. About 60% of the files have not been accessed for over a year, but researchers must still be able to open any file through the same file system path.\nWhich solution will reduce storage costs the MOST?",
        "ko": "EFS 파일 시스템에 80TB의 연구 데이터가 있습니다. 파일의 약 60%는 1년 넘게 접근되지 않았지만, 연구원은 여전히 같은 파일 시스템 경로로 어떤 파일이든 열 수 있어야 합니다.\n스토리지 비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move the old files to S3 Glacier Deep Archive, and delete them from EFS.",
          "ko": "오래된 파일을 S3 Glacier Deep Archive로 옮기고, EFS에서 삭제한다."
        },
        {
          "k": "B",
          "en": "Switch the file system to Provisioned Throughput mode.",
          "ko": "파일 시스템을 프로비저닝된 처리량 모드로 바꾼다."
        },
        {
          "k": "C",
          "en": "Tier files to EFS Infrequent Access and Archive.",
          "ko": "파일을 EFS Infrequent Access와 Archive로 계층화한다."
        },
        {
          "k": "D",
          "en": "Replicate the file system to a cheaper Region.",
          "ko": "파일 시스템을 더 싼 리전으로 복제한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**EFS lifecycle management** moves files that are not accessed to **Infrequent Access** and then to **Archive**, the lowest-cost EFS class, while the files stay in the same file system path.",
        "ko": "**EFS 수명 주기 관리**는 접근되지 않는 파일을 **Infrequent Access**, 이어서 EFS의 가장 저렴한 클래스인 **Archive**로 옮기며, 파일은 같은 파일 시스템 경로에 그대로 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Files in Glacier can no longer be opened through the file system path.",
          "ko": "Glacier의 파일은 더 이상 파일 시스템 경로로 열 수 없습니다."
        },
        "B": {
          "en": "Throughput mode affects performance pricing, not storage prices.",
          "ko": "처리량 모드는 성능 가격에 영향을 줄 뿐 저장 가격과는 무관합니다."
        },
        "D": {
          "en": "Replication adds a second copy and more cost.",
          "ko": "복제는 두 번째 사본과 추가 비용을 만듭니다."
        }
      }
    },
    {
      "id": "real9-v2-60",
      "number": 60,
      "domain": "resilient",
      "tags": [
        "Amazon ECS",
        "Capacity Providers",
        "Managed Scaling"
      ],
      "question": {
        "en": "An ECS service on EC2 container instances adds tasks at peak times, but tasks stay PENDING because there are no container instances with free capacity. The Auto Scaling group scales on CPU, which does not track the pending tasks.\nWhich solution will meet these requirements?",
        "ko": "EC2 컨테이너 인스턴스 기반 ECS 서비스가 피크 때 작업 수를 늘리지만, 여유 용량 있는 컨테이너 인스턴스가 없어 작업이 PENDING 상태로 남습니다. Auto Scaling 그룹은 CPU로 확장하는데, 이는 대기 중인 작업을 반영하지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the desired count of the service.",
          "ko": "서비스의 원하는 개수를 늘린다."
        },
        {
          "k": "B",
          "en": "Lower the CPU target of the Auto Scaling group to 20%.",
          "ko": "Auto Scaling 그룹의 CPU 목표를 20%로 낮춘다."
        },
        {
          "k": "C",
          "en": "Change the tasks to the awsvpc network mode.",
          "ko": "작업을 awsvpc 네트워크 모드로 바꾼다."
        },
        {
          "k": "D",
          "en": "Use a capacity provider with managed scaling.",
          "ko": "관리형 확장이 있는 용량 공급자를 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "An **ECS capacity provider** with **managed scaling** scales the Auto Scaling group based on the capacity that tasks need, including pending tasks, so container instances are added when tasks cannot be placed.",
        "ko": "**관리형 확장**을 켠 **ECS 용량 공급자**는 대기 중인 작업을 포함해 작업에 필요한 용량에 따라 Auto Scaling 그룹을 확장하므로, 작업을 배치할 수 없을 때 컨테이너 인스턴스가 추가됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "More desired tasks would also stay pending.",
          "ko": "원하는 작업을 늘려도 역시 대기 상태로 남습니다."
        },
        "B": {
          "en": "CPU does not reflect tasks waiting for placement, so scaling stays inaccurate.",
          "ko": "CPU는 배치를 기다리는 작업을 반영하지 않아 확장이 여전히 부정확합니다."
        },
        "C": {
          "en": "Network mode does not add container instance capacity.",
          "ko": "네트워크 모드는 컨테이너 인스턴스 용량을 늘리지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-61",
      "number": 61,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Custom Key Store",
        "AWS CloudHSM"
      ],
      "question": {
        "en": "Regulations require encryption keys to reside in a single-tenant HSM that the company controls, but the company wants to keep using native encryption in AWS services such as S3 and EBS.\nWhich solution will meet these requirements?",
        "ko": "규정상 암호화 키는 회사가 통제하는 단일 테넌트 HSM에 있어야 하지만, 회사는 S3와 EBS 같은 AWS 서비스의 기본 암호화를 계속 쓰려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a KMS custom key store backed by CloudHSM.",
          "ko": "CloudHSM 기반 KMS 사용자 지정 키 저장소를 쓴다."
        },
        {
          "k": "B",
          "en": "Use KMS keys with imported key material.",
          "ko": "가져온 키 구성 요소가 있는 KMS 키를 쓴다."
        },
        {
          "k": "C",
          "en": "Use SSE-C for S3 and client-side encryption for EBS.",
          "ko": "S3에는 SSE-C, EBS에는 클라이언트 측 암호화를 쓴다."
        },
        {
          "k": "D",
          "en": "Use the default AWS managed keys for each service.",
          "ko": "서비스마다 기본 AWS 관리형 키를 쓴다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A KMS **custom key store** backed by **AWS CloudHSM** keeps key material in single-tenant HSMs that the company controls, while S3, EBS, and other services keep using KMS integration.",
        "ko": "**AWS CloudHSM** 기반 KMS **사용자 지정 키 저장소**는 회사가 통제하는 단일 테넌트 HSM에 키 구성 요소를 두면서, S3, EBS 등 서비스는 계속 KMS 통합을 씁니다."
      },
      "why_wrong": {
        "B": {
          "en": "Imported key material is still stored in the multi-tenant KMS HSMs.",
          "ko": "가져온 키 구성 요소도 여전히 다중 테넌트 KMS HSM에 저장됩니다."
        },
        "C": {
          "en": "EBS does not support client-side encryption natively, and keys would be managed outside AWS.",
          "ko": "EBS는 클라이언트 측 암호화를 기본 지원하지 않고, 키를 AWS 밖에서 관리해야 합니다."
        },
        "D": {
          "en": "AWS managed keys are in the shared KMS HSMs, not a single-tenant HSM.",
          "ko": "AWS 관리형 키는 단일 테넌트 HSM이 아니라 공유 KMS HSM에 있습니다."
        }
      }
    },
    {
      "id": "real9-v2-62",
      "number": 62,
      "domain": "performance",
      "tags": [
        "Amazon DynamoDB",
        "Sparse Index",
        "Efficient Queries"
      ],
      "question": {
        "en": "In an orders table with 500 million items, the application must quickly find the few thousand orders currently flagged for manual review. Scanning the table is too slow and expensive.\nWhich solution will meet these requirements?",
        "ko": "항목이 5억 개인 주문 테이블에서 현재 수동 검토로 표시된 수천 건의 주문을 빠르게 찾아야 합니다. 테이블 스캔은 너무 느리고 비쌉니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run a parallel Scan with a filter on the review flag.",
          "ko": "검토 플래그에 필터를 건 병렬 Scan을 실행한다."
        },
        {
          "k": "B",
          "en": "Add a DAX cluster to cache the Scan results.",
          "ko": "Scan 결과를 캐시하도록 DAX 클러스터를 추가한다."
        },
        {
          "k": "C",
          "en": "Store a review flag of true or false on every item, and index it.",
          "ko": "모든 항목에 true나 false 검토 플래그를 저장하고, 인덱스를 만든다."
        },
        {
          "k": "D",
          "en": "Add a ReviewNeeded attribute only to flagged items, with a GSI on it.",
          "ko": "표시된 항목에만 ReviewNeeded 속성을 더하고, 그 속성에 GSI를 만든다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **sparse index** includes only items that have the index key attribute. Setting **ReviewNeeded** only on flagged items (and removing it afterward) keeps the GSI small and fast to query.",
        "ko": "**희소 인덱스**는 인덱스 키 속성이 있는 항목만 포함합니다. 표시된 항목에만 **ReviewNeeded**를 두고(그 뒤 제거하면) GSI가 작고 빠르게 쿼리됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "A Scan still reads all 500 million items.",
          "ko": "Scan은 여전히 5억 개 항목을 모두 읽습니다."
        },
        "B": {
          "en": "Caching a full scan is still expensive and becomes stale quickly.",
          "ko": "전체 스캔을 캐시해도 여전히 비싸고 금방 오래된 데이터가 됩니다."
        },
        "C": {
          "en": "Indexing a value on every item creates a huge index with a hot partition for true and false.",
          "ko": "모든 항목의 값을 인덱싱하면 거대한 인덱스와 true·false의 핫 파티션이 생깁니다."
        }
      }
    },
    {
      "id": "real9-v2-63",
      "number": 63,
      "domain": "cost",
      "tags": [
        "Amazon DynamoDB",
        "Provisioned Capacity",
        "Steady Traffic"
      ],
      "question": {
        "en": "An on-demand DynamoDB table receives steady traffic of about 5,000 writes and 20,000 reads per second, 24/7, with little variation. The company wants to reduce the table's cost.\nWhich solution will meet these requirements?",
        "ko": "온디맨드 모드 DynamoDB 테이블이 24시간 내내 초당 약 5,000건 쓰기와 20,000건 읽기의 꾸준한 트래픽을 받으며, 변동은 거의 없습니다. 회사는 테이블 비용을 줄이려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change the table class to Standard-IA.",
          "ko": "테이블 클래스를 Standard-IA로 바꾼다."
        },
        {
          "k": "B",
          "en": "Use provisioned capacity with reserved capacity.",
          "ko": "예약 용량과 함께 프로비저닝 용량을 쓴다."
        },
        {
          "k": "C",
          "en": "Add a DAX cluster in front of the table.",
          "ko": "테이블 앞에 DAX 클러스터를 추가한다."
        },
        {
          "k": "D",
          "en": "Use strongly consistent reads for all requests.",
          "ko": "모든 요청에 강력한 일관성 읽기를 쓴다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "For steady, predictable traffic, **provisioned capacity** costs much less than on-demand, and **reserved capacity** discounts it further.",
        "ko": "꾸준하고 예측 가능한 트래픽에는 **프로비저닝 용량**이 온디맨드보다 훨씬 싸고, **예약 용량**이 더 할인해 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Standard-IA raises request prices, which dominate here.",
          "ko": "Standard-IA는 요청 가격을 올리는데, 여기서는 요청 비용이 대부분입니다."
        },
        "C": {
          "en": "DAX can reduce reads but adds a cluster and does not help writes.",
          "ko": "DAX는 읽기를 줄일 수 있지만 클러스터가 늘고 쓰기에는 도움이 되지 않습니다."
        },
        "D": {
          "en": "Strongly consistent reads cost twice as much as eventually consistent reads.",
          "ko": "강력한 일관성 읽기는 최종 일관성 읽기의 두 배 비용입니다."
        }
      }
    },
    {
      "id": "real9-v2-64",
      "number": 64,
      "domain": "secure",
      "tags": [
        "VPC Peering",
        "Security Group Referencing",
        "Cross-VPC Access"
      ],
      "question": {
        "en": "An application in VPC A must reach a database in VPC B through an existing VPC peering connection in the same Region. The security team wants the database security group to allow only the application's instances, even as their IP addresses change.\nWhich solution will meet these requirements?",
        "ko": "VPC A의 애플리케이션이 같은 리전의 기존 VPC 피어링 연결로 VPC B의 데이터베이스에 닿아야 합니다. 보안팀은 애플리케이션 인스턴스의 IP 주소가 바뀌어도 데이터베이스 보안 그룹이 그 인스턴스만 허용하기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Allow the entire CIDR range of VPC A in the database security group.",
          "ko": "데이터베이스 보안 그룹에서 VPC A의 CIDR 범위 전체를 허용한다."
        },
        {
          "k": "B",
          "en": "Allow the current private IP addresses of the instances, and update them weekly.",
          "ko": "인스턴스의 현재 프라이빗 IP 주소를 허용하고, 매주 갱신한다."
        },
        {
          "k": "C",
          "en": "Reference the application's security group from VPC A in the database security group.",
          "ko": "데이터베이스 보안 그룹에서 VPC A의 애플리케이션 보안 그룹을 참조한다."
        },
        {
          "k": "D",
          "en": "Replace the peering connection with a transit gateway.",
          "ko": "피어링 연결을 전송 게이트웨이로 바꾼다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Across a **same-Region VPC peering** connection, a security group rule can **reference a security group in the peer VPC**, so only members of that group are allowed, whatever their IPs.",
        "ko": "**같은 리전 VPC 피어링** 연결에서는 보안 그룹 규칙이 **피어 VPC의 보안 그룹을 참조**할 수 있어, IP와 관계없이 그 그룹의 구성원만 허용됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "The whole CIDR allows every resource in VPC A, not only the application.",
          "ko": "CIDR 전체는 애플리케이션만이 아니라 VPC A의 모든 리소스를 허용합니다."
        },
        "B": {
          "en": "Manual IP updates are error-prone and break when instances scale.",
          "ko": "수동 IP 갱신은 실수가 잦고, 인스턴스가 확장되면 깨집니다."
        },
        "D": {
          "en": "Changing to a transit gateway is not needed and does not support security group referencing in the same way.",
          "ko": "전송 게이트웨이로 바꿀 필요가 없고, 같은 방식의 보안 그룹 참조도 지원하지 않습니다."
        }
      }
    },
    {
      "id": "real9-v2-65",
      "number": 65,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Site-to-Site VPN",
        "Redundant Tunnels",
        "BGP"
      ],
      "question": {
        "en": "A branch office connects to a VPC with a single Site-to-Site VPN connection, but the customer gateway configures only one of the two tunnels. During AWS maintenance on that tunnel, the branch lost connectivity.\nWhich combination of changes will improve resilience? (Choose two.)",
        "ko": "지점이 Site-to-Site VPN 연결 하나로 VPC에 연결되지만, 고객 게이트웨이에는 터널 두 개 중 하나만 구성되어 있습니다. AWS가 그 터널을 유지 관리하는 동안 지점의 연결이 끊겼습니다.\n복원력을 개선하는 변경 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the bandwidth of the branch's internet connection.",
          "ko": "지점 인터넷 연결의 대역폭을 늘린다."
        },
        {
          "k": "B",
          "en": "Configure both tunnels on the customer gateway.",
          "ko": "고객 게이트웨이에 두 터널을 모두 구성한다."
        },
        {
          "k": "C",
          "en": "Replace the VPN with a VPC peering connection to the branch.",
          "ko": "VPN을 지점과의 VPC 피어링 연결로 바꾼다."
        },
        {
          "k": "D",
          "en": "Use static routing with only one route to the active tunnel.",
          "ko": "활성 터널로 가는 경로 하나만 있는 정적 라우팅을 쓴다."
        },
        {
          "k": "E",
          "en": "Use dynamic routing with BGP so that traffic fails over between tunnels.",
          "ko": "터널 간에 트래픽이 장애 조치되도록 BGP 동적 라우팅을 쓴다."
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "Each Site-to-Site VPN connection has **two tunnels** in different AZs. Configuring **both tunnels** and using **BGP** dynamic routing lets traffic move to the other tunnel automatically during maintenance or failure.",
        "ko": "Site-to-Site VPN 연결마다 서로 다른 AZ에 **터널 두 개**가 있습니다. **두 터널을 모두** 구성하고 **BGP** 동적 라우팅을 쓰면 유지 관리나 장애 중 트래픽이 자동으로 다른 터널로 옮겨집니다."
      },
      "why_wrong": {
        "A": {
          "en": "More bandwidth does not help when the only configured tunnel is down.",
          "ko": "유일하게 구성된 터널이 다운되면 대역폭을 늘려도 도움이 되지 않습니다."
        },
        "C": {
          "en": "VPC peering connects VPCs, not on-premises offices.",
          "ko": "VPC 피어링은 VPC끼리 연결할 뿐 온프레미스 사무실은 연결하지 않습니다."
        },
        "D": {
          "en": "A single static route to one tunnel provides no failover.",
          "ko": "터널 하나로 가는 정적 경로 하나는 장애 조치를 제공하지 않습니다."
        }
      }
    }
  ]
});

// 실전 시험 세트로도 등록 (문항 순서 그대로)
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "real9",
  title: "실전 모의고사 20",
  note: "실전 난이도 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
