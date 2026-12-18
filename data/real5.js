/* 실전 모의고사 16
 * 실제 SAA-C03 출제 범위·난이도 분포를 따라 새로 만든 실전형 세트 (오답 통계와 무관하게 전 범위를 고르게 출제).
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 * 2026-12 개편: 덤프처럼 상황·제약을 주고 고르게 하며, 오답도 실제로 쓰이는 그럴듯한 해법(조건 하나를 못 맞춤)으로 구성.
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
      "id": "real5-v2-1",
      "number": 1,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Static Website",
        "HTTPS",
        "Custom Domain"
      ],
      "question": {
        "en": "A company hosts a static marketing site in a private S3 bucket. The site must be served at https://www.example.com with a free TLS certificate, and the bucket must stay private so that users cannot read objects directly from S3.\nWhich combination of steps will meet these requirements? (Choose two.)",
        "ko": "회사는 비공개 S3 버킷에 정적 마케팅 사이트를 두고 있습니다. 사이트는 무료 TLS 인증서로 https://www.example.com에서 제공되어야 하고, 사용자가 S3에서 객체를 직접 읽을 수 없도록 버킷은 비공개로 유지되어야 합니다.\n이 요구 사항을 충족하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a CloudFront distribution with the bucket as the origin, and use origin access control (OAC).",
          "ko": "버킷을 원본으로 하는 CloudFront 배포를 만들고, 원본 액세스 제어(OAC)를 쓴다."
        },
        {
          "k": "B",
          "en": "Enable S3 static website hosting, and point a Route 53 alias record at the website endpoint.",
          "ko": "S3 정적 웹사이트 호스팅을 켜고, Route 53 별칭 레코드가 웹사이트 엔드포인트를 가리키게 한다."
        },
        {
          "k": "C",
          "en": "Import a certificate from a commercial CA into IAM, and attach it to the bucket.",
          "ko": "상용 CA의 인증서를 IAM으로 가져와 버킷에 연결한다."
        },
        {
          "k": "D",
          "en": "Request a public certificate in ACM in us-east-1, and attach it to the distribution with www.example.com as an alternate domain name.",
          "ko": "us-east-1의 ACM에서 퍼블릭 인증서를 요청하고, www.example.com을 대체 도메인 이름으로 해 배포에 연결한다."
        },
        {
          "k": "E",
          "en": "Add a bucket policy that allows public s3:GetObject only for requests over HTTPS.",
          "ko": "HTTPS 요청에만 퍼블릭 s3:GetObject를 허용하는 버킷 정책을 추가한다."
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "**CloudFront with OAC** reads from the private bucket, so users cannot access S3 directly. A free **ACM public certificate** in **us-east-1** serves HTTPS for the custom domain on the distribution.",
        "ko": "**OAC를 쓰는 CloudFront**가 비공개 버킷에서 읽으므로 사용자는 S3에 직접 접근할 수 없습니다. **us-east-1**의 무료 **ACM 퍼블릭 인증서**가 배포에서 사용자 지정 도메인의 HTTPS를 제공합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Website endpoints support only HTTP and require public read access to the bucket.",
          "ko": "웹사이트 엔드포인트는 HTTP만 지원하고 버킷에 퍼블릭 읽기 접근이 필요합니다."
        },
        "C": {
          "en": "Certificates cannot be attached to S3 buckets, and a commercial certificate is not free.",
          "ko": "S3 버킷에는 인증서를 연결할 수 없고, 상용 인증서는 무료가 아닙니다."
        },
        "E": {
          "en": "Any public read access makes the bucket public, which violates the requirement.",
          "ko": "퍼블릭 읽기 접근을 주면 버킷이 공개되어 요구 사항을 위반합니다."
        }
      }
    },
    {
      "id": "real5-v2-2",
      "number": 2,
      "domain": "performance",
      "tags": [
        "Amazon EMR Serverless",
        "Apache Spark",
        "No Cluster Management"
      ],
      "question": {
        "en": "A data team runs Apache Spark jobs of very different sizes a few times a day. Sizing and tuning an EMR cluster for each job takes time, and idle clusters waste money. The team wants to keep its Spark code and stop managing clusters.\nWhich solution will meet these requirements?",
        "ko": "데이터팀은 크기가 제각각인 Apache Spark 작업을 하루에 몇 번 실행합니다. 작업마다 EMR 클러스터 크기를 정하고 튜닝하느라 시간이 들고, 놀고 있는 클러스터는 비용을 낭비합니다. 팀은 Spark 코드를 유지하면서 클러스터 관리를 그만두려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Keep one long-running EMR cluster with managed scaling enabled.",
          "ko": "관리형 조정을 켠 장기 실행 EMR 클러스터 하나를 유지한다."
        },
        {
          "k": "B",
          "en": "Run the Spark jobs on Amazon EMR on EKS in an existing EKS cluster.",
          "ko": "기존 EKS 클러스터의 Amazon EMR on EKS에서 Spark 작업을 실행한다."
        },
        {
          "k": "C",
          "en": "Submit the jobs to an Amazon EMR Serverless application.",
          "ko": "Amazon EMR Serverless 애플리케이션에 작업을 제출한다."
        },
        {
          "k": "D",
          "en": "Rewrite the jobs as AWS Lambda functions triggered by Step Functions.",
          "ko": "Step Functions가 트리거하는 AWS Lambda 함수로 작업을 다시 작성한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**EMR Serverless** runs Spark jobs without clusters: it provisions workers for each job automatically, scales them, and releases them when the job ends, so you pay only for the resources used.",
        "ko": "**EMR Serverless**는 클러스터 없이 Spark 작업을 실행합니다. 작업마다 워커를 자동으로 프로비저닝·확장하고 작업이 끝나면 해제하므로, 쓴 리소스에 대해서만 비용을 냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Managed scaling reduces waste, but the cluster still runs between jobs and must be maintained.",
          "ko": "관리형 조정은 낭비를 줄이지만 클러스터가 작업 사이에도 실행되고 유지 관리가 필요합니다."
        },
        "B": {
          "en": "The team would manage the EKS cluster and its nodes, which is still cluster management.",
          "ko": "팀이 EKS 클러스터와 노드를 관리해야 해서 여전히 클러스터 관리입니다."
        },
        "D": {
          "en": "Rewriting Spark jobs is a large change, and Lambda's 15-minute limit does not suit large jobs.",
          "ko": "Spark 작업을 다시 쓰는 것은 큰 변경이고, Lambda의 15분 제한은 큰 작업에 맞지 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-3",
      "number": 3,
      "domain": "resilient",
      "tags": [
        "Amazon S3",
        "Amazon EventBridge",
        "Event Filtering"
      ],
      "question": {
        "en": "Several independent teams want to react to objects created in an S3 bucket. One team wants only .csv files, another wants only objects larger than 1 GB, and a third wants all objects. Teams will be added over time, and each must be able to add its own rules without affecting the others.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "여러 독립 팀이 S3 버킷에 생성되는 객체에 반응하려 합니다. 한 팀은 .csv 파일만, 다른 팀은 1GB가 넘는 객체만, 세 번째 팀은 전부를 원합니다. 팀은 계속 늘어나며, 각 팀이 다른 팀에 영향 없이 자기 규칙을 추가할 수 있어야 합니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure an S3 event notification for each team with a prefix and suffix filter.",
          "ko": "팀마다 접두사·접미사 필터가 있는 S3 이벤트 알림을 구성한다."
        },
        {
          "k": "B",
          "en": "Enable Amazon EventBridge notifications on the bucket, and let each team create rules with its own event patterns.",
          "ko": "버킷에 Amazon EventBridge 알림을 켜고, 팀마다 자체 이벤트 패턴으로 규칙을 만들게 한다."
        },
        {
          "k": "C",
          "en": "Send all events to one SNS topic, and let each team filter the messages in its own code.",
          "ko": "모든 이벤트를 SNS 주제 하나로 보내고, 팀마다 자기 코드에서 메시지를 거르게 한다."
        },
        {
          "k": "D",
          "en": "Have a Lambda function receive every event and forward it to each team's queue based on a configuration file.",
          "ko": "Lambda 함수가 모든 이벤트를 받아 구성 파일에 따라 팀별 대기열로 전달하게 한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "With **EventBridge** enabled on the bucket, every team can create its own **rules** with patterns on key suffix, object size, and more, independently of the others.",
        "ko": "버킷에 **EventBridge**를 켜면 팀마다 키 접미사, 객체 크기 등에 대한 패턴으로 자기 **규칙**을 다른 팀과 독립적으로 만들 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "S3 notifications cannot filter on object size, and overlapping filters for the same event type are not allowed.",
          "ko": "S3 알림은 객체 크기로 거를 수 없고, 같은 이벤트 유형에 겹치는 필터를 둘 수 없습니다."
        },
        "C": {
          "en": "Every team receives every event and must write filtering code, which adds cost and work.",
          "ko": "모든 팀이 모든 이벤트를 받아 필터링 코드를 짜야 해서 비용과 작업이 늘어납니다."
        },
        "D": {
          "en": "A custom router is code to maintain, and every team change goes through one shared component.",
          "ko": "사용자 지정 라우터는 유지할 코드이고, 모든 팀 변경이 공유 구성 요소 하나를 거쳐야 합니다."
        }
      }
    },
    {
      "id": "real5-v2-4",
      "number": 4,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Envelope Encryption",
        "Data Keys"
      ],
      "question": {
        "en": "An application must encrypt 2 GB files with a KMS key and then store them on premises. A developer called the KMS Encrypt API, but it failed because the payload was too large.\nWhich approach should the developer use?",
        "ko": "애플리케이션은 2GB 파일을 KMS 키로 암호화한 뒤 온프레미스에 저장해야 합니다. 개발자가 KMS Encrypt API를 호출했는데 페이로드가 너무 커서 실패했습니다.\n개발자는 어떤 방법을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Split each file into 4 KB chunks and call the Encrypt API for every chunk.",
          "ko": "파일을 4KB 조각으로 나누고 조각마다 Encrypt API를 호출한다."
        },
        {
          "k": "B",
          "en": "Upload the file to S3 with SSE-KMS, and download it again to store on premises.",
          "ko": "SSE-KMS로 S3에 파일을 올린 뒤, 다시 내려받아 온프레미스에 저장한다."
        },
        {
          "k": "C",
          "en": "Request a quota increase for the maximum Encrypt payload size.",
          "ko": "Encrypt 최대 페이로드 크기에 대한 할당량 증가를 요청한다."
        },
        {
          "k": "D",
          "en": "Use envelope encryption with a data key from GenerateDataKey.",
          "ko": "GenerateDataKey로 받은 데이터 키로 봉투 암호화를 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "KMS Encrypt accepts at most 4 KB. With **envelope encryption**, **GenerateDataKey** returns a plaintext data key to encrypt the file locally and an encrypted copy of that key to store with the file.",
        "ko": "KMS Encrypt는 최대 4KB만 받습니다. **봉투 암호화**에서는 **GenerateDataKey**가 파일을 로컬에서 암호화할 평문 데이터 키와, 파일과 함께 저장할 그 키의 암호화된 사본을 돌려줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Hundreds of thousands of API calls per file are slow, costly, and may hit request quotas.",
          "ko": "파일마다 수십만 번의 API 호출은 느리고 비싸며 요청 할당량에 걸릴 수 있습니다."
        },
        "B": {
          "en": "S3 decrypts the object when it is downloaded, so the file stored on premises is not encrypted.",
          "ko": "S3는 내려받을 때 객체를 복호화하므로 온프레미스에 저장한 파일은 암호화되어 있지 않습니다."
        },
        "C": {
          "en": "The 4 KB limit is fixed; it cannot be raised.",
          "ko": "4KB 한도는 고정이라 늘릴 수 없습니다."
        }
      }
    },
    {
      "id": "real5-v2-5",
      "number": 5,
      "domain": "performance",
      "tags": [
        "Amazon RDS",
        "Performance Insights",
        "Query Tuning"
      ],
      "question": {
        "en": "An Amazon RDS for PostgreSQL database has periods of high latency. The team cannot tell whether the cause is CPU, locks, I/O, or specific SQL statements. The team wants a visual way to see database load broken down by wait events and top SQL, without installing tools.\nWhich solution will meet these requirements?",
        "ko": "Amazon RDS for PostgreSQL 데이터베이스에 지연이 높은 시간대가 있습니다. 팀은 원인이 CPU, 잠금, I/O, 특정 SQL 문 중 무엇인지 알 수 없습니다. 팀은 도구를 설치하지 않고 대기 이벤트와 상위 SQL별로 나눈 데이터베이스 부하를 시각적으로 보려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Performance Insights on the DB instance.",
          "ko": "DB 인스턴스에 Performance Insights를 켠다."
        },
        {
          "k": "B",
          "en": "Enable Enhanced Monitoring with a 1-second granularity.",
          "ko": "1초 단위의 Enhanced Monitoring을 켠다."
        },
        {
          "k": "C",
          "en": "Publish the PostgreSQL logs to CloudWatch Logs and search them for slow queries.",
          "ko": "PostgreSQL 로그를 CloudWatch Logs에 게시하고 느린 쿼리를 검색한다."
        },
        {
          "k": "D",
          "en": "Create CloudWatch alarms on CPUUtilization and ReadLatency.",
          "ko": "CPUUtilization과 ReadLatency에 CloudWatch 경보를 만든다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Performance Insights** visualizes database load as average active sessions, sliced by **wait events**, **top SQL**, hosts, and users, so the team can see exactly what is causing the latency.",
        "ko": "**Performance Insights**는 데이터베이스 부하를 평균 활성 세션으로 시각화하고 **대기 이벤트**, **상위 SQL**, 호스트, 사용자별로 나눠 보여 주므로, 지연의 원인을 정확히 볼 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Enhanced Monitoring shows OS-level metrics such as CPU and memory, not wait events or SQL statements.",
          "ko": "Enhanced Monitoring은 CPU, 메모리 같은 OS 수준 지표를 보여 줄 뿐 대기 이벤트나 SQL 문은 보여 주지 않습니다."
        },
        "C": {
          "en": "Log searches can find slow statements but do not show load by wait event, and they take manual work.",
          "ko": "로그 검색으로 느린 문장은 찾을 수 있지만 대기 이벤트별 부하는 보여 주지 않고 수작업이 듭니다."
        },
        "D": {
          "en": "Alarms tell the team when metrics are high but not which waits or queries are responsible.",
          "ko": "경보는 지표가 높을 때를 알려 줄 뿐 어떤 대기나 쿼리가 원인인지는 알려 주지 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-6",
      "number": 6,
      "domain": "cost",
      "tags": [
        "AWS Cost Explorer",
        "Savings Plans Recommendations",
        "Commitment Planning"
      ],
      "question": {
        "en": "A company has run a mix of Amazon EC2, AWS Fargate, and AWS Lambda workloads for a year and now wants to buy Savings Plans. It does not know how much hourly commitment to buy and wants a data-driven estimate of the savings.\nWhich solution will meet these requirements with the LEAST effort?",
        "ko": "회사는 1년 동안 Amazon EC2, AWS Fargate, AWS Lambda 워크로드를 섞어 운영했고 이제 Savings Plans를 사려 합니다. 시간당 약정을 얼마나 살지 모르며, 데이터에 기반한 절감 추정을 원합니다.\n가장 적은 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Export the Cost and Usage Report to S3, and build a model in Athena to calculate the commitment.",
          "ko": "비용 및 사용 보고서를 S3로 내보내고, Athena로 모델을 만들어 약정을 계산한다."
        },
        {
          "k": "B",
          "en": "Use the AWS Pricing Calculator to estimate the cost of each workload with Savings Plans.",
          "ko": "AWS 요금 계산기로 Savings Plans 적용 시 워크로드별 비용을 추정한다."
        },
        {
          "k": "C",
          "en": "Review the Reserved Instance recommendations in Cost Explorer for each EC2 instance family.",
          "ko": "EC2 인스턴스 패밀리마다 Cost Explorer의 예약 인스턴스 권장 사항을 검토한다."
        },
        {
          "k": "D",
          "en": "Use the Compute Savings Plans recommendations in AWS Cost Explorer based on past usage.",
          "ko": "과거 사용량을 기반으로 한 AWS Cost Explorer의 Compute Savings Plans 권장 사항을 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Cost Explorer Savings Plans recommendations** analyze historical usage across EC2, Fargate, and Lambda and recommend an hourly commitment with the estimated savings for the chosen term and payment option.",
        "ko": "**Cost Explorer Savings Plans 권장 사항**은 EC2, Fargate, Lambda의 과거 사용량을 분석해, 선택한 기간과 결제 옵션에 대한 시간당 약정과 예상 절감액을 권장합니다."
      },
      "why_wrong": {
        "A": {
          "en": "It can produce an estimate, but building the model is much more work than the built-in recommendations.",
          "ko": "추정은 할 수 있지만 모델을 만드는 것은 기본 제공 권장 사항보다 훨씬 많은 작업입니다."
        },
        "B": {
          "en": "The Pricing Calculator uses inputs you enter, not your actual usage history.",
          "ko": "요금 계산기는 실제 사용 기록이 아니라 직접 입력한 값을 씁니다."
        },
        "C": {
          "en": "RI recommendations cover only EC2 and miss the Fargate and Lambda usage.",
          "ko": "RI 권장 사항은 EC2만 다루고 Fargate와 Lambda 사용량을 놓칩니다."
        }
      }
    },
    {
      "id": "real5-v2-7",
      "number": 7,
      "domain": "resilient",
      "tags": [
        "Amazon EKS",
        "Multi-AZ",
        "Node Autoscaling"
      ],
      "question": {
        "en": "A company runs microservices on Amazon EKS. All worker nodes are in one Availability Zone, and node capacity is fixed, so pods stay Pending during traffic spikes. The company wants the cluster to survive an AZ failure and add nodes automatically when pods cannot be scheduled.\nWhich solution will meet these requirements?",
        "ko": "회사는 Amazon EKS에서 마이크로서비스를 운영합니다. 모든 워커 노드가 한 가용 영역에 있고 노드 용량이 고정되어, 트래픽 급증 때 파드가 Pending 상태에 머뭅니다. 회사는 클러스터가 AZ 장애를 견디고, 파드를 스케줄링할 수 없을 때 자동으로 노드가 추가되기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Spread the node groups across multiple AZs, and add Karpenter or the Cluster Autoscaler.",
          "ko": "노드 그룹을 여러 AZ에 분산하고, Karpenter나 Cluster Autoscaler를 추가한다."
        },
        {
          "k": "B",
          "en": "Configure the Horizontal Pod Autoscaler for every deployment.",
          "ko": "모든 디플로이먼트에 Horizontal Pod Autoscaler를 구성한다."
        },
        {
          "k": "C",
          "en": "Replace the nodes with larger instance types in the same Availability Zone to add headroom.",
          "ko": "여유 용량을 늘리도록 같은 가용 영역에서 노드를 더 큰 인스턴스 유형으로 바꾼다."
        },
        {
          "k": "D",
          "en": "Create a second EKS cluster in another Region and use Route 53 failover.",
          "ko": "다른 리전에 두 번째 EKS 클러스터를 만들고 Route 53 장애 조치를 쓴다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Nodes in **multiple AZs** keep the cluster running if one AZ fails. **Karpenter** or the **Cluster Autoscaler** adds nodes when pods are Pending because of insufficient capacity.",
        "ko": "**여러 AZ**의 노드는 AZ 하나가 장애 나도 클러스터를 유지합니다. **Karpenter**나 **Cluster Autoscaler**는 용량 부족으로 파드가 Pending일 때 노드를 추가합니다."
      },
      "why_wrong": {
        "B": {
          "en": "HPA adds pods, not nodes, so new pods would stay Pending, and the nodes are still in one AZ.",
          "ko": "HPA는 노드가 아니라 파드를 늘리므로 새 파드도 Pending에 머물고, 노드는 여전히 한 AZ에 있습니다."
        },
        "C": {
          "en": "Larger nodes help once, but capacity is still fixed and all nodes are still in one AZ.",
          "ko": "큰 노드는 한 번은 도움이 되지만 용량은 여전히 고정이고 모든 노드가 한 AZ에 있습니다."
        },
        "D": {
          "en": "A second Region adds cost and complexity, and neither cluster adds nodes automatically.",
          "ko": "두 번째 리전은 비용과 복잡도를 늘리고, 어느 클러스터도 노드를 자동으로 추가하지 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-8",
      "number": 8,
      "domain": "secure",
      "tags": [
        "AWS Client VPN",
        "Remote Access",
        "Active Directory"
      ],
      "question": {
        "en": "Remote employees need secure access from their laptops to internal applications in several private VPC subnets. Users must authenticate with their existing Active Directory credentials, and access must be limited to specific subnets based on their AD group.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "원격 근무자는 노트북에서 여러 프라이빗 VPC 서브넷의 내부 애플리케이션에 안전하게 접근해야 합니다. 사용자는 기존 Active Directory 자격 증명으로 인증해야 하고, 접근은 AD 그룹에 따라 특정 서브넷으로 제한되어야 합니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run an OpenVPN server on an EC2 instance that is joined to the domain.",
          "ko": "도메인에 가입된 EC2 인스턴스에서 OpenVPN 서버를 실행한다."
        },
        {
          "k": "B",
          "en": "Create an AWS Site-to-Site VPN connection to each employee's home router.",
          "ko": "직원마다 집 라우터로 가는 AWS Site-to-Site VPN 연결을 만든다."
        },
        {
          "k": "C",
          "en": "Create an AWS Client VPN endpoint with Active Directory authentication and group-based authorization rules.",
          "ko": "Active Directory 인증과 그룹 기반 권한 부여 규칙이 있는 AWS Client VPN 엔드포인트를 만든다."
        },
        {
          "k": "D",
          "en": "Put the applications behind a public ALB, and restrict access to the employees' home IP addresses.",
          "ko": "애플리케이션을 퍼블릭 ALB 뒤에 두고, 직원 집 IP 주소로 접근을 제한한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS Client VPN** is a managed, scalable remote-access VPN. It supports **Active Directory authentication**, and **authorization rules** grant each AD group access to specific network ranges.",
        "ko": "**AWS Client VPN**은 관리형 확장 가능 원격 접속 VPN입니다. **Active Directory 인증**을 지원하고, **권한 부여 규칙**으로 AD 그룹마다 특정 네트워크 범위 접근을 허용합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A self-managed VPN server must be patched, scaled, and made highly available by the company.",
          "ko": "자체 관리형 VPN 서버는 회사가 직접 패치하고 확장하며 고가용성으로 만들어야 합니다."
        },
        "B": {
          "en": "Site-to-Site VPN connects networks with customer gateways, not individual laptops, and does not use AD per user.",
          "ko": "Site-to-Site VPN은 고객 게이트웨이로 네트워크를 연결할 뿐 개별 노트북용이 아니고, 사용자별 AD를 쓰지 않습니다."
        },
        "D": {
          "en": "Home IP addresses change, and exposing internal applications publicly does not use AD group authorization.",
          "ko": "집 IP는 바뀌고, 내부 애플리케이션을 공개하면 AD 그룹 권한 부여를 쓸 수 없습니다."
        }
      }
    },
    {
      "id": "real5-v2-9",
      "number": 9,
      "domain": "cost",
      "tags": [
        "Amazon SQS",
        "Batching",
        "Request Charges"
      ],
      "question": {
        "en": "A producer sends 3 billion small messages each month to an Amazon SQS queue, one message per API call, and consumers receive one message per call. SQS request charges are now a large cost. The application can tolerate small delays.\nWhich solution will reduce SQS costs the MOST?",
        "ko": "생산자가 매월 작은 메시지 30억 개를 API 호출당 메시지 하나씩 Amazon SQS 대기열에 보내고, 소비자도 호출당 하나씩 받습니다. 이제 SQS 요청 요금이 큰 비용입니다. 애플리케이션은 약간의 지연을 감수할 수 있습니다.\nSQS 비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Switch from a standard queue to a FIFO queue.",
          "ko": "표준 대기열을 FIFO 대기열로 바꾼다."
        },
        {
          "k": "B",
          "en": "Batch up to 10 messages per send and receive call, and use long polling.",
          "ko": "보내기와 받기 호출마다 최대 10개 메시지를 배치로 묶고, 롱 폴링을 쓴다."
        },
        {
          "k": "C",
          "en": "Increase the message retention period to reduce the number of requests.",
          "ko": "요청 수를 줄이도록 메시지 보존 기간을 늘린다."
        },
        {
          "k": "D",
          "en": "Replace the queue with an Amazon SNS topic that delivers to the consumers over HTTPS.",
          "ko": "대기열을 소비자에게 HTTPS로 전달하는 Amazon SNS 주제로 바꾼다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "SQS bills per request, and a batch of up to **10 messages** counts as one request. **Batching** sends and receives and using **long polling** to avoid empty receives can cut request charges by up to about 90%.",
        "ko": "SQS는 요청마다 과금되고, 최대 **10개 메시지** 배치도 요청 하나로 셉니다. 보내기와 받기를 **배치**로 하고 **롱 폴링**으로 빈 수신을 피하면 요청 요금을 최대 약 90%까지 줄일 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "FIFO requests cost more than standard requests and do not reduce the number of calls.",
          "ko": "FIFO 요청은 표준 요청보다 비싸고 호출 수를 줄이지 않습니다."
        },
        "C": {
          "en": "Retention controls how long messages are kept, not how many requests are made.",
          "ko": "보존 기간은 메시지를 얼마나 오래 두는지를 정할 뿐 요청 수와는 무관합니다."
        },
        "D": {
          "en": "SNS also bills per published message and delivery, and it loses the buffering of a queue.",
          "ko": "SNS도 게시 메시지와 전달마다 과금되고, 대기열의 버퍼링 기능을 잃습니다."
        }
      }
    },
    {
      "id": "real5-v2-10",
      "number": 10,
      "domain": "resilient",
      "tags": [
        "Elastic Load Balancing",
        "Cross-Zone Load Balancing",
        "Uneven Distribution"
      ],
      "question": {
        "en": "A Network Load Balancer has targets in two Availability Zones: 2 instances in AZ-a and 8 instances in AZ-b. Clients resolve the NLB name and spread evenly across both AZ IP addresses. The 2 instances in AZ-a are overloaded while the 8 in AZ-b are mostly idle.\nWhich solution will balance the load across all instances?",
        "ko": "Network Load Balancer의 대상이 두 가용 영역에 있습니다. AZ-a에 2대, AZ-b에 8대입니다. 클라이언트는 NLB 이름을 확인해 두 AZ IP에 고르게 분산됩니다. AZ-a의 2대는 과부하이고 AZ-b의 8대는 대부분 놀고 있습니다.\n모든 인스턴스에 부하를 고르게 분산하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable sticky sessions on the target group.",
          "ko": "대상 그룹에 고정 세션을 켠다."
        },
        {
          "k": "B",
          "en": "Switch the target group to the least outstanding requests algorithm.",
          "ko": "대상 그룹을 최소 미처리 요청 알고리즘으로 바꾼다."
        },
        {
          "k": "C",
          "en": "Enable cross-zone load balancing on the NLB.",
          "ko": "NLB에 교차 영역 로드 밸런싱을 켠다."
        },
        {
          "k": "D",
          "en": "Increase the deregistration delay of the target group.",
          "ko": "대상 그룹의 등록 취소 지연을 늘린다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "With **cross-zone load balancing**, each NLB node distributes traffic across registered targets in all enabled AZs, instead of only in its own AZ. It is off by default for NLBs.",
        "ko": "**교차 영역 로드 밸런싱**을 켜면 NLB 노드마다 자기 AZ만이 아니라 활성화된 모든 AZ의 등록된 대상으로 트래픽을 분산합니다. NLB에서는 기본으로 꺼져 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Sticky sessions keep clients on the same target, which does not move load between AZs.",
          "ko": "고정 세션은 클라이언트를 같은 대상에 붙잡아 둘 뿐 AZ 간에 부하를 옮기지 않습니다."
        },
        "B": {
          "en": "That algorithm is available for ALBs, not NLBs, and it still works only within each AZ's node without cross-zone.",
          "ko": "그 알고리즘은 NLB가 아니라 ALB에서 쓸 수 있고, 교차 영역이 없으면 여전히 각 AZ 노드 안에서만 동작합니다."
        },
        "D": {
          "en": "Deregistration delay affects targets being removed, not traffic distribution.",
          "ko": "등록 취소 지연은 제거되는 대상에만 영향을 줄 뿐 트래픽 분산과는 무관합니다."
        }
      }
    },
    {
      "id": "real5-v2-11",
      "number": 11,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon Redshift",
        "Distribution and Sort Keys",
        "Concurrency Scaling"
      ],
      "question": {
        "en": "In an Amazon Redshift data warehouse, queries that join a large fact table to a dimension table on customer_id and filter by date are slow. At month-end, many analysts run queries at the same time, and queries wait in the queue.\nWhich combination of actions will improve performance? (Choose two.)",
        "ko": "Amazon Redshift 데이터 웨어하우스에서 큰 팩트 테이블과 차원 테이블을 customer_id로 조인하고 날짜로 필터링하는 쿼리가 느립니다. 월말에는 많은 분석가가 동시에 쿼리를 실행해 쿼리가 대기열에서 기다립니다.\n성능을 개선하는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Change the distribution style of both tables to EVEN.",
          "ko": "두 테이블의 분산 스타일을 EVEN으로 바꾼다."
        },
        {
          "k": "B",
          "en": "Run VACUUM and ANALYZE every hour during business hours.",
          "ko": "업무 시간에 매시간 VACUUM과 ANALYZE를 실행한다."
        },
        {
          "k": "C",
          "en": "Use customer_id as the distribution key and the date column as the sort key.",
          "ko": "customer_id를 분산 키로, 날짜 열을 정렬 키로 쓴다."
        },
        {
          "k": "D",
          "en": "Enable result caching for the cluster, which is off by default.",
          "ko": "기본으로 꺼져 있는 클러스터 결과 캐싱을 켠다."
        },
        {
          "k": "E",
          "en": "Enable concurrency scaling for the queue that the analysts use.",
          "ko": "분석가가 쓰는 대기열에 동시성 확장을 켠다."
        }
      ],
      "answer": [
        "C",
        "E"
      ],
      "explanation": {
        "en": "A **distribution key** on the join column co-locates matching rows on the same slices, and a **sort key** on the date lets Redshift skip blocks. **Concurrency scaling** adds transient capacity for bursts of concurrent queries.",
        "ko": "조인 열의 **분산 키**는 일치하는 행을 같은 슬라이스에 모으고, 날짜의 **정렬 키**는 Redshift가 블록을 건너뛰게 합니다. **동시성 확장**은 동시 쿼리가 몰릴 때 일시적인 용량을 더합니다."
      },
      "why_wrong": {
        "A": {
          "en": "EVEN distribution spreads rows randomly, so joins on customer_id need data redistribution.",
          "ko": "EVEN 분산은 행을 무작위로 퍼뜨려 customer_id 조인에 데이터 재분배가 필요합니다."
        },
        "B": {
          "en": "Hourly maintenance uses resources during business hours, and automatic vacuum and analyze already run.",
          "ko": "매시간 유지 관리는 업무 시간에 리소스를 쓰고, 자동 vacuum과 analyze가 이미 실행됩니다."
        },
        "D": {
          "en": "Result caching is on by default and helps only identical repeated queries.",
          "ko": "결과 캐싱은 기본으로 켜져 있고, 똑같이 반복되는 쿼리에만 도움이 됩니다."
        }
      }
    },
    {
      "id": "real5-v2-12",
      "number": 12,
      "domain": "cost",
      "tags": [
        "Amazon SageMaker",
        "Managed Spot Training",
        "Checkpointing"
      ],
      "question": {
        "en": "A team trains ML models on Amazon SageMaker with On-Demand Instances for several hours at a time. The training jobs already save checkpoints to Amazon S3, and the team can accept longer total training times.\nWhich solution will reduce training costs the MOST?",
        "ko": "팀은 Amazon SageMaker에서 온디맨드 인스턴스로 한 번에 몇 시간씩 ML 모델을 학습시킵니다. 학습 작업은 이미 Amazon S3에 체크포인트를 저장하고, 팀은 전체 학습 시간이 길어지는 것을 받아들일 수 있습니다.\n학습 비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Purchase a SageMaker Savings Plan for the training instances.",
          "ko": "학습 인스턴스용 SageMaker Savings Plan을 구매한다."
        },
        {
          "k": "B",
          "en": "Enable managed spot training for the training jobs, with a maximum wait time.",
          "ko": "최대 대기 시간을 정해 학습 작업에 관리형 스팟 학습을 켠다."
        },
        {
          "k": "C",
          "en": "Run the training on a SageMaker notebook instance instead of training jobs.",
          "ko": "학습 작업 대신 SageMaker 노트북 인스턴스에서 학습을 실행한다."
        },
        {
          "k": "D",
          "en": "Use a smaller instance type and train for longer.",
          "ko": "더 작은 인스턴스 유형을 쓰고 더 오래 학습한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Managed spot training** runs training jobs on Spot capacity for up to 90% savings. Because the jobs save **checkpoints**, SageMaker resumes them after interruptions.",
        "ko": "**관리형 스팟 학습**은 학습 작업을 스팟 용량에서 실행해 최대 90%까지 절감합니다. 작업이 **체크포인트**를 저장하므로 중단 후 SageMaker가 이어서 재개합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A Savings Plan saves up to about 64% and requires a commitment, which is less than Spot when interruptions are acceptable.",
          "ko": "Savings Plan은 약정이 필요하고 최대 약 64% 절감이라, 중단을 감수할 수 있다면 스팟보다 적습니다."
        },
        "C": {
          "en": "Notebook instances are billed while they run and do not use Spot, so this does not reduce cost.",
          "ko": "노트북 인스턴스는 실행 중 내내 과금되고 스팟을 쓰지 않아 비용이 줄지 않습니다."
        },
        "D": {
          "en": "A smaller instance may cost about the same in total because training takes proportionally longer.",
          "ko": "작은 인스턴스는 학습이 비례해서 길어져 총비용이 거의 같을 수 있습니다."
        }
      }
    },
    {
      "id": "real5-v2-13",
      "number": 13,
      "domain": "resilient",
      "tags": [
        "AWS DataSync",
        "Amazon EFS",
        "Scheduled Transfer"
      ],
      "question": {
        "en": "A company is migrating a 30 TB on-premises NFS file share to Amazon EFS. Users keep working on the share until cutover, so changed files must be copied repeatedly, with a final sync during a short cutover window. Data integrity must be verified.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "회사는 30TB 온프레미스 NFS 파일 공유를 Amazon EFS로 마이그레이션하고 있습니다. 사용자가 전환 전까지 공유에서 계속 작업하므로, 변경된 파일을 반복해서 복사하고 짧은 전환 시간에 마지막 동기화를 해야 합니다. 데이터 무결성도 검증해야 합니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Copy the data with rsync from an on-premises server over a VPN, and run it again before cutover.",
          "ko": "온프레미스 서버에서 VPN으로 rsync로 복사하고, 전환 전에 다시 실행한다."
        },
        {
          "k": "B",
          "en": "Order an AWS Snowball Edge device, copy the data, and import it into Amazon EFS.",
          "ko": "AWS Snowball Edge 디바이스를 주문해 데이터를 복사하고 Amazon EFS로 가져온다."
        },
        {
          "k": "C",
          "en": "Use an S3 File Gateway to upload the data to S3, and then copy it from S3 to EFS.",
          "ko": "S3 파일 게이트웨이로 S3에 데이터를 올린 뒤, S3에서 EFS로 복사한다."
        },
        {
          "k": "D",
          "en": "Use an AWS DataSync task with a schedule, and run a final incremental task at cutover.",
          "ko": "예약된 AWS DataSync 작업을 쓰고, 전환 시 마지막 증분 작업을 실행한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**AWS DataSync** copies NFS data directly to EFS, transfers only changed files on later runs, **verifies data integrity**, and can run on a **schedule**, so the final cutover sync is small.",
        "ko": "**AWS DataSync**는 NFS 데이터를 EFS로 바로 복사하고, 이후 실행에서는 변경된 파일만 전송하며, **데이터 무결성을 검증**하고 **일정**에 따라 실행할 수 있어 마지막 전환 동기화가 작습니다."
      },
      "why_wrong": {
        "A": {
          "en": "rsync works, but the company must script, monitor, and tune it, and integrity checks are manual.",
          "ko": "rsync도 되지만 회사가 스크립트를 짜고 모니터링하고 조정해야 하며, 무결성 검사는 수동입니다."
        },
        "B": {
          "en": "A device captures a point-in-time copy, and the changes made during shipping still need a network sync.",
          "ko": "디바이스는 특정 시점의 사본만 담고, 배송 중에 생긴 변경은 여전히 네트워크로 동기화해야 합니다."
        },
        "C": {
          "en": "Going through S3 adds a second copy step and changes file metadata handling.",
          "ko": "S3를 거치면 두 번째 복사 단계가 생기고 파일 메타데이터 처리가 달라집니다."
        }
      }
    },
    {
      "id": "real5-v2-14",
      "number": 14,
      "domain": "secure",
      "tags": [
        "Amazon CloudWatch Logs",
        "Log Group Encryption",
        "AWS KMS"
      ],
      "question": {
        "en": "Application logs in Amazon CloudWatch Logs may contain sensitive identifiers. Regulations require the log data to be encrypted with a customer managed KMS key that the security team controls, so the team can revoke access to the logs by disabling the key.\nWhich solution will meet these requirements?",
        "ko": "Amazon CloudWatch Logs의 애플리케이션 로그에 민감한 식별자가 들어 있을 수 있습니다. 규정상 로그 데이터는 보안팀이 통제하는 고객 관리형 KMS 키로 암호화되어, 보안팀이 키를 비활성화해 로그 접근을 차단할 수 있어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Associate the customer managed key with the log groups, and allow CloudWatch Logs in the key policy.",
          "ko": "고객 관리형 키를 로그 그룹에 연결하고, 키 정책에서 CloudWatch Logs를 허용한다."
        },
        {
          "k": "B",
          "en": "Keep the default CloudWatch Logs encryption, which already uses keys that the company manages.",
          "ko": "회사가 관리하는 키를 이미 쓰는 기본 CloudWatch Logs 암호화를 유지한다."
        },
        {
          "k": "C",
          "en": "Export the logs to an S3 bucket that uses SSE-KMS, and delete them from CloudWatch Logs.",
          "ko": "로그를 SSE-KMS를 쓰는 S3 버킷으로 내보내고, CloudWatch Logs에서는 삭제한다."
        },
        {
          "k": "D",
          "en": "Turn on a data protection policy for the log groups so that the sensitive identifiers are masked.",
          "ko": "민감한 식별자가 마스킹되도록 로그 그룹에 데이터 보호 정책을 켠다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "CloudWatch Logs can encrypt a log group with a **customer managed KMS key**. The **key policy** must allow the CloudWatch Logs service principal, and disabling the key makes the log data unreadable.",
        "ko": "CloudWatch Logs는 로그 그룹을 **고객 관리형 KMS 키**로 암호화할 수 있습니다. **키 정책**이 CloudWatch Logs 서비스 주체를 허용해야 하고, 키를 비활성화하면 로그 데이터를 읽을 수 없게 됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Default encryption uses keys that AWS manages, so the security team cannot disable them.",
          "ko": "기본 암호화는 AWS가 관리하는 키를 써서 보안팀이 비활성화할 수 없습니다."
        },
        "C": {
          "en": "This moves logs away from CloudWatch Logs, which loses its querying and alarming features.",
          "ko": "로그를 CloudWatch Logs 밖으로 옮겨 조회와 경보 기능을 잃습니다."
        },
        "D": {
          "en": "Masking hides identifiers in queries, but the data is not encrypted with the team's key.",
          "ko": "마스킹은 조회에서 식별자를 가릴 뿐 데이터를 팀의 키로 암호화하지는 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-15",
      "number": 15,
      "domain": "performance",
      "tags": [
        "Amazon Comprehend",
        "Natural Language Processing",
        "Sentiment Analysis"
      ],
      "question": {
        "en": "A retailer collects millions of product reviews in several languages. It wants to analyze sentiment and extract key phrases at scale without building or training its own machine learning models.\nWhich solution will meet these requirements?",
        "ko": "소매업체는 여러 언어로 된 상품 리뷰 수백만 건을 모읍니다. 자체 머신러닝 모델을 만들거나 학습시키지 않고 대규모로 감정을 분석하고 핵심 문구를 추출하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Train a custom sentiment model in Amazon SageMaker with labeled reviews.",
          "ko": "라벨링된 리뷰로 Amazon SageMaker에서 사용자 지정 감정 모델을 학습시킨다."
        },
        {
          "k": "B",
          "en": "Translate all reviews with Amazon Translate, and search them for keywords with Amazon OpenSearch Service.",
          "ko": "Amazon Translate로 모든 리뷰를 번역하고, Amazon OpenSearch Service로 키워드를 검색한다."
        },
        {
          "k": "C",
          "en": "Use Amazon Comprehend sentiment analysis and key phrase extraction.",
          "ko": "Amazon Comprehend의 감정 분석과 핵심 문구 추출을 쓴다."
        },
        {
          "k": "D",
          "en": "Use Amazon Rekognition to detect sentiment in the review text.",
          "ko": "Amazon Rekognition으로 리뷰 텍스트의 감정을 탐지한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Amazon Comprehend** is a managed NLP service with pretrained models for **sentiment**, **key phrases**, entities, and language detection in many languages, with no model training required.",
        "ko": "**Amazon Comprehend**는 여러 언어의 **감정**, **핵심 문구**, 엔터티, 언어 감지를 위한 사전 학습 모델을 갖춘 관리형 NLP 서비스로, 모델 학습이 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Training a custom model is the work the retailer wants to avoid.",
          "ko": "사용자 지정 모델 학습은 소매업체가 피하려는 작업입니다."
        },
        "B": {
          "en": "Keyword search is not sentiment analysis, and building it is extra work.",
          "ko": "키워드 검색은 감정 분석이 아니고, 이를 구축하는 것은 추가 작업입니다."
        },
        "D": {
          "en": "Rekognition analyzes images and video, not the sentiment of text.",
          "ko": "Rekognition은 이미지와 동영상을 분석할 뿐 텍스트의 감정은 분석하지 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-16",
      "number": 16,
      "domain": "secure",
      "tags": [
        "Choose two",
        "DNS Exfiltration",
        "Route 53 Resolver DNS Firewall",
        "Amazon GuardDuty"
      ],
      "question": {
        "en": "A security team suspects that malware on EC2 instances could use DNS queries to malicious domains to contact command-and-control servers or exfiltrate data. The team wants to block queries to known malicious domains and to be alerted about suspicious DNS activity.\nWhich combination of actions will meet these requirements? (Choose two.)",
        "ko": "보안팀은 EC2의 악성 코드가 악성 도메인으로의 DNS 쿼리를 이용해 명령 제어 서버와 통신하거나 데이터를 유출할 수 있다고 의심합니다. 팀은 알려진 악성 도메인으로의 쿼리를 차단하고, 의심스러운 DNS 활동에 대해 알림을 받으려 합니다.\n이 요구 사항을 충족하는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Add security group rules that deny outbound UDP port 53 to the internet.",
          "ko": "인터넷으로 가는 아웃바운드 UDP 53 포트를 거부하는 보안 그룹 규칙을 추가한다."
        },
        {
          "k": "B",
          "en": "Enable Route 53 Resolver DNS Firewall with AWS managed domain lists, and block matching queries.",
          "ko": "AWS 관리형 도메인 목록으로 Route 53 Resolver DNS Firewall을 켜고, 일치하는 쿼리를 차단한다."
        },
        {
          "k": "C",
          "en": "Enable AWS Network Firewall with a stateless rule that drops all DNS traffic.",
          "ko": "모든 DNS 트래픽을 버리는 상태 비저장 규칙으로 AWS Network Firewall을 켠다."
        },
        {
          "k": "D",
          "en": "Turn on Route 53 query logging for the public hosted zones.",
          "ko": "퍼블릭 호스팅 영역에 Route 53 쿼리 로깅을 켠다."
        },
        {
          "k": "E",
          "en": "Enable Amazon GuardDuty, which analyzes DNS query logs for threats.",
          "ko": "DNS 쿼리 로그에서 위협을 분석하는 Amazon GuardDuty를 켠다."
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "**DNS Firewall** filters outbound queries through the Route 53 Resolver and can block domains in **AWS managed threat lists**. **GuardDuty** analyzes DNS logs and alerts on findings such as C&C activity and DNS exfiltration.",
        "ko": "**DNS Firewall**은 Route 53 Resolver를 거치는 아웃바운드 쿼리를 걸러 **AWS 관리형 위협 목록**의 도메인을 차단할 수 있습니다. **GuardDuty**는 DNS 로그를 분석해 C&C 활동, DNS 유출 같은 결과를 알립니다."
      },
      "why_wrong": {
        "A": {
          "en": "Instances use the VPC Resolver, which security groups do not filter, and blocking port 53 would not stop queries through the Resolver.",
          "ko": "인스턴스는 보안 그룹이 거르지 않는 VPC Resolver를 쓰며, 53 포트를 막아도 Resolver를 통한 쿼리는 막지 못합니다."
        },
        "C": {
          "en": "Dropping all DNS traffic breaks name resolution for every application.",
          "ko": "모든 DNS 트래픽을 버리면 모든 애플리케이션의 이름 확인이 깨집니다."
        },
        "D": {
          "en": "Public hosted zone logs show queries for the company's own domains from the internet, not outbound queries from instances.",
          "ko": "퍼블릭 호스팅 영역 로그는 인터넷에서 회사 도메인으로 온 쿼리를 보여 줄 뿐 인스턴스의 아웃바운드 쿼리는 보여 주지 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-17",
      "number": 17,
      "domain": "resilient",
      "tags": [
        "Retry Strategy",
        "Exponential Backoff",
        "Jitter"
      ],
      "question": {
        "en": "During peak load, a fleet of clients that call an Amazon DynamoDB table receives throttling errors. All clients retry immediately and at the same fixed interval, which creates waves of traffic that cause even more throttling. The company wants to fix the retry behavior.\nWhich solution will meet these requirements?",
        "ko": "피크 부하 때 Amazon DynamoDB 테이블을 호출하는 클라이언트 집합이 스로틀링 오류를 받습니다. 모든 클라이언트가 즉시, 같은 고정 간격으로 재시도해 트래픽 파도가 생기고 스로틀링이 더 심해집니다. 회사는 재시도 동작을 고치려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the number of retries so that every request eventually succeeds.",
          "ko": "모든 요청이 결국 성공하도록 재시도 횟수를 늘린다."
        },
        {
          "k": "B",
          "en": "Retry with exponential backoff and random jitter, and cap the number of retries.",
          "ko": "지수 백오프와 무작위 지터로 재시도하고, 재시도 횟수에 상한을 둔다."
        },
        {
          "k": "C",
          "en": "Retry every request at a fixed 1-second interval to spread out the load.",
          "ko": "부하를 분산하도록 모든 요청을 1초 고정 간격으로 재시도한다."
        },
        {
          "k": "D",
          "en": "Disable retries in the SDK and return the errors to users.",
          "ko": "SDK에서 재시도를 끄고 사용자에게 오류를 돌려준다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Exponential backoff** increases the wait between retries, and **jitter** randomizes it so clients do not retry in synchronized waves. A retry cap prevents endless retries.",
        "ko": "**지수 백오프**는 재시도 간 대기를 늘리고, **지터**는 이를 무작위로 해서 클라이언트들이 같은 박자로 재시도하지 않게 합니다. 재시도 상한은 끝없는 재시도를 막습니다."
      },
      "why_wrong": {
        "A": {
          "en": "More synchronized retries add even more load during the peak.",
          "ko": "같은 박자로 하는 재시도를 늘리면 피크 때 부하가 더 커집니다."
        },
        "C": {
          "en": "A fixed interval keeps clients synchronized, so the waves continue.",
          "ko": "고정 간격은 클라이언트들의 박자를 맞춘 채로 두어 파도가 계속됩니다."
        },
        "D": {
          "en": "Most throttled requests would succeed with a well-behaved retry, so this harms users unnecessarily.",
          "ko": "대부분의 스로틀링 요청은 적절한 재시도로 성공하므로, 사용자에게 불필요한 피해를 줍니다."
        }
      }
    },
    {
      "id": "real5-v2-18",
      "number": 18,
      "domain": "cost",
      "tags": [
        "Amazon RDS",
        "AWS Graviton",
        "Instance Class"
      ],
      "question": {
        "en": "A company runs dozens of Amazon RDS for MySQL instances on x86-based db.m5 instance classes. The company wants to reduce costs and improve price performance without changing application code or the database engine.\nWhich solution will meet these requirements?",
        "ko": "회사는 x86 기반 db.m5 인스턴스 클래스에서 Amazon RDS for MySQL 인스턴스 수십 개를 운영합니다. 회사는 애플리케이션 코드나 데이터베이스 엔진을 바꾸지 않고 비용을 줄이고 가격 대비 성능을 높이려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Migrate the databases to Amazon Aurora Serverless v2.",
          "ko": "데이터베이스를 Amazon Aurora Serverless v2로 마이그레이션한다."
        },
        {
          "k": "B",
          "en": "Change the instances to burstable db.t3 instance classes.",
          "ko": "인스턴스를 버스트 가능 db.t3 인스턴스 클래스로 바꾼다."
        },
        {
          "k": "C",
          "en": "Change the instances to Graviton-based db.m7g instance classes.",
          "ko": "인스턴스를 Graviton 기반 db.m7g 인스턴스 클래스로 바꾼다."
        },
        {
          "k": "D",
          "en": "Move the databases to self-managed MySQL on EC2 Spot Instances.",
          "ko": "데이터베이스를 EC2 스팟 인스턴스의 자체 관리형 MySQL로 옮긴다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Graviton-based** RDS instance classes (such as db.m7g) offer better price performance than comparable x86 classes. Changing the instance class does not change the engine or application.",
        "ko": "**Graviton 기반** RDS 인스턴스 클래스(db.m7g 등)는 비슷한 x86 클래스보다 가격 대비 성능이 좋습니다. 인스턴스 클래스를 바꿔도 엔진이나 애플리케이션은 바뀌지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Aurora is a different engine, and Serverless v2 can cost more for steady workloads.",
          "ko": "Aurora는 다른 엔진이고, 꾸준한 워크로드에서는 Serverless v2가 더 비쌀 수 있습니다."
        },
        "B": {
          "en": "Burstable classes run out of CPU credits under steady database load and then slow down or add charges.",
          "ko": "버스트 가능 클래스는 꾸준한 데이터베이스 부하에서 CPU 크레딧이 바닥나 느려지거나 요금이 더 붙습니다."
        },
        "D": {
          "en": "Self-managed databases on interruptible instances add operational work and risk data loss.",
          "ko": "중단될 수 있는 인스턴스의 자체 관리형 데이터베이스는 운영 작업을 늘리고 데이터 손실 위험이 있습니다."
        }
      }
    },
    {
      "id": "real5-v2-19",
      "number": 19,
      "domain": "secure",
      "tags": [
        "IAM Access Advisor",
        "Last Accessed Information",
        "Least Privilege"
      ],
      "question": {
        "en": "Over several years, many IAM roles have accumulated broad permissions. The security team wants to safely remove permissions for services that each role has not used in the last 90 days, with minimal effort.\nWhich solution will meet these requirements?",
        "ko": "몇 년 사이 많은 IAM 역할에 광범위한 권한이 쌓였습니다. 보안팀은 역할마다 최근 90일 동안 쓰지 않은 서비스 권한을 최소한의 노력으로 안전하게 제거하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Remove all policies from the roles, and add permissions back when users report errors.",
          "ko": "역할의 모든 정책을 제거하고, 사용자가 오류를 보고하면 권한을 다시 추가한다."
        },
        {
          "k": "B",
          "en": "Query 90 days of CloudTrail logs in Athena for each role, and list the services it called.",
          "ko": "역할마다 90일 치 CloudTrail 로그를 Athena로 쿼리해 호출한 서비스를 나열한다."
        },
        {
          "k": "C",
          "en": "Run IAM Access Analyzer external access analysis to find unused permissions.",
          "ko": "IAM Access Analyzer 외부 접근 분석을 실행해 쓰지 않는 권한을 찾는다."
        },
        {
          "k": "D",
          "en": "Remove permissions for services that IAM last accessed information shows as unused.",
          "ko": "IAM 마지막 액세스 정보에서 쓰지 않은 것으로 나오는 서비스의 권한을 제거한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "IAM **last accessed information** (Access Advisor) shows when each role last used each service. Services that have not been used in 90 days can have their permissions removed safely.",
        "ko": "IAM **마지막 액세스 정보**(Access Advisor)는 역할마다 각 서비스를 마지막으로 쓴 시점을 보여 줍니다. 90일 동안 쓰지 않은 서비스의 권한은 안전하게 제거할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "This breaks workloads in production and fixes them only after users report failures.",
          "ko": "운영 중인 워크로드를 깨뜨리고 사용자가 장애를 보고한 뒤에야 고칩니다."
        },
        "B": {
          "en": "It can work, but building and running queries for many roles is much more effort.",
          "ko": "가능은 하지만 많은 역할에 대해 쿼리를 만들고 실행하는 것은 훨씬 큰 노력입니다."
        },
        "C": {
          "en": "External access analysis finds resources shared outside the account; it does not report unused permissions.",
          "ko": "외부 접근 분석은 계정 밖으로 공유된 리소스를 찾을 뿐 쓰지 않는 권한은 보고하지 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-20",
      "number": 20,
      "domain": "resilient",
      "tags": [
        "AWS Direct Connect",
        "Maximum Resiliency",
        "Critical Workloads"
      ],
      "question": {
        "en": "A bank's core systems depend on AWS Direct Connect. The bank needs connectivity to stay up even if a device, a connection, or an entire Direct Connect location fails, following AWS recommendations for critical workloads.\nWhich solution will meet these requirements?",
        "ko": "은행 핵심 시스템이 AWS Direct Connect에 의존합니다. 은행은 장치, 연결, 또는 Direct Connect 로케이션 전체가 장애 나도 연결이 유지되기를 원하며, 핵심 워크로드에 대한 AWS 권장 사항을 따르려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use separate connections on separate devices in two or more Direct Connect locations.",
          "ko": "둘 이상의 Direct Connect 로케이션에서 서로 다른 장치에 별도 연결을 쓴다."
        },
        {
          "k": "B",
          "en": "Use two connections on separate devices in one Direct Connect location.",
          "ko": "한 Direct Connect 로케이션에서 서로 다른 장치에 연결 두 개를 쓴다."
        },
        {
          "k": "C",
          "en": "Use one Direct Connect connection with a link aggregation group (LAG) of four ports.",
          "ko": "포트 4개의 링크 집계 그룹(LAG)이 있는 Direct Connect 연결 하나를 쓴다."
        },
        {
          "k": "D",
          "en": "Use one Direct Connect connection and a Site-to-Site VPN over the internet as a backup.",
          "ko": "Direct Connect 연결 하나와, 인터넷을 통한 백업용 Site-to-Site VPN을 쓴다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "The **maximum resiliency** model uses separate connections on **separate devices** in **more than one Direct Connect location**, so the failure of a device, a connection, or a whole location does not cut connectivity.",
        "ko": "**최대 복원력** 모델은 **둘 이상의 Direct Connect 로케이션**에서 **서로 다른 장치**에 종단되는 별도 연결을 써서, 장치, 연결, 로케이션 전체 중 무엇이 장애 나도 연결이 끊기지 않게 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "This survives a device failure, but not the loss of the whole location.",
          "ko": "장치 장애는 견디지만 로케이션 전체를 잃으면 견디지 못합니다."
        },
        "C": {
          "en": "A LAG in one location adds bandwidth but shares the same location and often the same device.",
          "ko": "한 로케이션의 LAG는 대역폭을 더할 뿐 같은 로케이션, 대개 같은 장치를 공유합니다."
        },
        "D": {
          "en": "A VPN backup gives lower and less predictable bandwidth than the critical systems need.",
          "ko": "VPN 백업은 핵심 시스템에 필요한 것보다 대역폭이 낮고 예측하기 어렵습니다."
        }
      }
    },
    {
      "id": "real5-v2-21",
      "number": 21,
      "domain": "performance",
      "tags": [
        "AWS Transit Gateway",
        "Site-to-Site VPN",
        "ECMP"
      ],
      "question": {
        "en": "A company needs about 4 Gbps of encrypted bandwidth between its data center and several VPCs. A single Site-to-Site VPN tunnel provides about 1.25 Gbps. The company cannot use AWS Direct Connect.\nWhich solution will meet these requirements?",
        "ko": "회사는 데이터 센터와 여러 VPC 사이에 약 4Gbps의 암호화 대역폭이 필요합니다. Site-to-Site VPN 터널 하나는 약 1.25Gbps를 제공합니다. 회사는 AWS Direct Connect를 쓸 수 없습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create one Site-to-Site VPN connection to a virtual private gateway in each VPC.",
          "ko": "VPC마다 가상 프라이빗 게이트웨이로 가는 Site-to-Site VPN 연결 하나를 만든다."
        },
        {
          "k": "B",
          "en": "Attach several Site-to-Site VPN connections to a transit gateway, and enable ECMP with BGP.",
          "ko": "전송 게이트웨이에 Site-to-Site VPN 연결 여러 개를 연결하고, BGP로 ECMP를 켠다."
        },
        {
          "k": "C",
          "en": "Enable acceleration on a single Site-to-Site VPN connection to raise its bandwidth.",
          "ko": "Site-to-Site VPN 연결 하나에 가속을 켜서 대역폭을 높인다."
        },
        {
          "k": "D",
          "en": "Use AWS Client VPN on the data center servers to reach the VPCs.",
          "ko": "데이터 센터 서버에서 AWS Client VPN으로 VPC에 접근한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **transit gateway** supports **ECMP** across multiple VPN tunnels with dynamic (BGP) routing, so traffic is spread over several tunnels to aggregate bandwidth beyond a single tunnel's limit.",
        "ko": "**전송 게이트웨이**는 동적(BGP) 라우팅으로 여러 VPN 터널에 **ECMP**를 지원하므로, 트래픽을 여러 터널에 나눠 터널 하나의 한도보다 큰 대역폭을 얻습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Virtual private gateways do not support ECMP across VPN connections, so each VPC is still limited per tunnel.",
          "ko": "가상 프라이빗 게이트웨이는 VPN 연결 간 ECMP를 지원하지 않아 VPC마다 여전히 터널 하나의 한도에 묶입니다."
        },
        "C": {
          "en": "Acceleration improves the path over the internet, but not the per-tunnel bandwidth limit.",
          "ko": "가속은 인터넷 경로를 개선할 뿐 터널당 대역폭 한도는 바꾸지 않습니다."
        },
        "D": {
          "en": "Client VPN is for individual users, not for site-to-site traffic at this bandwidth.",
          "ko": "Client VPN은 개별 사용자용이지 이 대역폭의 사이트 간 트래픽용이 아닙니다."
        }
      }
    },
    {
      "id": "real5-v2-22",
      "number": 22,
      "domain": "secure",
      "tags": [
        "Amazon Security Lake",
        "Security Logs",
        "OCSF"
      ],
      "question": {
        "en": "A security operations team must centralize CloudTrail, VPC Flow Logs, Route 53 Resolver query logs, and Security Hub findings from all accounts and Regions into one data lake in a standard schema. Several analytics and SIEM tools must be able to query the data.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "보안 운영팀은 모든 계정과 리전의 CloudTrail, VPC 흐름 로그, Route 53 Resolver 쿼리 로그, Security Hub 결과를 표준 스키마로 하나의 데이터 레이크에 모아야 합니다. 여러 분석 도구와 SIEM 도구가 그 데이터를 쿼리할 수 있어야 합니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Send every log type to a central S3 bucket, and write AWS Glue jobs to convert them to one schema.",
          "ko": "모든 로그 유형을 중앙 S3 버킷으로 보내고, AWS Glue 작업으로 하나의 스키마로 변환한다."
        },
        {
          "k": "B",
          "en": "Stream all logs to Amazon OpenSearch Service in a central account.",
          "ko": "모든 로그를 중앙 계정의 Amazon OpenSearch Service로 스트리밍한다."
        },
        {
          "k": "C",
          "en": "Enable Amazon Security Lake for the organization, and add subscribers for the tools.",
          "ko": "조직에 Amazon Security Lake를 켜고, 도구들을 구독자로 추가한다."
        },
        {
          "k": "D",
          "en": "Aggregate all findings in AWS Security Hub, and export them to the SIEM.",
          "ko": "모든 결과를 AWS Security Hub에 모으고, SIEM으로 내보낸다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Amazon Security Lake** automatically collects AWS security logs across accounts and Regions into an S3-based data lake, normalizes them to the **OCSF** schema, and gives **subscribers** query or data access.",
        "ko": "**Amazon Security Lake**는 여러 계정과 리전의 AWS 보안 로그를 S3 기반 데이터 레이크로 자동 수집하고, **OCSF** 스키마로 정규화하며, **구독자**에게 쿼리나 데이터 접근을 제공합니다."
      },
      "why_wrong": {
        "A": {
          "en": "It can be built, but the collection and conversion pipelines are significant custom work.",
          "ko": "구축은 할 수 있지만 수집과 변환 파이프라인이 상당한 직접 작업입니다."
        },
        "B": {
          "en": "OpenSearch is a search engine with its own storage, not a standard-schema data lake for many tools.",
          "ko": "OpenSearch는 자체 스토리지를 쓰는 검색 엔진일 뿐, 여러 도구를 위한 표준 스키마 데이터 레이크가 아닙니다."
        },
        "D": {
          "en": "Security Hub aggregates findings, not raw logs such as Flow Logs and Resolver query logs.",
          "ko": "Security Hub는 결과를 모을 뿐 흐름 로그나 Resolver 쿼리 로그 같은 원시 로그는 모으지 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-23",
      "number": 23,
      "domain": "cost",
      "tags": [
        "VPC Peering",
        "Transit Gateway",
        "Data Processing Charges"
      ],
      "question": {
        "en": "Two VPCs in the same Region exchange about 400 TB per month through a transit gateway. They do not need to communicate with any other VPC, and the transit gateway data processing charges are high. The VPCs are in the same Availability Zones.\nWhich solution will reduce costs the MOST?",
        "ko": "같은 리전의 두 VPC가 전송 게이트웨이를 통해 매월 약 400TB를 주고받습니다. 다른 VPC와는 통신할 필요가 없고, 전송 게이트웨이 데이터 처리 요금이 높습니다. 두 VPC는 같은 가용 영역들을 씁니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Replace the transit gateway with a Site-to-Site VPN between the two VPCs.",
          "ko": "전송 게이트웨이를 두 VPC 사이의 Site-to-Site VPN으로 바꾼다."
        },
        {
          "k": "B",
          "en": "Expose the services in one VPC through AWS PrivateLink to the other VPC.",
          "ko": "한 VPC의 서비스를 AWS PrivateLink로 다른 VPC에 노출한다."
        },
        {
          "k": "C",
          "en": "Compress the data before sending it through the transit gateway.",
          "ko": "전송 게이트웨이로 보내기 전에 데이터를 압축한다."
        },
        {
          "k": "D",
          "en": "Create a VPC peering connection between the two VPCs and route the traffic over it.",
          "ko": "두 VPC 사이에 VPC 피어링 연결을 만들고 트래픽을 그것으로 라우팅한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**VPC peering** has no hourly or data processing charge, and traffic within the same AZ over peering is free. For two VPCs that only talk to each other, it removes the transit gateway processing cost.",
        "ko": "**VPC 피어링**은 시간당 요금이나 데이터 처리 요금이 없고, 같은 AZ 안의 피어링 트래픽은 무료입니다. 서로만 통신하는 두 VPC라면 전송 게이트웨이 처리 비용이 사라집니다."
      },
      "why_wrong": {
        "A": {
          "en": "VPN connections between VPCs need appliances and add hourly charges and bandwidth limits.",
          "ko": "VPC 간 VPN 연결은 어플라이언스가 필요하고 시간당 요금과 대역폭 한도가 붙습니다."
        },
        "B": {
          "en": "PrivateLink charges per GB processed by the endpoint, which is still a large cost at 400 TB.",
          "ko": "PrivateLink는 엔드포인트가 처리한 GB마다 과금되어 400TB에서는 여전히 큰 비용입니다."
        },
        "C": {
          "en": "Compression helps a little, but every remaining GB is still charged by the transit gateway.",
          "ko": "압축은 조금 도움이 되지만 남은 모든 GB는 여전히 전송 게이트웨이 요금이 붙습니다."
        }
      }
    },
    {
      "id": "real5-v2-24",
      "number": 24,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Stateless Design",
        "Amazon S3",
        "Multi-AZ"
      ],
      "question": {
        "en": "A photo-sharing application runs on one Amazon EC2 instance and stores uploaded photos on the instance's EBS volume. The company wants the application to survive the loss of an Availability Zone and to scale with demand.\nWhich combination of steps will meet these requirements? (Choose two.)",
        "ko": "사진 공유 애플리케이션이 Amazon EC2 인스턴스 하나에서 실행되며 업로드된 사진을 인스턴스의 EBS 볼륨에 저장합니다. 회사는 애플리케이션이 가용 영역을 잃어도 버티고 수요에 따라 확장되기를 원합니다.\n이 요구 사항을 충족하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the photos in Amazon S3 instead of on the instance's EBS volume.",
          "ko": "사진을 인스턴스의 EBS 볼륨 대신 Amazon S3에 저장한다."
        },
        {
          "k": "B",
          "en": "Take hourly EBS snapshots and restore them in another AZ if the AZ fails.",
          "ko": "매시간 EBS 스냅샷을 만들고, AZ가 장애 나면 다른 AZ에서 복원한다."
        },
        {
          "k": "C",
          "en": "Run the application in an Auto Scaling group across multiple AZs behind an Application Load Balancer.",
          "ko": "애플리케이션을 Application Load Balancer 뒤에서 여러 AZ에 걸친 Auto Scaling 그룹으로 실행한다."
        },
        {
          "k": "D",
          "en": "Attach the EBS volume to several instances with EBS Multi-Attach.",
          "ko": "EBS Multi-Attach로 EBS 볼륨을 여러 인스턴스에 연결한다."
        },
        {
          "k": "E",
          "en": "Change the instance to a larger instance type and enable auto recovery.",
          "ko": "인스턴스를 더 큰 유형으로 바꾸고 자동 복구를 켠다."
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "Moving the photos to **Amazon S3** makes the web tier **stateless**, so any instance can serve any request. An **Auto Scaling group across AZs behind an ALB** then survives an AZ failure and scales with demand.",
        "ko": "사진을 **Amazon S3**로 옮기면 웹 계층이 **상태 비저장**이 되어 어느 인스턴스든 어떤 요청이든 처리할 수 있습니다. 그다음 **ALB 뒤의 여러 AZ에 걸친 Auto Scaling 그룹**이 AZ 장애를 견디고 수요에 따라 확장됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Restoring snapshots is manual and slow, and it loses up to an hour of photos.",
          "ko": "스냅샷 복원은 수동이고 느리며, 최대 1시간 치 사진을 잃습니다."
        },
        "D": {
          "en": "Multi-Attach works only within one AZ, for io1 and io2 volumes, and requires a cluster-aware file system.",
          "ko": "Multi-Attach는 io1과 io2 볼륨에서 한 AZ 안에서만 동작하고, 클러스터 인식 파일 시스템이 필요합니다."
        },
        "E": {
          "en": "A larger single instance does not survive an AZ failure or scale out.",
          "ko": "큰 인스턴스 하나로는 AZ 장애를 견디거나 수평 확장할 수 없습니다."
        }
      }
    },
    {
      "id": "real5-v2-25",
      "number": 25,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "aws:PrincipalArn",
        "Restrictive Bucket Policy"
      ],
      "question": {
        "en": "A bucket holds payroll files. Only one IAM role, used by the payroll application, may access it. Account administrators whose IAM policies allow s3:* must also be denied access to the objects.\nWhich solution will meet these requirements?",
        "ko": "버킷에 급여 파일이 있습니다. 급여 애플리케이션이 쓰는 IAM 역할 하나만 접근할 수 있어야 합니다. IAM 정책에 s3:* 권한이 있는 계정 관리자도 객체 접근이 거부되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a bucket policy that denies everyone except the payroll role by using aws:PrincipalArn.",
          "ko": "aws:PrincipalArn으로 급여 역할을 제외한 모두를 거부하는 버킷 정책을 추가한다."
        },
        {
          "k": "B",
          "en": "Add a bucket policy that allows S3 actions only for the payroll role.",
          "ko": "급여 역할에만 S3 작업을 허용하는 버킷 정책을 추가한다."
        },
        {
          "k": "C",
          "en": "Encrypt the bucket with SSE-S3, and give only the payroll role the kms:Decrypt permission.",
          "ko": "버킷을 SSE-S3로 암호화하고, 급여 역할에만 kms:Decrypt 권한을 준다."
        },
        {
          "k": "D",
          "en": "Turn on S3 Block Public Access for the bucket and the account.",
          "ko": "버킷과 계정에 S3 퍼블릭 액세스 차단을 켠다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "An explicit **Deny** in the bucket policy for every principal whose **aws:PrincipalArn** is not the payroll role overrides any Allow in IAM policies, so even administrators with s3:* are blocked.",
        "ko": "**aws:PrincipalArn**이 급여 역할이 아닌 모든 주체를 버킷 정책에서 명시적으로 **거부**하면 IAM 정책의 어떤 허용보다 우선하므로, s3:*를 가진 관리자도 막힙니다."
      },
      "why_wrong": {
        "B": {
          "en": "An Allow for the role does not stop administrators in the same account, whose own IAM policies already allow access.",
          "ko": "역할에 대한 허용은 자기 IAM 정책으로 이미 접근이 허용된 같은 계정 관리자를 막지 못합니다."
        },
        "C": {
          "en": "SSE-S3 uses keys that S3 manages, so there is no KMS permission to control.",
          "ko": "SSE-S3는 S3가 관리하는 키를 써서 제어할 KMS 권한이 없습니다."
        },
        "D": {
          "en": "Block Public Access stops public access, not access by principals in the account.",
          "ko": "퍼블릭 액세스 차단은 공개 접근을 막을 뿐 계정 안 주체의 접근은 막지 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-26",
      "number": 26,
      "domain": "cost",
      "tags": [
        "Amazon RDS",
        "Stopped Instances",
        "Long Idle Periods"
      ],
      "question": {
        "en": "A test database on Amazon RDS is needed only during a 2-week testing period each quarter. The team stops the instance between periods, but it starts again by itself and incurs charges. The team wants the lowest cost while keeping the data for the next period.\nWhich solution will meet these requirements?",
        "ko": "Amazon RDS의 테스트 데이터베이스는 분기마다 2주 테스트 기간에만 필요합니다. 팀은 기간 사이에 인스턴스를 중지하는데, 저절로 다시 시작되어 요금이 나옵니다. 팀은 다음 기간을 위해 데이터를 유지하면서 비용을 최소화하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Stop the instance again every 7 days by using a scheduled AWS Lambda function.",
          "ko": "예약된 AWS Lambda 함수로 7일마다 인스턴스를 다시 중지한다."
        },
        {
          "k": "B",
          "en": "Change the instance to the smallest instance class between testing periods.",
          "ko": "테스트 기간 사이에는 인스턴스를 가장 작은 인스턴스 클래스로 바꾼다."
        },
        {
          "k": "C",
          "en": "Purchase a Reserved Instance for the test database.",
          "ko": "테스트 데이터베이스용 예약 인스턴스를 구매한다."
        },
        {
          "k": "D",
          "en": "Snapshot and delete the instance after each period, and restore it for the next one.",
          "ko": "기간마다 스냅샷을 만들고 인스턴스를 삭제한 뒤, 다음 기간에 복원한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A stopped RDS instance **restarts automatically after 7 days**. For months of idle time, a **snapshot** is the cheapest way to keep the data, because only snapshot storage is billed while no instance exists.",
        "ko": "중지된 RDS 인스턴스는 **7일 후 자동으로 다시 시작**됩니다. 몇 달씩 쉬는 경우 **스냅샷**이 데이터를 유지하는 가장 저렴한 방법인데, 인스턴스가 없는 동안에는 스냅샷 스토리지만 과금되기 때문입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Storage is still billed while stopped, and the instance runs for a short time each week.",
          "ko": "중지된 동안에도 스토리지는 과금되고, 매주 잠깐씩 인스턴스가 실행됩니다."
        },
        "B": {
          "en": "A small instance still runs and is billed all quarter, along with its provisioned storage.",
          "ko": "작은 인스턴스도 분기 내내 실행되어 프로비저닝된 스토리지와 함께 과금됩니다."
        },
        "C": {
          "en": "A Reserved Instance commits to paying for the instance all year, though it is needed only 8 weeks.",
          "ko": "예약 인스턴스는 8주만 필요한 인스턴스에 1년 내내 비용을 약정하는 것입니다."
        }
      }
    },
    {
      "id": "real5-v2-27",
      "number": 27,
      "domain": "performance",
      "tags": [
        "AWS Outposts",
        "Low Latency",
        "Data Residency"
      ],
      "question": {
        "en": "A manufacturer's factory control systems need single-digit millisecond latency to an application, and regulations require some data to stay in the factory. The company wants to run the application on premises with the same AWS APIs, tools, and services it uses in the Region.\nWhich solution will meet these requirements?",
        "ko": "제조업체의 공장 제어 시스템은 애플리케이션과 한 자릿수 밀리초 지연이 필요하고, 규제상 일부 데이터는 공장에 남아야 합니다. 회사는 리전에서 쓰는 것과 같은 AWS API, 도구, 서비스로 애플리케이션을 온프레미스에서 실행하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run the application in the nearest AWS Local Zone.",
          "ko": "가장 가까운 AWS Local Zone에서 애플리케이션을 실행한다."
        },
        {
          "k": "B",
          "en": "Run the application in the nearest Region over AWS Direct Connect.",
          "ko": "AWS Direct Connect로 가장 가까운 리전에서 애플리케이션을 실행한다."
        },
        {
          "k": "C",
          "en": "Install AWS Outposts in the factory and run the application on it.",
          "ko": "공장에 AWS Outposts를 설치하고 그 위에서 애플리케이션을 실행한다."
        },
        {
          "k": "D",
          "en": "Run the application on an AWS Snowball Edge device in the factory.",
          "ko": "공장의 AWS Snowball Edge 디바이스에서 애플리케이션을 실행한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS Outposts** brings AWS-managed infrastructure, services, and APIs into the company's own site, so the application runs next to the factory systems and the data stays on premises.",
        "ko": "**AWS Outposts**는 AWS가 관리하는 인프라, 서비스, API를 회사 현장으로 가져오므로, 애플리케이션이 공장 시스템 바로 옆에서 실행되고 데이터는 온프레미스에 남습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Local Zones are AWS facilities in metro areas, so data does not stay in the factory.",
          "ko": "Local Zones는 대도시의 AWS 시설이라 데이터가 공장에 남지 않습니다."
        },
        "B": {
          "en": "Direct Connect improves consistency, but the data and the application are still in the Region.",
          "ko": "Direct Connect는 일관성을 높이지만 데이터와 애플리케이션은 여전히 리전에 있습니다."
        },
        "D": {
          "en": "Snowball Edge is for edge processing and data transfer, with a limited subset of services; it is not a long-term on-premises AWS environment.",
          "ko": "Snowball Edge는 엣지 처리와 데이터 전송용으로 서비스가 제한적이며, 장기적인 온프레미스 AWS 환경이 아닙니다."
        }
      }
    },
    {
      "id": "real5-v2-28",
      "number": 28,
      "domain": "performance",
      "tags": [
        "AWS Lambda",
        "SnapStart",
        "Java Cold Start"
      ],
      "question": {
        "en": "A Java (Spring Boot) AWS Lambda function takes up to 8 seconds to initialize on a cold start. Traffic is unpredictable, and the team does not want to pay to keep idle environments warm. The team wants to reduce cold start latency without rewriting the function.\nWhich solution will meet these requirements?",
        "ko": "Java(Spring Boot) AWS Lambda 함수는 콜드 스타트 때 초기화에 최대 8초가 걸립니다. 트래픽을 예측할 수 없어, 팀은 놀고 있는 환경을 미리 띄워 두는 비용을 내고 싶지 않습니다. 팀은 함수를 다시 작성하지 않고 콜드 스타트 지연을 줄이려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Lambda SnapStart on a published version of the function.",
          "ko": "함수의 게시된 버전에 Lambda SnapStart를 켠다."
        },
        {
          "k": "B",
          "en": "Configure provisioned concurrency that matches the peak traffic.",
          "ko": "피크 트래픽에 맞춘 프로비저닝된 동시성을 구성한다."
        },
        {
          "k": "C",
          "en": "Increase the function timeout to 15 minutes.",
          "ko": "함수 제한 시간을 15분으로 늘린다."
        },
        {
          "k": "D",
          "en": "Schedule an EventBridge rule that invokes the function every 5 minutes.",
          "ko": "5분마다 함수를 호출하는 EventBridge 규칙을 예약한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Lambda SnapStart** takes a snapshot of the initialized execution environment when a version is published and resumes new environments from it, cutting Java cold starts sharply at no charge for idle capacity.",
        "ko": "**Lambda SnapStart**는 버전을 게시할 때 초기화된 실행 환경의 스냅샷을 만들고 새 환경을 그것에서 재개하므로, 유휴 용량 요금 없이 Java 콜드 스타트를 크게 줄입니다."
      },
      "why_wrong": {
        "B": {
          "en": "Provisioned concurrency removes cold starts but charges for keeping environments warm, which the team wants to avoid.",
          "ko": "프로비저닝된 동시성은 콜드 스타트를 없애지만 환경을 띄워 두는 요금이 붙어 팀이 피하려는 방식입니다."
        },
        "C": {
          "en": "A longer timeout does not make initialization faster.",
          "ko": "제한 시간을 늘려도 초기화가 빨라지지 않습니다."
        },
        "D": {
          "en": "A periodic ping keeps only one environment warm, so concurrent requests still hit cold starts.",
          "ko": "주기적 호출은 환경 하나만 데워 둘 뿐이라 동시 요청은 여전히 콜드 스타트를 겪습니다."
        }
      }
    },
    {
      "id": "real5-v2-29",
      "number": 29,
      "domain": "secure",
      "tags": [
        "Amazon WorkSpaces",
        "Virtual Desktop",
        "Data Protection"
      ],
      "question": {
        "en": "A company hires contractors who work from their own laptops. The contractors need Windows desktops with access to internal applications, but company data must never be stored on the contractors' devices.\nWhich solution will meet these requirements?",
        "ko": "회사는 자기 노트북으로 일하는 외주 인력을 고용합니다. 외주 인력은 내부 애플리케이션에 접근할 수 있는 Windows 데스크톱이 필요하지만, 회사 데이터가 외주 인력의 기기에 저장되면 안 됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Give contractors AWS Client VPN access to the internal applications from their laptops.",
          "ko": "외주 인력이 노트북에서 내부 애플리케이션에 접근하도록 AWS Client VPN 접근을 준다."
        },
        {
          "k": "B",
          "en": "Provide Amazon WorkSpaces desktops, and disable clipboard, drive redirection, and local printing.",
          "ko": "Amazon WorkSpaces 데스크톱을 제공하고, 클립보드, 드라이브 리디렉션, 로컬 인쇄를 끈다."
        },
        {
          "k": "C",
          "en": "Install the internal applications on the contractors' laptops and encrypt the disks.",
          "ko": "외주 인력 노트북에 내부 애플리케이션을 설치하고 디스크를 암호화한다."
        },
        {
          "k": "D",
          "en": "Publish the internal applications through a public ALB with Cognito authentication.",
          "ko": "Cognito 인증이 있는 퍼블릭 ALB로 내부 애플리케이션을 게시한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Amazon WorkSpaces** streams a managed Windows desktop to the device, so data stays in AWS. Disabling **clipboard, drive redirection, and printing** prevents data from being copied to the device.",
        "ko": "**Amazon WorkSpaces**는 관리형 Windows 데스크톱을 기기로 스트리밍하므로 데이터가 AWS에 남습니다. **클립보드, 드라이브 리디렉션, 인쇄**를 끄면 데이터가 기기로 복사되는 것을 막습니다."
      },
      "why_wrong": {
        "A": {
          "en": "With VPN access, applications run on the laptops and data can be saved locally.",
          "ko": "VPN 접근에서는 애플리케이션이 노트북에서 실행되어 데이터가 로컬에 저장될 수 있습니다."
        },
        "C": {
          "en": "Data would be stored on the contractors' devices, even if encrypted.",
          "ko": "암호화하더라도 데이터가 외주 인력의 기기에 저장됩니다."
        },
        "D": {
          "en": "Browsers can download and cache data on the device, and exposing internal applications publicly adds risk.",
          "ko": "브라우저가 기기에 데이터를 내려받고 캐시할 수 있고, 내부 애플리케이션을 공개하면 위험이 커집니다."
        }
      }
    },
    {
      "id": "real5-v2-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "Amazon Kinesis Data Streams",
        "Retention Period",
        "Consumer Outage"
      ],
      "question": {
        "en": "A downstream consumer of an Amazon Kinesis data stream may be offline for up to 3 days during maintenance. The stream uses the default retention period, and no records can be lost while the consumer is offline.\nWhich solution will meet these requirements?",
        "ko": "Amazon Kinesis 데이터 스트림의 다운스트림 소비자가 유지 관리 중 최대 3일간 오프라인일 수 있습니다. 스트림은 기본 보존 기간을 쓰고 있으며, 소비자가 오프라인인 동안 레코드를 잃으면 안 됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable enhanced fan-out for the consumer.",
          "ko": "소비자에 향상된 팬아웃을 켠다."
        },
        {
          "k": "B",
          "en": "Double the number of shards in the stream.",
          "ko": "스트림의 샤드 수를 두 배로 늘린다."
        },
        {
          "k": "C",
          "en": "Increase the stream's retention period to at least 4 days.",
          "ko": "스트림 보존 기간을 최소 4일로 늘린다."
        },
        {
          "k": "D",
          "en": "Switch the stream from provisioned mode to on-demand mode.",
          "ko": "스트림을 프로비저닝 모드에서 온디맨드 모드로 바꾼다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "The default retention is **24 hours**. Extending the **retention period** (up to 365 days) keeps records long enough for the consumer to catch up after the 3-day outage.",
        "ko": "기본 보존 기간은 **24시간**입니다. **보존 기간**을 늘리면(최대 365일) 3일 중단 후에도 소비자가 따라잡을 만큼 레코드가 남습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Enhanced fan-out increases read throughput but does not keep records longer.",
          "ko": "향상된 팬아웃은 읽기 처리량을 늘릴 뿐 레코드를 더 오래 두지 않습니다."
        },
        "B": {
          "en": "More shards add capacity, not retention time.",
          "ko": "샤드를 늘리면 용량이 늘 뿐 보존 기간은 그대로입니다."
        },
        "D": {
          "en": "Capacity mode does not change the retention period.",
          "ko": "용량 모드는 보존 기간을 바꾸지 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-31",
      "number": 31,
      "domain": "secure",
      "tags": [
        "Amazon SQS",
        "Queue Policy",
        "Amazon SNS"
      ],
      "question": {
        "en": "An Amazon SQS queue in the same account is subscribed to an Amazon SNS topic, but messages published to the topic never arrive in the queue. The subscription is confirmed, and the queue does not use encryption.\nWhat is the MOST likely fix?",
        "ko": "같은 계정의 Amazon SQS 대기열이 Amazon SNS 주제를 구독하고 있지만, 주제에 게시한 메시지가 대기열에 도착하지 않습니다. 구독은 확인된 상태이고, 대기열은 암호화를 쓰지 않습니다.\n가장 가능성 높은 해결책은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a queue policy that allows the SNS topic to send messages to the queue.",
          "ko": "SNS 주제가 대기열로 메시지를 보낼 수 있도록 허용하는 대기열 정책을 추가한다."
        },
        {
          "k": "B",
          "en": "Turn on raw message delivery on the SNS subscription to the queue.",
          "ko": "대기열에 대한 SNS 구독에서 원시 메시지 전달을 켠다."
        },
        {
          "k": "C",
          "en": "Increase the queue's visibility timeout to longer than the delivery retry period.",
          "ko": "대기열의 표시 제한 시간을 전달 재시도 기간보다 길게 늘린다."
        },
        {
          "k": "D",
          "en": "Change the queue to a FIFO queue so that it accepts ordered messages.",
          "ko": "순서가 있는 메시지를 받도록 대기열을 FIFO 대기열로 바꾼다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "SNS needs permission to deliver to the queue. The **queue policy** must allow the **SNS service principal** to call **sqs:SendMessage**, usually restricted with **aws:SourceArn** set to the topic.",
        "ko": "SNS가 대기열로 전달하려면 권한이 필요합니다. **대기열 정책**이 **SNS 서비스 주체**에게 **sqs:SendMessage**를 허용해야 하며, 보통 **aws:SourceArn**을 주제로 제한합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Raw delivery changes the message format; it does not grant permission to deliver.",
          "ko": "원시 전달은 메시지 형식을 바꿀 뿐 전달 권한을 주지 않습니다."
        },
        "C": {
          "en": "Visibility timeout affects messages already in the queue, not delivery into it.",
          "ko": "표시 제한 시간은 이미 대기열에 있는 메시지에 영향을 줄 뿐 대기열로의 전달과는 무관합니다."
        },
        "D": {
          "en": "A standard topic cannot deliver to a FIFO queue, so this would not fix the problem.",
          "ko": "표준 주제는 FIFO 대기열로 전달할 수 없어 문제가 해결되지 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-32",
      "number": 32,
      "domain": "cost",
      "tags": [
        "CloudFront Functions",
        "Lambda@Edge",
        "Edge Compute Cost"
      ],
      "question": {
        "en": "A company uses Lambda@Edge on viewer request events only to add headers and redirect old URLs. The functions run on billions of requests each month, finish in under a millisecond, and do not call the network or read the request body.\nWhich solution will reduce costs the MOST?",
        "ko": "회사는 헤더를 추가하고 옛 URL을 리디렉션하는 용도로만 뷰어 요청 이벤트에 Lambda@Edge를 씁니다. 함수는 매월 수십억 건의 요청에 실행되고, 1밀리초 안에 끝나며, 네트워크를 호출하거나 요청 본문을 읽지 않습니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Reduce the memory setting of the Lambda@Edge functions to 128 MB.",
          "ko": "Lambda@Edge 함수의 메모리 설정을 128MB로 줄인다."
        },
        {
          "k": "B",
          "en": "Move the logic to the origin server, and disable caching for those paths.",
          "ko": "로직을 원본 서버로 옮기고, 그 경로의 캐싱을 끈다."
        },
        {
          "k": "C",
          "en": "Move the functions from viewer request to origin request events.",
          "ko": "함수를 뷰어 요청 이벤트에서 원본 요청 이벤트로 옮긴다."
        },
        {
          "k": "D",
          "en": "Rewrite the logic as CloudFront Functions.",
          "ko": "로직을 CloudFront Functions로 다시 작성한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**CloudFront Functions** are built for lightweight, high-volume viewer request and response logic such as header changes and redirects, and they cost a fraction of Lambda@Edge per invocation.",
        "ko": "**CloudFront Functions**는 헤더 변경, 리디렉션 같은 가볍고 대량인 뷰어 요청·응답 로직용으로 만들어졌으며, 호출당 비용이 Lambda@Edge의 일부에 불과합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Lower memory reduces the duration price a little, but the per-request charge of Lambda@Edge remains much higher.",
          "ko": "메모리를 줄이면 실행 시간 가격이 조금 내려가지만 Lambda@Edge의 요청당 요금은 여전히 훨씬 높습니다."
        },
        "B": {
          "en": "Disabling caching sends more requests to the origin, which increases cost and latency.",
          "ko": "캐싱을 끄면 원본으로 가는 요청이 늘어 비용과 지연이 커집니다."
        },
        "C": {
          "en": "Origin request functions run only on cache misses, but redirects for every viewer would then be cached or missed incorrectly; the per-invocation price is unchanged.",
          "ko": "원본 요청 함수는 캐시 누락 때만 실행되지만, 그러면 뷰어별 리디렉션이 잘못 캐시되거나 누락되고 호출당 가격은 그대로입니다."
        }
      }
    },
    {
      "id": "real5-v2-33",
      "number": 33,
      "domain": "performance",
      "tags": [
        "Burstable Instances",
        "CPU Credits",
        "Sustained Load"
      ],
      "question": {
        "en": "A web application on t3.large instances runs well for the first hour each morning and then slows down significantly for the rest of the day. CloudWatch shows that CPUCreditBalance drops to zero and CPU utilization is steadily around 60%, well above the instance's baseline.\nWhich solution will provide consistent performance MOST cost-effectively?",
        "ko": "t3.large 인스턴스의 웹 애플리케이션은 매일 아침 첫 1시간은 잘 돌다가, 나머지 시간에는 크게 느려집니다. CloudWatch를 보면 CPUCreditBalance가 0으로 떨어지고 CPU 사용률이 인스턴스 기준치를 훨씬 넘는 약 60%로 꾸준합니다.\n가장 비용 효율적으로 일관된 성능을 내는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add more t3.large instances to the group so that each one earns more credits.",
          "ko": "인스턴스마다 크레딧을 더 얻도록 그룹에 t3.large 인스턴스를 더 추가한다."
        },
        {
          "k": "B",
          "en": "Change the instances to a general purpose fixed-performance type, such as m7g.large.",
          "ko": "m7g.large 같은 고정 성능 범용 유형으로 인스턴스를 바꾼다."
        },
        {
          "k": "C",
          "en": "Change the instances to a larger burstable type, such as t3.2xlarge, in standard mode.",
          "ko": "t3.2xlarge 같은 더 큰 버스트 가능 유형을 standard 모드로 쓴다."
        },
        {
          "k": "D",
          "en": "Restart the instances every hour to reset the CPU credit balance.",
          "ko": "CPU 크레딧 잔액을 초기화하도록 인스턴스를 매시간 재시작한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Burstable instances suit workloads that are usually below their **baseline**. A **sustained** load above baseline exhausts credits, so a **fixed-performance** instance such as M7g gives consistent CPU at a lower cost than paying for surplus credits.",
        "ko": "버스트 가능 인스턴스는 보통 **기준치** 아래인 워크로드에 맞습니다. 기준치를 넘는 **지속적인** 부하는 크레딧을 바닥내므로, M7g 같은 **고정 성능** 인스턴스가 초과 크레딧 비용을 내는 것보다 저렴하게 일관된 CPU를 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Spreading the load can keep each instance near its baseline, but it costs more and the credits are still drained during busy periods.",
          "ko": "부하를 나누면 인스턴스마다 기준치 근처에 둘 수는 있지만 비용이 더 들고, 바쁜 시간에는 여전히 크레딧이 소진됩니다."
        },
        "C": {
          "en": "A much larger burstable instance costs more and still throttles when sustained use exceeds its baseline.",
          "ko": "훨씬 큰 버스트 가능 인스턴스는 비용이 더 들고, 지속 사용량이 기준치를 넘으면 여전히 제한됩니다."
        },
        "D": {
          "en": "Restarting does not reset credits on T3 instances, and it causes downtime.",
          "ko": "재시작해도 T3 인스턴스의 크레딧은 초기화되지 않고 중단만 생깁니다."
        }
      }
    },
    {
      "id": "real5-v2-34",
      "number": 34,
      "domain": "resilient",
      "tags": [
        "AWS DMS",
        "Change Data Capture",
        "Amazon DocumentDB"
      ],
      "question": {
        "en": "A company is moving a self-managed MongoDB database to Amazon DocumentDB. The application must stay online during the migration, and the cutover must take only a few minutes.\nWhich solution will meet these requirements?",
        "ko": "회사는 자체 관리형 MongoDB 데이터베이스를 Amazon DocumentDB로 옮기고 있습니다. 마이그레이션 동안 애플리케이션은 계속 온라인이어야 하고, 전환은 몇 분 안에 끝나야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run mongodump and mongorestore during a maintenance window.",
          "ko": "유지 관리 시간에 mongodump와 mongorestore를 실행한다."
        },
        {
          "k": "B",
          "en": "Export the collections to JSON in Amazon S3, and import them into DocumentDB.",
          "ko": "컬렉션을 Amazon S3의 JSON으로 내보내고 DocumentDB로 가져온다."
        },
        {
          "k": "C",
          "en": "Use AWS DataSync to copy the MongoDB data files to DocumentDB.",
          "ko": "AWS DataSync로 MongoDB 데이터 파일을 DocumentDB로 복사한다."
        },
        {
          "k": "D",
          "en": "Use AWS DMS with a full load followed by ongoing change data capture (CDC).",
          "ko": "전체 적재 후 지속적인 변경 데이터 캡처(CDC)를 하는 AWS DMS를 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**AWS DMS** copies the existing data with a **full load** and then replicates ongoing changes with **CDC**, so the target stays in sync while the application runs, and cutover only needs a short switch.",
        "ko": "**AWS DMS**는 **전체 적재**로 기존 데이터를 복사한 뒤 **CDC**로 이후 변경을 복제하므로, 애플리케이션이 실행되는 동안 대상이 계속 동기화되고 전환은 짧은 교체만 하면 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Dump and restore requires stopping writes for the whole copy, which is a long outage.",
          "ko": "덤프와 복원은 복사하는 내내 쓰기를 멈춰야 해서 긴 중단이 생깁니다."
        },
        "B": {
          "en": "An export is a point-in-time copy, and changes made afterward are lost or need another outage.",
          "ko": "내보내기는 특정 시점 사본이라, 그 뒤의 변경을 잃거나 또 중단이 필요합니다."
        },
        "C": {
          "en": "DataSync copies files, not database records, and DocumentDB cannot use MongoDB data files.",
          "ko": "DataSync는 데이터베이스 레코드가 아니라 파일을 복사하고, DocumentDB는 MongoDB 데이터 파일을 쓸 수 없습니다."
        }
      }
    },
    {
      "id": "real5-v2-35",
      "number": 35,
      "domain": "secure",
      "tags": [
        "Cross-Account Access",
        "Bucket Policy",
        "IAM Policy"
      ],
      "question": {
        "en": "An IAM role in account A must read objects from an S3 bucket in account B. The bucket policy in account B allows the role, but requests still return Access Denied. The objects are encrypted with SSE-S3, and the bucket is owned by account B with ACLs disabled.\nWhat is the MOST likely fix?",
        "ko": "계정 A의 IAM 역할이 계정 B의 S3 버킷 객체를 읽어야 합니다. 계정 B의 버킷 정책은 그 역할을 허용하지만 요청이 여전히 Access Denied를 반환합니다. 객체는 SSE-S3로 암호화되어 있고, 버킷은 ACL이 꺼진 상태로 계정 B가 소유합니다.\n가장 가능성 높은 해결책은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add the role from account A to the bucket ACL in account B with READ permission.",
          "ko": "계정 B의 버킷 ACL에 계정 A의 역할을 READ 권한으로 추가한다."
        },
        {
          "k": "B",
          "en": "Change the objects to SSE-KMS encryption, and grant the role kms:Decrypt on the key.",
          "ko": "객체를 SSE-KMS 암호화로 바꾸고, 역할에 그 키의 kms:Decrypt를 준다."
        },
        {
          "k": "C",
          "en": "Add an IAM policy to the role in account A that allows s3:GetObject on the bucket.",
          "ko": "계정 A의 역할에 그 버킷에 대한 s3:GetObject를 허용하는 IAM 정책을 추가한다."
        },
        {
          "k": "D",
          "en": "Turn off S3 Block Public Access on the bucket in account B.",
          "ko": "계정 B의 버킷에서 S3 퍼블릭 액세스 차단을 끈다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Cross-account access needs **both sides** to allow it: the **resource policy** in account B and an **identity policy** on the role in account A. Without the IAM permission in account A, the request is denied.",
        "ko": "교차 계정 접근은 **양쪽 모두** 허용해야 합니다. 계정 B의 **리소스 정책**과 계정 A 역할의 **자격 증명 정책**입니다. 계정 A의 IAM 권한이 없으면 요청이 거부됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "ACLs are disabled on the bucket, and the bucket policy already grants access.",
          "ko": "버킷에 ACL이 꺼져 있고, 버킷 정책이 이미 접근을 허용합니다."
        },
        "B": {
          "en": "SSE-S3 needs no extra key permissions; switching to KMS would add another permission to manage.",
          "ko": "SSE-S3는 추가 키 권한이 필요 없고, KMS로 바꾸면 관리할 권한이 하나 더 늘어납니다."
        },
        "D": {
          "en": "Block Public Access affects public access, not access granted to a specific cross-account role.",
          "ko": "퍼블릭 액세스 차단은 공개 접근에만 영향을 줄 뿐 특정 교차 계정 역할에 준 접근과는 무관합니다."
        }
      }
    },
    {
      "id": "real5-v2-36",
      "number": 36,
      "domain": "resilient",
      "tags": [
        "Route 53 Resolver",
        "Inbound Endpoint",
        "Hybrid DNS"
      ],
      "question": {
        "en": "On-premises servers must resolve names in a Route 53 private hosted zone that is associated with a VPC. The data center connects to the VPC through AWS Direct Connect. The solution must stay available if one Availability Zone fails.\nWhich solution will meet these requirements?",
        "ko": "온프레미스 서버가 VPC에 연결된 Route 53 프라이빗 호스팅 영역의 이름을 확인해야 합니다. 데이터 센터는 AWS Direct Connect로 VPC에 연결됩니다. 가용 영역 하나가 장애 나도 솔루션은 사용 가능해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a Resolver inbound endpoint in two AZs, and forward on-premises queries for the zone to it.",
          "ko": "두 AZ에 Resolver 인바운드 엔드포인트를 만들고, 그 영역에 대한 온프레미스 쿼리를 그곳으로 전달한다."
        },
        {
          "k": "B",
          "en": "Create a Route 53 Resolver outbound endpoint and a forwarding rule for the on-premises domain name.",
          "ko": "Route 53 Resolver 아웃바운드 엔드포인트와 온프레미스 도메인 이름용 전달 규칙을 만든다."
        },
        {
          "k": "C",
          "en": "Make the private hosted zone public so that on-premises servers can resolve it over the internet.",
          "ko": "온프레미스 서버가 인터넷으로 확인할 수 있도록 프라이빗 호스팅 영역을 퍼블릭으로 바꾼다."
        },
        {
          "k": "D",
          "en": "Point the on-premises servers directly at the VPC's base +2 DNS address.",
          "ko": "온프레미스 서버가 VPC의 기본 +2 DNS 주소를 직접 가리키게 한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "An **inbound endpoint** gives on-premises resolvers IP addresses in the VPC that answer queries for private hosted zones. Placing its IP addresses in **two AZs** keeps resolution working during an AZ failure.",
        "ko": "**인바운드 엔드포인트**는 온프레미스 리졸버에게 프라이빗 호스팅 영역 쿼리에 답하는 VPC 안의 IP 주소를 줍니다. IP 주소를 **두 AZ**에 두면 AZ 장애 중에도 이름 확인이 동작합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Outbound endpoints forward queries from the VPC to on premises, the opposite direction.",
          "ko": "아웃바운드 엔드포인트는 VPC에서 온프레미스로 쿼리를 전달하므로 방향이 반대입니다."
        },
        "C": {
          "en": "Publishing internal names on the internet exposes them and changes how the zone works.",
          "ko": "내부 이름을 인터넷에 공개하면 노출되고 영역의 동작 방식이 바뀝니다."
        },
        "D": {
          "en": "The VPC DNS resolver is reachable only from inside the VPC, not from on premises.",
          "ko": "VPC DNS 리졸버는 VPC 안에서만 접근할 수 있고 온프레미스에서는 접근할 수 없습니다."
        }
      }
    },
    {
      "id": "real5-v2-37",
      "number": 37,
      "domain": "secure",
      "tags": [
        "AWS IoT Core",
        "X.509 Certificates",
        "Device Authentication"
      ],
      "question": {
        "en": "A company is connecting 50,000 industrial sensors to AWS. Each device must authenticate individually with its own credentials, communicate over MQTT with TLS, and be limited to publishing only to its own topic.\nWhich solution will meet these requirements?",
        "ko": "회사는 산업용 센서 50,000대를 AWS에 연결합니다. 기기마다 자체 자격 증명으로 개별 인증해야 하고, TLS를 쓰는 MQTT로 통신하며, 자기 주제에만 게시하도록 제한되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an IAM user for each device, and store the user's access keys in the device firmware.",
          "ko": "기기마다 IAM 사용자를 만들고, 그 사용자의 액세스 키를 기기 펌웨어에 저장한다."
        },
        {
          "k": "B",
          "en": "Register each device in AWS IoT Core with its own X.509 certificate and a per-device IoT policy.",
          "ko": "기기마다 자체 X.509 인증서와 기기별 IoT 정책으로 AWS IoT Core에 등록한다."
        },
        {
          "k": "C",
          "en": "Have all devices publish to an Amazon Kinesis data stream with one shared IAM role.",
          "ko": "모든 기기가 공유 IAM 역할 하나로 Amazon Kinesis 데이터 스트림에 게시하게 한다."
        },
        {
          "k": "D",
          "en": "Have the devices send data to an API Gateway endpoint that requires a separate API key per device.",
          "ko": "기기가 기기별로 별도 API 키를 요구하는 API Gateway 엔드포인트로 데이터를 보내게 한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**AWS IoT Core** authenticates each device with its own **X.509 certificate** over MQTT and TLS, and **IoT policy variables** such as the thing name restrict each device to its own topics.",
        "ko": "**AWS IoT Core**는 MQTT와 TLS로 기기마다 자체 **X.509 인증서**로 인증하고, 사물 이름 같은 **IoT 정책 변수**로 기기마다 자기 주제만 쓰도록 제한합니다."
      },
      "why_wrong": {
        "A": {
          "en": "50,000 IAM users exceed IAM quotas, and long-term keys in firmware are hard to rotate and protect.",
          "ko": "IAM 사용자 50,000개는 IAM 할당량을 넘고, 펌웨어의 장기 키는 교체하고 보호하기 어렵습니다."
        },
        "C": {
          "en": "A shared role does not identify individual devices, and Kinesis does not speak MQTT.",
          "ko": "공유 역할은 개별 기기를 식별하지 못하고, Kinesis는 MQTT를 쓰지 않습니다."
        },
        "D": {
          "en": "API keys identify clients for throttling but are not secure per-device authentication, and the protocol is not MQTT.",
          "ko": "API 키는 스로틀링을 위한 클라이언트 식별일 뿐 안전한 기기별 인증이 아니고, 프로토콜도 MQTT가 아닙니다."
        }
      }
    },
    {
      "id": "real5-v2-38",
      "number": 38,
      "domain": "cost",
      "tags": [
        "AWS Trusted Advisor",
        "Idle Resources",
        "Cost Optimization Checks"
      ],
      "question": {
        "en": "A company wants recommendations about idle load balancers, underused EC2 instances, unassociated Elastic IP addresses, and underused RDS instances across its accounts, without writing custom scripts. The company has a Business Support plan.\nWhich solution will meet these requirements?",
        "ko": "회사는 사용자 지정 스크립트 없이 여러 계정의 유휴 로드 밸런서, 사용률 낮은 EC2 인스턴스, 연결되지 않은 탄력적 IP, 사용률 낮은 RDS 인스턴스에 대한 권장 사항을 받으려 합니다. 회사에는 Business Support 플랜이 있습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use AWS Compute Optimizer recommendations for all of these resources.",
          "ko": "이 모든 리소스에 대해 AWS Compute Optimizer 권장 사항을 쓴다."
        },
        {
          "k": "B",
          "en": "Create AWS Budgets alerts for each resource type.",
          "ko": "리소스 유형마다 AWS Budgets 알림을 만든다."
        },
        {
          "k": "C",
          "en": "Review the cost optimization checks in AWS Trusted Advisor.",
          "ko": "AWS Trusted Advisor의 비용 최적화 검사를 검토한다."
        },
        {
          "k": "D",
          "en": "Enable AWS Config managed rules for each resource type.",
          "ko": "리소스 유형마다 AWS Config 관리형 규칙을 켠다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Trusted Advisor cost optimization checks** flag idle load balancers, low-utilization EC2 and RDS instances, unassociated Elastic IP addresses, and more. The full set of checks is available with Business Support or higher.",
        "ko": "**Trusted Advisor 비용 최적화 검사**는 유휴 로드 밸런서, 사용률 낮은 EC2와 RDS 인스턴스, 연결되지 않은 탄력적 IP 등을 표시합니다. 전체 검사는 Business Support 이상에서 쓸 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Compute Optimizer right-sizes compute resources but does not cover idle load balancers or Elastic IP addresses.",
          "ko": "Compute Optimizer는 컴퓨팅 리소스의 크기를 맞출 뿐 유휴 로드 밸런서나 탄력적 IP는 다루지 않습니다."
        },
        "B": {
          "en": "Budgets alert on spending against amounts; they do not identify idle resources.",
          "ko": "Budgets는 금액 대비 지출을 알릴 뿐 유휴 리소스를 찾아 주지 않습니다."
        },
        "D": {
          "en": "Config rules check configuration compliance, not utilization, so they cannot find idle or underused resources.",
          "ko": "Config 규칙은 사용률이 아니라 구성 준수를 점검하므로 유휴·저사용 리소스를 찾지 못합니다."
        }
      }
    },
    {
      "id": "real5-v2-39",
      "number": 39,
      "domain": "performance",
      "tags": [
        "Amazon Textract",
        "Document Processing",
        "Forms and Tables"
      ],
      "question": {
        "en": "An insurer receives thousands of scanned claim forms every day. It must automatically extract printed and handwritten fields and table data, and it must keep the relationship between field labels and values. The company has no ML expertise.\nWhich solution will meet these requirements?",
        "ko": "보험사는 매일 수천 장의 스캔된 청구서를 받습니다. 인쇄체와 필기체 필드, 표 데이터를 자동으로 추출해야 하며, 필드 레이블과 값의 관계도 유지해야 합니다. 회사에는 ML 전문성이 없습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Amazon Textract with the forms and tables features.",
          "ko": "양식 및 표 기능으로 Amazon Textract를 쓴다."
        },
        {
          "k": "B",
          "en": "Use Amazon Rekognition text detection on each scanned page.",
          "ko": "스캔한 페이지마다 Amazon Rekognition 텍스트 감지를 쓴다."
        },
        {
          "k": "C",
          "en": "Use Amazon Comprehend to extract entities from the scanned images.",
          "ko": "Amazon Comprehend로 스캔 이미지에서 엔터티를 추출한다."
        },
        {
          "k": "D",
          "en": "Train a custom OCR model in Amazon SageMaker with labeled claim forms.",
          "ko": "라벨링된 청구서로 Amazon SageMaker에서 사용자 지정 OCR 모델을 학습시킨다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Amazon Textract** extracts printed and handwritten text and, with its **forms** and **tables** features, returns key-value pairs and table structure from documents, with no ML expertise required.",
        "ko": "**Amazon Textract**는 인쇄체와 필기체 텍스트를 추출하고, **양식**과 **표** 기능으로 문서에서 키-값 쌍과 표 구조를 돌려주며, ML 전문성이 필요 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Rekognition detects text in images but does not return form key-value pairs or table structure.",
          "ko": "Rekognition은 이미지의 텍스트를 감지하지만 양식의 키-값 쌍이나 표 구조를 돌려주지 않습니다."
        },
        "C": {
          "en": "Comprehend analyzes text that has already been extracted; it does not read scanned images.",
          "ko": "Comprehend는 이미 추출된 텍스트를 분석할 뿐 스캔 이미지를 읽지 않습니다."
        },
        "D": {
          "en": "Training a custom model requires the ML expertise the company does not have.",
          "ko": "사용자 지정 모델 학습에는 회사에 없는 ML 전문성이 필요합니다."
        }
      }
    },
    {
      "id": "real5-v2-40",
      "number": 40,
      "domain": "resilient",
      "tags": [
        "AWS Application Discovery Service",
        "AWS Migration Hub",
        "Migration Planning"
      ],
      "question": {
        "en": "A company plans to migrate 400 on-premises servers to AWS but does not know which servers depend on each other. It wants to group servers into applications and plan migration waves based on actual network connections and utilization data.\nWhich solution will meet these requirements?",
        "ko": "회사는 온프레미스 서버 400대를 AWS로 마이그레이션할 계획이지만 어떤 서버끼리 의존하는지 모릅니다. 실제 네트워크 연결과 사용률 데이터를 바탕으로 서버를 애플리케이션 단위로 묶고 마이그레이션 단계를 계획하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Interview each application team, and record the dependencies in a spreadsheet.",
          "ko": "애플리케이션팀마다 인터뷰하고, 의존성을 스프레드시트에 기록한다."
        },
        {
          "k": "B",
          "en": "Replicate all servers with AWS Application Migration Service and observe them in AWS.",
          "ko": "AWS Application Migration Service로 모든 서버를 복제하고 AWS에서 관찰한다."
        },
        {
          "k": "C",
          "en": "Enable VPC Flow Logs in the target VPC before the migration.",
          "ko": "마이그레이션 전에 대상 VPC에 VPC 흐름 로그를 켠다."
        },
        {
          "k": "D",
          "en": "Use AWS Application Discovery Service agents, and review the results in AWS Migration Hub.",
          "ko": "AWS Application Discovery Service 에이전트를 쓰고, AWS Migration Hub에서 결과를 검토한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Application Discovery Service** agents collect server configuration, utilization, and **network connections**. **Migration Hub** visualizes the dependencies so servers can be grouped into applications and migration waves.",
        "ko": "**Application Discovery Service** 에이전트는 서버 구성, 사용률, **네트워크 연결**을 수집합니다. **Migration Hub**는 의존성을 시각화해 서버를 애플리케이션과 마이그레이션 단계로 묶게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Interviews are slow and often miss or misremember dependencies.",
          "ko": "인터뷰는 느리고 의존성을 자주 놓치거나 잘못 기억합니다."
        },
        "B": {
          "en": "Replicating all 400 servers before planning is costly and does not reveal on-premises dependencies.",
          "ko": "계획 전에 400대를 모두 복제하는 것은 비싸고, 온프레미스 의존성을 드러내지도 않습니다."
        },
        "C": {
          "en": "Flow logs in AWS see nothing about traffic between on-premises servers.",
          "ko": "AWS의 흐름 로그는 온프레미스 서버 간 트래픽을 전혀 보지 못합니다."
        }
      }
    },
    {
      "id": "real5-v2-41",
      "number": 41,
      "domain": "secure",
      "tags": [
        "AWS Organizations",
        "Tag Policies",
        "Governance"
      ],
      "question": {
        "en": "Teams tag resources inconsistently, such as CostCenter, costcenter, and cost-center, with different value formats, so cost reports are inaccurate. The company wants to standardize the tag key and allowed values across all accounts and prevent noncompliant tags on supported resources.\nWhich solution will meet these requirements?",
        "ko": "팀마다 CostCenter, costcenter, cost-center처럼 태그를 제각각 달고 값 형식도 달라 비용 보고서가 부정확합니다. 회사는 모든 계정에서 태그 키와 허용 값을 표준화하고, 지원되는 리소스에 규칙에 맞지 않는 태그가 붙지 않게 하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Activate the tag as a cost allocation tag in the management account.",
          "ko": "관리 계정에서 태그를 비용 할당 태그로 활성화한다."
        },
        {
          "k": "B",
          "en": "Create a tag policy in AWS Organizations that defines the key and allowed values, with enforcement.",
          "ko": "키와 허용 값을 정의하고 강제를 켠 AWS Organizations 태그 정책을 만든다."
        },
        {
          "k": "C",
          "en": "Write a Lambda function that finds and renames incorrect tag keys and values every night.",
          "ko": "매일 밤 잘못된 태그 키와 값을 찾아 이름을 바꾸는 Lambda 함수를 작성한다."
        },
        {
          "k": "D",
          "en": "Create an AWS Config rule in each account that reports resources without the required tag.",
          "ko": "계정마다 필수 태그가 없는 리소스를 보고하는 AWS Config 규칙을 만든다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Tag policies** in AWS Organizations standardize tag keys, capitalization, and allowed values across accounts, and **enforcement** blocks noncompliant tagging operations for the specified resource types.",
        "ko": "AWS Organizations의 **태그 정책**은 계정 전반에서 태그 키, 대소문자, 허용 값을 표준화하고, **강제** 설정은 지정한 리소스 유형에서 규칙에 맞지 않는 태그 작업을 막습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Activating a cost allocation tag makes it appear in billing but does not standardize keys or values.",
          "ko": "비용 할당 태그를 활성화하면 결제에 표시될 뿐 키나 값을 표준화하지 않습니다."
        },
        "C": {
          "en": "A nightly fix is custom code, and reports stay wrong until it runs.",
          "ko": "야간 수정은 직접 코드이고, 실행되기 전까지 보고서는 계속 틀립니다."
        },
        "D": {
          "en": "Config rules detect missing tags after the fact and do not prevent wrong keys or values.",
          "ko": "Config 규칙은 사후에 누락된 태그를 탐지할 뿐 잘못된 키나 값을 막지 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-42",
      "number": 42,
      "domain": "performance",
      "tags": [
        "Amazon EC2",
        "Compute Optimized",
        "Video Encoding"
      ],
      "question": {
        "en": "A company encodes video files on Amazon EC2. The workload is CPU-bound with moderate memory needs, and the company wants the best performance per dollar for this kind of processing.\nWhich instance family should the company choose?",
        "ko": "회사는 Amazon EC2에서 동영상 파일을 인코딩합니다. 워크로드는 CPU 위주이고 메모리 요구량은 적당하며, 회사는 이런 처리에 달러당 성능이 가장 좋은 것을 원합니다.\n어떤 인스턴스 패밀리를 골라야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Memory optimized instances, such as R7g",
          "ko": "R7g 같은 메모리 최적화 인스턴스"
        },
        {
          "k": "B",
          "en": "Storage optimized instances, such as I4i",
          "ko": "I4i 같은 스토리지 최적화 인스턴스"
        },
        {
          "k": "C",
          "en": "Compute optimized instances, such as C7g",
          "ko": "C7g 같은 컴퓨팅 최적화 인스턴스"
        },
        {
          "k": "D",
          "en": "Burstable instances, such as T4g",
          "ko": "T4g 같은 버스트 가능 인스턴스"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Compute optimized** instances (C family) have a high ratio of vCPU to memory and are designed for CPU-bound work such as media encoding, batch processing, and high-performance web servers.",
        "ko": "**컴퓨팅 최적화** 인스턴스(C 패밀리)는 메모리 대비 vCPU 비율이 높고, 미디어 인코딩, 배치 처리, 고성능 웹 서버 같은 CPU 위주 작업에 맞게 설계되었습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Memory optimized instances pay for a lot of memory that this workload does not need.",
          "ko": "메모리 최적화 인스턴스는 이 워크로드에 필요 없는 많은 메모리에 비용을 냅니다."
        },
        "B": {
          "en": "Storage optimized instances are for high local I/O, not CPU-bound encoding.",
          "ko": "스토리지 최적화 인스턴스는 로컬 I/O가 높은 작업용이지 CPU 위주 인코딩용이 아닙니다."
        },
        "D": {
          "en": "Burstable instances run out of CPU credits under sustained encoding load.",
          "ko": "버스트 가능 인스턴스는 지속적인 인코딩 부하에서 CPU 크레딧이 바닥납니다."
        }
      }
    },
    {
      "id": "real5-v2-43",
      "number": 43,
      "domain": "secure",
      "tags": [
        "S3 Object Lambda",
        "PII Redaction",
        "Data Access"
      ],
      "question": {
        "en": "An S3 bucket stores customer records. The analytics team must read the same objects with personal information (names and phone numbers) redacted, while the support team reads the originals. The company does not want to store a second, redacted copy of the data.\nWhich solution will meet these requirements?",
        "ko": "S3 버킷에 고객 기록이 저장되어 있습니다. 분석팀은 같은 객체를 개인 정보(이름과 전화번호)가 가려진 상태로 읽어야 하고, 지원팀은 원본을 읽습니다. 회사는 가려진 두 번째 사본을 저장하고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an S3 Object Lambda access point that redacts the fields for the analytics team.",
          "ko": "분석팀용으로 필드를 가리는 S3 Object Lambda 액세스 포인트를 만든다."
        },
        {
          "k": "B",
          "en": "Run a nightly Glue job that writes redacted copies to a separate bucket for the analytics team.",
          "ko": "분석팀용으로 가려진 사본을 별도 버킷에 쓰는 Glue 작업을 매일 밤 실행한다."
        },
        {
          "k": "C",
          "en": "Use Amazon Macie to find the personal information and mask it in the objects.",
          "ko": "Amazon Macie로 개인 정보를 찾아 객체에서 마스킹한다."
        },
        {
          "k": "D",
          "en": "Encrypt the personal fields with a KMS key that only the support team can use.",
          "ko": "개인 정보 필드를 지원팀만 쓸 수 있는 KMS 키로 암호화한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**S3 Object Lambda** runs a Lambda function on GET requests made through its access point and returns transformed data, so the analytics team gets redacted objects while only one copy is stored.",
        "ko": "**S3 Object Lambda**는 그 액세스 포인트로 들어온 GET 요청에 Lambda 함수를 실행해 변환된 데이터를 돌려주므로, 사본 하나만 저장하면서 분석팀은 가려진 객체를 받습니다."
      },
      "why_wrong": {
        "B": {
          "en": "This stores a second copy, which the company wants to avoid, and the copy lags by up to a day.",
          "ko": "회사가 피하려는 두 번째 사본을 저장하고, 사본이 최대 하루 늦습니다."
        },
        "C": {
          "en": "Macie discovers and reports sensitive data; it does not change objects or redact them on read.",
          "ko": "Macie는 민감 데이터를 찾아 보고할 뿐 객체를 바꾸거나 읽을 때 가리지 않습니다."
        },
        "D": {
          "en": "Field-level encryption requires rewriting the data and the support team's application to decrypt it.",
          "ko": "필드 단위 암호화는 데이터와, 이를 복호화할 지원팀 애플리케이션을 다시 작성해야 합니다."
        }
      }
    },
    {
      "id": "real5-v2-44",
      "number": 44,
      "domain": "resilient",
      "tags": [
        "AWS Fault Injection Service",
        "Chaos Engineering",
        "Resilience Testing"
      ],
      "question": {
        "en": "A company claims its application survives the loss of an Availability Zone and CPU stress on instances, but it has never tested this. The company wants to run controlled experiments in a staging environment, with stop conditions that halt an experiment if alarms fire.\nWhich solution will meet these requirements with the LEAST effort?",
        "ko": "회사는 애플리케이션이 가용 영역 손실과 인스턴스 CPU 과부하를 견딘다고 하지만 테스트해 본 적이 없습니다. 회사는 경보가 울리면 실험을 멈추는 중지 조건이 있는 통제된 실험을 스테이징 환경에서 하려 합니다.\n가장 적은 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Write scripts that terminate random instances and run CPU stress tools on instances over SSH.",
          "ko": "무작위 인스턴스를 종료하고 SSH로 인스턴스에서 CPU 부하 도구를 실행하는 스크립트를 작성한다."
        },
        {
          "k": "B",
          "en": "Create AWS Fault Injection Service experiment templates with alarm-based stop conditions.",
          "ko": "경보 기반 중지 조건이 있는 AWS Fault Injection Service 실험 템플릿을 만든다."
        },
        {
          "k": "C",
          "en": "Run a load test with a distributed load testing tool and watch the dashboards.",
          "ko": "분산 부하 테스트 도구로 부하 테스트를 실행하고 대시보드를 지켜본다."
        },
        {
          "k": "D",
          "en": "Use AWS Resilience Hub to calculate the application's estimated RTO and RPO.",
          "ko": "AWS Resilience Hub로 애플리케이션의 예상 RTO와 RPO를 계산한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**AWS Fault Injection Service (FIS)** runs managed fault-injection experiments, such as AZ power interruption and CPU stress, from **experiment templates**, and **stop conditions** tied to CloudWatch alarms halt them automatically.",
        "ko": "**AWS Fault Injection Service(FIS)**는 **실험 템플릿**으로 AZ 전원 중단, CPU 부하 같은 관리형 장애 주입 실험을 실행하고, CloudWatch 경보에 묶인 **중지 조건**이 실험을 자동으로 멈춥니다."
      },
      "why_wrong": {
        "A": {
          "en": "Custom scripts are more work, harder to control, and have no built-in stop conditions.",
          "ko": "직접 스크립트는 작업이 더 많고 통제하기 어려우며 기본 중지 조건이 없습니다."
        },
        "C": {
          "en": "A load test adds traffic but does not inject faults such as AZ loss.",
          "ko": "부하 테스트는 트래픽을 더할 뿐 AZ 손실 같은 장애를 주입하지 않습니다."
        },
        "D": {
          "en": "Resilience Hub assesses and estimates resilience, but it does not run the actual failure experiments.",
          "ko": "Resilience Hub는 복원력을 평가하고 추정할 뿐 실제 장애 실험을 실행하지 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-45",
      "number": 45,
      "domain": "cost",
      "tags": [
        "S3 Glacier Flexible Retrieval",
        "Retrieval Time",
        "Archive Selection"
      ],
      "question": {
        "en": "A company archives design drawings that are rarely accessed. When a drawing is needed, it must be available within 5 hours.\nWhich storage class has the LOWEST storage cost that meets this requirement?",
        "ko": "회사는 거의 접근하지 않는 설계 도면을 보관합니다. 도면이 필요하면 5시간 안에 쓸 수 있어야 합니다.\n이 요구 사항을 충족하면서 스토리지 비용이 가장 낮은 스토리지 클래스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Glacier Flexible Retrieval with Standard retrievals",
          "ko": "표준 검색을 쓰는 S3 Glacier Flexible Retrieval"
        },
        {
          "k": "B",
          "en": "S3 Glacier Deep Archive with Standard retrievals",
          "ko": "표준 검색을 쓰는 S3 Glacier Deep Archive"
        },
        {
          "k": "C",
          "en": "S3 Glacier Instant Retrieval",
          "ko": "S3 Glacier Instant Retrieval"
        },
        {
          "k": "D",
          "en": "S3 Standard-Infrequent Access",
          "ko": "S3 Standard-Infrequent Access"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**S3 Glacier Flexible Retrieval** Standard retrievals complete in **3 to 5 hours**, which meets the requirement at a lower storage price than Glacier Instant Retrieval or Standard-IA.",
        "ko": "**S3 Glacier Flexible Retrieval**의 표준 검색은 **3~5시간** 안에 끝나므로, Glacier Instant Retrieval이나 Standard-IA보다 낮은 저장 가격으로 요구 사항을 충족합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Deep Archive is cheaper, but Standard retrievals take up to 12 hours.",
          "ko": "Deep Archive가 더 싸지만 표준 검색에 최대 12시간이 걸립니다."
        },
        "C": {
          "en": "Instant Retrieval gives millisecond access, which is not needed, at a higher storage price.",
          "ko": "Instant Retrieval은 필요 없는 밀리초 접근을 더 높은 저장 가격에 제공합니다."
        },
        "D": {
          "en": "Standard-IA costs much more per GB than Glacier classes for rarely accessed archives.",
          "ko": "Standard-IA는 거의 접근하지 않는 아카이브에 대해 Glacier 클래스보다 GB당 훨씬 비쌉니다."
        }
      }
    },
    {
      "id": "real5-v2-46",
      "number": 46,
      "domain": "performance",
      "tags": [
        "Choose two",
        "AWS Lambda",
        "Amazon Kinesis Data Streams",
        "Iterator Age"
      ],
      "question": {
        "en": "An AWS Lambda function consumes a Kinesis data stream with 4 shards. The IteratorAge metric keeps rising, and processing falls behind at peak times. Each record is processed independently, and ordering is needed only per partition key.\nWhich combination of actions will help the function keep up? (Choose two.)",
        "ko": "AWS Lambda 함수가 샤드 4개짜리 Kinesis 데이터 스트림을 소비합니다. IteratorAge 지표가 계속 올라 피크 때 처리가 뒤처집니다. 레코드는 각각 독립적으로 처리되고, 순서는 파티션 키별로만 필요합니다.\n함수가 따라잡는 데 도움이 되는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the stream's data retention period to 7 days.",
          "ko": "스트림의 데이터 보존 기간을 7일로 늘린다."
        },
        {
          "k": "B",
          "en": "Increase the parallelization factor of the event source mapping.",
          "ko": "이벤트 소스 매핑의 병렬화 계수를 늘린다."
        },
        {
          "k": "C",
          "en": "Set reserved concurrency of the function to 4.",
          "ko": "함수의 예약된 동시성을 4로 설정한다."
        },
        {
          "k": "D",
          "en": "Increase the number of shards in the stream.",
          "ko": "스트림의 샤드 수를 늘린다."
        },
        {
          "k": "E",
          "en": "Lower the batch size of the event source mapping to 1.",
          "ko": "이벤트 소스 매핑의 배치 크기를 1로 낮춘다."
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": {
        "en": "By default, Lambda processes one batch per shard at a time. A higher **parallelization factor** (up to 10) processes several batches per shard concurrently while keeping per-key order, and **more shards** add parallelism and throughput.",
        "ko": "기본적으로 Lambda는 샤드마다 한 번에 배치 하나를 처리합니다. **병렬화 계수**를 높이면(최대 10) 키별 순서를 지키면서 샤드마다 여러 배치를 동시에 처리하고, **샤드를 늘리면** 병렬성과 처리량이 늘어납니다."
      },
      "why_wrong": {
        "A": {
          "en": "Retention keeps records longer, but it does not make processing faster.",
          "ko": "보존 기간은 레코드를 더 오래 둘 뿐 처리를 빠르게 하지 않습니다."
        },
        "C": {
          "en": "Limiting concurrency to 4 caps the function at one invocation per shard, which is the current bottleneck.",
          "ko": "동시성을 4로 제한하면 샤드마다 호출 하나로 묶여, 그것이 지금의 병목입니다."
        },
        "E": {
          "en": "Smaller batches mean more invocations with more overhead, which lowers throughput.",
          "ko": "배치를 줄이면 호출이 늘고 오버헤드가 커져 처리량이 떨어집니다."
        }
      }
    },
    {
      "id": "real5-v2-47",
      "number": 47,
      "domain": "secure",
      "tags": [
        "AWS IAM",
        "Trust Policy",
        "AWS Lambda"
      ],
      "question": {
        "en": "A developer created an IAM role with a policy that allows DynamoDB reads and tried to assign it to an AWS Lambda function. Lambda reported that it cannot assume the role.\nWhat should the developer do?",
        "ko": "개발자가 DynamoDB 읽기를 허용하는 정책이 있는 IAM 역할을 만들어 AWS Lambda 함수에 지정하려 했습니다. Lambda는 역할을 맡을 수 없다고 보고했습니다.\n개발자는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add lambda:InvokeFunction to the role's permissions policy.",
          "ko": "역할의 권한 정책에 lambda:InvokeFunction을 추가한다."
        },
        {
          "k": "B",
          "en": "Add sts:AssumeRole for the developer's own IAM user to the role's permissions policy.",
          "ko": "역할의 권한 정책에 개발자 자신의 IAM 사용자를 위한 sts:AssumeRole을 추가한다."
        },
        {
          "k": "C",
          "en": "Attach the AWSLambdaBasicExecutionRole managed policy to the role.",
          "ko": "역할에 AWSLambdaBasicExecutionRole 관리형 정책을 연결한다."
        },
        {
          "k": "D",
          "en": "Update the role's trust policy to allow the lambda.amazonaws.com service principal to assume it.",
          "ko": "lambda.amazonaws.com 서비스 주체가 역할을 맡을 수 있도록 역할의 신뢰 정책을 수정한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "The **trust policy** controls who can assume a role. For an execution role, it must trust the **lambda.amazonaws.com** service principal; permissions policies only control what the role can do afterward.",
        "ko": "**신뢰 정책**은 누가 역할을 맡을 수 있는지 정합니다. 실행 역할이라면 **lambda.amazonaws.com** 서비스 주체를 신뢰해야 하며, 권한 정책은 역할을 맡은 뒤 무엇을 할 수 있는지만 정합니다."
      },
      "why_wrong": {
        "A": {
          "en": "That permission allows invoking functions, not assuming the role.",
          "ko": "그 권한은 함수 호출을 허용할 뿐 역할을 맡는 것과는 무관합니다."
        },
        "B": {
          "en": "Who can assume the role is defined in the trust policy, and the principal must be the Lambda service.",
          "ko": "역할을 맡을 수 있는 주체는 신뢰 정책에서 정하며, 그 주체는 Lambda 서비스여야 합니다."
        },
        "C": {
          "en": "That policy grants CloudWatch Logs permissions but does not change who can assume the role.",
          "ko": "그 정책은 CloudWatch Logs 권한을 줄 뿐 누가 역할을 맡을 수 있는지는 바꾸지 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-48",
      "number": 48,
      "domain": "resilient",
      "tags": [
        "AWS Elastic Beanstalk",
        "Deployment Policy",
        "Full Capacity"
      ],
      "question": {
        "en": "A web application on AWS Elastic Beanstalk becomes overloaded if any instances are taken out of service, so it must keep full capacity during deployments. The team wants a deployment policy that does this at a lower cost than a full immutable deployment.\nWhich deployment policy should the team use?",
        "ko": "AWS Elastic Beanstalk의 웹 애플리케이션은 인스턴스가 하나라도 빠지면 과부하가 생기므로 배포 중에도 전체 용량을 유지해야 합니다. 팀은 완전한 변경 불가능 배포보다 저렴하게 이를 해내는 배포 정책을 원합니다.\n팀은 어떤 배포 정책을 써야 합니까?"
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
          "en": "Traffic splitting with 100% of traffic",
          "ko": "트래픽 100%의 트래픽 분할"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Rolling with additional batch** launches an extra batch of instances first, so capacity never drops below 100% while batches are updated. It launches only one extra batch instead of a full parallel fleet.",
        "ko": "**추가 배치를 사용한 롤링**은 먼저 인스턴스 배치 하나를 더 띄우므로, 배치를 갱신하는 동안 용량이 100% 밑으로 내려가지 않습니다. 전체 병렬 플릿이 아니라 배치 하나만 더 띄웁니다."
      },
      "why_wrong": {
        "A": {
          "en": "All at once updates every instance at the same time and causes downtime.",
          "ko": "한꺼번에는 모든 인스턴스를 동시에 갱신해 중단이 생깁니다."
        },
        "B": {
          "en": "Rolling takes a batch out of service at a time, which reduces capacity.",
          "ko": "롤링은 한 번에 배치 하나를 서비스에서 빼서 용량이 줄어듭니다."
        },
        "D": {
          "en": "Traffic splitting launches a full new set of instances, like immutable, and sending 100% at once removes its canary benefit.",
          "ko": "트래픽 분할은 변경 불가능 배포처럼 새 인스턴스 전체를 띄우고, 100%를 한 번에 보내면 카나리 이점도 사라집니다."
        }
      }
    },
    {
      "id": "real5-v2-49",
      "number": 49,
      "domain": "cost",
      "tags": [
        "S3 Intelligent-Tiering",
        "Archive Access Tiers",
        "Long-Term Data"
      ],
      "question": {
        "en": "A company already uses S3 Intelligent-Tiering for a 3 PB dataset. Analysis shows that a large part of the data is not accessed for more than 6 months, and the company can wait up to 12 hours when such data is needed again. Access patterns differ by object and are unpredictable.\nWhich solution will reduce storage costs the MOST?",
        "ko": "회사는 이미 3PB 데이터 세트에 S3 Intelligent-Tiering을 씁니다. 분석 결과 데이터의 상당 부분이 6개월 넘게 접근되지 않고, 그런 데이터가 다시 필요할 때는 최대 12시간을 기다릴 수 있습니다. 접근 패턴은 객체마다 다르고 예측하기 어렵습니다.\n스토리지 비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a lifecycle rule that moves every object to S3 Glacier Deep Archive after 180 days.",
          "ko": "180일 후 모든 객체를 S3 Glacier Deep Archive로 옮기는 수명 주기 규칙을 추가한다."
        },
        {
          "k": "B",
          "en": "Enable the optional Archive Access and Deep Archive Access tiers in Intelligent-Tiering.",
          "ko": "Intelligent-Tiering의 선택형 Archive Access와 Deep Archive Access 계층을 켠다."
        },
        {
          "k": "C",
          "en": "Move the whole dataset to S3 One Zone-IA.",
          "ko": "데이터 세트 전체를 S3 One Zone-IA로 옮긴다."
        },
        {
          "k": "D",
          "en": "Move the whole dataset to S3 Glacier Instant Retrieval.",
          "ko": "데이터 세트 전체를 S3 Glacier Instant Retrieval로 옮긴다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Intelligent-Tiering's opt-in **Archive Access** (after 90+ days) and **Deep Archive Access** (after 180+ days) tiers move only objects that are actually not accessed, so cold data gets archive pricing while active objects stay in fast tiers.",
        "ko": "Intelligent-Tiering의 선택형 **Archive Access**(90일 이상 후)와 **Deep Archive Access**(180일 이상 후) 계층은 실제로 접근되지 않는 객체만 옮기므로, 차가운 데이터는 아카이브 가격을 받고 활발한 객체는 빠른 계층에 남습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A fixed rule also archives objects that are still used, and restoring them adds delays and retrieval costs.",
          "ko": "고정 규칙은 여전히 쓰이는 객체까지 보관해 버리고, 복원하면 지연과 검색 비용이 생깁니다."
        },
        "C": {
          "en": "One Zone-IA lowers resilience and adds retrieval fees for unpredictable access, and it costs much more than archive tiers for cold data.",
          "ko": "One Zone-IA는 복원력이 낮고 예측 불가한 접근에 검색 요금이 붙으며, 차가운 데이터에는 아카이브 계층보다 훨씬 비쌉니다."
        },
        "D": {
          "en": "Glacier Instant Retrieval charges retrieval fees on every access and costs more than the archive tiers for data that is rarely read.",
          "ko": "Glacier Instant Retrieval은 접근마다 검색 요금을 받고, 거의 읽지 않는 데이터에는 아카이브 계층보다 비쌉니다."
        }
      }
    },
    {
      "id": "real5-v2-50",
      "number": 50,
      "domain": "secure",
      "tags": [
        "EBS Snapshots",
        "Block Public Access",
        "Data Protection"
      ],
      "question": {
        "en": "An auditor found that an engineer once accidentally made an EBS snapshot containing customer data public. The company wants to ensure that no one in the account can share EBS snapshots publicly in a Region from now on, including snapshots created in the future.\nWhich solution will meet these requirements with the LEAST effort?",
        "ko": "감사인은 엔지니어가 예전에 실수로 고객 데이터가 든 EBS 스냅샷을 공개한 적이 있음을 발견했습니다. 회사는 앞으로 생성될 스냅샷을 포함해, 이제부터 계정의 누구도 한 리전에서 EBS 스냅샷을 공개적으로 공유할 수 없게 하려 합니다.\n가장 적은 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable block public access for EBS snapshots in the Region, in block all sharing mode.",
          "ko": "리전에서 모든 공유 차단 모드로 EBS 스냅샷 퍼블릭 액세스 차단을 켠다."
        },
        {
          "k": "B",
          "en": "Encrypt every snapshot with a customer managed KMS key.",
          "ko": "모든 스냅샷을 고객 관리형 KMS 키로 암호화한다."
        },
        {
          "k": "C",
          "en": "Create an AWS Config rule that detects public snapshots and makes them private.",
          "ko": "퍼블릭 스냅샷을 탐지해 비공개로 바꾸는 AWS Config 규칙을 만든다."
        },
        {
          "k": "D",
          "en": "Remove ec2:ModifySnapshotAttribute from all IAM policies.",
          "ko": "모든 IAM 정책에서 ec2:ModifySnapshotAttribute를 제거한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Block public access for EBS snapshots** is a Regional account setting. In **block all sharing** mode, it blocks all public sharing of snapshots, including existing and future ones.",
        "ko": "**EBS 스냅샷 퍼블릭 액세스 차단**은 리전 단위 계정 설정입니다. **모든 공유 차단** 모드에서는 기존과 향후 스냅샷을 포함해 모든 스냅샷의 공개 공유를 막습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Encrypted snapshots cannot be shared publicly, but this requires changing every snapshot and relying on people to keep doing it.",
          "ko": "암호화된 스냅샷은 공개 공유할 수 없지만, 모든 스냅샷을 바꾸고 사람들이 계속 그렇게 하도록 의존해야 합니다."
        },
        "C": {
          "en": "This reacts after a snapshot is already public.",
          "ko": "스냅샷이 이미 공개된 뒤에 대응합니다."
        },
        "D": {
          "en": "That permission is also needed for legitimate private sharing with specific accounts.",
          "ko": "그 권한은 특정 계정과의 정상적인 비공개 공유에도 필요합니다."
        }
      }
    },
    {
      "id": "real5-v2-51",
      "number": 51,
      "domain": "performance",
      "tags": [
        "Amazon Route 53",
        "Geoproximity Routing",
        "Traffic Bias"
      ],
      "question": {
        "en": "A company runs an application in us-east-1 and us-west-2. It wants to send users to the geographically closest Region, but it also wants to shift more users toward us-west-2, which has more capacity, by enlarging that Region's area of influence.\nWhich routing policy will meet these requirements?",
        "ko": "회사는 us-east-1과 us-west-2에서 애플리케이션을 운영합니다. 사용자를 지리적으로 가장 가까운 리전으로 보내되, 용량이 더 큰 us-west-2의 영향 범위를 넓혀 더 많은 사용자를 그쪽으로 옮기려 합니다.\n어떤 라우팅 정책이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Latency-based routing with health checks for both Regions",
          "ko": "두 리전에 상태 확인이 있는 지연 시간 기반 라우팅"
        },
        {
          "k": "B",
          "en": "Weighted routing with a higher weight for us-west-2",
          "ko": "us-west-2에 더 높은 가중치를 준 가중치 기반 라우팅"
        },
        {
          "k": "C",
          "en": "Geolocation routing with us-west-2 as the default record",
          "ko": "us-west-2를 기본 레코드로 하는 지리적 위치 라우팅"
        },
        {
          "k": "D",
          "en": "Geoproximity routing with a positive bias for us-west-2",
          "ko": "us-west-2에 양의 편향을 준 지리 근접 라우팅"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Geoproximity routing** sends users to the nearest resource by location, and a **bias** expands or shrinks a Region's area of influence, so a positive bias on us-west-2 moves more users there.",
        "ko": "**지리 근접 라우팅**은 위치에 따라 가장 가까운 리소스로 사용자를 보내고, **편향(bias)**으로 리전의 영향 범위를 넓히거나 좁힐 수 있어 us-west-2에 양의 편향을 주면 더 많은 사용자가 그쪽으로 갑니다."
      },
      "why_wrong": {
        "A": {
          "en": "Latency routing picks the lowest-latency Region and offers no way to shift users toward one Region.",
          "ko": "지연 시간 라우팅은 지연이 가장 낮은 리전을 고를 뿐, 사용자를 한 리전으로 더 보내는 방법이 없습니다."
        },
        "B": {
          "en": "Weighted routing splits by percentage and ignores where users are.",
          "ko": "가중치 기반 라우팅은 비율로 나눌 뿐 사용자 위치를 무시합니다."
        },
        "C": {
          "en": "Geolocation routes by country or continent mappings, not by distance with an adjustable bias.",
          "ko": "지리적 위치는 국가나 대륙 매핑으로 라우팅할 뿐, 조정 가능한 편향이 있는 거리 기준이 아닙니다."
        }
      }
    },
    {
      "id": "real5-v2-52",
      "number": 52,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Amazon ECS",
        "Capacity Providers",
        "Fargate Spot"
      ],
      "question": {
        "en": "A stateless Amazon ECS service on Fargate must always keep at least 4 tasks running across multiple AZs, even if Spot capacity is reclaimed. Additional tasks beyond those 4 should run at the lowest cost.\nWhich combination of settings will meet these requirements? (Choose two.)",
        "ko": "Fargate의 상태 비저장 Amazon ECS 서비스는 스팟 용량이 회수되어도 여러 AZ에 걸쳐 최소 4개 작업을 항상 유지해야 합니다. 그 4개를 넘는 추가 작업은 가장 낮은 비용으로 실행해야 합니다.\n이 요구 사항을 충족하는 설정 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "A capacity provider strategy with the FARGATE provider set to a base of 4",
          "ko": "FARGATE 공급자의 base를 4로 설정한 용량 공급자 전략"
        },
        {
          "k": "B",
          "en": "A capacity provider strategy with the FARGATE_SPOT provider set to a base of 4",
          "ko": "FARGATE_SPOT 공급자의 base를 4로 설정한 용량 공급자 전략"
        },
        {
          "k": "C",
          "en": "A service with all tasks placed in a single subnet for lower data transfer",
          "ko": "데이터 전송을 줄이도록 모든 작업을 한 서브넷에 둔 서비스"
        },
        {
          "k": "D",
          "en": "A task placement constraint that requires distinct instances",
          "ko": "서로 다른 인스턴스를 요구하는 작업 배치 제약"
        },
        {
          "k": "E",
          "en": "A higher weight on the FARGATE_SPOT provider for the tasks above the base",
          "ko": "base를 넘는 작업에 대해 FARGATE_SPOT 공급자에 더 높은 가중치"
        }
      ],
      "answer": [
        "A",
        "E"
      ],
      "explanation": {
        "en": "In a **capacity provider strategy**, the **base** sets the minimum tasks on a provider, so a base of 4 on **FARGATE** keeps 4 On-Demand tasks. A higher **weight** on **FARGATE_SPOT** places additional tasks on cheaper Spot capacity.",
        "ko": "**용량 공급자 전략**에서 **base**는 공급자의 최소 작업 수를 정하므로, **FARGATE**의 base 4는 온디맨드 작업 4개를 유지합니다. **FARGATE_SPOT**에 더 높은 **가중치**를 주면 추가 작업이 더 저렴한 스팟 용량에 배치됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "The base tasks would run on Spot and could be reclaimed, so the minimum of 4 is not guaranteed.",
          "ko": "base 작업이 스팟에서 실행되어 회수될 수 있으므로 최소 4개가 보장되지 않습니다."
        },
        "C": {
          "en": "A single subnet puts every task in one AZ, which breaks the multi-AZ requirement.",
          "ko": "서브넷 하나면 모든 작업이 한 AZ에 있어 다중 AZ 요구 사항을 깹니다."
        },
        "D": {
          "en": "Placement constraints apply to the EC2 launch type, not to Fargate.",
          "ko": "배치 제약은 EC2 시작 유형에 적용될 뿐 Fargate에는 적용되지 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-53",
      "number": 53,
      "domain": "cost",
      "tags": [
        "Choose two",
        "Amazon OpenSearch Service",
        "UltraWarm",
        "Index State Management"
      ],
      "question": {
        "en": "A company stores 90 days of application logs on the hot data nodes of an Amazon OpenSearch Service domain. Only the last 7 days are searched frequently, and older logs are searched occasionally. The hot storage cost is high.\nWhich combination of actions will reduce costs while keeping all 90 days searchable? (Choose two.)",
        "ko": "회사는 Amazon OpenSearch Service 도메인의 핫 데이터 노드에 90일 치 애플리케이션 로그를 저장합니다. 최근 7일만 자주 검색하고, 그보다 오래된 로그는 가끔 검색합니다. 핫 스토리지 비용이 높습니다.\n90일 치를 모두 검색 가능하게 유지하면서 비용을 줄이는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Delete indexes that are older than 7 days.",
          "ko": "7일이 지난 인덱스를 삭제한다."
        },
        {
          "k": "B",
          "en": "Enable UltraWarm nodes on the domain.",
          "ko": "도메인에 UltraWarm 노드를 켠다."
        },
        {
          "k": "C",
          "en": "Add more dedicated master nodes to the domain.",
          "ko": "도메인에 전용 마스터 노드를 더 추가한다."
        },
        {
          "k": "D",
          "en": "Create an Index State Management policy that moves indexes to UltraWarm after 7 days.",
          "ko": "7일 후 인덱스를 UltraWarm으로 옮기는 Index State Management 정책을 만든다."
        },
        {
          "k": "E",
          "en": "Increase the number of replica shards for older indexes.",
          "ko": "오래된 인덱스의 복제본 샤드 수를 늘린다."
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": {
        "en": "**UltraWarm** stores read-only indexes on S3-backed nodes at a much lower cost per GB than hot storage, and they stay searchable. An **Index State Management** policy moves indexes there automatically after 7 days.",
        "ko": "**UltraWarm**은 읽기 전용 인덱스를 S3 기반 노드에 핫 스토리지보다 GB당 훨씬 저렴하게 저장하며 계속 검색할 수 있습니다. **Index State Management** 정책은 7일 후 인덱스를 자동으로 그곳으로 옮깁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Deleting older logs breaks the requirement to keep 90 days searchable.",
          "ko": "오래된 로그를 지우면 90일 치를 검색 가능하게 유지하라는 요구 사항을 깹니다."
        },
        "C": {
          "en": "Master nodes manage cluster state; they add cost and do not reduce storage cost.",
          "ko": "마스터 노드는 클러스터 상태를 관리할 뿐 비용을 늘리고 스토리지 비용은 줄이지 않습니다."
        },
        "E": {
          "en": "More replicas increase storage use and cost.",
          "ko": "복제본을 늘리면 스토리지 사용량과 비용이 늘어납니다."
        }
      }
    },
    {
      "id": "real5-v2-54",
      "number": 54,
      "domain": "performance",
      "tags": [
        "AWS AppSync",
        "GraphQL",
        "Real-Time Subscriptions"
      ],
      "question": {
        "en": "A mobile app screen needs data from Amazon DynamoDB, an Aurora database, and a REST microservice. Today, each screen makes several round trips, and users want live updates when data changes. The company wants a managed API layer that fetches only the fields each screen needs.\nWhich solution will meet these requirements?",
        "ko": "모바일 앱 화면은 Amazon DynamoDB, Aurora 데이터베이스, REST 마이크로서비스의 데이터가 필요합니다. 지금은 화면마다 왕복을 여러 번 하며, 사용자는 데이터가 바뀌면 실시간으로 업데이트되기를 원합니다. 회사는 화면마다 필요한 필드만 가져오는 관리형 API 계층을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Build a REST API in API Gateway with one endpoint for each data source.",
          "ko": "데이터 원본마다 엔드포인트가 하나씩 있는 API Gateway REST API를 만든다."
        },
        {
          "k": "B",
          "en": "Expose each data source through its own Lambda function URL.",
          "ko": "데이터 원본마다 자체 Lambda 함수 URL로 노출한다."
        },
        {
          "k": "C",
          "en": "Build an AWS AppSync GraphQL API with resolvers for each data source and subscriptions.",
          "ko": "데이터 원본마다 리졸버가 있고 구독을 쓰는 AWS AppSync GraphQL API를 만든다."
        },
        {
          "k": "D",
          "en": "Put an Application Load Balancer in front of the services with path-based routing.",
          "ko": "경로 기반 라우팅을 쓰는 Application Load Balancer를 서비스 앞에 둔다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS AppSync** provides a managed **GraphQL** API that can resolve fields from DynamoDB, Aurora, HTTP endpoints, and Lambda in a single query, and **subscriptions** push real-time updates to clients.",
        "ko": "**AWS AppSync**는 DynamoDB, Aurora, HTTP 엔드포인트, Lambda의 필드를 쿼리 하나로 가져오는 관리형 **GraphQL** API를 제공하고, **구독**으로 클라이언트에 실시간 업데이트를 푸시합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Separate REST endpoints still need several round trips, and REST APIs do not push live updates.",
          "ko": "별도 REST 엔드포인트는 여전히 왕복이 여러 번 필요하고, REST API는 실시간 업데이트를 푸시하지 않습니다."
        },
        "B": {
          "en": "Function URLs add more endpoints and round trips and provide no live updates.",
          "ko": "함수 URL은 엔드포인트와 왕복만 늘리고 실시간 업데이트가 없습니다."
        },
        "D": {
          "en": "A load balancer routes requests but does not combine data or push updates.",
          "ko": "로드 밸런서는 요청을 라우팅할 뿐 데이터를 합치거나 업데이트를 푸시하지 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-55",
      "number": 55,
      "domain": "secure",
      "tags": [
        "AWS Secrets Manager",
        "Custom Rotation",
        "Third-Party Credentials"
      ],
      "question": {
        "en": "An application uses an API key for an external payment service. The provider offers an API to create new keys, and company policy requires the key to be rotated automatically every 30 days without application downtime.\nWhich solution will meet these requirements?",
        "ko": "애플리케이션은 외부 결제 서비스의 API 키를 씁니다. 제공 업체는 새 키를 만드는 API를 제공하며, 회사 정책상 애플리케이션 중단 없이 30일마다 키를 자동 교체해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store the key in Secrets Manager with a custom Lambda rotation function that calls the provider's API.",
          "ko": "제공 업체 API를 호출하는 사용자 지정 Lambda 교체 함수와 함께 Secrets Manager에 키를 저장한다."
        },
        {
          "k": "B",
          "en": "Store the key in Secrets Manager, and turn on managed rotation without a rotation function.",
          "ko": "Secrets Manager에 키를 저장하고, 교체 함수 없이 관리형 교체를 켠다."
        },
        {
          "k": "C",
          "en": "Store the key as a SecureString parameter, and set a parameter policy that expires it after 30 days.",
          "ko": "키를 SecureString 파라미터로 저장하고, 30일 후 만료하는 파라미터 정책을 설정한다."
        },
        {
          "k": "D",
          "en": "Store the key in an AWS KMS key, and enable automatic key rotation.",
          "ko": "키를 AWS KMS 키에 저장하고, 자동 키 교체를 켠다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "For third-party credentials, Secrets Manager uses a **custom rotation Lambda function** that creates a new key with the provider, tests it, and marks it current. The application reads the secret and always gets a valid key.",
        "ko": "서드파티 자격 증명에는 Secrets Manager가 **사용자 지정 교체 Lambda 함수**를 써서 제공 업체에서 새 키를 만들고 테스트한 뒤 현재 버전으로 표시합니다. 애플리케이션은 보안 암호를 읽어 항상 유효한 키를 받습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Managed rotation works only for supported AWS services, not for keys of an external provider.",
          "ko": "관리형 교체는 지원되는 AWS 서비스에만 동작하고 외부 제공 업체의 키에는 동작하지 않습니다."
        },
        "C": {
          "en": "An expiration policy only sends notifications; it does not create a new key.",
          "ko": "만료 정책은 알림만 보낼 뿐 새 키를 만들지 않습니다."
        },
        "D": {
          "en": "KMS key rotation changes KMS key material; it cannot store or rotate a third-party API key.",
          "ko": "KMS 키 교체는 KMS 키 자료를 바꿀 뿐 서드파티 API 키를 저장하거나 교체할 수 없습니다."
        }
      }
    },
    {
      "id": "real5-v2-56",
      "number": 56,
      "domain": "resilient",
      "tags": [
        "AWS Storage Gateway",
        "Volume Gateway Stored Volumes",
        "On-Premises DR"
      ],
      "question": {
        "en": "An on-premises application needs low-latency local access to its entire 20 TB dataset. The company wants the data backed up to AWS asynchronously so that it can be recovered in AWS as EBS volumes if the data center is lost.\nWhich solution will meet these requirements?",
        "ko": "온프레미스 애플리케이션은 20TB 데이터 세트 전체에 로컬에서 낮은 지연으로 접근해야 합니다. 회사는 데이터 센터를 잃어도 AWS에서 EBS 볼륨으로 복구할 수 있도록, 데이터를 AWS로 비동기 백업하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Volume Gateway in cached volume mode",
          "ko": "캐시 볼륨 모드의 Volume Gateway"
        },
        {
          "k": "B",
          "en": "Amazon S3 File Gateway with a 20 TB local cache",
          "ko": "로컬 캐시 20TB의 Amazon S3 파일 게이트웨이"
        },
        {
          "k": "C",
          "en": "Tape Gateway with daily backup jobs",
          "ko": "일일 백업 작업을 쓰는 테이프 게이트웨이"
        },
        {
          "k": "D",
          "en": "Volume Gateway in stored volume mode",
          "ko": "저장 볼륨 모드의 Volume Gateway"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Stored volumes** keep the full dataset on premises for low-latency access and asynchronously back it up to AWS as **EBS snapshots**, which can be restored as EBS volumes during a disaster.",
        "ko": "**저장 볼륨**은 전체 데이터 세트를 온프레미스에 두어 지연이 낮고, 이를 AWS에 **EBS 스냅샷**으로 비동기 백업하며, 재해 시 EBS 볼륨으로 복원할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Cached volumes keep only frequently accessed data locally; the full dataset is in AWS.",
          "ko": "캐시 볼륨은 자주 쓰는 데이터만 로컬에 두고 전체 데이터 세트는 AWS에 있습니다."
        },
        "B": {
          "en": "File Gateway presents file shares backed by S3 objects, not block volumes that restore as EBS.",
          "ko": "파일 게이트웨이는 S3 객체 기반 파일 공유를 제공할 뿐, EBS로 복원되는 블록 볼륨이 아닙니다."
        },
        "C": {
          "en": "Tape Gateway is for backup software that writes to tapes, not for low-latency primary storage.",
          "ko": "테이프 게이트웨이는 테이프에 쓰는 백업 소프트웨어용이지 지연이 낮은 주 스토리지용이 아닙니다."
        }
      }
    },
    {
      "id": "real5-v2-57",
      "number": 57,
      "domain": "secure",
      "tags": [
        "AWS Organizations",
        "Delegated Administrator",
        "Management Account"
      ],
      "question": {
        "en": "A company uses Amazon GuardDuty, AWS Security Hub, and Amazon Macie across its organization. Today, security engineers sign in to the management account to manage these services. The company wants to stop using the management account for daily security work.\nWhich solution will meet these requirements?",
        "ko": "회사는 조직 전체에 Amazon GuardDuty, AWS Security Hub, Amazon Macie를 씁니다. 지금은 보안 엔지니어가 관리 계정에 로그인해 이 서비스들을 관리합니다. 회사는 일상 보안 업무에 관리 계정을 더 이상 쓰지 않으려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create IAM users for the engineers in the management account with only security permissions.",
          "ko": "관리 계정에 보안 권한만 있는 엔지니어용 IAM 사용자를 만든다."
        },
        {
          "k": "B",
          "en": "Register a dedicated security account as the delegated administrator for each service.",
          "ko": "전용 보안 계정을 각 서비스의 위임된 관리자로 등록한다."
        },
        {
          "k": "C",
          "en": "Enable the services separately in each member account and review each account's console.",
          "ko": "멤버 계정마다 서비스를 따로 켜고 각 계정 콘솔을 검토한다."
        },
        {
          "k": "D",
          "en": "Move the security engineers' permissions into an SCP attached to the root.",
          "ko": "보안 엔지니어 권한을 루트에 연결한 SCP로 옮긴다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Registering a security account as the **delegated administrator** lets it manage GuardDuty, Security Hub, and Macie for the whole organization, so the **management account** is reserved for organization management only.",
        "ko": "보안 계정을 **위임된 관리자**로 등록하면 그 계정이 조직 전체의 GuardDuty, Security Hub, Macie를 관리하므로, **관리 계정**은 조직 관리 용도로만 남겨 둘 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Engineers would still work in the management account, which the company wants to avoid.",
          "ko": "엔지니어가 여전히 관리 계정에서 작업하게 되어 회사가 피하려는 방식입니다."
        },
        "C": {
          "en": "Per-account management loses the organization-wide view and adds work in every account.",
          "ko": "계정별 관리는 조직 전체 보기를 잃고 모든 계정에서 작업이 늘어납니다."
        },
        "D": {
          "en": "SCPs only limit permissions; they do not grant any.",
          "ko": "SCP는 권한을 제한할 뿐 아무 권한도 부여하지 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-58",
      "number": 58,
      "domain": "performance",
      "tags": [
        "Amazon ElastiCache for Redis",
        "Cluster Mode",
        "Sharding"
      ],
      "question": {
        "en": "An ElastiCache for Redis replication group with cluster mode disabled is reaching the memory and write throughput limits of its largest primary node. Adding read replicas has not helped.\nWhich solution will scale memory and write capacity?",
        "ko": "클러스터 모드가 꺼진 ElastiCache for Redis 복제 그룹이 가장 큰 기본 노드의 메모리와 쓰기 처리량 한도에 닿았습니다. 읽기 전용 복제본을 추가해도 도움이 되지 않았습니다.\n메모리와 쓰기 용량을 확장하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add more read replicas to the replication group in other AZs.",
          "ko": "다른 AZ에 복제 그룹의 읽기 전용 복제본을 더 추가한다."
        },
        {
          "k": "B",
          "en": "Enable Multi-AZ with automatic failover for the replication group.",
          "ko": "복제 그룹에 자동 장애 조치가 있는 다중 AZ를 켠다."
        },
        {
          "k": "C",
          "en": "Move to a cluster mode enabled configuration with multiple shards.",
          "ko": "샤드가 여러 개인 클러스터 모드 활성화 구성으로 옮긴다."
        },
        {
          "k": "D",
          "en": "Increase the TTL of the cached keys so that fewer writes are needed.",
          "ko": "쓰기가 줄도록 캐시된 키의 TTL을 늘린다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "With **cluster mode enabled**, data is partitioned across multiple **shards**, each with its own primary, so memory and write throughput scale horizontally beyond one node.",
        "ko": "**클러스터 모드를 켜면** 데이터가 각자 기본 노드를 가진 여러 **샤드**로 나뉘므로, 메모리와 쓰기 처리량이 노드 하나를 넘어 수평 확장됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Replicas add read capacity only; every write still goes to one primary with one node's memory.",
          "ko": "복제본은 읽기 용량만 늘리고, 모든 쓰기는 여전히 노드 하나의 메모리를 가진 기본 노드로 갑니다."
        },
        "B": {
          "en": "Multi-AZ improves availability, not capacity.",
          "ko": "다중 AZ는 가용성을 높일 뿐 용량은 늘리지 않습니다."
        },
        "D": {
          "en": "A longer TTL keeps more data in memory, which makes the memory limit worse.",
          "ko": "TTL을 늘리면 메모리에 더 많은 데이터가 남아 메모리 한도 문제가 더 나빠집니다."
        }
      }
    },
    {
      "id": "real5-v2-59",
      "number": 59,
      "domain": "cost",
      "tags": [
        "Amazon Athena",
        "Workgroups",
        "Query Cost Control"
      ],
      "question": {
        "en": "Analysts sometimes accidentally run Amazon Athena queries that scan tens of terabytes, causing large bills. The company wants to cap the amount of data each query from the analytics team can scan and to alert on the team's total daily usage.\nWhich solution will meet these requirements?",
        "ko": "분석가들이 가끔 실수로 수십 TB를 스캔하는 Amazon Athena 쿼리를 실행해 큰 요금이 나옵니다. 회사는 분석팀의 쿼리마다 스캔할 수 있는 데이터 양에 상한을 두고, 팀의 일일 총사용량에 대해 알림을 받으려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an AWS Budgets cost budget for Athena with an email alert to the team.",
          "ko": "팀에 이메일 알림이 가는 Athena용 AWS Budgets 비용 예산을 만든다."
        },
        {
          "k": "B",
          "en": "Convert all tables to Parquet so that queries scan less data.",
          "ko": "쿼리가 스캔하는 데이터가 줄도록 모든 테이블을 Parquet로 바꾼다."
        },
        {
          "k": "C",
          "en": "Limit the analysts' IAM policies to the athena:StartQueryExecution action only.",
          "ko": "분석가 IAM 정책들을 athena:StartQueryExecution 작업으로만 제한한다."
        },
        {
          "k": "D",
          "en": "Put the team in an Athena workgroup with per-query and workgroup-wide data usage limits.",
          "ko": "쿼리별·워크그룹 전체 데이터 사용 한도가 있는 Athena 워크그룹에 팀을 둔다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Athena workgroups** support a **per-query data usage control** that cancels queries scanning more than a limit, and **workgroup-wide data usage alerts** that notify when the team's total scanned data exceeds a threshold.",
        "ko": "**Athena 워크그룹**은 한도를 넘게 스캔하는 쿼리를 취소하는 **쿼리별 데이터 사용 제어**와, 팀의 총 스캔 데이터가 임계값을 넘으면 알리는 **워크그룹 전체 데이터 사용 알림**을 지원합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A budget alerts after money is spent and cannot stop an individual large query.",
          "ko": "예산은 돈을 쓴 뒤에 알릴 뿐 큰 쿼리 하나를 멈추지 못합니다."
        },
        "B": {
          "en": "Parquet reduces scanned data in general, but a careless query can still scan a huge amount, and there is no cap.",
          "ko": "Parquet는 대체로 스캔량을 줄이지만 부주의한 쿼리는 여전히 막대한 양을 스캔할 수 있고 상한이 없습니다."
        },
        "C": {
          "en": "IAM controls which actions are allowed, not how much data a query scans.",
          "ko": "IAM은 어떤 작업을 허용할지 정할 뿐 쿼리가 스캔하는 데이터 양은 정하지 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-60",
      "number": 60,
      "domain": "secure",
      "tags": [
        "Amazon DynamoDB",
        "Gateway VPC Endpoint",
        "aws:SourceVpce"
      ],
      "question": {
        "en": "A DynamoDB table holds sensitive data. The company wants the table to be accessible only from an application running in a specific VPC, even for users who have valid IAM credentials elsewhere. Traffic must not traverse the internet.\nWhich solution will meet these requirements?",
        "ko": "DynamoDB 테이블에 민감한 데이터가 있습니다. 회사는 다른 곳에 유효한 IAM 자격 증명이 있는 사용자라도, 특정 VPC에서 실행되는 애플리케이션에서만 테이블에 접근할 수 있기를 원합니다. 트래픽은 인터넷을 거치면 안 됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a gateway VPC endpoint, and deny table access unless aws:SourceVpce matches it.",
          "ko": "게이트웨이 VPC 엔드포인트를 쓰고, aws:SourceVpce가 그것과 다르면 테이블 접근을 거부한다."
        },
        {
          "k": "B",
          "en": "Create a NAT gateway in the VPC, and allow only the NAT gateway's public IP address in an IAM policy.",
          "ko": "VPC에 NAT 게이트웨이를 만들고, IAM 정책에서 NAT 게이트웨이의 퍼블릭 IP만 허용한다."
        },
        {
          "k": "C",
          "en": "Encrypt the table with a customer managed KMS key that only the application role can use.",
          "ko": "애플리케이션 역할만 쓸 수 있는 고객 관리형 KMS 키로 테이블을 암호화한다."
        },
        {
          "k": "D",
          "en": "Place a security group on the DynamoDB table that allows traffic only from the VPC CIDR.",
          "ko": "VPC CIDR의 트래픽만 허용하는 보안 그룹을 DynamoDB 테이블에 둔다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **gateway VPC endpoint** keeps traffic on the AWS network. A table **resource-based policy** that denies requests unless **aws:SourceVpce** equals that endpoint blocks access from anywhere else, even with valid credentials.",
        "ko": "**게이트웨이 VPC 엔드포인트**는 트래픽을 AWS 네트워크 안에 둡니다. **aws:SourceVpce**가 그 엔드포인트가 아니면 요청을 거부하는 테이블 **리소스 기반 정책**은 유효한 자격 증명이 있어도 다른 곳에서의 접근을 막습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Traffic through a NAT gateway goes over the public DynamoDB endpoint, and IP conditions do not apply to requests that come through VPC endpoints.",
          "ko": "NAT 게이트웨이를 거친 트래픽은 퍼블릭 DynamoDB 엔드포인트로 가며, IP 조건은 VPC 엔드포인트를 거친 요청에는 적용되지 않습니다."
        },
        "C": {
          "en": "Encryption limits who can decrypt, but the application role could still be used from outside the VPC.",
          "ko": "암호화는 복호화할 수 있는 주체를 제한할 뿐, 애플리케이션 역할은 여전히 VPC 밖에서 쓰일 수 있습니다."
        },
        "D": {
          "en": "DynamoDB tables do not have security groups.",
          "ko": "DynamoDB 테이블에는 보안 그룹이 없습니다."
        }
      }
    },
    {
      "id": "real5-v2-61",
      "number": 61,
      "domain": "resilient",
      "tags": [
        "Amazon FSx for NetApp ONTAP",
        "SnapMirror",
        "Cross-Region DR"
      ],
      "question": {
        "en": "A company uses Amazon FSx for NetApp ONTAP in eu-west-1 for shared NFS and SMB data. For disaster recovery, it needs an up-to-date copy in eu-central-1 that can be made writable quickly, while keeping the same ONTAP features.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "회사는 eu-west-1에서 공유 NFS·SMB 데이터용으로 Amazon FSx for NetApp ONTAP을 씁니다. 재해 복구를 위해 같은 ONTAP 기능을 유지하면서, 빠르게 쓰기 가능하게 만들 수 있는 최신 사본이 eu-central-1에 필요합니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Copy daily AWS Backup backups of the file system to a vault in eu-central-1.",
          "ko": "파일 시스템의 일일 AWS Backup 백업을 eu-central-1의 볼트로 복사한다."
        },
        {
          "k": "B",
          "en": "Create a second FSx for ONTAP file system in eu-central-1, and use SnapMirror.",
          "ko": "eu-central-1에 두 번째 FSx for ONTAP 파일 시스템을 만들고, SnapMirror를 쓴다."
        },
        {
          "k": "C",
          "en": "Run AWS DataSync every hour from the file system to Amazon EFS in eu-central-1.",
          "ko": "매시간 파일 시스템에서 eu-central-1의 Amazon EFS로 AWS DataSync를 실행한다."
        },
        {
          "k": "D",
          "en": "Deploy the file system as Multi-AZ so that it survives a Regional outage.",
          "ko": "리전 장애를 견디도록 파일 시스템을 다중 AZ로 배포한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**NetApp SnapMirror** replicates ONTAP volumes efficiently between file systems, including across Regions. The destination can be broken off and made writable quickly during a disaster, with ONTAP features intact.",
        "ko": "**NetApp SnapMirror**는 리전 간을 포함해 파일 시스템 사이에서 ONTAP 볼륨을 효율적으로 복제합니다. 재해 시 대상 복제 관계를 끊어 빠르게 쓰기 가능하게 만들 수 있고 ONTAP 기능도 그대로입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Daily backups give an RPO of up to a day, and a full restore takes much longer than breaking a mirror.",
          "ko": "일일 백업은 RPO가 최대 하루이고, 전체 복원은 미러를 끊는 것보다 훨씬 오래 걸립니다."
        },
        "C": {
          "en": "EFS does not support SMB or ONTAP features, and hourly copies are custom work.",
          "ko": "EFS는 SMB나 ONTAP 기능을 지원하지 않고, 매시간 복사는 직접 해야 하는 작업입니다."
        },
        "D": {
          "en": "Multi-AZ protects against an AZ failure, not a Regional outage.",
          "ko": "다중 AZ는 AZ 장애를 막을 뿐 리전 장애는 막지 못합니다."
        }
      }
    },
    {
      "id": "real5-v2-62",
      "number": 62,
      "domain": "resilient",
      "tags": [
        "AWS VPN CloudHub",
        "Branch Offices",
        "Hub and Spoke"
      ],
      "question": {
        "en": "A retailer has 12 branch offices, each with its own internet connection. The branches must communicate with a VPC and with each other over encrypted connections without buying dedicated circuits, using a simple, low-cost design.\nWhich solution will meet these requirements?",
        "ko": "소매업체에는 각자 인터넷 연결이 있는 지점 12곳이 있습니다. 지점은 전용 회선을 사지 않고 암호화 연결로 VPC와도, 지점끼리도 통신해야 하며, 간단하고 저렴한 설계를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Order an AWS Direct Connect connection for each branch office.",
          "ko": "지점마다 AWS Direct Connect 연결을 주문한다."
        },
        {
          "k": "B",
          "en": "Connect the branch offices to each other and to the VPC with VPC peering.",
          "ko": "VPC 피어링으로 지점끼리, 그리고 VPC와 연결한다."
        },
        {
          "k": "C",
          "en": "Use AWS VPN CloudHub with a Site-to-Site VPN from each branch office.",
          "ko": "지점마다 Site-to-Site VPN을 연결하는 AWS VPN CloudHub를 쓴다."
        },
        {
          "k": "D",
          "en": "Give every employee AWS Client VPN access to the VPC.",
          "ko": "모든 직원에게 VPC에 대한 AWS Client VPN 접근을 준다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS VPN CloudHub** uses a virtual private gateway as a hub: each branch connects with a **Site-to-Site VPN** and advertises its routes over BGP, so branches can reach the VPC and each other over encrypted tunnels.",
        "ko": "**AWS VPN CloudHub**는 가상 프라이빗 게이트웨이를 허브로 씁니다. 지점마다 **Site-to-Site VPN**으로 연결해 BGP로 경로를 광고하므로, 지점이 암호화 터널로 VPC와 서로에게 접근할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Direct Connect requires dedicated circuits, which the retailer does not want to buy.",
          "ko": "Direct Connect는 소매업체가 사고 싶지 않은 전용 회선이 필요합니다."
        },
        "B": {
          "en": "VPC peering connects VPCs, not on-premises branch offices.",
          "ko": "VPC 피어링은 VPC끼리 연결할 뿐 온프레미스 지점을 연결하지 않습니다."
        },
        "D": {
          "en": "Client VPN connects individual users, not branch networks to each other.",
          "ko": "Client VPN은 개별 사용자를 연결할 뿐 지점 네트워크끼리 연결하지 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-63",
      "number": 63,
      "domain": "cost",
      "tags": [
        "Amazon EBS",
        "Throughput Optimized HDD",
        "Sequential Workload"
      ],
      "question": {
        "en": "A log-processing cluster reads and writes large files sequentially on 200 TB of EBS gp3 volumes. It needs high throughput but very few IOPS, and the volumes are not boot volumes.\nWhich change will reduce storage costs the MOST while meeting the throughput needs?",
        "ko": "로그 처리 클러스터가 200TB의 EBS gp3 볼륨에서 큰 파일을 순차적으로 읽고 씁니다. 처리량은 높아야 하지만 IOPS는 거의 필요 없고, 볼륨은 부팅 볼륨이 아닙니다.\n처리량 요구를 충족하면서 스토리지 비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change the volumes to Throughput Optimized HDD (st1).",
          "ko": "볼륨을 처리량 최적화 HDD(st1)로 바꾼다."
        },
        {
          "k": "B",
          "en": "Change the volumes to Cold HDD (sc1).",
          "ko": "볼륨을 콜드 HDD(sc1)로 바꾼다."
        },
        {
          "k": "C",
          "en": "Change the volumes to Provisioned IOPS SSD (io2).",
          "ko": "볼륨을 프로비저닝된 IOPS SSD(io2)로 바꾼다."
        },
        {
          "k": "D",
          "en": "Change the volumes to gp2 with the same size.",
          "ko": "같은 크기의 gp2로 볼륨을 바꾼다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**st1** is a low-cost HDD volume designed for **frequently accessed, throughput-intensive sequential** workloads such as log processing, and it costs much less per GB than SSD volumes.",
        "ko": "**st1**은 로그 처리처럼 **자주 접근하는 처리량 집약적 순차** 워크로드용으로 설계된 저렴한 HDD 볼륨이며, SSD 볼륨보다 GB당 훨씬 저렴합니다."
      },
      "why_wrong": {
        "B": {
          "en": "sc1 is cheaper but is for infrequently accessed data with much lower throughput, which does not meet the high-throughput need.",
          "ko": "sc1이 더 싸지만 드물게 접근하는 데이터용이라 처리량이 훨씬 낮아 높은 처리량 요구를 충족하지 못합니다."
        },
        "C": {
          "en": "io2 is the most expensive volume type and pays for IOPS that the workload does not need.",
          "ko": "io2는 가장 비싼 볼륨 유형이고, 워크로드에 필요 없는 IOPS에 비용을 냅니다."
        },
        "D": {
          "en": "gp2 usually costs more per GB than gp3 and is still SSD pricing.",
          "ko": "gp2는 보통 gp3보다 GB당 비싸고 여전히 SSD 가격입니다."
        }
      }
    },
    {
      "id": "real5-v2-64",
      "number": 64,
      "domain": "secure",
      "tags": [
        "Amazon Route 53",
        "DNSSEC",
        "DNS Spoofing"
      ],
      "question": {
        "en": "A bank's security team is worried about DNS spoofing attacks that redirect customers to malicious sites. The bank's public domain is hosted in Amazon Route 53, and the team wants resolvers to be able to verify that DNS responses for the domain are authentic.\nWhich solution will meet these requirements?",
        "ko": "은행 보안팀은 고객을 악성 사이트로 돌리는 DNS 스푸핑 공격을 우려합니다. 은행의 공개 도메인은 Amazon Route 53에 호스팅되어 있고, 팀은 리졸버가 그 도메인의 DNS 응답이 진짜인지 검증할 수 있기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Route 53 Resolver DNS Firewall with managed domain lists for the bank's VPCs.",
          "ko": "은행 VPC에 관리형 도메인 목록으로 Route 53 Resolver DNS Firewall을 켠다."
        },
        {
          "k": "B",
          "en": "Serve the website only over HTTPS with an ACM certificate.",
          "ko": "ACM 인증서로 웹사이트를 HTTPS로만 제공한다."
        },
        {
          "k": "C",
          "en": "Enable Route 53 query logging for the hosted zone and review the logs.",
          "ko": "호스팅 영역에 Route 53 쿼리 로깅을 켜고 로그를 검토한다."
        },
        {
          "k": "D",
          "en": "Enable DNSSEC signing for the hosted zone, and add the DS record to the parent.",
          "ko": "호스팅 영역에 DNSSEC 서명을 켜고, 상위에 DS 레코드를 추가한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**DNSSEC signing** adds cryptographic signatures to the zone's records. With the **DS record** in the parent zone establishing the chain of trust, validating resolvers can detect spoofed responses.",
        "ko": "**DNSSEC 서명**은 영역 레코드에 암호화 서명을 붙입니다. 상위 영역의 **DS 레코드**가 신뢰 체인을 만들면, 검증하는 리졸버가 위조된 응답을 탐지할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "DNS Firewall filters outbound queries from the bank's VPCs; it does not protect customers' resolvers.",
          "ko": "DNS Firewall은 은행 VPC의 아웃바운드 쿼리를 거를 뿐 고객 리졸버를 보호하지 않습니다."
        },
        "B": {
          "en": "HTTPS helps after connecting, but it does not let resolvers verify DNS answers.",
          "ko": "HTTPS는 연결 후에 도움이 될 뿐 리졸버가 DNS 응답을 검증하게 하지는 않습니다."
        },
        "C": {
          "en": "Query logging records queries but does not authenticate responses.",
          "ko": "쿼리 로깅은 쿼리를 기록할 뿐 응답을 인증하지 않습니다."
        }
      }
    },
    {
      "id": "real5-v2-65",
      "number": 65,
      "domain": "performance",
      "tags": [
        "Amazon Rekognition",
        "Content Moderation",
        "Image Analysis"
      ],
      "question": {
        "en": "A social app receives 2 million user-uploaded images per day and must automatically flag inappropriate content before images are published. The company has no ML expertise and wants a solution that scales automatically.\nWhich solution will meet these requirements?",
        "ko": "소셜 앱은 하루 200만 장의 사용자 업로드 이미지를 받으며, 이미지를 공개하기 전에 부적절한 콘텐츠를 자동으로 표시해야 합니다. 회사에는 ML 전문성이 없고, 자동으로 확장되는 솔루션을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Train a custom image classifier in Amazon SageMaker with labeled examples.",
          "ko": "라벨링된 예제로 Amazon SageMaker에서 사용자 지정 이미지 분류기를 학습시킨다."
        },
        {
          "k": "B",
          "en": "Call Amazon Rekognition content moderation (DetectModerationLabels) for each uploaded image.",
          "ko": "업로드된 이미지마다 Amazon Rekognition 콘텐츠 조정(DetectModerationLabels)을 호출한다."
        },
        {
          "k": "C",
          "en": "Extract text from each image with Amazon Textract and check it against a list of banned words.",
          "ko": "Amazon Textract로 이미지마다 텍스트를 추출하고 금지어 목록과 대조한다."
        },
        {
          "k": "D",
          "en": "Have human reviewers check every image through Amazon Mechanical Turk.",
          "ko": "Amazon Mechanical Turk로 사람 검토자가 모든 이미지를 확인하게 한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Amazon Rekognition content moderation** detects inappropriate or offensive content in images with pretrained models, scales automatically, and requires no ML expertise.",
        "ko": "**Amazon Rekognition 콘텐츠 조정**은 사전 학습 모델로 이미지의 부적절하거나 불쾌한 콘텐츠를 탐지하고, 자동으로 확장되며, ML 전문성이 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A custom model requires the ML expertise the company does not have.",
          "ko": "사용자 지정 모델에는 회사에 없는 ML 전문성이 필요합니다."
        },
        "C": {
          "en": "Textract reads text; most inappropriate images contain no text to check.",
          "ko": "Textract는 텍스트를 읽을 뿐이고, 부적절한 이미지 대부분에는 확인할 텍스트가 없습니다."
        },
        "D": {
          "en": "Reviewing 2 million images a day by hand is slow and costly, and it is not automatic.",
          "ko": "하루 200만 장을 사람이 검토하는 것은 느리고 비싸며 자동이 아닙니다."
        }
      }
    }
  ]
});

// 실전 시험 세트로도 등록 (문항 순서 그대로)
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "real5",
  title: "실전 모의고사 16",
  note: "실전 난이도 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
