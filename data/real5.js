/* 실전 모의고사 16
 * 실제 SAA-C03 출제 범위·난이도 분포를 따라 새로 만든 실전형 세트 (오답 통계와 무관하게 전 범위를 고르게 출제).
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 *
 * 파일 이름이 exam*.js 가 아니므로 scripts/build-mock-exams.js 의 원본 풀에 섞이지 않는다
 * (기존 실전 모의고사 배치와 응시 기록이 그대로 유지됨). index.html 에서 mock-exams.js 다음에 로드한다.
 */
window.SAA_EXAMS = window.SAA_EXAMS || [];
window.SAA_EXAMS.push({
  "id": "real5",
  "title": "실전 모의고사 16",
  "note": "실전 난이도 · 65문항",
  "questions": [
    {
      "id": "real5-1",
      "number": 1,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Static Website",
        "HTTPS",
        "Custom Domain"
      ],
      "question": {
        "en": "A company hosts a static marketing site in a private S3 bucket and wants it served at https://www.example.com with a free TLS certificate, keeping the bucket private.\nWhich actions should be taken? (Choose two.)",
        "ko": "회사는 비공개 S3 버킷에 정적 마케팅 사이트를 두고, 무료 TLS 인증서로 https://www.example.com에서 제공하되 버킷은 비공개로 유지하려 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Upload the certificate to the S3 bucket",
          "ko": "인증서를 S3 버킷에 업로드한다"
        },
        {
          "k": "B",
          "en": "Create a CloudFront distribution with the bucket as an origin using origin access control, the certificate, and the alternate domain name",
          "ko": "OAC로 버킷을 원본으로 두고 인증서와 대체 도메인 이름을 설정한 CloudFront 배포를 만든다"
        },
        {
          "k": "C",
          "en": "Request an ACM public certificate for www.example.com in us-east-1",
          "ko": "us-east-1에서 www.example.com용 ACM 퍼블릭 인증서를 요청한다"
        },
        {
          "k": "D",
          "en": "Make the bucket public",
          "ko": "버킷을 공개한다"
        },
        {
          "k": "E",
          "en": "Enable S3 static website hosting with HTTPS",
          "ko": "HTTPS로 S3 정적 웹사이트 호스팅을 켠다"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": {
        "en": "CloudFront needs an **ACM certificate in us-east-1**, and **OAC** lets CloudFront read the private bucket. A Route 53 alias record then points the domain to the distribution.",
        "ko": "CloudFront에는 **us-east-1의 ACM 인증서**가 필요하고, **OAC**로 CloudFront가 비공개 버킷을 읽습니다. 그다음 Route 53 별칭 레코드로 도메인을 배포에 연결합니다."
      },
      "why_wrong": {
        "A": {
          "en": "S3 does not use certificates stored as objects.",
          "ko": "S3는 객체로 저장한 인증서를 쓰지 않습니다."
        },
        "D": {
          "en": "The bucket must stay private.",
          "ko": "버킷은 비공개여야 합니다."
        },
        "E": {
          "en": "S3 website endpoints do not support HTTPS.",
          "ko": "S3 웹사이트 엔드포인트는 HTTPS를 지원하지 않습니다."
        }
      }
    },
    {
      "id": "real5-2",
      "number": 2,
      "domain": "performance",
      "tags": [
        "Amazon EMR Serverless",
        "Apache Spark",
        "No Cluster Management"
      ],
      "question": {
        "en": "A data team runs Spark jobs a few times per day with very different sizes. Sizing and tuning EMR clusters for each job wastes time, and idle clusters waste money.\nWhich solution lets the team run Spark jobs with automatic scaling and no cluster management?",
        "ko": "데이터팀은 크기가 제각각인 Spark 작업을 하루에 몇 번 실행합니다. 작업마다 EMR 클러스터 크기를 정하고 튜닝하느라 시간이 들고, 놀고 있는 클러스터는 돈을 낭비합니다.\n클러스터 관리 없이 자동 확장으로 Spark 작업을 실행하게 하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A larger, always-on EMR cluster",
          "ko": "더 큰 상시 EMR 클러스터"
        },
        {
          "k": "B",
          "en": "Amazon RDS",
          "ko": "Amazon RDS"
        },
        {
          "k": "C",
          "en": "Amazon EMR Serverless",
          "ko": "Amazon EMR Serverless"
        },
        {
          "k": "D",
          "en": "AWS Lambda",
          "ko": "AWS Lambda"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**EMR Serverless** runs Spark and Hive applications without provisioning clusters, scaling workers automatically for each job and charging only for resources used.",
        "ko": "**EMR Serverless**는 클러스터를 프로비저닝하지 않고 Spark와 Hive 애플리케이션을 실행하며, 작업마다 워커를 자동 확장하고 사용한 리소스만 과금합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Still requires sizing and wastes idle time.",
          "ko": "여전히 크기를 정해야 하고 유휴 시간이 낭비됩니다."
        },
        "B": {
          "en": "A relational database.",
          "ko": "관계형 DB입니다."
        },
        "D": {
          "en": "Not a Spark runtime; 15-minute limit.",
          "ko": "Spark 런타임이 아니고 15분 제한이 있습니다."
        }
      }
    },
    {
      "id": "real5-3",
      "number": 3,
      "domain": "resilient",
      "tags": [
        "Amazon S3",
        "Amazon EventBridge",
        "Event Filtering"
      ],
      "question": {
        "en": "Several independent teams want to react to objects created in an S3 bucket: one team only for .csv files, another for objects over 1 GB, and a third for everything. More teams will join later, and adding a consumer must not affect others.\nWhich solution is MOST flexible?",
        "ko": "여러 독립 팀이 S3 버킷에 생성되는 객체에 반응하려 합니다. 한 팀은 .csv 파일만, 다른 팀은 1GB가 넘는 객체만, 세 번째 팀은 전부를 원합니다. 나중에 팀이 더 늘어나며, 소비자를 추가해도 다른 팀에 영향이 없어야 합니다.\n가장 유연한 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Have each team poll the bucket with ListObjects",
          "ko": "팀마다 ListObjects로 버킷을 폴링한다"
        },
        {
          "k": "B",
          "en": "Enable Amazon EventBridge notifications on the bucket and create a separate EventBridge rule with content filtering for each team",
          "ko": "버킷에서 Amazon EventBridge 알림을 켜고, 팀마다 콘텐츠 필터링 EventBridge 규칙을 따로 만든다"
        },
        {
          "k": "C",
          "en": "Replicate the bucket to each team's account",
          "ko": "버킷을 팀마다의 계정으로 복제한다"
        },
        {
          "k": "D",
          "en": "Configure one S3 event notification that invokes a single Lambda function, which calls each team",
          "ko": "Lambda 함수 하나를 호출하는 S3 이벤트 알림을 구성하고, 그 함수가 각 팀을 호출한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "With **EventBridge**, S3 events go to an event bus where each team has its **own rule** with advanced filtering (suffix, size and more), and up to five targets per rule; teams are fully decoupled.",
        "ko": "**EventBridge**를 쓰면 S3 이벤트가 이벤트 버스로 가고, 팀마다 고급 필터링(접미사, 크기 등)이 있는 **자기 규칙**을 두며 규칙당 대상도 최대 5개입니다. 팀끼리 완전히 분리됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Inefficient polling with delays.",
          "ko": "지연이 있는 비효율적인 폴링입니다."
        },
        "C": {
          "en": "Expensive and still needs event handling.",
          "ko": "비싸고 여전히 이벤트 처리가 필요합니다."
        },
        "D": {
          "en": "A single function couples all teams together.",
          "ko": "함수 하나가 모든 팀을 묶어 결합됩니다."
        }
      }
    },
    {
      "id": "real5-4",
      "number": 4,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Envelope Encryption",
        "Data Keys"
      ],
      "question": {
        "en": "An application must encrypt 2 GB files with a KMS key before storing them on premises. A developer's call to the KMS Encrypt API fails because of the payload size.\nWhat should the developer do?",
        "ko": "애플리케이션은 2GB 파일을 KMS 키로 암호화한 뒤 온프레미스에 저장해야 합니다. 개발자가 KMS Encrypt API를 호출했는데 페이로드 크기 때문에 실패합니다.\n개발자는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use envelope encryption: call GenerateDataKey, encrypt the file locally with the plaintext data key, and store the encrypted data key with the file",
          "ko": "봉투 암호화를 쓴다. GenerateDataKey를 호출해 평문 데이터 키로 로컬에서 파일을 암호화하고, 암호화된 데이터 키를 파일과 함께 저장한다"
        },
        {
          "k": "B",
          "en": "Upload the file to S3 first and download it again",
          "ko": "파일을 먼저 S3에 올렸다가 다시 내려받는다"
        },
        {
          "k": "C",
          "en": "Split the file into 4 KB chunks and call Encrypt for each",
          "ko": "파일을 4KB 조각으로 나눠 조각마다 Encrypt를 호출한다"
        },
        {
          "k": "D",
          "en": "Request a quota increase for the Encrypt API payload",
          "ko": "Encrypt API 페이로드 할당량 증가를 요청한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "KMS **Encrypt** accepts at most **4 KB**. **Envelope encryption** uses a KMS-generated **data key** to encrypt large data locally; only the small data key is protected by KMS.",
        "ko": "KMS **Encrypt**는 최대 **4KB**만 받습니다. **봉투 암호화**는 KMS가 만든 **데이터 키**로 큰 데이터를 로컬에서 암호화하고, 작은 데이터 키만 KMS로 보호합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Does not encrypt the file for on-premises storage.",
          "ko": "온프레미스 저장용으로 파일을 암호화하지 않습니다."
        },
        "C": {
          "en": "Hundreds of thousands of calls; slow, costly and throttled.",
          "ko": "수십만 번 호출해야 해서 느리고 비싸고 스로틀링됩니다."
        },
        "D": {
          "en": "The 4 KB limit cannot be raised.",
          "ko": "4KB 한도는 늘릴 수 없습니다."
        }
      }
    },
    {
      "id": "real5-5",
      "number": 5,
      "domain": "performance",
      "tags": [
        "Amazon RDS",
        "Performance Insights",
        "Query Tuning"
      ],
      "question": {
        "en": "An Amazon RDS for PostgreSQL database has periods of high latency. The team cannot tell whether the cause is CPU, locks, I/O or specific SQL statements, and wants to identify the top waits and the queries responsible.\nWhich tool should be used?",
        "ko": "Amazon RDS for PostgreSQL DB에 지연이 높은 시간대가 있습니다. 팀은 원인이 CPU, 잠금, I/O, 특정 SQL 문 중 무엇인지 알 수 없고, 주요 대기 이벤트와 책임 쿼리를 찾고 싶어 합니다.\n어떤 도구를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon RDS Performance Insights (with CloudWatch Database Insights)",
          "ko": "Amazon RDS Performance Insights(CloudWatch Database Insights 포함)"
        },
        {
          "k": "B",
          "en": "AWS X-Ray",
          "ko": "AWS X-Ray"
        },
        {
          "k": "C",
          "en": "VPC Flow Logs",
          "ko": "VPC 흐름 로그"
        },
        {
          "k": "D",
          "en": "AWS CloudTrail",
          "ko": "AWS CloudTrail"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Performance Insights** visualizes database load by wait events, SQL statements, hosts and users, making it easy to find the queries and bottlenecks causing latency.",
        "ko": "**Performance Insights**는 DB 부하를 대기 이벤트, SQL 문, 호스트, 사용자별로 보여 주어 지연을 일으키는 쿼리와 병목을 쉽게 찾게 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Traces application requests, not database internals.",
          "ko": "애플리케이션 요청 추적이지 DB 내부가 아닙니다."
        },
        "C": {
          "en": "Network metadata only.",
          "ko": "네트워크 메타데이터뿐입니다."
        },
        "D": {
          "en": "Records API calls, not query performance.",
          "ko": "API 호출 기록이지 쿼리 성능과 무관합니다."
        }
      }
    },
    {
      "id": "real5-6",
      "number": 6,
      "domain": "cost",
      "tags": [
        "AWS Cost Explorer",
        "Savings Plans Recommendations",
        "Commitment Planning"
      ],
      "question": {
        "en": "A company has run a mix of EC2, Fargate and Lambda workloads for a year and now wants to buy Savings Plans. It is unsure how much hourly commitment to buy and wants a recommendation based on its actual usage history.\nWhat should it use?",
        "ko": "회사는 1년 동안 EC2, Fargate, Lambda 워크로드를 섞어 운영했고 이제 Savings Plans를 사려 합니다. 시간당 약정을 얼마나 살지 몰라 실제 사용 이력에 기반한 권장 사항을 원합니다.\n무엇을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Budgets",
          "ko": "AWS Budgets"
        },
        {
          "k": "B",
          "en": "AWS Trusted Advisor security checks",
          "ko": "AWS Trusted Advisor 보안 점검"
        },
        {
          "k": "C",
          "en": "AWS Pricing Calculator",
          "ko": "AWS 요금 계산기"
        },
        {
          "k": "D",
          "en": "AWS Cost Explorer Savings Plans purchase recommendations",
          "ko": "AWS Cost Explorer의 Savings Plans 구매 권장 사항"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Cost Explorer** analyzes past usage and recommends a Savings Plans hourly commitment, term and payment option with estimated savings.",
        "ko": "**Cost Explorer**는 과거 사용량을 분석해 Savings Plans의 시간당 약정, 기간, 결제 옵션을 예상 절감액과 함께 권장합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Tracks spending against budgets.",
          "ko": "예산 대비 지출을 추적합니다."
        },
        "B": {
          "en": "Security checks do not recommend commitments.",
          "ko": "보안 점검은 약정을 권장하지 않습니다."
        },
        "C": {
          "en": "Estimates planned architectures, not historical usage.",
          "ko": "계획한 아키텍처를 추정할 뿐 과거 사용량을 보지 않습니다."
        }
      }
    },
    {
      "id": "real5-7",
      "number": 7,
      "domain": "resilient",
      "tags": [
        "Amazon EKS",
        "Multi-AZ",
        "Node Autoscaling"
      ],
      "question": {
        "en": "A company runs microservices on Amazon EKS. Today all worker nodes are in one AZ and node capacity is fixed, so pods stay Pending during spikes and the cluster would stop if the AZ failed.\nWhich change improves resilience the MOST?",
        "ko": "회사는 Amazon EKS에서 마이크로서비스를 운영합니다. 현재 모든 워커 노드가 한 AZ에 있고 노드 용량이 고정되어, 급증 때 파드가 Pending 상태로 남고 AZ가 장애 나면 클러스터가 멈춥니다.\n복원력을 가장 크게 높이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use managed node groups spread across multiple AZs with node autoscaling (Karpenter or Cluster Autoscaler), and spread pods across zones",
          "ko": "여러 AZ에 걸친 관리형 노드 그룹과 노드 자동 확장(Karpenter 또는 Cluster Autoscaler)을 쓰고, 파드를 영역별로 분산한다"
        },
        {
          "k": "B",
          "en": "Move to a single EC2 instance running Docker",
          "ko": "Docker를 실행하는 EC2 인스턴스 하나로 옮긴다"
        },
        {
          "k": "C",
          "en": "Increase pod replicas only",
          "ko": "파드 복제본만 늘린다"
        },
        {
          "k": "D",
          "en": "Use larger nodes in the same AZ",
          "ko": "같은 AZ에서 더 큰 노드를 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Nodes in **multiple AZs** survive an AZ outage, **node autoscaling** adds capacity for Pending pods, and **topology spread constraints** keep replicas in different zones.",
        "ko": "**여러 AZ**의 노드는 AZ 장애를 견디고, **노드 자동 확장**은 Pending 파드용 용량을 추가하며, **토폴로지 분산 제약**은 복제본을 서로 다른 영역에 둡니다."
      },
      "why_wrong": {
        "B": {
          "en": "Single point of failure.",
          "ko": "단일 장애 지점입니다."
        },
        "C": {
          "en": "More replicas cannot schedule without capacity, and still one AZ.",
          "ko": "용량이 없으면 복제본이 스케줄되지 않고 여전히 단일 AZ입니다."
        },
        "D": {
          "en": "Still a single AZ.",
          "ko": "여전히 단일 AZ입니다."
        }
      }
    },
    {
      "id": "real5-8",
      "number": 8,
      "domain": "secure",
      "tags": [
        "AWS Client VPN",
        "Remote Access",
        "Active Directory"
      ],
      "question": {
        "en": "A company's remote employees need secure access from their laptops to internal applications in several private VPC subnets. Users must authenticate with their existing Active Directory credentials, and the company does not want to manage VPN servers.\nWhich solution meets these requirements?",
        "ko": "회사 원격 근무자는 노트북에서 여러 프라이빗 VPC 서브넷의 내부 애플리케이션에 안전하게 접근해야 합니다. 사용자는 기존 Active Directory 자격 증명으로 인증해야 하고, 회사는 VPN 서버를 관리하고 싶지 않습니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "OpenVPN on an EC2 instance",
          "ko": "EC2 인스턴스의 OpenVPN"
        },
        {
          "k": "B",
          "en": "AWS Site-to-Site VPN from each laptop",
          "ko": "노트북마다 AWS Site-to-Site VPN"
        },
        {
          "k": "C",
          "en": "AWS Client VPN endpoint with Active Directory authentication through AWS Directory Service",
          "ko": "AWS Directory Service로 Active Directory 인증을 하는 AWS Client VPN 엔드포인트"
        },
        {
          "k": "D",
          "en": "A public ALB in front of the internal applications",
          "ko": "내부 애플리케이션 앞의 퍼블릭 ALB"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS Client VPN** is a managed, scalable OpenVPN-based service for individual users, and it supports **Active Directory** authentication through Directory Service.",
        "ko": "**AWS Client VPN**은 개인 사용자용 관리형·확장형 OpenVPN 기반 서비스이며, Directory Service를 통한 **Active Directory** 인증을 지원합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A self-managed VPN server, which they want to avoid.",
          "ko": "피하려는 직접 관리형 VPN 서버입니다."
        },
        "B": {
          "en": "Site-to-Site VPN connects networks, not individual laptops.",
          "ko": "Site-to-Site VPN은 네트워크끼리 연결할 뿐 개별 노트북용이 아닙니다."
        },
        "D": {
          "en": "Exposes internal apps to the internet.",
          "ko": "내부 앱을 인터넷에 노출합니다."
        }
      }
    },
    {
      "id": "real5-9",
      "number": 9,
      "domain": "cost",
      "tags": [
        "Amazon SQS",
        "Batching",
        "Request Charges"
      ],
      "question": {
        "en": "A producer sends 3 billion small messages per month to an SQS queue one message per API call, and consumers receive one message per call. SQS request charges are now significant.\nWhich change reduces SQS cost the MOST?",
        "ko": "생산자가 매월 작은 메시지 30억 개를 API 호출당 메시지 하나씩 SQS 대기열에 보내고, 소비자도 호출당 하나씩 받습니다. 이제 SQS 요청 요금이 상당합니다.\nSQS 비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Switch to a FIFO queue",
          "ko": "FIFO 대기열로 바꾼다"
        },
        {
          "k": "B",
          "en": "Enable server-side encryption",
          "ko": "서버 측 암호화를 켠다"
        },
        {
          "k": "C",
          "en": "Use SendMessageBatch and ReceiveMessage with up to 10 messages per request, plus long polling",
          "ko": "요청당 최대 10개 메시지로 SendMessageBatch와 ReceiveMessage를 쓰고 긴 폴링도 쓴다"
        },
        {
          "k": "D",
          "en": "Increase the visibility timeout",
          "ko": "가시성 제한 시간을 늘린다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "SQS bills per request (each 64 KB chunk). **Batching up to 10 messages** per send and receive call, and **long polling** to avoid empty receives, can cut requests by up to about 90%.",
        "ko": "SQS는 요청(64KB 단위)마다 과금합니다. 보내기·받기 호출마다 **최대 10개 메시지를 묶고**, **긴 폴링**으로 빈 응답을 없애면 요청 수를 최대 약 90% 줄일 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "FIFO requests cost more.",
          "ko": "FIFO 요청이 더 비쌉니다."
        },
        "B": {
          "en": "May add KMS costs.",
          "ko": "KMS 비용이 생길 수 있습니다."
        },
        "D": {
          "en": "Does not reduce requests.",
          "ko": "요청 수가 줄지 않습니다."
        }
      }
    },
    {
      "id": "real5-10",
      "number": 10,
      "domain": "resilient",
      "tags": [
        "Elastic Load Balancing",
        "Cross-Zone Load Balancing",
        "Uneven Distribution"
      ],
      "question": {
        "en": "A Network Load Balancer has targets in two AZs: 2 instances in AZ-a and 8 instances in AZ-b. Clients are spread evenly across the two AZ IP addresses, and the 2 instances in AZ-a are overloaded while AZ-b instances are mostly idle.\nWhat should be changed?",
        "ko": "Network Load Balancer의 대상이 두 AZ에 있습니다. AZ-a에 2대, AZ-b에 8대입니다. 클라이언트는 두 AZ IP에 고르게 퍼져 있어, AZ-a의 2대는 과부하인데 AZ-b 인스턴스는 대부분 놀고 있습니다.\n무엇을 바꿔야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable sticky sessions",
          "ko": "고정 세션을 켠다"
        },
        {
          "k": "B",
          "en": "Enable cross-zone load balancing on the NLB",
          "ko": "NLB에서 교차 영역 로드 밸런싱을 켠다"
        },
        {
          "k": "C",
          "en": "Increase the health check interval",
          "ko": "상태 확인 간격을 늘린다"
        },
        {
          "k": "D",
          "en": "Use a larger NLB",
          "ko": "더 큰 NLB를 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "With **cross-zone load balancing**, each load balancer node distributes traffic across all registered targets in all enabled AZs. It is off by default for NLBs and on for ALBs.",
        "ko": "**교차 영역 로드 밸런싱**을 켜면 로드 밸런서 노드마다 활성화된 모든 AZ의 모든 대상에 트래픽을 분산합니다. NLB는 기본 꺼짐, ALB는 기본 켜짐입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Pins clients to targets; makes imbalance worse.",
          "ko": "클라이언트를 대상에 고정해 불균형이 심해집니다."
        },
        "C": {
          "en": "Unrelated to distribution.",
          "ko": "분산과 무관합니다."
        },
        "D": {
          "en": "NLBs scale automatically; there is no size setting.",
          "ko": "NLB는 자동 확장되며 크기 설정이 없습니다."
        }
      }
    },
    {
      "id": "real5-11",
      "number": 11,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon Redshift",
        "Distribution and Sort Keys",
        "Concurrency Scaling"
      ],
      "question": {
        "en": "A Redshift data warehouse has slow queries that join two large fact and dimension tables on customer_id and filter by date. At month end, hundreds of analysts run queries at the same time and queries wait in queues.\nWhich actions will improve performance? (Choose two.)",
        "ko": "Redshift 데이터 웨어하우스에서 큰 팩트 테이블과 차원 테이블을 customer_id로 조인하고 날짜로 필터링하는 쿼리가 느립니다. 월말에는 분석가 수백 명이 동시에 쿼리를 실행해 쿼리가 대기열에서 기다립니다.\n성능을 개선하는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the tables as CSV in S3",
          "ko": "테이블을 S3에 CSV로 저장한다"
        },
        {
          "k": "B",
          "en": "Disable compression on all columns",
          "ko": "모든 열의 압축을 끈다"
        },
        {
          "k": "C",
          "en": "Use a single-node cluster",
          "ko": "단일 노드 클러스터를 쓴다"
        },
        {
          "k": "D",
          "en": "Enable concurrency scaling for the cluster's queues",
          "ko": "클러스터 대기열에 동시성 확장을 켠다"
        },
        {
          "k": "E",
          "en": "Use customer_id as the distribution key for the joined tables and date as the sort key",
          "ko": "조인하는 테이블의 분산 키를 customer_id로, 정렬 키를 날짜로 둔다"
        }
      ],
      "answer": [
        "D",
        "E"
      ],
      "explanation": {
        "en": "A matching **distribution key** co-locates joined rows on the same slices, and a **sort key** on date enables zone-map pruning. **Concurrency scaling** adds transient capacity for bursts of concurrent queries.",
        "ko": "같은 **분산 키**를 쓰면 조인되는 행이 같은 슬라이스에 놓이고, 날짜 **정렬 키**로 존 맵 가지치기가 됩니다. **동시성 확장**은 동시 쿼리 급증 때 임시 용량을 추가합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Slower than native columnar storage.",
          "ko": "기본 컬럼형 스토리지보다 느립니다."
        },
        "B": {
          "en": "Increases I/O and slows queries.",
          "ko": "I/O가 늘어 쿼리가 느려집니다."
        },
        "C": {
          "en": "Reduces capacity.",
          "ko": "용량이 줄어듭니다."
        }
      }
    },
    {
      "id": "real5-12",
      "number": 12,
      "domain": "cost",
      "tags": [
        "Amazon SageMaker",
        "Managed Spot Training",
        "Checkpointing"
      ],
      "question": {
        "en": "A team trains ML models on Amazon SageMaker for several hours at a time using On-Demand instances. Training jobs can save checkpoints to S3 and resume. The team wants to cut training costs significantly.\nWhich option should be used?",
        "ko": "팀은 Amazon SageMaker에서 온디맨드 인스턴스로 한 번에 몇 시간씩 ML 모델을 학습시킵니다. 학습 작업은 S3에 체크포인트를 저장하고 재개할 수 있습니다. 학습 비용을 크게 줄이려 합니다.\n어떤 옵션을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run training on a notebook instance",
          "ko": "노트북 인스턴스에서 학습을 실행한다"
        },
        {
          "k": "B",
          "en": "Enable managed spot training with checkpointing",
          "ko": "체크포인트와 함께 관리형 스팟 학습을 켠다"
        },
        {
          "k": "C",
          "en": "Buy EC2 Reserved Instances",
          "ko": "EC2 예약 인스턴스를 구매한다"
        },
        {
          "k": "D",
          "en": "Use larger instances to finish faster",
          "ko": "더 큰 인스턴스로 빨리 끝낸다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Managed spot training** runs SageMaker training on Spot capacity for up to about 90% savings, and **checkpointing** lets interrupted jobs resume.",
        "ko": "**관리형 스팟 학습**은 SageMaker 학습을 스팟 용량에서 실행해 최대 약 90%를 절감하고, **체크포인트**로 중단된 작업을 재개합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Not designed for large training jobs and not cheaper.",
          "ko": "대규모 학습용이 아니고 더 싸지도 않습니다."
        },
        "C": {
          "en": "EC2 RIs do not apply to SageMaker.",
          "ko": "EC2 RI는 SageMaker에 적용되지 않습니다."
        },
        "D": {
          "en": "May not reduce total cost.",
          "ko": "총비용이 줄지 않을 수 있습니다."
        }
      }
    },
    {
      "id": "real5-13",
      "number": 13,
      "domain": "resilient",
      "tags": [
        "AWS DataSync",
        "Amazon EFS",
        "Scheduled Transfer"
      ],
      "question": {
        "en": "A company is migrating a 30 TB on-premises NFS file share to Amazon EFS. Users keep working on the share until cutover, so changed files must be copied periodically, with integrity verification, and with minimal scripting.\nWhich solution meets these requirements?",
        "ko": "회사는 30TB 온프레미스 NFS 파일 공유를 Amazon EFS로 마이그레이션합니다. 사용자가 전환 전까지 공유에서 계속 작업하므로, 변경된 파일을 무결성 검증과 함께 주기적으로 복사해야 하며 스크립트는 최소화해야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Snowball Edge every week",
          "ko": "매주 AWS Snowball Edge"
        },
        {
          "k": "B",
          "en": "AWS Transfer Family",
          "ko": "AWS Transfer Family"
        },
        {
          "k": "C",
          "en": "rsync from a cron job over VPN",
          "ko": "VPN 위에서 cron 작업으로 rsync"
        },
        {
          "k": "D",
          "en": "An AWS DataSync agent on premises with a scheduled task from the NFS share to EFS with data verification enabled",
          "ko": "온프레미스 AWS DataSync 에이전트와 데이터 검증을 켠, NFS 공유에서 EFS로 가는 예약 작업"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**DataSync** transfers only changed data on a schedule, verifies integrity, handles retries and metadata, and writes directly to EFS.",
        "ko": "**DataSync**는 일정에 따라 변경된 데이터만 전송하고, 무결성을 검증하며, 재시도와 메타데이터를 처리하고, EFS에 바로 씁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Too slow for frequent incremental syncs.",
          "ko": "잦은 증분 동기화에는 너무 느립니다."
        },
        "B": {
          "en": "Provides SFTP/FTP endpoints, not file share synchronization.",
          "ko": "SFTP/FTP 엔드포인트를 제공할 뿐 파일 공유 동기화 도구가 아닙니다."
        },
        "C": {
          "en": "Custom scripting and manual error handling.",
          "ko": "스크립트를 직접 짜고 오류도 직접 처리해야 합니다."
        }
      }
    },
    {
      "id": "real5-14",
      "number": 14,
      "domain": "secure",
      "tags": [
        "Amazon CloudWatch Logs",
        "Log Group Encryption",
        "AWS KMS"
      ],
      "question": {
        "en": "Application logs in CloudWatch Logs may contain sensitive identifiers. Compliance requires the log data to be encrypted with a customer managed KMS key that the security team controls.\nWhat should be done?",
        "ko": "CloudWatch Logs의 애플리케이션 로그에 민감한 식별자가 들어 있을 수 있습니다. 규정상 로그 데이터를 보안팀이 통제하는 고객 관리형 KMS 키로 암호화해야 합니다.\n무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 default encryption",
          "ko": "S3 기본 암호화를 켠다"
        },
        {
          "k": "B",
          "en": "Associate the customer managed KMS key with the log groups, with a key policy that allows the CloudWatch Logs service to use it",
          "ko": "CloudWatch Logs 서비스가 쓸 수 있게 허용한 키 정책의 고객 관리형 KMS 키를 로그 그룹에 연결한다"
        },
        {
          "k": "C",
          "en": "Nothing; CloudWatch Logs cannot use KMS keys",
          "ko": "아무것도 안 한다. CloudWatch Logs는 KMS 키를 쓸 수 없다"
        },
        {
          "k": "D",
          "en": "Encrypt the EBS volumes of the instances",
          "ko": "인스턴스의 EBS 볼륨을 암호화한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "CloudWatch Logs encrypts data by default, and a log group can be associated with a **customer managed KMS key** whose key policy grants the `logs` service principal access.",
        "ko": "CloudWatch Logs는 기본으로 데이터를 암호화하며, 키 정책에서 `logs` 서비스 보안 주체에 권한을 준 **고객 관리형 KMS 키**를 로그 그룹에 연결할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Applies to S3, not CloudWatch Logs.",
          "ko": "S3용이지 CloudWatch Logs와 무관합니다."
        },
        "C": {
          "en": "False.",
          "ko": "틀린 말입니다."
        },
        "D": {
          "en": "Logs are stored in CloudWatch, not on the instances.",
          "ko": "로그는 인스턴스가 아니라 CloudWatch에 저장됩니다."
        }
      }
    },
    {
      "id": "real5-15",
      "number": 15,
      "domain": "performance",
      "tags": [
        "Amazon Comprehend",
        "Natural Language Processing",
        "Sentiment Analysis"
      ],
      "question": {
        "en": "A retailer collects millions of product reviews in many languages. It wants to detect sentiment and extract key phrases at scale without building or training its own machine learning models.\nWhich service should be used?",
        "ko": "소매업체는 여러 언어로 된 상품 리뷰 수백만 건을 모읍니다. 자체 머신러닝 모델을 만들거나 학습시키지 않고 대규모로 감정을 분석하고 핵심 문구를 추출하려 합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Polly",
          "ko": "Amazon Polly"
        },
        {
          "k": "B",
          "en": "Amazon Rekognition",
          "ko": "Amazon Rekognition"
        },
        {
          "k": "C",
          "en": "Amazon Comprehend",
          "ko": "Amazon Comprehend"
        },
        {
          "k": "D",
          "en": "Amazon Textract",
          "ko": "Amazon Textract"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Amazon Comprehend** is a managed NLP service for sentiment, entities, key phrases, language detection and more, with batch jobs for large volumes.",
        "ko": "**Amazon Comprehend**는 감정, 개체, 핵심 문구, 언어 감지 등을 제공하는 관리형 NLP 서비스이며, 대용량용 배치 작업도 지원합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Converts text to speech.",
          "ko": "텍스트를 음성으로 바꿉니다."
        },
        "B": {
          "en": "Analyzes images and video.",
          "ko": "이미지와 동영상을 분석합니다."
        },
        "D": {
          "en": "Extracts text and data from documents.",
          "ko": "문서에서 텍스트와 데이터를 추출합니다."
        }
      }
    },
    {
      "id": "real5-16",
      "number": 16,
      "domain": "secure",
      "tags": [
        "Choose two",
        "DNS Exfiltration",
        "Route 53 Resolver DNS Firewall",
        "Amazon GuardDuty"
      ],
      "question": {
        "en": "The security team suspects that malware on EC2 instances could communicate with command-and-control servers or exfiltrate data through DNS queries to malicious domains. The team wants to block known bad domains and detect suspicious DNS activity.\nWhich actions should be taken? (Choose two.)",
        "ko": "보안팀은 EC2의 악성 코드가 악성 도메인으로의 DNS 쿼리를 이용해 명령 제어 서버와 통신하거나 데이터를 유출할 수 있다고 의심합니다. 알려진 악성 도메인을 차단하고 의심스러운 DNS 활동을 탐지하려 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Route 53 Resolver DNS Firewall with AWS managed domain lists for malware and botnets",
          "ko": "악성 코드·봇넷용 AWS 관리형 도메인 목록으로 Route 53 Resolver DNS Firewall을 켠다"
        },
        {
          "k": "B",
          "en": "Enable Amazon Macie",
          "ko": "Amazon Macie를 켠다"
        },
        {
          "k": "C",
          "en": "Use a larger NAT gateway",
          "ko": "더 큰 NAT 게이트웨이를 쓴다"
        },
        {
          "k": "D",
          "en": "Enable Amazon GuardDuty, which analyzes DNS query logs for threats",
          "ko": "DNS 쿼리 로그로 위협을 분석하는 Amazon GuardDuty를 켠다"
        },
        {
          "k": "E",
          "en": "Block UDP port 53 in all security groups",
          "ko": "모든 보안 그룹에서 UDP 53번 포트를 막는다"
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "**DNS Firewall** blocks queries to malicious domains at the VPC resolver. **GuardDuty** analyzes DNS logs and flags activity such as C2 communication and DNS exfiltration.",
        "ko": "**DNS Firewall**은 VPC 리졸버에서 악성 도메인 쿼리를 차단합니다. **GuardDuty**는 DNS 로그를 분석해 C2 통신이나 DNS 유출 같은 활동을 탐지합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Scans S3 for sensitive data.",
          "ko": "S3 민감 데이터를 스캔합니다."
        },
        "C": {
          "en": "Unrelated.",
          "ko": "무관합니다."
        },
        "E": {
          "en": "Breaks all name resolution; also the VPC resolver is not controlled by security groups.",
          "ko": "모든 이름 확인이 깨지며, VPC 리졸버는 보안 그룹으로 제어되지도 않습니다."
        }
      }
    },
    {
      "id": "real5-17",
      "number": 17,
      "domain": "resilient",
      "tags": [
        "Retry Strategy",
        "Exponential Backoff",
        "Jitter"
      ],
      "question": {
        "en": "During peak load, a fleet of clients calling a DynamoDB table receives throttling errors. All clients retry immediately and at the same intervals, creating waves of traffic that make the throttling worse.\nWhat should the clients implement?",
        "ko": "피크 부하 때 DynamoDB 테이블을 호출하는 클라이언트 집합이 스로틀링 오류를 받습니다. 모든 클라이언트가 즉시, 같은 간격으로 재시도해 트래픽 파도가 생기고 스로틀링이 더 심해집니다.\n클라이언트는 무엇을 구현해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Retries with exponential backoff and jitter",
          "ko": "지수 백오프와 지터를 적용한 재시도"
        },
        {
          "k": "B",
          "en": "Longer client timeouts only",
          "ko": "클라이언트 제한 시간만 늘린다"
        },
        {
          "k": "C",
          "en": "No retries",
          "ko": "재시도하지 않는다"
        },
        {
          "k": "D",
          "en": "Retries every 10 ms",
          "ko": "10ms마다 재시도한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Exponential backoff** increases the wait between retries, and **jitter** randomizes it so clients do not retry in synchronized waves. AWS SDKs implement this by default.",
        "ko": "**지수 백오프**는 재시도 간 대기 시간을 늘리고, **지터**는 그 시간을 무작위로 해서 클라이언트가 동시에 몰려 재시도하지 않게 합니다. AWS SDK는 기본으로 이를 구현합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Does not spread out retries.",
          "ko": "재시도를 분산하지 못합니다."
        },
        "C": {
          "en": "Requests would fail unnecessarily.",
          "ko": "요청이 불필요하게 실패합니다."
        },
        "D": {
          "en": "Makes the retry storm worse.",
          "ko": "재시도 폭주가 더 심해집니다."
        }
      }
    },
    {
      "id": "real5-18",
      "number": 18,
      "domain": "cost",
      "tags": [
        "Amazon RDS",
        "AWS Graviton",
        "Instance Class"
      ],
      "question": {
        "en": "A company runs dozens of Amazon RDS for MySQL instances on x86-based db.m5 instance classes. It wants better price performance without changing application code or the database engine.\nWhat should a solutions architect recommend?",
        "ko": "회사는 x86 기반 db.m5 인스턴스 클래스에서 Amazon RDS for MySQL 인스턴스 수십 개를 운영합니다. 애플리케이션 코드나 DB 엔진을 바꾸지 않고 가격 대비 성능을 높이려 합니다.\n솔루션스 아키텍트는 무엇을 권장해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Multi-AZ on all instances",
          "ko": "모든 인스턴스에 다중 AZ를 켠다"
        },
        {
          "k": "B",
          "en": "Migrate to self-managed MySQL on EC2",
          "ko": "EC2의 자체 관리형 MySQL로 마이그레이션한다"
        },
        {
          "k": "C",
          "en": "Move to Graviton-based instance classes such as db.m7g",
          "ko": "db.m7g 같은 Graviton 기반 인스턴스 클래스로 옮긴다"
        },
        {
          "k": "D",
          "en": "Move to larger db.m5 classes",
          "ko": "더 큰 db.m5 클래스로 옮긴다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Graviton-based** RDS instance classes offer better price performance than comparable x86 classes, and switching is just an instance class modification for supported engines.",
        "ko": "**Graviton 기반** RDS 인스턴스 클래스는 비슷한 x86 클래스보다 가격 대비 성능이 좋고, 지원 엔진이라면 인스턴스 클래스만 수정하면 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        },
        "B": {
          "en": "Adds operational overhead.",
          "ko": "운영 부담이 늘어납니다."
        },
        "D": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        }
      }
    },
    {
      "id": "real5-19",
      "number": 19,
      "domain": "secure",
      "tags": [
        "IAM Access Advisor",
        "Last Accessed Information",
        "Least Privilege"
      ],
      "question": {
        "en": "Over the years, many IAM roles have accumulated broad permissions. The security team wants to safely remove permissions for services that the roles have not used in the last 90 days.\nWhich feature provides this information?",
        "ko": "몇 년 사이 많은 IAM 역할에 광범위한 권한이 쌓였습니다. 보안팀은 역할이 최근 90일 동안 쓰지 않은 서비스 권한을 안전하게 제거하려 합니다.\n이 정보를 제공하는 기능은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Trusted Advisor",
          "ko": "AWS Trusted Advisor"
        },
        {
          "k": "B",
          "en": "Amazon GuardDuty",
          "ko": "Amazon GuardDuty"
        },
        {
          "k": "C",
          "en": "AWS Artifact",
          "ko": "AWS Artifact"
        },
        {
          "k": "D",
          "en": "IAM last accessed information (Access Advisor)",
          "ko": "IAM 마지막 접근 정보(Access Advisor)"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "IAM **last accessed information** shows when each service (and for some services, each action) was last used by a principal, so unused permissions can be removed. Access Analyzer can also generate policies from activity.",
        "ko": "IAM **마지막 접근 정보**는 보안 주체가 각 서비스(일부 서비스는 작업 단위까지)를 마지막으로 쓴 시점을 보여 주어, 쓰지 않는 권한을 제거할 수 있게 합니다. Access Analyzer로 활동 기반 정책을 만들 수도 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not show per-role service usage.",
          "ko": "역할별 서비스 사용을 보여 주지 않습니다."
        },
        "B": {
          "en": "Threat detection.",
          "ko": "위협 탐지 서비스입니다."
        },
        "C": {
          "en": "AWS compliance reports.",
          "ko": "AWS 규정 준수 보고서입니다."
        }
      }
    },
    {
      "id": "real5-20",
      "number": 20,
      "domain": "resilient",
      "tags": [
        "AWS Direct Connect",
        "Maximum Resiliency",
        "Critical Workloads"
      ],
      "question": {
        "en": "A bank's core systems depend on AWS Direct Connect. The bank requires connectivity to survive the failure of a device, a connection or an entire Direct Connect location.\nWhich design meets this requirement?",
        "ko": "은행 핵심 시스템이 AWS Direct Connect에 의존합니다. 은행은 장치, 연결, 또는 Direct Connect 로케이션 전체가 장애 나도 연결이 유지되기를 요구합니다.\n이를 충족하는 설계는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "One connection at one location",
          "ko": "한 로케이션에 연결 하나"
        },
        {
          "k": "B",
          "en": "Two connections at the same location",
          "ko": "같은 로케이션에 연결 두 개"
        },
        {
          "k": "C",
          "en": "One connection with a larger port speed",
          "ko": "포트 속도가 더 큰 연결 하나"
        },
        {
          "k": "D",
          "en": "Separate connections terminating on separate devices in at least two Direct Connect locations",
          "ko": "최소 두 Direct Connect 로케이션에서 서로 다른 장치로 종단되는 별도 연결들"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "The **maximum resiliency** model uses separate connections on separate devices in **more than one location**, so no single device, connection or location failure breaks connectivity.",
        "ko": "**최대 복원력** 모델은 **여러 로케이션**에서 서로 다른 장치에 별도 연결을 두어, 장치·연결·로케이션 하나의 장애로는 연결이 끊기지 않게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Single points of failure everywhere.",
          "ko": "모든 곳이 단일 장애 지점입니다."
        },
        "B": {
          "en": "A location failure takes both down.",
          "ko": "로케이션 장애 시 둘 다 끊깁니다."
        },
        "C": {
          "en": "Still one connection.",
          "ko": "여전히 연결 하나입니다."
        }
      }
    },
    {
      "id": "real5-21",
      "number": 21,
      "domain": "performance",
      "tags": [
        "AWS Transit Gateway",
        "Site-to-Site VPN",
        "ECMP"
      ],
      "question": {
        "en": "A company needs about 4 Gbps of encrypted bandwidth between its data center and many VPCs. A single Site-to-Site VPN tunnel supports only up to about 1.25 Gbps, and Direct Connect cannot be installed for several months.\nWhich solution provides the required throughput?",
        "ko": "회사는 데이터 센터와 여러 VPC 사이에 약 4Gbps의 암호화 대역폭이 필요합니다. Site-to-Site VPN 터널 하나는 약 1.25Gbps까지만 지원하고, Direct Connect는 몇 달 동안 설치할 수 없습니다.\n필요한 처리량을 제공하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "One VPN connection to a virtual private gateway",
          "ko": "가상 프라이빗 게이트웨이로 VPN 연결 하나"
        },
        {
          "k": "B",
          "en": "AWS Client VPN",
          "ko": "AWS Client VPN"
        },
        {
          "k": "C",
          "en": "Multiple Site-to-Site VPN connections to a transit gateway with equal-cost multi-path (ECMP) routing enabled",
          "ko": "ECMP 라우팅을 켠 Transit Gateway로 여러 Site-to-Site VPN 연결"
        },
        {
          "k": "D",
          "en": "VPC peering",
          "ko": "VPC 피어링"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **transit gateway** supports **ECMP** across multiple VPN tunnels, aggregating their bandwidth; virtual private gateways do not support ECMP.",
        "ko": "**Transit Gateway**는 여러 VPN 터널에 걸친 **ECMP**를 지원해 대역폭을 합칠 수 있습니다. 가상 프라이빗 게이트웨이는 ECMP를 지원하지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Limited to one tunnel's throughput.",
          "ko": "터널 하나의 처리량으로 제한됩니다."
        },
        "B": {
          "en": "For individual users.",
          "ko": "개인 사용자용입니다."
        },
        "D": {
          "en": "Connects VPCs, not on premises.",
          "ko": "VPC끼리 연결할 뿐 온프레미스와는 안 됩니다."
        }
      }
    },
    {
      "id": "real5-22",
      "number": 22,
      "domain": "secure",
      "tags": [
        "Amazon Security Lake",
        "Security Logs",
        "OCSF"
      ],
      "question": {
        "en": "A security operations team wants to centralize CloudTrail, VPC Flow Logs, Route 53 Resolver query logs and Security Hub findings from all accounts and Regions into one data lake in a standard schema, so multiple analytics tools can query them.\nWhich service should be used?",
        "ko": "보안 운영팀은 모든 계정과 리전의 CloudTrail, VPC 흐름 로그, Route 53 Resolver 쿼리 로그, Security Hub 탐지 결과를 표준 스키마의 데이터 레이크 하나로 모아, 여러 분석 도구로 쿼리하려 합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Inspector",
          "ko": "Amazon Inspector"
        },
        {
          "k": "B",
          "en": "AWS Config aggregator",
          "ko": "AWS Config 애그리게이터"
        },
        {
          "k": "C",
          "en": "Amazon Security Lake",
          "ko": "Amazon Security Lake"
        },
        {
          "k": "D",
          "en": "Amazon Detective",
          "ko": "Amazon Detective"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Security Lake** automatically collects AWS security logs across accounts and Regions, normalizes them to the **OCSF** schema, and stores them in S3 for subscribers.",
        "ko": "**Security Lake**는 계정과 리전 전반의 AWS 보안 로그를 자동 수집해 **OCSF** 스키마로 정규화하고, 구독자가 쓸 수 있게 S3에 저장합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Vulnerability scanning.",
          "ko": "취약점 스캔입니다."
        },
        "B": {
          "en": "Aggregates configuration data only.",
          "ko": "구성 데이터만 모읍니다."
        },
        "D": {
          "en": "Investigation tool, not a log data lake.",
          "ko": "조사 도구이지 로그 데이터 레이크가 아닙니다."
        }
      }
    },
    {
      "id": "real5-23",
      "number": 23,
      "domain": "cost",
      "tags": [
        "VPC Peering",
        "Transit Gateway",
        "Data Processing Charges"
      ],
      "question": {
        "en": "Two VPCs in the same Region exchange about 400 TB per month through a transit gateway. No other VPCs need to communicate with them, and the transit gateway data processing charges are high.\nWhich change reduces cost?",
        "ko": "같은 리전의 두 VPC가 Transit Gateway를 통해 매월 약 400TB를 주고받습니다. 다른 VPC와는 통신할 필요가 없고, Transit Gateway 데이터 처리 요금이 높습니다.\n비용을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a second transit gateway",
          "ko": "두 번째 Transit Gateway를 추가한다"
        },
        {
          "k": "B",
          "en": "Replace the transit gateway path with a VPC peering connection between the two VPCs",
          "ko": "Transit Gateway 경로를 두 VPC 간 VPC 피어링 연결로 바꾼다"
        },
        {
          "k": "C",
          "en": "Route the traffic through a NAT gateway",
          "ko": "트래픽을 NAT 게이트웨이로 보낸다"
        },
        {
          "k": "D",
          "en": "Use AWS PrivateLink for all traffic",
          "ko": "모든 트래픽에 AWS PrivateLink를 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**VPC peering** has no hourly or per-GB processing charge (only standard data transfer, which is free within the same AZ), whereas a transit gateway charges per GB processed.",
        "ko": "**VPC 피어링**은 시간당 요금이나 GB당 처리 요금이 없고(표준 데이터 전송 요금만, 같은 AZ 안은 무료), Transit Gateway는 처리한 GB마다 요금이 붙습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds more charges.",
          "ko": "요금이 더 늘어납니다."
        },
        "C": {
          "en": "Adds NAT processing charges.",
          "ko": "NAT 처리 요금이 추가됩니다."
        },
        "D": {
          "en": "Adds endpoint hourly and per-GB charges.",
          "ko": "엔드포인트 시간당·GB당 요금이 추가됩니다."
        }
      }
    },
    {
      "id": "real5-24",
      "number": 24,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Stateless Design",
        "Amazon S3",
        "Multi-AZ"
      ],
      "question": {
        "en": "A photo-sharing application runs on one EC2 instance and saves uploaded photos to the instance's EBS volume. The company wants the application to survive the loss of an Availability Zone and scale with demand.\nWhich actions should be taken? (Choose two.)",
        "ko": "사진 공유 애플리케이션이 EC2 인스턴스 하나에서 실행되며 업로드된 사진을 인스턴스의 EBS 볼륨에 저장합니다. 가용 영역을 잃어도 버티고 수요에 따라 확장되기를 원합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Attach the EBS volume to multiple instances in different AZs",
          "ko": "EBS 볼륨을 여러 AZ의 인스턴스에 연결한다"
        },
        {
          "k": "B",
          "en": "Store uploaded photos in Amazon S3 instead of on the instance",
          "ko": "업로드된 사진을 인스턴스 대신 Amazon S3에 저장한다"
        },
        {
          "k": "C",
          "en": "Use a larger EBS volume",
          "ko": "더 큰 EBS 볼륨을 쓴다"
        },
        {
          "k": "D",
          "en": "Run the application in an Auto Scaling group across multiple AZs behind an Application Load Balancer",
          "ko": "애플리케이션을 ALB 뒤에서 여러 AZ에 걸친 Auto Scaling 그룹으로 실행한다"
        },
        {
          "k": "E",
          "en": "Take EBS snapshots every hour",
          "ko": "매시간 EBS 스냅샷을 만든다"
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": {
        "en": "Moving photos to **S3** makes instances stateless with durable multi-AZ storage, and a **multi-AZ Auto Scaling group** behind an ALB provides availability and scaling.",
        "ko": "사진을 **S3**로 옮기면 인스턴스가 상태 비저장이 되고 다중 AZ 내구성 스토리지를 얻으며, ALB 뒤의 **다중 AZ Auto Scaling 그룹**으로 가용성과 확장성을 얻습니다."
      },
      "why_wrong": {
        "A": {
          "en": "EBS volumes cannot attach across AZs.",
          "ko": "EBS 볼륨은 AZ를 넘어 연결할 수 없습니다."
        },
        "C": {
          "en": "Still tied to one instance and AZ.",
          "ko": "여전히 인스턴스 하나와 AZ 하나에 묶입니다."
        },
        "E": {
          "en": "Backups help recovery but not availability or scaling.",
          "ko": "백업은 복구에는 도움이 되지만 가용성이나 확장성은 아닙니다."
        }
      }
    },
    {
      "id": "real5-25",
      "number": 25,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "aws:PrincipalArn",
        "Restrictive Bucket Policy"
      ],
      "question": {
        "en": "A bucket holds payroll files. Only one IAM role, used by the payroll application, may access it. Even account administrators with s3:* permissions in their IAM policies must be denied.\nWhich bucket policy approach meets this requirement?",
        "ko": "버킷에 급여 파일이 있습니다. 급여 애플리케이션이 쓰는 IAM 역할 하나만 접근할 수 있어야 하고, IAM 정책에 s3:* 권한이 있는 계정 관리자도 거부되어야 합니다.\n이를 충족하는 버킷 정책 방식은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a Deny statement for all principals when aws:PrincipalArn is not the payroll role ARN",
          "ko": "aws:PrincipalArn이 급여 역할 ARN이 아니면 모든 보안 주체를 거부하는 Deny 문을 추가한다"
        },
        {
          "k": "B",
          "en": "Allow the payroll role and rely on IAM to block others",
          "ko": "급여 역할만 허용하고 나머지는 IAM이 막게 둔다"
        },
        {
          "k": "C",
          "en": "Enable default encryption",
          "ko": "기본 암호화를 켠다"
        },
        {
          "k": "D",
          "en": "Use an ACL that grants the role read access",
          "ko": "역할에 읽기 권한을 주는 ACL을 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "An **explicit Deny** with `StringNotEquals aws:PrincipalArn` overrides any Allow in administrators' IAM policies, leaving only the payroll role with access. (The root user could still edit the policy, so protect root carefully.)",
        "ko": "`StringNotEquals aws:PrincipalArn` 조건의 **명시적 Deny**는 관리자 IAM 정책의 어떤 Allow보다 우선해, 급여 역할만 접근하게 합니다. (루트 사용자는 정책을 수정할 수 있으므로 루트를 철저히 보호해야 합니다.)"
      },
      "why_wrong": {
        "B": {
          "en": "Admins with s3:* in the same account would still have access.",
          "ko": "같은 계정의 s3:* 관리자는 여전히 접근할 수 있습니다."
        },
        "C": {
          "en": "Does not restrict access.",
          "ko": "접근을 제한하지 않습니다."
        },
        "D": {
          "en": "ACLs cannot deny other principals.",
          "ko": "ACL로는 다른 보안 주체를 거부할 수 없습니다."
        }
      }
    },
    {
      "id": "real5-26",
      "number": 26,
      "domain": "cost",
      "tags": [
        "Amazon RDS",
        "Stopped Instances",
        "Long Idle Periods"
      ],
      "question": {
        "en": "A test database on Amazon RDS is needed only for a two-week testing cycle every quarter. The team stops the instance between cycles, but notices that it starts again by itself and accrues charges.\nWhat is the MOST cost-effective approach?",
        "ko": "Amazon RDS의 테스트 DB는 분기마다 2주 테스트 기간에만 필요합니다. 팀은 기간 사이에 인스턴스를 중지하는데, 저절로 다시 시작되어 요금이 쌓입니다.\n가장 비용 효율적인 방식은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Multi-AZ",
          "ko": "다중 AZ를 켠다"
        },
        {
          "k": "B",
          "en": "Buy a Reserved Instance",
          "ko": "예약 인스턴스를 구매한다"
        },
        {
          "k": "C",
          "en": "Keep stopping it manually every week",
          "ko": "매주 수동으로 다시 중지한다"
        },
        {
          "k": "D",
          "en": "Take a final snapshot and delete the instance after each cycle, then restore from the snapshot for the next cycle",
          "ko": "기간이 끝날 때마다 최종 스냅샷을 만들고 인스턴스를 삭제한 뒤, 다음 기간에 스냅샷에서 복원한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "RDS automatically **starts a stopped instance after 7 days**. For long idle periods, keeping only a **snapshot** (storage cost) and restoring when needed is cheapest.",
        "ko": "RDS는 중지된 인스턴스를 **7일 후 자동으로 시작**합니다. 오래 놀리는 경우 **스냅샷**(스토리지 비용)만 두고 필요할 때 복원하는 것이 가장 쌉니다."
      },
      "why_wrong": {
        "A": {
          "en": "Doubles cost.",
          "ko": "비용이 두 배가 됩니다."
        },
        "B": {
          "en": "Pays for the whole year for a few weeks of use.",
          "ko": "몇 주 쓰려고 1년 치를 냅니다."
        },
        "C": {
          "en": "Manual and still runs for days at a time.",
          "ko": "수작업이고 며칠씩 실행되기도 합니다."
        }
      }
    },
    {
      "id": "real5-27",
      "number": 27,
      "domain": "performance",
      "tags": [
        "AWS Outposts",
        "Low Latency",
        "Data Residency"
      ],
      "question": {
        "en": "A manufacturer's factory control systems need single-digit millisecond latency to applications, and some data must stay in the factory for regulatory reasons. The company wants to use the same AWS APIs, tools and services such as EC2, EBS and RDS on premises.\nWhich solution meets these requirements?",
        "ko": "제조업체 공장 제어 시스템은 애플리케이션과 한 자릿수 밀리초 지연이 필요하고, 규제상 일부 데이터는 공장에 남아야 합니다. 회사는 온프레미스에서도 EC2, EBS, RDS 같은 같은 AWS API, 도구, 서비스를 쓰려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon CloudFront",
          "ko": "Amazon CloudFront"
        },
        {
          "k": "B",
          "en": "AWS Snowcone",
          "ko": "AWS Snowcone"
        },
        {
          "k": "C",
          "en": "AWS Local Zones",
          "ko": "AWS Local Zones"
        },
        {
          "k": "D",
          "en": "AWS Outposts racks installed in the factory",
          "ko": "공장에 설치한 AWS Outposts 랙"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**AWS Outposts** brings AWS infrastructure and services into your own facility, giving local low latency and data residency with the same APIs and tools.",
        "ko": "**AWS Outposts**는 AWS 인프라와 서비스를 고객 시설 안으로 가져와, 같은 API와 도구로 로컬 저지연과 데이터 상주 요건을 충족합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A CDN.",
          "ko": "CDN입니다."
        },
        "B": {
          "en": "A small edge device, not a platform for EC2, EBS and RDS at scale.",
          "ko": "작은 엣지 장치이지 EC2, EBS, RDS를 대규모로 돌리는 플랫폼이 아닙니다."
        },
        "C": {
          "en": "Located in AWS-run metro sites, not inside the factory.",
          "ko": "AWS가 운영하는 대도시 시설에 있지 공장 안이 아닙니다."
        }
      }
    },
    {
      "id": "real5-28",
      "number": 28,
      "domain": "performance",
      "tags": [
        "AWS Lambda",
        "SnapStart",
        "Java Cold Start"
      ],
      "question": {
        "en": "A Java (Spring Boot) Lambda function takes up to 8 seconds to initialize on cold starts. Traffic is unpredictable, so the team does not want to pay for idle pre-warmed environments.\nWhich option MOST reduces cold start latency at low cost?",
        "ko": "Java(Spring Boot) Lambda 함수는 콜드 스타트 때 초기화에 최대 8초가 걸립니다. 트래픽을 예측할 수 없어, 팀은 놀고 있는 사전 준비 환경에 비용을 내고 싶지 않습니다.\n적은 비용으로 콜드 스타트 지연을 가장 크게 줄이는 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use reserved concurrency",
          "ko": "예약된 동시성을 쓴다"
        },
        {
          "k": "B",
          "en": "Increase the function timeout",
          "ko": "함수 제한 시간을 늘린다"
        },
        {
          "k": "C",
          "en": "Enable Lambda SnapStart on published versions",
          "ko": "게시된 버전에 Lambda SnapStart를 켠다"
        },
        {
          "k": "D",
          "en": "Move the function into a VPC",
          "ko": "함수를 VPC로 옮긴다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**SnapStart** snapshots the initialized execution environment of a version and resumes from it, cutting Java cold starts dramatically without paying for always-on provisioned concurrency.",
        "ko": "**SnapStart**는 버전의 초기화된 실행 환경을 스냅샷으로 저장해 그 상태에서 재개하므로, 상시 프로비저닝된 동시성 비용 없이 Java 콜드 스타트를 크게 줄입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Reserves capacity but does not pre-initialize.",
          "ko": "용량만 확보할 뿐 미리 초기화하지 않습니다."
        },
        "B": {
          "en": "Does not speed initialization.",
          "ko": "초기화가 빨라지지 않습니다."
        },
        "D": {
          "en": "Does not help initialization time.",
          "ko": "초기화 시간에 도움이 안 됩니다."
        }
      }
    },
    {
      "id": "real5-29",
      "number": 29,
      "domain": "secure",
      "tags": [
        "Amazon WorkSpaces",
        "Virtual Desktop",
        "Data Protection"
      ],
      "question": {
        "en": "A company hires contractors who work on their own laptops. Contractors need a Windows desktop with access to internal applications, but company data must never be stored on the contractors' devices.\nWhich solution meets these requirements?",
        "ko": "회사는 자기 노트북으로 일하는 외주 인력을 고용합니다. 외주 인력은 내부 애플리케이션에 접근할 수 있는 Windows 데스크톱이 필요하지만, 회사 데이터는 절대 외주 인력의 기기에 저장되면 안 됩니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Share files through S3 presigned URLs",
          "ko": "S3 미리 서명된 URL로 파일을 공유한다"
        },
        {
          "k": "B",
          "en": "Amazon WorkSpaces virtual desktops in the company's VPC",
          "ko": "회사 VPC의 Amazon WorkSpaces 가상 데스크톱"
        },
        {
          "k": "C",
          "en": "Install the applications on each contractor laptop",
          "ko": "외주 인력 노트북마다 애플리케이션을 설치한다"
        },
        {
          "k": "D",
          "en": "Give contractors VPN access to the VPC",
          "ko": "외주 인력에게 VPC VPN 접근을 준다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Amazon WorkSpaces** streams a desktop from AWS; only pixels reach the device, so data stays in AWS and access to internal apps happens inside the VPC.",
        "ko": "**Amazon WorkSpaces**는 AWS에서 데스크톱을 스트리밍합니다. 기기에는 화면만 전달되므로 데이터는 AWS에 남고, 내부 앱 접근은 VPC 안에서 일어납니다."
      },
      "why_wrong": {
        "A": {
          "en": "Puts files on contractor devices.",
          "ko": "파일이 외주 인력 기기에 저장됩니다."
        },
        "C": {
          "en": "Data would live on the laptops.",
          "ko": "데이터가 노트북에 남습니다."
        },
        "D": {
          "en": "Data can be downloaded to the laptop.",
          "ko": "데이터를 노트북으로 내려받을 수 있습니다."
        }
      }
    },
    {
      "id": "real5-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "Amazon Kinesis Data Streams",
        "Retention Period",
        "Consumer Outage"
      ],
      "question": {
        "en": "A downstream consumer of a Kinesis data stream may be offline for up to 3 days during maintenance. The stream uses the default retention period, and no data may be lost.\nWhat should be changed?",
        "ko": "Kinesis 데이터 스트림의 다운스트림 소비자가 유지 관리 중 최대 3일간 오프라인일 수 있습니다. 스트림은 기본 보존 기간을 쓰고 있으며, 데이터가 유실되면 안 됩니다.\n무엇을 바꿔야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the stream's retention period to at least 4 days",
          "ko": "스트림 보존 기간을 최소 4일로 늘린다"
        },
        {
          "k": "B",
          "en": "Enable enhanced fan-out",
          "ko": "향상된 팬아웃을 켠다"
        },
        {
          "k": "C",
          "en": "Increase the number of shards",
          "ko": "샤드 수를 늘린다"
        },
        {
          "k": "D",
          "en": "Switch to on-demand capacity mode",
          "ko": "온디맨드 용량 모드로 바꾼다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Kinesis retains records for **24 hours by default** and can be extended up to **365 days**. Extending retention lets the consumer resume from where it stopped.",
        "ko": "Kinesis는 레코드를 **기본 24시간** 보관하며 최대 **365일**까지 늘릴 수 있습니다. 보존 기간을 늘리면 소비자가 멈춘 지점부터 다시 읽을 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Improves read throughput only.",
          "ko": "읽기 처리량만 늘립니다."
        },
        "C": {
          "en": "Adds throughput, not retention.",
          "ko": "처리량을 늘릴 뿐 보존 기간과 무관합니다."
        },
        "D": {
          "en": "Does not change retention.",
          "ko": "보존 기간은 그대로입니다."
        }
      }
    },
    {
      "id": "real5-31",
      "number": 31,
      "domain": "secure",
      "tags": [
        "Amazon SQS",
        "Queue Policy",
        "Amazon SNS"
      ],
      "question": {
        "en": "An SNS topic is subscribed to an SQS queue in the same account, but messages published to the topic never arrive in the queue. The subscription is confirmed.\nWhat is the MOST likely fix?",
        "ko": "같은 계정의 SQS 대기열이 SNS 주제를 구독하고 있지만, 주제에 게시한 메시지가 대기열에 도착하지 않습니다. 구독은 확인된 상태입니다.\n가장 가능성 높은 해결책은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add an SQS queue policy that allows sns.amazonaws.com to call sqs:SendMessage with aws:SourceArn equal to the topic ARN",
          "ko": "aws:SourceArn이 주제 ARN일 때 sns.amazonaws.com의 sqs:SendMessage를 허용하는 SQS 대기열 정책을 추가한다"
        },
        {
          "k": "B",
          "en": "Change the queue to FIFO",
          "ko": "대기열을 FIFO로 바꾼다"
        },
        {
          "k": "C",
          "en": "Enable long polling on the queue",
          "ko": "대기열에 긴 폴링을 켠다"
        },
        {
          "k": "D",
          "en": "Give the publisher IAM permissions for sqs:ReceiveMessage",
          "ko": "게시자에게 sqs:ReceiveMessage IAM 권한을 준다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "SNS delivers to SQS using its service principal, so the **queue's resource policy** must allow `sqs:SendMessage` from SNS, scoped with **aws:SourceArn** to the topic. (If the queue uses a KMS key, the key policy must also allow SNS.)",
        "ko": "SNS는 서비스 보안 주체로 SQS에 전달하므로, **대기열 리소스 정책**이 SNS의 `sqs:SendMessage`를 **aws:SourceArn**으로 주제에 한정해 허용해야 합니다. (대기열이 KMS 키를 쓰면 키 정책도 SNS를 허용해야 합니다.)"
      },
      "why_wrong": {
        "B": {
          "en": "A standard topic cannot deliver to a FIFO queue.",
          "ko": "표준 주제는 FIFO 대기열로 전달할 수 없습니다."
        },
        "C": {
          "en": "Affects receiving, not delivery.",
          "ko": "수신에 관한 것이지 전달과 무관합니다."
        },
        "D": {
          "en": "The publisher does not deliver directly to SQS.",
          "ko": "게시자가 직접 SQS로 전달하지 않습니다."
        }
      }
    },
    {
      "id": "real5-32",
      "number": 32,
      "domain": "cost",
      "tags": [
        "CloudFront Functions",
        "Lambda@Edge",
        "Edge Compute Cost"
      ],
      "question": {
        "en": "A company uses Lambda@Edge on viewer request events only to add a header and redirect old URLs. The function runs on billions of requests per month and its cost has grown significantly.\nWhich change reduces cost while keeping the logic at the edge?",
        "ko": "회사는 헤더를 추가하고 옛 URL을 리디렉션하는 용도로만 뷰어 요청 이벤트에 Lambda@Edge를 씁니다. 함수가 매월 수십억 건의 요청에 실행되어 비용이 크게 늘었습니다.\n로직을 엣지에 둔 채 비용을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move the logic to the origin servers",
          "ko": "로직을 원본 서버로 옮긴다"
        },
        {
          "k": "B",
          "en": "Disable caching",
          "ko": "캐싱을 끈다"
        },
        {
          "k": "C",
          "en": "Increase the Lambda@Edge memory",
          "ko": "Lambda@Edge 메모리를 늘린다"
        },
        {
          "k": "D",
          "en": "Rewrite the logic as CloudFront Functions",
          "ko": "로직을 CloudFront Functions로 다시 작성한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**CloudFront Functions** are designed for lightweight viewer request/response logic like header changes and redirects, and cost a fraction of Lambda@Edge per invocation.",
        "ko": "**CloudFront Functions**는 헤더 변경, 리디렉션 같은 가벼운 뷰어 요청·응답 로직용이며, 호출당 비용이 Lambda@Edge의 일부에 불과합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Loses edge processing and adds origin load.",
          "ko": "엣지 처리를 잃고 원본 부하가 늘어납니다."
        },
        "B": {
          "en": "Increases origin traffic and cost.",
          "ko": "원본 트래픽과 비용이 늘어납니다."
        },
        "C": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        }
      }
    },
    {
      "id": "real5-33",
      "number": 33,
      "domain": "performance",
      "tags": [
        "Burstable Instances",
        "CPU Credits",
        "Sustained Load"
      ],
      "question": {
        "en": "A web application on t3.large instances runs well for an hour each morning, then slows down badly for the rest of the day. CloudWatch shows CPUCreditBalance near zero and CPU utilization pinned at the baseline.\nWhat is the BEST long-term fix?",
        "ko": "t3.large 인스턴스의 웹 애플리케이션은 매일 아침 1시간 동안은 잘 돌다가, 나머지 시간에는 크게 느려집니다. CloudWatch를 보면 CPUCreditBalance가 거의 0이고 CPU 사용률이 기준선에 묶여 있습니다.\n가장 좋은 장기 해결책은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add more memory",
          "ko": "메모리를 늘린다"
        },
        {
          "k": "B",
          "en": "Move to a fixed-performance instance family such as M or C sized for the sustained load",
          "ko": "지속 부하에 맞는 M이나 C 같은 고정 성능 인스턴스 패밀리로 옮긴다"
        },
        {
          "k": "C",
          "en": "Increase the EBS volume size",
          "ko": "EBS 볼륨 크기를 늘린다"
        },
        {
          "k": "D",
          "en": "Reboot the instances to reset credits",
          "ko": "크레딧을 초기화하려고 인스턴스를 재부팅한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Burstable **T** instances earn CPU credits at a baseline rate. A **sustained** high load exhausts credits, so a fixed-performance family (or T unlimited, at extra cost) is needed.",
        "ko": "버스트 가능 **T** 인스턴스는 기준선 속도로 CPU 크레딧을 얻습니다. 부하가 **지속적으로** 높으면 크레딧이 바닥나므로 고정 성능 패밀리가 필요합니다(T unlimited도 가능하지만 추가 비용)."
      },
      "why_wrong": {
        "A": {
          "en": "CPU is the bottleneck.",
          "ko": "병목은 CPU입니다."
        },
        "C": {
          "en": "Storage is not the bottleneck.",
          "ko": "스토리지는 병목이 아닙니다."
        },
        "D": {
          "en": "Does not restore credits for sustained load.",
          "ko": "지속 부하를 위한 크레딧이 회복되지 않습니다."
        }
      }
    },
    {
      "id": "real5-34",
      "number": 34,
      "domain": "resilient",
      "tags": [
        "AWS DMS",
        "Change Data Capture",
        "Amazon DocumentDB"
      ],
      "question": {
        "en": "A company is moving a self-managed MongoDB database to Amazon DocumentDB. The application must stay online during the migration, and the cutover window must be only a few minutes.\nWhich approach meets these requirements?",
        "ko": "회사는 자체 관리형 MongoDB를 Amazon DocumentDB로 옮깁니다. 마이그레이션 동안 애플리케이션은 계속 온라인이어야 하고, 전환 시간은 몇 분이어야 합니다.\n이를 충족하는 방식은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use S3 Cross-Region Replication",
          "ko": "S3 리전 간 복제를 쓴다"
        },
        {
          "k": "B",
          "en": "Stop the application, run mongodump and mongorestore, then restart",
          "ko": "애플리케이션을 멈추고 mongodump와 mongorestore를 실행한 뒤 재시작한다"
        },
        {
          "k": "C",
          "en": "Use AWS DataSync to copy the database files",
          "ko": "AWS DataSync로 DB 파일을 복사한다"
        },
        {
          "k": "D",
          "en": "Use AWS DMS with a full load followed by ongoing replication (CDC), then switch the application when lag is near zero",
          "ko": "AWS DMS로 전체 로드 후 지속적 복제(CDC)를 하고, 지연이 거의 0일 때 애플리케이션을 전환한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**AWS DMS full load + CDC** copies existing data while the source stays live and then streams ongoing changes, so cutover only needs a brief pause.",
        "ko": "**AWS DMS 전체 로드 + CDC**는 원본이 계속 동작하는 동안 기존 데이터를 복사하고 이후 변경을 계속 흘려보내므로, 전환 때 잠깐만 멈추면 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Unrelated to databases.",
          "ko": "데이터베이스와 무관합니다."
        },
        "B": {
          "en": "Downtime lasts for the whole dump and restore.",
          "ko": "덤프와 복원 내내 중단됩니다."
        },
        "C": {
          "en": "Copying live database files is not consistent.",
          "ko": "실행 중인 DB 파일 복사는 일관성이 없습니다."
        }
      }
    },
    {
      "id": "real5-35",
      "number": 35,
      "domain": "secure",
      "tags": [
        "Cross-Account Access",
        "Bucket Policy",
        "IAM Policy"
      ],
      "question": {
        "en": "An IAM role in account A must read objects from an S3 bucket in account B. Account B's bucket policy allows the role, but requests still return Access Denied. The objects are encrypted with SSE-S3.\nWhat else is required?",
        "ko": "계정 A의 IAM 역할이 계정 B의 S3 버킷 객체를 읽어야 합니다. 계정 B의 버킷 정책은 그 역할을 허용하지만 요청이 여전히 Access Denied를 반환합니다. 객체는 SSE-S3로 암호화되어 있습니다.\n추가로 무엇이 필요합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "VPC peering between the accounts",
          "ko": "계정 간 VPC 피어링"
        },
        {
          "k": "B",
          "en": "A KMS key policy in account B",
          "ko": "계정 B의 KMS 키 정책"
        },
        {
          "k": "C",
          "en": "An SCP in account B allowing account A",
          "ko": "계정 A를 허용하는 계정 B의 SCP"
        },
        {
          "k": "D",
          "en": "An identity-based policy on the role in account A that allows s3:GetObject on the bucket in account B",
          "ko": "계정 A의 역할에 계정 B 버킷의 s3:GetObject를 허용하는 자격 증명 기반 정책"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "For **cross-account** access, both sides must allow it: the **resource policy** in account B and an **identity policy** in account A. SSE-S3 needs no extra key permissions.",
        "ko": "**교차 계정** 접근은 양쪽 모두 허용해야 합니다. 계정 B의 **리소스 정책**과 계정 A의 **자격 증명 정책**입니다. SSE-S3는 별도 키 권한이 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "S3 access is not a network peering issue.",
          "ko": "S3 접근은 네트워크 피어링 문제가 아닙니다."
        },
        "B": {
          "en": "SSE-S3 does not use a customer KMS key.",
          "ko": "SSE-S3는 고객 KMS 키를 쓰지 않습니다."
        },
        "C": {
          "en": "SCPs only limit permissions; they never grant them.",
          "ko": "SCP는 권한을 제한할 뿐 부여하지 않습니다."
        }
      }
    },
    {
      "id": "real5-36",
      "number": 36,
      "domain": "resilient",
      "tags": [
        "Route 53 Resolver",
        "Inbound Endpoint",
        "Hybrid DNS"
      ],
      "question": {
        "en": "On-premises servers must resolve names in a Route 53 private hosted zone associated with a VPC. The solution must remain available if one Availability Zone fails.\nWhich solution meets these requirements?",
        "ko": "온프레미스 서버가 VPC에 연결된 Route 53 프라이빗 호스팅 영역의 이름을 확인해야 합니다. 가용 영역 하나가 장애 나도 솔루션은 사용 가능해야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Make the hosted zone public",
          "ko": "호스팅 영역을 공개로 바꾼다"
        },
        {
          "k": "B",
          "en": "An outbound endpoint in one AZ",
          "ko": "한 AZ의 아웃바운드 엔드포인트"
        },
        {
          "k": "C",
          "en": "A Route 53 Resolver inbound endpoint with IP addresses in two AZs, with on-premises DNS forwarding to both",
          "ko": "두 AZ에 IP 주소를 둔 Route 53 Resolver 인바운드 엔드포인트를 만들고, 온프레미스 DNS가 둘 다로 전달하게 한다"
        },
        {
          "k": "D",
          "en": "A DNS server on a single EC2 instance",
          "ko": "EC2 인스턴스 하나의 DNS 서버"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **inbound endpoint** receives DNS queries from on premises. Placing its ENIs in **at least two AZs** and forwarding to both keeps resolution working during an AZ failure.",
        "ko": "**인바운드 엔드포인트**는 온프레미스의 DNS 쿼리를 받습니다. ENI를 **최소 두 AZ**에 두고 둘 다로 전달하면 AZ 장애 중에도 이름 확인이 동작합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Exposes internal names.",
          "ko": "내부 이름을 노출합니다."
        },
        "B": {
          "en": "Outbound endpoints forward from VPC to on premises, the opposite direction.",
          "ko": "아웃바운드 엔드포인트는 VPC에서 온프레미스로 보내는 반대 방향입니다."
        },
        "D": {
          "en": "Single point of failure to manage.",
          "ko": "관리해야 하는 단일 장애 지점입니다."
        }
      }
    },
    {
      "id": "real5-37",
      "number": 37,
      "domain": "secure",
      "tags": [
        "AWS IoT Core",
        "X.509 Certificates",
        "Device Authentication"
      ],
      "question": {
        "en": "A company is connecting 50,000 industrial sensors to AWS. Each device must authenticate individually with its own credentials, communicate over MQTT with TLS, and be allowed to publish only to its own topic.\nWhich solution meets these requirements?",
        "ko": "회사는 산업용 센서 50,000대를 AWS에 연결합니다. 기기마다 자체 자격 증명으로 개별 인증해야 하고, TLS를 쓰는 MQTT로 통신하며, 자기 주제에만 게시할 수 있어야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Embed one IAM user's access keys in all devices",
          "ko": "모든 기기에 IAM 사용자 하나의 액세스 키를 넣는다"
        },
        {
          "k": "B",
          "en": "AWS IoT Core with a unique X.509 certificate per device and IoT policies that use the thing name in the topic resource",
          "ko": "기기마다 고유한 X.509 인증서를 쓰고, 주제 리소스에 사물 이름을 쓰는 IoT 정책을 둔 AWS IoT Core"
        },
        {
          "k": "C",
          "en": "Use an API Gateway API key per device",
          "ko": "기기마다 API Gateway API 키를 쓴다"
        },
        {
          "k": "D",
          "en": "Use Amazon SQS with a shared password",
          "ko": "공유 암호로 Amazon SQS를 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**IoT Core** authenticates each device with its own **X.509 certificate** over mutual TLS, and **IoT policy variables** such as `${iot:Connection.Thing.ThingName}` restrict each device to its own topics.",
        "ko": "**IoT Core**는 기기마다 자체 **X.509 인증서**로 상호 TLS 인증을 하고, `${iot:Connection.Thing.ThingName}` 같은 **IoT 정책 변수**로 기기마다 자기 주제만 쓰게 제한합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Shared long-term keys; one leak compromises all devices.",
          "ko": "공유 장기 키라 하나만 유출되어도 모든 기기가 위험합니다."
        },
        "C": {
          "en": "API keys are not authentication and not MQTT.",
          "ko": "API 키는 인증 수단이 아니고 MQTT도 아닙니다."
        },
        "D": {
          "en": "No per-device identity and not MQTT.",
          "ko": "기기별 신원이 없고 MQTT도 아닙니다."
        }
      }
    },
    {
      "id": "real5-38",
      "number": 38,
      "domain": "cost",
      "tags": [
        "AWS Trusted Advisor",
        "Idle Resources",
        "Cost Optimization Checks"
      ],
      "question": {
        "en": "A company wants a quick, account-wide report of idle load balancers, underutilized EC2 instances, unassociated Elastic IP addresses and low-utilization RDS instances, without building custom scripts.\nWhich service provides these checks?",
        "ko": "회사는 사용자 지정 스크립트 없이 유휴 로드 밸런서, 사용률 낮은 EC2 인스턴스, 연결되지 않은 탄력적 IP, 사용률 낮은 RDS 인스턴스에 대한 계정 전체 보고서를 빠르게 보고 싶습니다.\n이런 점검을 제공하는 서비스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Inspector",
          "ko": "Amazon Inspector"
        },
        {
          "k": "B",
          "en": "AWS Trusted Advisor cost optimization checks",
          "ko": "AWS Trusted Advisor 비용 최적화 점검"
        },
        {
          "k": "C",
          "en": "AWS Config conformance packs",
          "ko": "AWS Config 적합성 팩"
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
        "en": "**Trusted Advisor** cost optimization checks flag idle or underutilized resources such as load balancers, EC2 and RDS instances and unassociated Elastic IPs (full checks require Business Support or higher).",
        "ko": "**Trusted Advisor** 비용 최적화 점검은 로드 밸런서, EC2·RDS 인스턴스, 연결되지 않은 탄력적 IP 같은 유휴·저사용 리소스를 표시합니다(전체 점검은 Business Support 이상 필요)."
      },
      "why_wrong": {
        "A": {
          "en": "Vulnerability scanning.",
          "ko": "취약점 스캔입니다."
        },
        "C": {
          "en": "Compliance rules, not cost utilization analysis.",
          "ko": "규정 준수 규칙이지 비용 사용률 분석이 아닙니다."
        },
        "D": {
          "en": "Security investigation.",
          "ko": "보안 조사 도구입니다."
        }
      }
    },
    {
      "id": "real5-39",
      "number": 39,
      "domain": "performance",
      "tags": [
        "Amazon Textract",
        "Document Processing",
        "Forms and Tables"
      ],
      "question": {
        "en": "An insurance company receives thousands of scanned claim forms daily. It must extract printed and handwritten fields and table data automatically, keeping the relationships between field labels and values.\nWhich service should be used?",
        "ko": "보험사는 매일 수천 장의 스캔된 청구서를 받습니다. 인쇄체와 필기체 필드, 표 데이터를 자동으로 추출해야 하며, 필드 레이블과 값의 관계도 유지해야 합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Translate",
          "ko": "Amazon Translate"
        },
        {
          "k": "B",
          "en": "Amazon Transcribe",
          "ko": "Amazon Transcribe"
        },
        {
          "k": "C",
          "en": "Amazon Kendra",
          "ko": "Amazon Kendra"
        },
        {
          "k": "D",
          "en": "Amazon Textract",
          "ko": "Amazon Textract"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Textract** goes beyond OCR: it extracts printed and handwritten text, **forms (key-value pairs)** and **tables** from documents.",
        "ko": "**Textract**는 OCR을 넘어 문서에서 인쇄체·필기체 텍스트, **양식(키-값 쌍)**, **표**를 추출합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Translates text between languages.",
          "ko": "언어 간 텍스트를 번역합니다."
        },
        "B": {
          "en": "Converts speech to text.",
          "ko": "음성을 텍스트로 바꿉니다."
        },
        "C": {
          "en": "Enterprise search.",
          "ko": "엔터프라이즈 검색입니다."
        }
      }
    },
    {
      "id": "real5-40",
      "number": 40,
      "domain": "resilient",
      "tags": [
        "AWS Application Discovery Service",
        "AWS Migration Hub",
        "Migration Planning"
      ],
      "question": {
        "en": "A company plans to migrate 400 on-premises servers to AWS but does not know which servers depend on each other. It needs to collect server utilization and network connection data to group servers into applications and plan migration waves.\nWhich solution should be used?",
        "ko": "회사는 온프레미스 서버 400대를 AWS로 마이그레이션할 계획이지만 어떤 서버끼리 의존하는지 모릅니다. 서버를 애플리케이션 단위로 묶고 마이그레이션 단계를 계획하려면 서버 사용률과 네트워크 연결 데이터를 수집해야 합니다.\n어떤 솔루션을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Application Discovery Service with the discovery agent, viewed in AWS Migration Hub",
          "ko": "검색 에이전트를 쓰는 AWS Application Discovery Service와 AWS Migration Hub"
        },
        {
          "k": "B",
          "en": "AWS Snowball Edge",
          "ko": "AWS Snowball Edge"
        },
        {
          "k": "C",
          "en": "AWS DataSync",
          "ko": "AWS DataSync"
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
        "en": "**Application Discovery Service** collects configuration, utilization and **network dependency** data (agent-based gives connection details), and **Migration Hub** groups servers into applications for planning.",
        "ko": "**Application Discovery Service**는 구성, 사용률, **네트워크 의존성** 데이터를 수집하고(에이전트 방식이 연결 정보까지 제공), **Migration Hub**에서 서버를 애플리케이션으로 묶어 계획합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Offline data transfer device.",
          "ko": "오프라인 데이터 전송 장치입니다."
        },
        "C": {
          "en": "Transfers file data; does not discover servers.",
          "ko": "파일 데이터를 옮길 뿐 서버를 검색하지 않습니다."
        },
        "D": {
          "en": "Checks AWS accounts, not on-premises servers.",
          "ko": "AWS 계정을 점검할 뿐 온프레미스 서버와 무관합니다."
        }
      }
    },
    {
      "id": "real5-41",
      "number": 41,
      "domain": "secure",
      "tags": [
        "AWS Organizations",
        "Tag Policies",
        "Governance"
      ],
      "question": {
        "en": "Cost reports are inaccurate because teams tag resources inconsistently, such as CostCenter, costcenter and cost-center, with values in different formats. The company wants to standardize tag keys and allowed values across all accounts.\nWhich feature should be used?",
        "ko": "팀마다 CostCenter, costcenter, cost-center처럼 태그를 제각각 달고 값 형식도 달라 비용 보고서가 부정확합니다. 회사는 모든 계정에서 태그 키와 허용 값을 표준화하려 합니다.\n어떤 기능을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Budgets",
          "ko": "AWS Budgets"
        },
        {
          "k": "B",
          "en": "AWS Organizations tag policies",
          "ko": "AWS Organizations 태그 정책"
        },
        {
          "k": "C",
          "en": "IAM permissions boundaries",
          "ko": "IAM 권한 경계"
        },
        {
          "k": "D",
          "en": "Amazon Macie",
          "ko": "Amazon Macie"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Tag policies** define standard tag keys, capitalization and allowed values across the organization, report noncompliance, and can prevent noncompliant tagging operations for specified resource types.",
        "ko": "**태그 정책**은 조직 전체의 표준 태그 키, 대소문자, 허용 값을 정의하고, 미준수를 보고하며, 지정한 리소스 유형의 미준수 태그 작업을 막을 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Tracks spend; does not standardize tags.",
          "ko": "지출을 추적할 뿐 태그를 표준화하지 않습니다."
        },
        "C": {
          "en": "Limit permissions, not tag formats.",
          "ko": "권한을 제한할 뿐 태그 형식과 무관합니다."
        },
        "D": {
          "en": "Data discovery.",
          "ko": "데이터 검색 도구입니다."
        }
      }
    },
    {
      "id": "real5-42",
      "number": 42,
      "domain": "performance",
      "tags": [
        "Amazon EC2",
        "Compute Optimized",
        "Video Encoding"
      ],
      "question": {
        "en": "A company encodes video files on EC2. The workload is CPU-bound with modest memory needs, and the company wants the best performance per dollar for this type of processing.\nWhich instance family should be used?",
        "ko": "회사는 EC2에서 동영상 파일을 인코딩합니다. 워크로드는 CPU 위주이고 메모리 요구량은 적당하며, 이런 처리에 달러당 성능이 가장 좋은 인스턴스를 원합니다.\n어떤 인스턴스 패밀리를 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Memory optimized (R)",
          "ko": "메모리 최적화(R)"
        },
        {
          "k": "B",
          "en": "Burstable (T)",
          "ko": "버스트 가능(T)"
        },
        {
          "k": "C",
          "en": "Compute optimized (C)",
          "ko": "컴퓨팅 최적화(C)"
        },
        {
          "k": "D",
          "en": "Storage optimized (I)",
          "ko": "스토리지 최적화(I)"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Compute optimized** C instances offer the highest CPU performance per price for CPU-bound tasks such as encoding, batch processing and HPC.",
        "ko": "**컴퓨팅 최적화** C 인스턴스는 인코딩, 배치 처리, HPC 같은 CPU 위주 작업에서 가격 대비 CPU 성능이 가장 높습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Pays for memory that is not needed.",
          "ko": "필요 없는 메모리에 비용을 냅니다."
        },
        "B": {
          "en": "Sustained CPU use exhausts credits.",
          "ko": "지속적인 CPU 사용으로 크레딧이 바닥납니다."
        },
        "D": {
          "en": "Optimized for disk I/O.",
          "ko": "디스크 I/O용입니다."
        }
      }
    },
    {
      "id": "real5-43",
      "number": 43,
      "domain": "secure",
      "tags": [
        "S3 Object Lambda",
        "PII Redaction",
        "Data Access"
      ],
      "question": {
        "en": "An S3 bucket stores customer records. The analytics team should read the same objects but with personal data (names and phone numbers) redacted, while the support team reads the original data. The company does not want to store and sync two copies.\nWhich solution meets these requirements?",
        "ko": "S3 버킷에 고객 기록이 저장되어 있습니다. 분석팀은 같은 객체를 개인 정보(이름과 전화번호)가 가려진 상태로 읽어야 하고, 지원팀은 원본을 읽습니다. 회사는 사본 두 개를 저장하고 동기화하고 싶지 않습니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an S3 Object Lambda access point that redacts PII on GET requests for the analytics team",
          "ko": "분석팀용으로 GET 요청 시 PII를 가리는 S3 Object Lambda 액세스 포인트를 만든다"
        },
        {
          "k": "B",
          "en": "Use Macie to delete PII",
          "ko": "Macie로 PII를 삭제한다"
        },
        {
          "k": "C",
          "en": "Encrypt the PII fields with SSE-KMS",
          "ko": "PII 필드를 SSE-KMS로 암호화한다"
        },
        {
          "k": "D",
          "en": "Copy redacted objects to a second bucket with a nightly job",
          "ko": "야간 작업으로 가린 객체를 두 번째 버킷에 복사한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**S3 Object Lambda** runs your Lambda function on the data returned by GET, so each caller can receive a transformed (redacted) view without storing extra copies.",
        "ko": "**S3 Object Lambda**는 GET으로 반환되는 데이터에 Lambda 함수를 실행하므로, 사본을 따로 저장하지 않고 호출자마다 변환된(가린) 데이터를 줄 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Macie finds PII; it does not transform data, and support needs originals.",
          "ko": "Macie는 PII를 찾을 뿐 데이터를 변환하지 않고, 지원팀은 원본이 필요합니다."
        },
        "C": {
          "en": "SSE-KMS encrypts whole objects at rest, not fields per reader.",
          "ko": "SSE-KMS는 저장 객체 전체를 암호화할 뿐 읽는 사람별 필드 처리가 아닙니다."
        },
        "D": {
          "en": "Two copies to store and keep in sync.",
          "ko": "사본 두 개를 저장하고 동기화해야 합니다."
        }
      }
    },
    {
      "id": "real5-44",
      "number": 44,
      "domain": "resilient",
      "tags": [
        "AWS Fault Injection Service",
        "Chaos Engineering",
        "Resilience Testing"
      ],
      "question": {
        "en": "A company claims its application survives the loss of an Availability Zone and high CPU on instances, but has never tested this. It wants to run controlled experiments in a staging environment with automatic stop conditions if alarms fire.\nWhich service should be used?",
        "ko": "회사는 애플리케이션이 가용 영역 손실과 인스턴스 CPU 과부하를 견딘다고 하지만 테스트해 본 적이 없습니다. 스테이징 환경에서 통제된 실험을 하고, 경보가 울리면 자동으로 멈추는 조건을 두려 합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Fault Injection Service (FIS)",
          "ko": "AWS Fault Injection Service(FIS)"
        },
        {
          "k": "B",
          "en": "AWS Config",
          "ko": "AWS Config"
        },
        {
          "k": "C",
          "en": "Amazon Inspector",
          "ko": "Amazon Inspector"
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
        "en": "**AWS FIS** runs fault injection experiments (stopping instances, CPU stress, AZ power interruption, API errors and more) with **stop conditions** tied to CloudWatch alarms.",
        "ko": "**AWS FIS**는 인스턴스 중지, CPU 스트레스, AZ 전원 중단, API 오류 같은 장애 주입 실험을 CloudWatch 경보와 연결된 **중지 조건**과 함께 실행합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Tracks configuration compliance.",
          "ko": "구성 규정 준수를 추적합니다."
        },
        "C": {
          "en": "Scans for vulnerabilities.",
          "ko": "취약점을 스캔합니다."
        },
        "D": {
          "en": "Gives best-practice checks; does not inject faults.",
          "ko": "모범 사례를 점검할 뿐 장애를 주입하지 않습니다."
        }
      }
    },
    {
      "id": "real5-45",
      "number": 45,
      "domain": "cost",
      "tags": [
        "S3 Glacier Flexible Retrieval",
        "Retrieval Time",
        "Archive Selection"
      ],
      "question": {
        "en": "A company archives engineering drawings that are almost never accessed. When a drawing is needed, it must be available within 5 hours. The company wants the lowest storage cost that meets this requirement.\nWhich storage class should be used?",
        "ko": "회사는 거의 접근하지 않는 설계 도면을 보관합니다. 도면이 필요하면 5시간 안에 쓸 수 있어야 합니다. 이 요구를 만족하는 가장 낮은 스토리지 비용을 원합니다.\n어떤 스토리지 클래스를 써야 합니까?"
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
          "en": "S3 Glacier Deep Archive",
          "ko": "S3 Glacier Deep Archive"
        },
        {
          "k": "D",
          "en": "S3 Glacier Instant Retrieval",
          "ko": "S3 Glacier Instant Retrieval"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Glacier Flexible Retrieval** standard retrievals finish in 3–5 hours (expedited in minutes). **Deep Archive** is cheaper but standard retrieval takes up to 12 hours, which breaks the requirement.",
        "ko": "**Glacier Flexible Retrieval**의 표준 검색은 3~5시간(신속 검색은 몇 분)에 끝납니다. **Deep Archive**는 더 싸지만 표준 검색이 최대 12시간 걸려 요구를 어깁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Higher storage cost than Glacier classes.",
          "ko": "Glacier 클래스보다 저장 비용이 높습니다."
        },
        "C": {
          "en": "Retrieval takes up to 12 hours (standard) or 48 hours (bulk).",
          "ko": "검색에 최대 12시간(표준) 또는 48시간(대량)이 걸립니다."
        },
        "D": {
          "en": "Millisecond access is not needed and costs more to store.",
          "ko": "밀리초 접근은 필요 없고 저장 비용이 더 높습니다."
        }
      }
    },
    {
      "id": "real5-46",
      "number": 46,
      "domain": "performance",
      "tags": [
        "Choose two",
        "AWS Lambda",
        "Amazon Kinesis Data Streams",
        "Iterator Age"
      ],
      "question": {
        "en": "A Lambda function consumes a Kinesis data stream with 4 shards. The IteratorAge metric keeps rising, showing that processing falls behind during peaks. Each record is processed independently, and order is needed only per partition key.\nWhich actions will increase processing throughput? (Choose two.)",
        "ko": "Lambda 함수가 샤드 4개짜리 Kinesis 데이터 스트림을 소비합니다. IteratorAge 지표가 계속 올라 피크 때 처리가 뒤처지고 있습니다. 레코드는 독립적으로 처리되고, 순서는 파티션 키별로만 필요합니다.\n처리 처리량을 늘리는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the batch size (and batching window) so each invocation handles more records",
          "ko": "배치 크기(와 배치 기간)를 늘려 호출마다 더 많은 레코드를 처리한다"
        },
        {
          "k": "B",
          "en": "Set the function's reserved concurrency to 1",
          "ko": "함수의 예약된 동시성을 1로 설정한다"
        },
        {
          "k": "C",
          "en": "Enable server-side encryption on the stream",
          "ko": "스트림에 서버 측 암호화를 켠다"
        },
        {
          "k": "D",
          "en": "Increase the event source mapping's parallelization factor",
          "ko": "이벤트 소스 매핑의 병렬화 계수를 늘린다"
        },
        {
          "k": "E",
          "en": "Reduce the stream's retention period",
          "ko": "스트림 보존 기간을 줄인다"
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "The **parallelization factor** (up to 10) lets multiple concurrent invocations process each shard while preserving per-key order, and larger **batches** reduce per-invocation overhead.",
        "ko": "**병렬화 계수**(최대 10)는 키별 순서를 지키면서 샤드마다 여러 호출이 동시에 처리하게 하고, 더 큰 **배치**는 호출당 오버헤드를 줄입니다."
      },
      "why_wrong": {
        "B": {
          "en": "Reduces throughput.",
          "ko": "처리량이 줄어듭니다."
        },
        "C": {
          "en": "Security feature; no throughput gain.",
          "ko": "보안 기능이고 처리량은 늘지 않습니다."
        },
        "E": {
          "en": "Risks losing unprocessed data.",
          "ko": "처리되지 않은 데이터를 잃을 위험이 있습니다."
        }
      }
    },
    {
      "id": "real5-47",
      "number": 47,
      "domain": "secure",
      "tags": [
        "IAM Role",
        "Trust Policy",
        "AWS Lambda"
      ],
      "question": {
        "en": "A developer created an IAM role with a policy that allows reading from DynamoDB and tried to assign it to a Lambda function, but Lambda reports that it cannot assume the role.\nWhat is the MOST likely cause?",
        "ko": "개발자가 DynamoDB 읽기를 허용하는 정책이 있는 IAM 역할을 만들어 Lambda 함수에 지정하려 했지만, Lambda가 역할을 맡을 수 없다고 보고합니다.\n가장 가능성 높은 원인은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "The permissions policy is missing dynamodb:*",
          "ko": "권한 정책에 dynamodb:*가 없다"
        },
        {
          "k": "B",
          "en": "The role's trust policy does not allow the lambda.amazonaws.com service principal to call sts:AssumeRole",
          "ko": "역할의 신뢰 정책이 lambda.amazonaws.com 서비스 보안 주체의 sts:AssumeRole을 허용하지 않는다"
        },
        {
          "k": "C",
          "en": "The role needs an access key",
          "ko": "역할에 액세스 키가 필요하다"
        },
        {
          "k": "D",
          "en": "Lambda functions cannot use IAM roles",
          "ko": "Lambda 함수는 IAM 역할을 쓸 수 없다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A role has two parts: the **trust policy** (who can assume it) and permissions policies (what it can do). Lambda needs `lambda.amazonaws.com` in the trust policy.",
        "ko": "역할에는 **신뢰 정책**(누가 맡을 수 있는지)과 권한 정책(무엇을 할 수 있는지) 두 부분이 있습니다. Lambda가 쓰려면 신뢰 정책에 `lambda.amazonaws.com`이 있어야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Permissions affect what the role can do after it is assumed.",
          "ko": "권한은 역할을 맡은 뒤 무엇을 할 수 있는지에 관한 것입니다."
        },
        "C": {
          "en": "Roles use temporary credentials, not access keys.",
          "ko": "역할은 액세스 키가 아니라 임시 자격 증명을 씁니다."
        },
        "D": {
          "en": "Lambda execution roles are required.",
          "ko": "Lambda는 실행 역할이 필수입니다."
        }
      }
    },
    {
      "id": "real5-48",
      "number": 48,
      "domain": "resilient",
      "tags": [
        "AWS Elastic Beanstalk",
        "Deployment Policy",
        "Full Capacity"
      ],
      "question": {
        "en": "A web application on AWS Elastic Beanstalk must stay at full capacity during deployments, because removing instances causes overload. The team wants to avoid the cost of a full second environment.\nWhich deployment policy should be used?",
        "ko": "AWS Elastic Beanstalk의 웹 애플리케이션은 인스턴스를 빼면 과부하가 생기므로 배포 중에도 전체 용량을 유지해야 합니다. 팀은 완전한 두 번째 환경의 비용은 피하고 싶습니다.\n어떤 배포 정책을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "All at once",
          "ko": "한꺼번에(All at once)"
        },
        {
          "k": "B",
          "en": "Rolling",
          "ko": "롤링(Rolling)"
        },
        {
          "k": "C",
          "en": "Rolling with additional batch",
          "ko": "추가 배치를 사용한 롤링(Rolling with additional batch)"
        },
        {
          "k": "D",
          "en": "Blue/green with a full cloned environment",
          "ko": "전체 복제 환경을 쓰는 블루/그린"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Rolling with additional batch** launches an extra batch of instances first, so capacity never drops below 100% during the rollout, without duplicating the whole environment.",
        "ko": "**추가 배치를 사용한 롤링**은 먼저 인스턴스 배치를 하나 더 띄우므로, 배포 중에도 용량이 100% 아래로 떨어지지 않고 환경 전체를 복제하지도 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Causes downtime.",
          "ko": "중단이 생깁니다."
        },
        "B": {
          "en": "Reduces capacity during each batch.",
          "ko": "배치마다 용량이 줄어듭니다."
        },
        "D": {
          "en": "Requires a full second environment.",
          "ko": "완전한 두 번째 환경이 필요합니다."
        }
      }
    },
    {
      "id": "real5-49",
      "number": 49,
      "domain": "cost",
      "tags": [
        "S3 Intelligent-Tiering",
        "Archive Access Tiers",
        "Long-Term Data"
      ],
      "question": {
        "en": "A company already uses S3 Intelligent-Tiering for a 3 PB dataset. Analysis shows that much of the data is not accessed for over 6 months, and the business can wait several hours when such old data is needed.\nWhich change further reduces storage costs with the LEAST effort?",
        "ko": "회사는 이미 3PB 데이터 세트에 S3 Intelligent-Tiering을 씁니다. 분석 결과 상당 부분이 6개월 넘게 접근되지 않고, 그런 오래된 데이터가 필요할 때는 몇 시간 기다려도 됩니다.\n가장 적은 노력으로 스토리지 비용을 더 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move all data to S3 Standard",
          "ko": "모든 데이터를 S3 Standard로 옮긴다"
        },
        {
          "k": "B",
          "en": "Enable S3 Versioning",
          "ko": "S3 버전 관리를 켠다"
        },
        {
          "k": "C",
          "en": "Write a script that copies old objects to Glacier",
          "ko": "오래된 객체를 Glacier로 복사하는 스크립트를 작성한다"
        },
        {
          "k": "D",
          "en": "Activate the optional Archive Access and Deep Archive Access tiers in the Intelligent-Tiering configuration",
          "ko": "Intelligent-Tiering 구성에서 선택 사항인 Archive Access와 Deep Archive Access 계층을 활성화한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Intelligent-Tiering can automatically move objects not accessed for 90+ and 180+ days into the opt-in **Archive Access** and **Deep Archive Access** tiers, with retrieval in hours.",
        "ko": "Intelligent-Tiering은 90일 이상, 180일 이상 접근되지 않은 객체를 선택 사항인 **Archive Access**와 **Deep Archive Access** 계층으로 자동 이동할 수 있으며, 검색에는 몇 시간이 걸립니다."
      },
      "why_wrong": {
        "A": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        },
        "B": {
          "en": "Adds storage.",
          "ko": "스토리지가 늘어납니다."
        },
        "C": {
          "en": "Custom work duplicating a built-in feature.",
          "ko": "내장 기능을 직접 다시 만드는 일입니다."
        }
      }
    },
    {
      "id": "real5-50",
      "number": 50,
      "domain": "secure",
      "tags": [
        "EBS Snapshots",
        "Block Public Access",
        "AMI"
      ],
      "question": {
        "en": "Auditors discovered that an engineer once accidentally made an EBS snapshot containing customer data public. The company wants to prevent anyone from publicly sharing EBS snapshots or AMIs in its accounts in the future.\nWhich solution meets this requirement with the LEAST effort?",
        "ko": "감사인은 엔지니어가 예전에 실수로 고객 데이터가 든 EBS 스냅샷을 공개한 적이 있음을 발견했습니다. 회사는 앞으로 계정에서 누구도 EBS 스냅샷이나 AMI를 공개 공유하지 못하게 하려 합니다.\n가장 적은 노력으로 이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable block public access for EBS snapshots and for AMIs in each Region (or through declarative policies across the organization)",
          "ko": "리전마다 EBS 스냅샷과 AMI 퍼블릭 액세스 차단을 켠다(또는 조직 전체에 선언형 정책 적용)"
        },
        {
          "k": "B",
          "en": "Delete snapshots older than 7 days",
          "ko": "7일 지난 스냅샷을 삭제한다"
        },
        {
          "k": "C",
          "en": "Encrypt all snapshots with the default key",
          "ko": "모든 스냅샷을 기본 키로 암호화한다"
        },
        {
          "k": "D",
          "en": "Use AWS Config to alert on public snapshots",
          "ko": "AWS Config로 공개 스냅샷을 알린다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Block public access for EBS snapshots** and **for AMIs** are account-level, per-Region settings that prevent public sharing, and they can be enforced across an organization.",
        "ko": "**EBS 스냅샷 퍼블릭 액세스 차단**과 **AMI 퍼블릭 액세스 차단**은 공개 공유를 막는 리전별 계정 수준 설정이며, 조직 전체에 강제할 수도 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Loses backups and does not prevent sharing.",
          "ko": "백업을 잃고 공유도 막지 못합니다."
        },
        "C": {
          "en": "Encrypted snapshots with the default key cannot be shared, but this changes all snapshots and is not the intended control.",
          "ko": "기본 키로 암호화한 스냅샷은 공유할 수 없지만, 모든 스냅샷을 바꿔야 하고 의도된 통제 수단도 아닙니다."
        },
        "D": {
          "en": "Detects only after exposure.",
          "ko": "노출된 뒤에야 탐지합니다."
        }
      }
    },
    {
      "id": "real5-51",
      "number": 51,
      "domain": "performance",
      "tags": [
        "Amazon Route 53",
        "Geoproximity Routing",
        "Traffic Bias"
      ],
      "question": {
        "en": "A company runs its application in us-east-1 and us-west-2. It wants users routed to the geographically closest Region, but because us-west-2 has more capacity, it wants to expand the area served by us-west-2 so that it takes more users.\nWhich routing policy should be used?",
        "ko": "회사는 us-east-1과 us-west-2에서 애플리케이션을 운영합니다. 사용자를 지리적으로 가장 가까운 리전으로 보내되, us-west-2의 용량이 더 크므로 us-west-2가 담당하는 지역을 넓혀 더 많은 사용자를 받게 하려 합니다.\n어떤 라우팅 정책을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Geoproximity routing with a positive bias on us-west-2",
          "ko": "us-west-2에 양수 바이어스를 준 지리 근접 라우팅"
        },
        {
          "k": "B",
          "en": "Simple routing",
          "ko": "단순 라우팅"
        },
        {
          "k": "C",
          "en": "Geolocation routing",
          "ko": "지리적 위치 라우팅"
        },
        {
          "k": "D",
          "en": "Weighted routing",
          "ko": "가중치 라우팅"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Geoproximity routing** sends users to the nearest resource by location, and a **bias** expands or shrinks the geographic region that a resource serves.",
        "ko": "**지리 근접 라우팅**은 위치상 가장 가까운 리소스로 보내고, **바이어스**로 리소스가 담당하는 지역을 넓히거나 줄입니다."
      },
      "why_wrong": {
        "B": {
          "en": "No routing logic.",
          "ko": "라우팅 로직이 없습니다."
        },
        "C": {
          "en": "Maps fixed countries or continents; no proximity bias.",
          "ko": "고정된 국가·대륙 매핑이며 근접 바이어스가 없습니다."
        },
        "D": {
          "en": "Ignores user location.",
          "ko": "사용자 위치를 무시합니다."
        }
      }
    },
    {
      "id": "real5-52",
      "number": 52,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Amazon ECS",
        "Capacity Providers",
        "Fargate Spot"
      ],
      "question": {
        "en": "A stateless ECS service on Fargate must always keep at least 4 tasks running across multiple AZs, even if Spot capacity is reclaimed, while using Fargate Spot for extra tasks to save money.\nWhich actions should be taken? (Choose two.)",
        "ko": "Fargate의 상태 비저장 ECS 서비스는 스팟 용량이 회수되어도 여러 AZ에 걸쳐 최소 4개 작업을 항상 유지해야 하고, 추가 작업에는 비용 절감을 위해 Fargate Spot을 쓰려 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Use standalone tasks started by a cron job",
          "ko": "cron 작업이 시작하는 독립 작업을 쓴다"
        },
        {
          "k": "B",
          "en": "Use a capacity provider strategy with FARGATE base 4 and additional weight on FARGATE_SPOT",
          "ko": "FARGATE 기본값(base) 4에 FARGATE_SPOT 가중치를 더한 용량 공급자 전략을 쓴다"
        },
        {
          "k": "C",
          "en": "Run all tasks on Fargate Spot",
          "ko": "모든 작업을 Fargate Spot에서 실행한다"
        },
        {
          "k": "D",
          "en": "Configure the service with subnets in multiple AZs behind a load balancer",
          "ko": "로드 밸런서 뒤에서 여러 AZ의 서브넷으로 서비스를 구성한다"
        },
        {
          "k": "E",
          "en": "Place all tasks in one subnet",
          "ko": "모든 작업을 서브넷 하나에 둔다"
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": {
        "en": "A **base** of 4 on regular **FARGATE** guarantees the minimum, and extra tasks go to **FARGATE_SPOT** by weight. Using **multiple AZ subnets** spreads tasks across zones.",
        "ko": "일반 **FARGATE**에 **base** 4를 두면 최소 용량이 보장되고, 추가 작업은 가중치에 따라 **FARGATE_SPOT**으로 갑니다. **여러 AZ 서브넷**을 쓰면 작업이 영역별로 분산됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Not maintained or replaced automatically.",
          "ko": "자동으로 유지되거나 교체되지 않습니다."
        },
        "C": {
          "en": "Spot interruptions could drop below 4 tasks.",
          "ko": "스팟 중단으로 4개 아래로 떨어질 수 있습니다."
        },
        "E": {
          "en": "Single AZ.",
          "ko": "단일 AZ입니다."
        }
      }
    },
    {
      "id": "real5-53",
      "number": 53,
      "domain": "cost",
      "tags": [
        "Choose two",
        "Amazon OpenSearch Service",
        "UltraWarm",
        "Index State Management"
      ],
      "question": {
        "en": "A company stores 90 days of application logs in an Amazon OpenSearch Service domain on hot data nodes. Only the last 7 days are searched frequently; older logs are queried occasionally. Storage costs are high.\nWhich actions will reduce costs? (Choose two.)",
        "ko": "회사는 Amazon OpenSearch Service 도메인의 핫 데이터 노드에 90일 치 애플리케이션 로그를 저장합니다. 최근 7일만 자주 검색되고, 그보다 오래된 로그는 가끔 조회됩니다. 스토리지 비용이 높습니다.\n비용을 줄이는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable UltraWarm (and cold storage) for older indexes",
          "ko": "오래된 인덱스에 UltraWarm(과 콜드 스토리지)을 켠다"
        },
        {
          "k": "B",
          "en": "Increase the replica count",
          "ko": "복제본 수를 늘린다"
        },
        {
          "k": "C",
          "en": "Use Index State Management policies to move indexes to warm/cold tiers and delete them after 90 days",
          "ko": "Index State Management 정책으로 인덱스를 웜/콜드 계층으로 옮기고 90일 후 삭제한다"
        },
        {
          "k": "D",
          "en": "Use larger EBS volumes on hot nodes",
          "ko": "핫 노드에 더 큰 EBS 볼륨을 쓴다"
        },
        {
          "k": "E",
          "en": "Add more hot data nodes",
          "ko": "핫 데이터 노드를 늘린다"
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "**UltraWarm** and **cold storage** keep older indexes on S3-backed, much cheaper storage, and **ISM policies** automate moving and deleting indexes as they age.",
        "ko": "**UltraWarm**과 **콜드 스토리지**는 오래된 인덱스를 S3 기반의 훨씬 저렴한 스토리지에 두고, **ISM 정책**은 인덱스가 오래될수록 옮기고 삭제하는 작업을 자동화합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Doubles storage.",
          "ko": "스토리지가 두 배가 됩니다."
        },
        "D": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        },
        "E": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        }
      }
    },
    {
      "id": "real5-54",
      "number": 54,
      "domain": "performance",
      "tags": [
        "AWS AppSync",
        "GraphQL",
        "Real-Time Subscriptions"
      ],
      "question": {
        "en": "A mobile app's screens need data from DynamoDB, an Aurora database and a REST microservice. The app currently makes many round trips per screen, and users also need live updates when data changes.\nWhich solution reduces round trips and supports real-time updates with the LEAST custom code?",
        "ko": "모바일 앱 화면은 DynamoDB, Aurora DB, REST 마이크로서비스의 데이터가 필요합니다. 지금은 화면마다 왕복을 여러 번 하며, 데이터가 바뀌면 사용자에게 실시간 업데이트도 보내야 합니다.\n사용자 지정 코드를 가장 적게 쓰면서 왕복을 줄이고 실시간 업데이트를 지원하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use SNS mobile push for every data change",
          "ko": "데이터가 바뀔 때마다 SNS 모바일 푸시를 쓴다"
        },
        {
          "k": "B",
          "en": "Have the app poll each service every second",
          "ko": "앱이 각 서비스를 매초 폴링한다"
        },
        {
          "k": "C",
          "en": "A GraphQL API in AWS AppSync with resolvers for each data source and subscriptions",
          "ko": "데이터 소스별 리졸버와 구독을 둔 AWS AppSync GraphQL API"
        },
        {
          "k": "D",
          "en": "Add more REST endpoints in API Gateway",
          "ko": "API Gateway에 REST 엔드포인트를 더 추가한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AppSync** lets a client fetch exactly the fields it needs from multiple sources in **one GraphQL query**, and **subscriptions** push real-time updates over WebSockets.",
        "ko": "**AppSync**를 쓰면 클라이언트가 **GraphQL 쿼리 하나**로 여러 소스에서 필요한 필드만 가져오고, **구독**으로 WebSocket을 통해 실시간 업데이트를 받습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Notifications, not data queries or live data sync.",
          "ko": "알림일 뿐 데이터 조회나 실시간 데이터 동기화가 아닙니다."
        },
        "B": {
          "en": "Adds load and latency.",
          "ko": "부하와 지연이 늘어납니다."
        },
        "D": {
          "en": "Still many round trips and no real-time push.",
          "ko": "여전히 왕복이 많고 실시간 푸시가 없습니다."
        }
      }
    },
    {
      "id": "real5-55",
      "number": 55,
      "domain": "secure",
      "tags": [
        "AWS Secrets Manager",
        "Custom Rotation",
        "Third-Party Credentials"
      ],
      "question": {
        "en": "An application uses an API key for a third-party payment service. The provider offers an API to generate new keys, and the company's policy requires rotating the key every 30 days automatically.\nWhich solution meets this requirement?",
        "ko": "애플리케이션은 외부 결제 서비스의 API 키를 씁니다. 제공 업체는 새 키를 만드는 API를 제공하며, 회사 정책상 30일마다 키를 자동 교체해야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the key in Secrets Manager with a custom rotation Lambda function that calls the provider's API, scheduled every 30 days",
          "ko": "키를 Secrets Manager에 저장하고, 제공 업체 API를 호출하는 사용자 지정 교체 Lambda 함수를 30일 주기로 예약한다"
        },
        {
          "k": "B",
          "en": "Store the key in Parameter Store and rotate it manually",
          "ko": "키를 Parameter Store에 두고 수동으로 교체한다"
        },
        {
          "k": "C",
          "en": "Encrypt the key with KMS and enable KMS key rotation",
          "ko": "KMS로 키를 암호화하고 KMS 키 교체를 켠다"
        },
        {
          "k": "D",
          "en": "Store the key in the code repository and update it monthly",
          "ko": "키를 코드 저장소에 두고 매달 갱신한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Secrets Manager supports **custom rotation functions** for any credential type. The Lambda creates a new key with the provider, tests it and promotes it on the schedule.",
        "ko": "Secrets Manager는 어떤 자격 증명이든 **사용자 지정 교체 함수**를 지원합니다. Lambda가 일정에 따라 제공 업체에서 새 키를 만들고 테스트한 뒤 적용합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Manual, not automatic.",
          "ko": "수동이지 자동이 아닙니다."
        },
        "C": {
          "en": "Rotates the KMS key material, not the third-party API key.",
          "ko": "KMS 키 구성 요소를 교체할 뿐 외부 API 키는 그대로입니다."
        },
        "D": {
          "en": "Insecure and manual.",
          "ko": "안전하지 않고 수동입니다."
        }
      }
    },
    {
      "id": "real5-56",
      "number": 56,
      "domain": "resilient",
      "tags": [
        "AWS Storage Gateway",
        "Volume Gateway Stored Volumes",
        "On-Premises DR"
      ],
      "question": {
        "en": "An on-premises application needs low-latency access to its entire 20 TB dataset locally. The company also wants point-in-time backups of the volumes stored in AWS so it can recover in AWS if the data center is lost.\nWhich solution meets these requirements?",
        "ko": "온프레미스 애플리케이션은 20TB 데이터 세트 전체에 로컬에서 낮은 지연으로 접근해야 합니다. 회사는 데이터 센터를 잃어도 AWS에서 복구할 수 있도록 볼륨의 특정 시점 백업을 AWS에 두고 싶습니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Volume Gateway in cached mode",
          "ko": "캐시 모드 Volume Gateway"
        },
        {
          "k": "B",
          "en": "Tape Gateway",
          "ko": "Tape Gateway"
        },
        {
          "k": "C",
          "en": "S3 File Gateway",
          "ko": "S3 File Gateway"
        },
        {
          "k": "D",
          "en": "Volume Gateway in stored mode with EBS snapshots",
          "ko": "EBS 스냅샷을 쓰는 저장 모드 Volume Gateway"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Stored volumes** keep the full dataset on premises for low-latency access and asynchronously back it up to AWS as **EBS snapshots**, which can be restored to EBS volumes in AWS.",
        "ko": "**저장 볼륨**은 전체 데이터를 온프레미스에 두어 지연이 낮고, AWS에 **EBS 스냅샷**으로 비동기 백업해 AWS에서 EBS 볼륨으로 복원할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Keeps only frequently accessed data locally.",
          "ko": "자주 쓰는 데이터만 로컬에 둡니다."
        },
        "B": {
          "en": "For backup software using tapes.",
          "ko": "테이프를 쓰는 백업 소프트웨어용입니다."
        },
        "C": {
          "en": "File interface to S3, not block volumes.",
          "ko": "S3로의 파일 인터페이스이지 블록 볼륨이 아닙니다."
        }
      }
    },
    {
      "id": "real5-57",
      "number": 57,
      "domain": "secure",
      "tags": [
        "AWS Organizations",
        "Delegated Administrator",
        "Management Account"
      ],
      "question": {
        "en": "A company is enabling GuardDuty, Security Hub and Macie across its organization. Today, security engineers log in to the management account to administer these services, which gives them access to billing and organization-wide controls they do not need.\nWhat is the recommended approach?",
        "ko": "회사는 조직 전체에 GuardDuty, Security Hub, Macie를 켜고 있습니다. 지금은 보안 엔지니어가 관리 계정에 로그인해 이 서비스를 관리하는데, 그 때문에 필요 없는 결제와 조직 전체 통제 권한까지 갖게 됩니다.\n권장되는 방식은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Disable the services in the management account",
          "ko": "관리 계정에서 서비스를 끈다"
        },
        {
          "k": "B",
          "en": "Register a dedicated security tooling account as the delegated administrator for these services",
          "ko": "전용 보안 도구 계정을 이 서비스들의 위임된 관리자로 등록한다"
        },
        {
          "k": "C",
          "en": "Keep using the management account but enable MFA",
          "ko": "관리 계정을 계속 쓰되 MFA를 켠다"
        },
        {
          "k": "D",
          "en": "Create IAM users for the engineers in every member account",
          "ko": "모든 멤버 계정에 엔지니어용 IAM 사용자를 만든다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **delegated administrator** account can manage these services for the whole organization, so day-to-day security work happens outside the highly privileged **management account**.",
        "ko": "**위임된 관리자** 계정이 조직 전체의 이 서비스들을 관리할 수 있어, 일상적인 보안 업무를 권한이 매우 큰 **관리 계정** 밖에서 할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not provide central administration.",
          "ko": "중앙 관리가 되지 않습니다."
        },
        "C": {
          "en": "Still uses the management account for routine work.",
          "ko": "여전히 일상 업무에 관리 계정을 씁니다."
        },
        "D": {
          "en": "Many long-term identities and no central view.",
          "ko": "장기 자격 증명이 많아지고 중앙 화면도 없습니다."
        }
      }
    },
    {
      "id": "real5-58",
      "number": 58,
      "domain": "performance",
      "tags": [
        "Amazon ElastiCache for Redis",
        "Cluster Mode",
        "Sharding"
      ],
      "question": {
        "en": "An ElastiCache for Redis replication group with cluster mode disabled has hit the memory and write throughput limits of its largest primary node. Read replicas are already added.\nWhich change allows the cache to scale further?",
        "ko": "클러스터 모드가 꺼진 ElastiCache for Redis 복제 그룹이 가장 큰 기본 노드의 메모리와 쓰기 처리량 한도에 닿았습니다. 읽기 전용 복제본은 이미 추가했습니다.\n캐시를 더 확장할 수 있는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Multi-AZ",
          "ko": "다중 AZ를 켠다"
        },
        {
          "k": "B",
          "en": "Add more read replicas",
          "ko": "읽기 전용 복제본을 더 추가한다"
        },
        {
          "k": "C",
          "en": "Migrate to a Redis cluster with cluster mode enabled to shard data across multiple primary nodes",
          "ko": "클러스터 모드를 켠 Redis 클러스터로 옮겨 데이터를 여러 기본 노드에 샤딩한다"
        },
        {
          "k": "D",
          "en": "Switch to Memcached with one node",
          "ko": "노드 하나의 Memcached로 바꾼다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Cluster mode enabled** partitions data across multiple **shards**, each with its own primary, scaling memory and write throughput horizontally.",
        "ko": "**클러스터 모드 활성화**는 데이터를 여러 **샤드**로 나누고 샤드마다 기본 노드를 두어, 메모리와 쓰기 처리량을 수평 확장합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Availability, not scaling.",
          "ko": "가용성이지 확장이 아닙니다."
        },
        "B": {
          "en": "Replicas add read capacity, not memory or write capacity.",
          "ko": "복제본은 읽기 용량만 늘리고 메모리나 쓰기 용량은 그대로입니다."
        },
        "D": {
          "en": "One node has the same limits and no Redis features.",
          "ko": "노드 하나는 같은 한계가 있고 Redis 기능도 없습니다."
        }
      }
    },
    {
      "id": "real5-59",
      "number": 59,
      "domain": "cost",
      "tags": [
        "Amazon Athena",
        "Workgroups",
        "Query Cost Control"
      ],
      "question": {
        "en": "Analysts occasionally run Athena queries that accidentally scan tens of terabytes, causing large bills. The company wants to cap the amount of data each query can scan for the analyst team.\nWhat should be configured?",
        "ko": "분석가들이 가끔 실수로 수십 TB를 스캔하는 Athena 쿼리를 실행해 큰 요금이 나옵니다. 회사는 분석팀의 쿼리마다 스캔할 수 있는 데이터 양에 상한을 두려 합니다.\n무엇을 구성해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Requester Pays",
          "ko": "S3 요청자 지불"
        },
        {
          "k": "B",
          "en": "A smaller S3 bucket",
          "ko": "더 작은 S3 버킷"
        },
        {
          "k": "C",
          "en": "An IAM policy denying athena:StartQueryExecution",
          "ko": "athena:StartQueryExecution을 거부하는 IAM 정책"
        },
        {
          "k": "D",
          "en": "An Athena workgroup with a per-query data usage control limit",
          "ko": "쿼리당 데이터 사용 제한을 둔 Athena 작업 그룹"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Athena workgroups** support **data usage controls**: per-query limits cancel queries that exceed a scan threshold, and workgroup-wide limits can trigger alarms.",
        "ko": "**Athena 작업 그룹**은 **데이터 사용 제어**를 지원합니다. 쿼리당 한도는 스캔 임계값을 넘는 쿼리를 취소하고, 작업 그룹 전체 한도는 경보를 울릴 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Shifts S3 request costs, not Athena scan costs.",
          "ko": "S3 요청 비용만 옮길 뿐 Athena 스캔 비용과 무관합니다."
        },
        "B": {
          "en": "Bucket size is not a control.",
          "ko": "버킷 크기는 통제 수단이 아닙니다."
        },
        "C": {
          "en": "Blocks all queries.",
          "ko": "모든 쿼리를 막습니다."
        }
      }
    },
    {
      "id": "real5-60",
      "number": 60,
      "domain": "secure",
      "tags": [
        "Amazon DynamoDB",
        "Gateway VPC Endpoint",
        "aws:SourceVpce"
      ],
      "question": {
        "en": "A DynamoDB table holds sensitive data. The company requires that the table be accessible only from applications running in a specific VPC, even for users with valid IAM credentials elsewhere.\nWhich solution meets this requirement?",
        "ko": "DynamoDB 테이블에 민감한 데이터가 있습니다. 회사는 다른 곳에 유효한 IAM 자격 증명이 있는 사용자라도, 특정 VPC에서 실행되는 애플리케이션에서만 테이블에 접근할 수 있게 하려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a DynamoDB gateway endpoint in the VPC and deny access to the table (via a resource-based policy or IAM/SCP) when aws:SourceVpce is not that endpoint",
          "ko": "VPC에 DynamoDB 게이트웨이 엔드포인트를 만들고, aws:SourceVpce가 그 엔드포인트가 아니면 테이블 접근을 거부한다(리소스 기반 정책이나 IAM/SCP)"
        },
        {
          "k": "B",
          "en": "Use a security group on the table",
          "ko": "테이블에 보안 그룹을 쓴다"
        },
        {
          "k": "C",
          "en": "Enable DynamoDB encryption with an AWS owned key",
          "ko": "AWS 소유 키로 DynamoDB 암호화를 켠다"
        },
        {
          "k": "D",
          "en": "Put the table in a private subnet",
          "ko": "테이블을 프라이빗 서브넷에 둔다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "DynamoDB is a regional service, not in a subnet. Requests through a **gateway endpoint** carry the **aws:SourceVpce** condition key, which a Deny can use to block all other paths.",
        "ko": "DynamoDB는 서브넷 안에 있지 않은 리전 서비스입니다. **게이트웨이 엔드포인트**를 거친 요청에는 **aws:SourceVpce** 조건 키가 붙어, Deny로 다른 경로를 모두 막을 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Tables cannot have security groups.",
          "ko": "테이블에는 보안 그룹을 붙일 수 없습니다."
        },
        "C": {
          "en": "Encryption does not restrict network origin.",
          "ko": "암호화는 접근 경로를 제한하지 않습니다."
        },
        "D": {
          "en": "DynamoDB tables do not live in subnets.",
          "ko": "DynamoDB 테이블은 서브넷에 있지 않습니다."
        }
      }
    },
    {
      "id": "real5-61",
      "number": 61,
      "domain": "resilient",
      "tags": [
        "Amazon FSx for NetApp ONTAP",
        "SnapMirror",
        "Cross-Region DR"
      ],
      "question": {
        "en": "A company uses Amazon FSx for NetApp ONTAP for shared NFS and SMB data in eu-west-1. For disaster recovery, it needs an efficient, incremental replica in eu-central-1 that can be activated if the primary Region fails.\nWhich solution meets these requirements?",
        "ko": "회사는 eu-west-1에서 공유 NFS·SMB 데이터용으로 Amazon FSx for NetApp ONTAP을 씁니다. 재해 복구를 위해 eu-central-1에 효율적인 증분 복제본을 두고, 기본 리전이 장애 나면 활성화할 수 있어야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use NetApp SnapMirror replication to an FSx for ONTAP file system in eu-central-1",
          "ko": "eu-central-1의 FSx for ONTAP 파일 시스템으로 NetApp SnapMirror 복제를 쓴다"
        },
        {
          "k": "B",
          "en": "Use EFS replication",
          "ko": "EFS 복제를 쓴다"
        },
        {
          "k": "C",
          "en": "Copy files with a nightly rsync job",
          "ko": "야간 rsync 작업으로 파일을 복사한다"
        },
        {
          "k": "D",
          "en": "Use S3 Cross-Region Replication",
          "ko": "S3 리전 간 복제를 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**SnapMirror** is ONTAP's native block-level, incremental replication. It keeps a DR copy in another Region that can be broken off and made writable during a disaster.",
        "ko": "**SnapMirror**는 ONTAP 기본 블록 수준 증분 복제입니다. 다른 리전에 DR 사본을 유지하고, 재해 시 관계를 끊어 쓰기 가능하게 만들 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Applies to EFS, not FSx for ONTAP.",
          "ko": "EFS용이지 FSx for ONTAP과 무관합니다."
        },
        "C": {
          "en": "Inefficient and loses ONTAP features.",
          "ko": "비효율적이고 ONTAP 기능을 잃습니다."
        },
        "D": {
          "en": "Applies to S3 buckets.",
          "ko": "S3 버킷용입니다."
        }
      }
    },
    {
      "id": "real5-62",
      "number": 62,
      "domain": "resilient",
      "tags": [
        "AWS VPN CloudHub",
        "Branch Offices",
        "Hub and Spoke"
      ],
      "question": {
        "en": "A retailer has 12 branch offices, each with its own internet connection. Branches must communicate with a VPC and with each other over encrypted connections, without buying private circuits, and losing one branch must not affect others.\nWhich solution meets these requirements?",
        "ko": "소매업체에는 각자 인터넷 연결이 있는 지점 12곳이 있습니다. 지점은 전용 회선을 사지 않고 암호화 연결로 VPC와도, 지점끼리도 통신해야 하며, 한 지점을 잃어도 다른 지점에 영향이 없어야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Client VPN for each employee",
          "ko": "직원마다 AWS Client VPN"
        },
        {
          "k": "B",
          "en": "AWS VPN CloudHub using Site-to-Site VPN connections from each branch to a virtual private gateway",
          "ko": "지점마다 가상 프라이빗 게이트웨이로 Site-to-Site VPN을 연결하는 AWS VPN CloudHub"
        },
        {
          "k": "C",
          "en": "VPC peering with each branch",
          "ko": "지점마다 VPC 피어링"
        },
        {
          "k": "D",
          "en": "AWS Direct Connect at each branch",
          "ko": "지점마다 AWS Direct Connect"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**VPN CloudHub** uses a virtual private gateway as a hub: each branch connects with its own Site-to-Site VPN (with a unique BGP ASN) and can reach the VPC and other branches.",
        "ko": "**VPN CloudHub**는 가상 프라이빗 게이트웨이를 허브로 씁니다. 지점마다 고유 BGP ASN으로 자체 Site-to-Site VPN을 연결해 VPC와 다른 지점 모두에 닿을 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "For individual users, not site-to-site connectivity.",
          "ko": "개인 사용자용이지 지점 간 연결이 아닙니다."
        },
        "C": {
          "en": "Peering connects VPCs, not on-premises sites.",
          "ko": "피어링은 VPC끼리 연결할 뿐 온프레미스 지점과는 안 됩니다."
        },
        "D": {
          "en": "Private circuits are expensive, which they want to avoid.",
          "ko": "전용 회선은 비싸서 피하려는 것입니다."
        }
      }
    },
    {
      "id": "real5-63",
      "number": 63,
      "domain": "cost",
      "tags": [
        "Amazon EBS",
        "Throughput Optimized HDD",
        "Sequential Workload"
      ],
      "question": {
        "en": "A log-processing cluster reads and writes large files sequentially from 200 TB of EBS gp3 volumes. The workload needs high throughput but very few IOPS, and it does not need SSD latency.\nWhich change reduces storage cost?",
        "ko": "로그 처리 클러스터가 200TB의 EBS gp3 볼륨에서 큰 파일을 순차적으로 읽고 씁니다. 처리량은 높아야 하지만 IOPS는 거의 필요 없고 SSD 수준 지연도 필요 없습니다.\n스토리지 비용을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change the volumes to gp2",
          "ko": "볼륨을 gp2로 바꾼다"
        },
        {
          "k": "B",
          "en": "Use instance store on every node",
          "ko": "모든 노드에 인스턴스 스토어를 쓴다"
        },
        {
          "k": "C",
          "en": "Change the volumes to io2",
          "ko": "볼륨을 io2로 바꾼다"
        },
        {
          "k": "D",
          "en": "Change the volumes to st1 (Throughput Optimized HDD)",
          "ko": "볼륨을 st1(처리량 최적화 HDD)로 바꾼다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**st1** is low-cost HDD storage designed for large, sequential, throughput-intensive workloads such as log processing and big data.",
        "ko": "**st1**은 로그 처리, 빅데이터 같은 대용량 순차·처리량 위주 워크로드용 저비용 HDD 스토리지입니다."
      },
      "why_wrong": {
        "A": {
          "en": "More expensive than gp3.",
          "ko": "gp3보다 비쌉니다."
        },
        "B": {
          "en": "Ephemeral; data would be lost on stop or failure.",
          "ko": "임시 스토리지라 중지나 장애 시 데이터를 잃습니다."
        },
        "C": {
          "en": "Much more expensive.",
          "ko": "훨씬 비쌉니다."
        }
      }
    },
    {
      "id": "real5-64",
      "number": 64,
      "domain": "secure",
      "tags": [
        "Amazon Route 53",
        "DNSSEC",
        "DNS Spoofing"
      ],
      "question": {
        "en": "A bank's security team is concerned about DNS spoofing attacks that could redirect customers to malicious sites. Its public domain is hosted in Amazon Route 53.\nWhich feature should be enabled to let resolvers verify that DNS responses are authentic?",
        "ko": "은행 보안팀은 고객을 악성 사이트로 돌리는 DNS 스푸핑 공격을 우려합니다. 공개 도메인은 Amazon Route 53에 호스팅되어 있습니다.\n리졸버가 DNS 응답이 진짜인지 검증할 수 있도록 어떤 기능을 켜야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Route 53 Resolver DNS Firewall",
          "ko": "Route 53 Resolver DNS Firewall"
        },
        {
          "k": "B",
          "en": "DNSSEC signing for the hosted zone",
          "ko": "호스팅 영역의 DNSSEC 서명"
        },
        {
          "k": "C",
          "en": "Alias records",
          "ko": "별칭 레코드"
        },
        {
          "k": "D",
          "en": "Route 53 health checks",
          "ko": "Route 53 상태 확인"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**DNSSEC signing** adds cryptographic signatures to DNS records, letting validating resolvers detect forged responses.",
        "ko": "**DNSSEC 서명**은 DNS 레코드에 암호 서명을 더해, 검증하는 리졸버가 위조된 응답을 알아챌 수 있게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Filters outbound DNS queries from your VPCs.",
          "ko": "VPC에서 나가는 DNS 쿼리를 거를 뿐입니다."
        },
        "C": {
          "en": "Point to AWS resources; no authenticity.",
          "ko": "AWS 리소스를 가리킬 뿐 진위 검증이 없습니다."
        },
        "D": {
          "en": "Monitor endpoints, not DNS authenticity.",
          "ko": "엔드포인트를 감시할 뿐 DNS 진위와 무관합니다."
        }
      }
    },
    {
      "id": "real5-65",
      "number": 65,
      "domain": "performance",
      "tags": [
        "Amazon Rekognition",
        "Content Moderation",
        "Image Analysis"
      ],
      "question": {
        "en": "A social app receives 2 million user-uploaded images per day and must automatically flag inappropriate content before images are shown publicly. The company has no ML expertise.\nWhich solution meets these requirements?",
        "ko": "소셜 앱은 하루 200만 장의 사용자 업로드 이미지를 받으며, 공개 전에 부적절한 콘텐츠를 자동으로 표시해야 합니다. 회사에는 ML 전문성이 없습니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Train a custom model on SageMaker from scratch",
          "ko": "SageMaker에서 처음부터 사용자 지정 모델을 학습시킨다"
        },
        {
          "k": "B",
          "en": "Review every image manually",
          "ko": "모든 이미지를 수동으로 검토한다"
        },
        {
          "k": "C",
          "en": "Use Amazon Rekognition content moderation (DetectModerationLabels) triggered by S3 uploads",
          "ko": "S3 업로드로 호출되는 Amazon Rekognition 콘텐츠 조정(DetectModerationLabels)을 쓴다"
        },
        {
          "k": "D",
          "en": "Use Amazon Comprehend",
          "ko": "Amazon Comprehend를 쓴다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Rekognition** provides pretrained **content moderation** APIs that detect unsafe or inappropriate imagery at scale with no ML expertise required.",
        "ko": "**Rekognition**은 사전 학습된 **콘텐츠 조정** API로 안전하지 않거나 부적절한 이미지를 대규모로 탐지하며, ML 전문성이 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Requires ML expertise and time.",
          "ko": "ML 전문성과 시간이 필요합니다."
        },
        "B": {
          "en": "Does not scale to 2 million images per day.",
          "ko": "하루 200만 장에는 확장되지 않습니다."
        },
        "D": {
          "en": "Analyzes text, not images.",
          "ko": "텍스트를 분석할 뿐 이미지는 아닙니다."
        }
      }
    }
  ]
});

/* 같은 문제를 실전 시험 세트 목록에도 노출한다 (mock-exams.js 다음에 로드되어야 함). */
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "real5",
  title: "실전 모의고사 16",
  note: "실전 난이도 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
