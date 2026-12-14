/* 실전 모의고사 14
 * 실제 SAA-C03 출제 범위·난이도 분포를 따라 새로 만든 실전형 세트 (오답 통계와 무관하게 전 범위를 고르게 출제).
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 *
 * 파일 이름이 exam*.js 가 아니므로 scripts/build-mock-exams.js 의 원본 풀에 섞이지 않는다
 * (기존 실전 모의고사 배치와 응시 기록이 그대로 유지됨). index.html 에서 mock-exams.js 다음에 로드한다.
 */
window.SAA_EXAMS = window.SAA_EXAMS || [];
window.SAA_EXAMS.push({
  "id": "real3",
  "title": "실전 모의고사 14",
  "note": "실전 난이도 · 65문항",
  "questions": [
    {
      "id": "real3-1",
      "number": 1,
      "domain": "secure",
      "tags": [
        "Choose two",
        "AWS Systems Manager",
        "Patch Management",
        "Compliance"
      ],
      "question": {
        "en": "A company runs 500 EC2 instances with mixed Linux and Windows operating systems. Auditors require that security patches be applied automatically during maintenance windows and that the company report on which instances are missing patches or have known vulnerabilities.\nWhich actions should be taken? (Choose two.)",
        "ko": "회사는 Linux와 Windows가 섞인 EC2 인스턴스 500대를 운영합니다. 감사인은 유지 관리 기간에 보안 패치를 자동 적용하고, 어떤 인스턴스에 패치가 빠졌거나 알려진 취약점이 있는지 보고하라고 요구합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Amazon Inspector to scan instances for software vulnerabilities",
          "ko": "Amazon Inspector를 켜 인스턴스의 소프트웨어 취약점을 스캔한다"
        },
        {
          "k": "B",
          "en": "Use Systems Manager Patch Manager with patch baselines and maintenance windows",
          "ko": "패치 기준선과 유지 관리 기간을 둔 Systems Manager Patch Manager를 쓴다"
        },
        {
          "k": "C",
          "en": "Use Amazon GuardDuty to patch instances",
          "ko": "Amazon GuardDuty로 인스턴스를 패치한다"
        },
        {
          "k": "D",
          "en": "Use AWS Trusted Advisor to install patches",
          "ko": "AWS Trusted Advisor로 패치를 설치한다"
        },
        {
          "k": "E",
          "en": "Replace instances weekly with the same AMI",
          "ko": "매주 같은 AMI로 인스턴스를 교체한다"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": {
        "en": "**Patch Manager** applies patches automatically according to **baselines** during **maintenance windows** and reports compliance. **Inspector** continuously finds CVEs on the instances.",
        "ko": "**Patch Manager**는 **유지 관리 기간**에 **기준선**에 따라 패치를 자동 적용하고 규정 준수를 보고합니다. **Inspector**는 인스턴스의 CVE를 지속적으로 찾습니다."
      },
      "why_wrong": {
        "C": {
          "en": "GuardDuty detects threats; it does not patch.",
          "ko": "GuardDuty는 위협 탐지만 하고 패치하지 않습니다."
        },
        "D": {
          "en": "Trusted Advisor does not install patches.",
          "ko": "Trusted Advisor는 패치를 설치하지 않습니다."
        },
        "E": {
          "en": "The same AMI contains the same missing patches.",
          "ko": "같은 AMI에는 같은 패치가 빠져 있습니다."
        }
      }
    },
    {
      "id": "real3-2",
      "number": 2,
      "domain": "cost",
      "tags": [
        "S3 Glacier Flexible Retrieval",
        "Bulk Retrieval",
        "Restore Cost"
      ],
      "question": {
        "en": "A company must restore 200 TB of archived data from S3 Glacier Flexible Retrieval for an annual audit. The auditors need the data within 2 days, and the company wants the lowest retrieval cost.\nWhich retrieval option should be used?",
        "ko": "회사는 연례 감사를 위해 S3 Glacier Flexible Retrieval에서 아카이브 데이터 200TB를 복원해야 합니다. 감사인은 2일 안에 데이터가 필요하고, 회사는 검색 비용을 가장 낮추려 합니다.\n어떤 검색 옵션을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Expedited retrieval",
          "ko": "신속(Expedited) 검색"
        },
        {
          "k": "B",
          "en": "Bulk retrieval",
          "ko": "대량(Bulk) 검색"
        },
        {
          "k": "C",
          "en": "Standard retrieval",
          "ko": "표준(Standard) 검색"
        },
        {
          "k": "D",
          "en": "Copy the objects to S3 Standard with Provisioned Capacity",
          "ko": "프로비저닝된 용량으로 객체를 S3 Standard에 복사"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Bulk retrievals** from Glacier Flexible Retrieval are free of per-GB retrieval charges and typically complete within **5–12 hours**, well within the 2-day window.",
        "ko": "Glacier Flexible Retrieval의 **대량 검색**은 GB당 검색 요금이 없고 보통 **5~12시간** 안에 끝나 2일 기한에 충분합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Fastest (minutes) but the most expensive per GB.",
          "ko": "가장 빠르지만(몇 분) GB당 가장 비쌉니다."
        },
        "C": {
          "en": "3–5 hours at a higher cost than bulk.",
          "ko": "3~5시간이 걸리고 대량보다 비쌉니다."
        },
        "D": {
          "en": "Provisioned capacity is for guaranteeing expedited retrievals and adds cost.",
          "ko": "프로비저닝된 용량은 신속 검색을 보장하기 위한 것으로 비용이 추가됩니다."
        }
      }
    },
    {
      "id": "real3-3",
      "number": 3,
      "domain": "resilient",
      "tags": [
        "AWS Backup",
        "Vault Lock",
        "Ransomware Protection"
      ],
      "question": {
        "en": "After a ransomware incident at a peer company, management wants to ensure that backups cannot be deleted or have their retention shortened by anyone, including administrators with full permissions or a compromised root account, for 90 days.\nWhich solution meets this requirement?",
        "ko": "동종 업계 회사의 랜섬웨어 사고 이후, 경영진은 전체 권한 관리자나 탈취된 루트 계정을 포함해 누구도 90일 동안 백업을 삭제하거나 보존 기간을 줄일 수 없도록 하려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable MFA for all administrators",
          "ko": "모든 관리자에 MFA를 켠다"
        },
        {
          "k": "B",
          "en": "Restrict the backup vault with an IAM policy",
          "ko": "IAM 정책으로 백업 볼트를 제한한다"
        },
        {
          "k": "C",
          "en": "Copy backups to an S3 bucket with versioning",
          "ko": "버전 관리가 켜진 S3 버킷에 백업을 복사한다"
        },
        {
          "k": "D",
          "en": "Use AWS Backup Vault Lock in compliance mode with a 90-day minimum retention",
          "ko": "최소 보존 기간 90일의 규정 준수 모드 AWS Backup Vault Lock을 쓴다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Vault Lock in compliance mode** makes the vault WORM: once the grace period ends, nobody, including root, can delete recovery points early or change the lock.",
        "ko": "**규정 준수 모드 Vault Lock**은 볼트를 WORM으로 만듭니다. 유예 기간이 끝나면 루트를 포함한 누구도 복구 지점을 미리 삭제하거나 잠금을 바꿀 수 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A compromised admin or root can still delete.",
          "ko": "탈취된 관리자나 루트는 여전히 삭제할 수 있습니다."
        },
        "B": {
          "en": "Administrators can change IAM policies.",
          "ko": "관리자가 IAM 정책을 바꿀 수 있습니다."
        },
        "C": {
          "en": "Versions can be deleted by privileged users.",
          "ko": "권한 있는 사용자가 버전을 지울 수 있습니다."
        }
      }
    },
    {
      "id": "real3-4",
      "number": 4,
      "domain": "performance",
      "tags": [
        "AWS Direct Connect",
        "Consistent Throughput",
        "Hybrid"
      ],
      "question": {
        "en": "A company replicates about 5 TB of data each night from its data center to AWS over a site-to-site VPN on the internet. Throughput varies widely and the job sometimes runs past the morning deadline.\nWhich solution provides the MOST consistent network performance?",
        "ko": "회사는 매일 밤 인터넷 Site-to-Site VPN으로 데이터 센터에서 AWS로 약 5TB를 복제합니다. 처리량 변동이 커서 작업이 아침 마감을 넘기기도 합니다.\n네트워크 성능이 가장 일관된 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Establish an AWS Direct Connect dedicated connection",
          "ko": "AWS Direct Connect 전용 연결을 구축한다"
        },
        {
          "k": "B",
          "en": "Compress the data more",
          "ko": "데이터를 더 압축한다"
        },
        {
          "k": "C",
          "en": "Add a second VPN tunnel",
          "ko": "두 번째 VPN 터널을 추가한다"
        },
        {
          "k": "D",
          "en": "Use S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration을 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Direct Connect** is a private, dedicated link that avoids the internet, so bandwidth and latency are predictable.",
        "ko": "**Direct Connect**는 인터넷을 거치지 않는 전용 회선이라 대역폭과 지연을 예측할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Helps somewhat but does not fix variability.",
          "ko": "조금 도움이 될 뿐 변동성을 해결하지 못합니다."
        },
        "C": {
          "en": "Still depends on variable internet paths.",
          "ko": "여전히 변동이 큰 인터넷 경로에 의존합니다."
        },
        "D": {
          "en": "Uses the public internet to the nearest edge; still variable.",
          "ko": "가장 가까운 엣지까지 퍼블릭 인터넷을 써 여전히 변동이 있습니다."
        }
      }
    },
    {
      "id": "real3-5",
      "number": 5,
      "domain": "secure",
      "tags": [
        "Instance Metadata Service",
        "IMDSv2",
        "SSRF"
      ],
      "question": {
        "en": "A penetration test shows that a server-side request forgery (SSRF) flaw in a web application could let attackers read the EC2 instance's IAM role credentials from the instance metadata service.\nWhich change mitigates this risk at the infrastructure level?",
        "ko": "모의 해킹 결과, 웹 애플리케이션의 서버 측 요청 위조(SSRF) 결함으로 공격자가 인스턴스 메타데이터 서비스에서 EC2 인스턴스의 IAM 역할 자격 증명을 읽을 수 있음이 드러났습니다.\n인프라 수준에서 이 위험을 완화하는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Put the instances in a public subnet",
          "ko": "인스턴스를 퍼블릭 서브넷에 둔다"
        },
        {
          "k": "B",
          "en": "Remove the IAM role and store access keys in the code",
          "ko": "IAM 역할을 제거하고 코드에 액세스 키를 넣는다"
        },
        {
          "k": "C",
          "en": "Enable detailed monitoring",
          "ko": "세부 모니터링을 켠다"
        },
        {
          "k": "D",
          "en": "Require IMDSv2 (session tokens) on the instances and set the hop limit to 1",
          "ko": "인스턴스에 IMDSv2(세션 토큰)를 필수로 하고 홉 제한을 1로 설정한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**IMDSv2** requires a session token obtained with a PUT request, which typical SSRF attacks cannot perform, and a **hop limit of 1** prevents forwarding of the token.",
        "ko": "**IMDSv2**는 PUT 요청으로 받은 세션 토큰이 필요한데 일반적인 SSRF 공격은 이를 할 수 없고, **홉 제한 1**은 토큰 전달을 막습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Increases exposure.",
          "ko": "노출만 늘어납니다."
        },
        "B": {
          "en": "Long-term keys in code are worse.",
          "ko": "코드의 장기 키는 더 나쁩니다."
        },
        "C": {
          "en": "Unrelated to credentials.",
          "ko": "자격 증명과 무관합니다."
        }
      }
    },
    {
      "id": "real3-6",
      "number": 6,
      "domain": "performance",
      "tags": [
        "AWS Glue",
        "Serverless ETL",
        "Data Transformation"
      ],
      "question": {
        "en": "A company needs to transform 2 TB of raw CSV data each night into partitioned Parquet files for analytics. The team does not want to provision or manage clusters, and wants the schema to be discovered and stored in a data catalog automatically.\nWhich solution meets these requirements?",
        "ko": "회사는 매일 밤 원시 CSV 2TB를 분석용 파티션된 Parquet 파일로 변환해야 합니다. 클러스터를 프로비저닝하거나 관리하고 싶지 않고, 스키마는 자동으로 발견되어 데이터 카탈로그에 저장되기를 원합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Glue crawlers and AWS Glue ETL jobs",
          "ko": "AWS Glue 크롤러와 AWS Glue ETL 작업"
        },
        {
          "k": "B",
          "en": "Amazon Kinesis Data Streams",
          "ko": "Amazon Kinesis Data Streams"
        },
        {
          "k": "C",
          "en": "A long-running Amazon EMR cluster",
          "ko": "상시 실행되는 Amazon EMR 클러스터"
        },
        {
          "k": "D",
          "en": "A Lambda function per file",
          "ko": "파일마다 Lambda 함수"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Glue crawlers** infer schemas into the **Data Catalog**, and **Glue ETL jobs** run serverless Spark to convert and partition data on a schedule.",
        "ko": "**Glue 크롤러**는 스키마를 추론해 **데이터 카탈로그**에 넣고, **Glue ETL 작업**은 서버리스 Spark로 데이터를 일정에 따라 변환·파티셔닝합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Streaming ingestion, not batch ETL.",
          "ko": "스트리밍 수집용이지 배치 ETL이 아닙니다."
        },
        "C": {
          "en": "Requires cluster management.",
          "ko": "클러스터 관리가 필요합니다."
        },
        "D": {
          "en": "Large files hit the 15-minute limit; no catalog.",
          "ko": "큰 파일은 15분 제한에 걸리고 카탈로그도 없습니다."
        }
      }
    },
    {
      "id": "real3-7",
      "number": 7,
      "domain": "cost",
      "tags": [
        "Amazon CloudFront",
        "Price Class",
        "Edge Locations"
      ],
      "question": {
        "en": "A company's website audience is almost entirely in North America and Europe. Its CloudFront distribution uses all edge locations worldwide, and the company wants to lower CloudFront costs without affecting its main audience.\nWhat should be changed?",
        "ko": "회사 웹사이트 이용자는 거의 모두 북미와 유럽에 있습니다. CloudFront 배포는 전 세계 모든 엣지 로케이션을 쓰고 있으며, 주요 이용자에게 영향 없이 CloudFront 비용을 낮추려 합니다.\n무엇을 바꿔야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Origin Shield in every Region",
          "ko": "모든 리전에 Origin Shield를 켠다"
        },
        {
          "k": "B",
          "en": "Disable caching",
          "ko": "캐싱을 끈다"
        },
        {
          "k": "C",
          "en": "Use Lambda@Edge",
          "ko": "Lambda@Edge를 쓴다"
        },
        {
          "k": "D",
          "en": "Set the distribution's price class to Price Class 100 (North America and Europe)",
          "ko": "배포의 가격 등급을 Price Class 100(북미·유럽)으로 설정한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Price Class 100** limits serving to the least expensive edge regions (North America and Europe). Users elsewhere are still served, with possibly higher latency.",
        "ko": "**Price Class 100**은 가장 저렴한 엣지 지역(북미·유럽)에서만 제공합니다. 다른 지역 사용자도 여전히 서비스되지만 지연이 늘 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Origin Shield is set in one Region and adds cost.",
          "ko": "Origin Shield는 한 리전에 설정하며 비용이 추가됩니다."
        },
        "B": {
          "en": "Increases origin load and cost.",
          "ko": "원본 부하와 비용이 늘어납니다."
        },
        "C": {
          "en": "Adds compute charges.",
          "ko": "컴퓨팅 요금이 추가됩니다."
        }
      }
    },
    {
      "id": "real3-8",
      "number": 8,
      "domain": "resilient",
      "tags": [
        "Amazon EC2",
        "Auto Recovery",
        "Status Checks"
      ],
      "question": {
        "en": "A single EC2 instance runs a legacy application that cannot be placed in an Auto Scaling group because it must keep the same private IP address, instance ID and attached EBS volumes. The company wants it to recover automatically if the underlying host hardware fails.\nWhat should be configured?",
        "ko": "단일 EC2 인스턴스가 같은 프라이빗 IP, 인스턴스 ID, 연결된 EBS 볼륨을 유지해야 해서 Auto Scaling 그룹에 넣을 수 없는 레거시 애플리케이션을 실행합니다. 기반 호스트 하드웨어가 고장 나면 자동으로 복구되길 원합니다.\n무엇을 구성해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A Lambda function that launches a new instance from an AMI",
          "ko": "AMI로 새 인스턴스를 띄우는 Lambda 함수"
        },
        {
          "k": "B",
          "en": "A CloudWatch alarm on the system status check with the EC2 recover action (or the default automatic recovery behavior)",
          "ko": "시스템 상태 확인에 EC2 복구 작업을 거는 CloudWatch 경보(또는 기본 자동 복구 동작)"
        },
        {
          "k": "C",
          "en": "A CloudWatch alarm that terminates the instance",
          "ko": "인스턴스를 종료하는 CloudWatch 경보"
        },
        {
          "k": "D",
          "en": "An Elastic Load Balancer health check",
          "ko": "Elastic Load Balancer 상태 확인"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**EC2 instance recovery** moves the instance to healthy hardware while keeping its **instance ID, private IP, Elastic IP and EBS volumes**.",
        "ko": "**EC2 인스턴스 복구**는 **인스턴스 ID, 프라이빗 IP, 탄력적 IP, EBS 볼륨**을 유지한 채 인스턴스를 정상 하드웨어로 옮깁니다."
      },
      "why_wrong": {
        "A": {
          "en": "A new instance gets a new ID and IP.",
          "ko": "새 인스턴스는 ID와 IP가 바뀝니다."
        },
        "C": {
          "en": "Termination loses the instance.",
          "ko": "종료하면 인스턴스를 잃습니다."
        },
        "D": {
          "en": "Only detects health; it does not recover instances.",
          "ko": "상태만 감지할 뿐 복구하지 않습니다."
        }
      }
    },
    {
      "id": "real3-9",
      "number": 9,
      "domain": "secure",
      "tags": [
        "Amazon API Gateway",
        "Cognito Authorizer",
        "JWT"
      ],
      "question": {
        "en": "A mobile app's users sign in with an Amazon Cognito user pool. The backend REST API in Amazon API Gateway must accept only requests from signed-in users, without writing custom authorization code.\nWhich solution meets this requirement?",
        "ko": "모바일 앱 사용자는 Amazon Cognito 사용자 풀로 로그인합니다. Amazon API Gateway의 백엔드 REST API는 사용자 지정 권한 부여 코드를 작성하지 않고, 로그인한 사용자의 요청만 받아야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use API keys with a usage plan",
          "ko": "사용량 계획이 있는 API 키를 쓴다"
        },
        {
          "k": "B",
          "en": "Use IAM authorization with long-term keys in the app",
          "ko": "앱에 장기 키를 넣고 IAM 권한 부여를 쓴다"
        },
        {
          "k": "C",
          "en": "Configure a Cognito user pool authorizer on the API methods",
          "ko": "API 메서드에 Cognito 사용자 풀 권한 부여자를 구성한다"
        },
        {
          "k": "D",
          "en": "Use a Lambda authorizer that validates tokens",
          "ko": "토큰을 검증하는 Lambda 권한 부여자를 쓴다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **Cognito user pool authorizer** validates the user's JWT natively in API Gateway, rejecting unauthenticated requests with no custom code.",
        "ko": "**Cognito 사용자 풀 권한 부여자**는 API Gateway에서 사용자의 JWT를 기본적으로 검증해, 사용자 지정 코드 없이 인증되지 않은 요청을 거부합니다."
      },
      "why_wrong": {
        "A": {
          "en": "API keys identify clients for throttling; they are not user authentication.",
          "ko": "API 키는 조절용 클라이언트 식별이지 사용자 인증이 아닙니다."
        },
        "B": {
          "en": "Long-term keys in a mobile app are insecure.",
          "ko": "모바일 앱의 장기 키는 안전하지 않습니다."
        },
        "D": {
          "en": "Works but requires custom code.",
          "ko": "동작하지만 사용자 지정 코드가 필요합니다."
        }
      }
    },
    {
      "id": "real3-10",
      "number": 10,
      "domain": "performance",
      "tags": [
        "Amazon S3 Express One Zone",
        "Low Latency",
        "High Request Rate"
      ],
      "question": {
        "en": "A machine learning training job on EC2 instances in one Availability Zone reads millions of small objects repeatedly and is bottlenecked by S3 request latency. The data is a copy that can be recreated from the main S3 bucket.\nWhich storage option gives the LOWEST request latency for this job?",
        "ko": "한 가용 영역의 EC2 인스턴스에서 도는 머신러닝 학습 작업이 수백만 개의 작은 객체를 반복해서 읽으며 S3 요청 지연 때문에 병목이 생깁니다. 이 데이터는 주 S3 버킷에서 다시 만들 수 있는 사본입니다.\n이 작업의 요청 지연이 가장 낮은 스토리지 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Standard with Transfer Acceleration",
          "ko": "Transfer Acceleration을 켠 S3 Standard"
        },
        {
          "k": "B",
          "en": "S3 Glacier Instant Retrieval",
          "ko": "S3 Glacier Instant Retrieval"
        },
        {
          "k": "C",
          "en": "S3 Express One Zone directory bucket in the same AZ as the instances",
          "ko": "인스턴스와 같은 AZ의 S3 Express One Zone 디렉터리 버킷"
        },
        {
          "k": "D",
          "en": "S3 One Zone-IA",
          "ko": "S3 One Zone-IA"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**S3 Express One Zone** stores data in a single AZ in directory buckets and delivers consistent **single-digit millisecond** latency with very high request rates, ideal for co-located compute.",
        "ko": "**S3 Express One Zone**은 디렉터리 버킷에 단일 AZ로 데이터를 저장하며, 매우 높은 요청률에서 일관된 **한 자릿수 밀리초** 지연을 제공해 같은 위치의 컴퓨팅에 적합합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Helps long-distance transfers, not request latency within a Region.",
          "ko": "먼 거리 전송에 도움이 될 뿐 리전 안 요청 지연과 무관합니다."
        },
        "B": {
          "en": "Archive class with retrieval fees; not faster.",
          "ko": "검색 요금이 있는 아카이브 클래스이고 더 빠르지 않습니다."
        },
        "D": {
          "en": "Cheaper for infrequent access, not lower latency.",
          "ko": "드문 접근용으로 쌀 뿐 지연이 낮지 않습니다."
        }
      }
    },
    {
      "id": "real3-11",
      "number": 11,
      "domain": "resilient",
      "tags": [
        "Amazon DynamoDB",
        "On-Demand Capacity",
        "Unpredictable Traffic"
      ],
      "question": {
        "en": "A flash-sale application stores orders in DynamoDB with provisioned capacity and auto scaling. When a sale starts, traffic jumps 50x within seconds and writes are throttled before auto scaling reacts, causing lost orders.\nWhich change will MOST improve resilience to these spikes?",
        "ko": "반짝 세일 애플리케이션은 자동 조정이 있는 프로비저닝 용량의 DynamoDB에 주문을 저장합니다. 세일이 시작되면 몇 초 만에 트래픽이 50배로 뛰고, 자동 조정이 반응하기 전에 쓰기가 스로틀링되어 주문이 유실됩니다.\n이런 급증에 대한 복원력을 가장 크게 높이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Lower the auto scaling target utilization to 90%",
          "ko": "자동 조정 목표 사용률을 90%로 낮춘다"
        },
        {
          "k": "B",
          "en": "Add a global secondary index",
          "ko": "글로벌 보조 인덱스를 추가한다"
        },
        {
          "k": "C",
          "en": "Enable DynamoDB Streams",
          "ko": "DynamoDB Streams를 켠다"
        },
        {
          "k": "D",
          "en": "Switch the table to on-demand capacity mode",
          "ko": "테이블을 온디맨드 용량 모드로 바꾼다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**On-demand mode** accommodates sudden traffic up to double the previous peak instantly and keeps adapting, without waiting for scaling actions.",
        "ko": "**온디맨드 모드**는 이전 피크의 두 배까지 갑작스러운 트래픽을 즉시 수용하고 계속 적응하므로, 조정 작업을 기다리지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A higher target leaves even less headroom.",
          "ko": "목표가 높으면 여유가 더 줄어듭니다."
        },
        "B": {
          "en": "Adds write cost and does not raise base table capacity.",
          "ko": "쓰기 비용만 늘고 기본 테이블 용량은 그대로입니다."
        },
        "C": {
          "en": "Captures changes; does not add capacity.",
          "ko": "변경을 캡처할 뿐 용량을 늘리지 않습니다."
        }
      }
    },
    {
      "id": "real3-12",
      "number": 12,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Multi-Region Keys",
        "Client-Side Encryption"
      ],
      "question": {
        "en": "An application encrypts data on the client side in us-east-1 and replicates the encrypted data to eu-west-1. During a Regional outage, the application in eu-west-1 must decrypt the data locally without calling KMS in us-east-1.\nWhich solution meets this requirement?",
        "ko": "애플리케이션은 us-east-1에서 클라이언트 측 암호화를 하고 암호화된 데이터를 eu-west-1로 복제합니다. 리전 장애 중에 eu-west-1의 애플리케이션은 us-east-1의 KMS를 호출하지 않고 로컬에서 복호화해야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Export the key material and store it in eu-west-1",
          "ko": "키 구성 요소를 내보내 eu-west-1에 저장한다"
        },
        {
          "k": "B",
          "en": "Use a single-Region key and call it cross-Region",
          "ko": "단일 리전 키를 만들고 리전 간 호출한다"
        },
        {
          "k": "C",
          "en": "Use a KMS multi-Region key with a replica key in eu-west-1",
          "ko": "eu-west-1에 복제본 키가 있는 KMS 다중 리전 키를 쓴다"
        },
        {
          "k": "D",
          "en": "Create separate unrelated keys in each Region",
          "ko": "리전마다 서로 무관한 키를 따로 만든다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Multi-Region keys** share the same key ID and key material across Regions, so data encrypted in one Region can be decrypted in another Region by the local replica key.",
        "ko": "**다중 리전 키**는 리전 간에 같은 키 ID와 키 구성 요소를 공유하므로, 한 리전에서 암호화한 데이터를 다른 리전의 로컬 복제본 키로 복호화할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "KMS key material cannot be exported.",
          "ko": "KMS 키 구성 요소는 내보낼 수 없습니다."
        },
        "B": {
          "en": "Depends on us-east-1 being available.",
          "ko": "us-east-1이 살아 있어야 합니다."
        },
        "D": {
          "en": "Unrelated keys cannot decrypt each other's data.",
          "ko": "서로 무관한 키로는 상대 데이터를 복호화할 수 없습니다."
        }
      }
    },
    {
      "id": "real3-13",
      "number": 13,
      "domain": "cost",
      "tags": [
        "Amazon EFS",
        "Lifecycle Management",
        "Infrequent Access"
      ],
      "question": {
        "en": "A company stores 50 TB of project files on Amazon EFS Standard. Analysis shows that 80% of the files have not been accessed in over 60 days, but any file may be needed again without warning, and applications must continue to use the same file system path.\nWhich solution reduces costs the MOST with the least effort?",
        "ko": "회사는 Amazon EFS Standard에 프로젝트 파일 50TB를 저장합니다. 분석 결과 파일의 80%가 60일 넘게 접근되지 않았지만, 어떤 파일이든 예고 없이 다시 필요할 수 있고 애플리케이션은 같은 파일 시스템 경로를 계속 써야 합니다.\n가장 적은 노력으로 비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move old files to S3 manually and update applications",
          "ko": "오래된 파일을 수동으로 S3로 옮기고 애플리케이션을 고친다"
        },
        {
          "k": "B",
          "en": "Enable EFS lifecycle management to move files to Infrequent Access (and Archive) after a period without access",
          "ko": "EFS 수명 주기 관리를 켜서 일정 기간 접근이 없으면 파일을 Infrequent Access(와 Archive)로 옮긴다"
        },
        {
          "k": "C",
          "en": "Delete files older than 60 days",
          "ko": "60일이 지난 파일을 삭제한다"
        },
        {
          "k": "D",
          "en": "Switch to EFS One Zone",
          "ko": "EFS One Zone으로 바꾼다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**EFS lifecycle management** transparently moves cold files to the cheaper **IA/Archive** storage classes while keeping the same paths, and can move them back on access.",
        "ko": "**EFS 수명 주기 관리**는 같은 경로를 유지한 채 차가운 파일을 더 싼 **IA/Archive** 스토리지 클래스로 투명하게 옮기고, 접근하면 다시 되돌릴 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Requires application changes.",
          "ko": "애플리케이션을 고쳐야 합니다."
        },
        "C": {
          "en": "Files may still be needed.",
          "ko": "파일이 다시 필요할 수 있습니다."
        },
        "D": {
          "en": "Saves less and reduces resilience.",
          "ko": "절감 폭이 작고 복원력이 낮아집니다."
        }
      }
    },
    {
      "id": "real3-14",
      "number": 14,
      "domain": "resilient",
      "tags": [
        "AWS Lambda",
        "Amazon SQS",
        "Partial Batch Response"
      ],
      "question": {
        "en": "A Lambda function processes messages from an SQS queue in batches of 10. When one message in a batch fails, the whole batch returns to the queue and the 9 successful messages are processed again, causing duplicate side effects.\nWhat should a solutions architect do?",
        "ko": "Lambda 함수가 SQS 대기열의 메시지를 10개씩 배치로 처리합니다. 배치 중 메시지 하나가 실패하면 배치 전체가 대기열로 돌아가 성공한 9개도 다시 처리되어 중복 부작용이 생깁니다.\n솔루션스 아키텍트는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable ReportBatchItemFailures on the event source mapping and return the IDs of only the failed messages",
          "ko": "이벤트 소스 매핑에 ReportBatchItemFailures를 켜고 실패한 메시지 ID만 반환한다"
        },
        {
          "k": "B",
          "en": "Disable retries on the function",
          "ko": "함수 재시도를 끈다"
        },
        {
          "k": "C",
          "en": "Set the batch size to 1000",
          "ko": "배치 크기를 1000으로 설정한다"
        },
        {
          "k": "D",
          "en": "Use an SNS topic instead of SQS",
          "ko": "SQS 대신 SNS 주제를 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "With **partial batch responses**, the function reports only the failed message IDs; Lambda deletes the successful ones and only the failures become visible again.",
        "ko": "**부분 배치 응답**을 쓰면 함수가 실패한 메시지 ID만 보고하고, Lambda는 성공한 메시지를 삭제해 실패한 것만 다시 보이게 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "SQS event source retries are driven by visibility timeout; failures would still return or be lost.",
          "ko": "SQS 이벤트 소스 재시도는 가시성 제한 시간으로 동작해, 실패 메시지가 다시 돌아오거나 유실됩니다."
        },
        "C": {
          "en": "Makes reprocessing even larger.",
          "ko": "재처리 범위가 더 커집니다."
        },
        "D": {
          "en": "Loses buffering and does not solve batch semantics.",
          "ko": "버퍼링을 잃고 배치 문제도 풀리지 않습니다."
        }
      }
    },
    {
      "id": "real3-15",
      "number": 15,
      "domain": "performance",
      "tags": [
        "Amazon S3",
        "Byte-Range Fetch",
        "Parallel Download"
      ],
      "question": {
        "en": "An application downloads 50 GB objects from S3 to EC2 for processing. A single GET stream is too slow, and a failure near the end forces the whole download to restart.\nWhich approach improves download performance and resilience?",
        "ko": "애플리케이션이 처리를 위해 S3에서 EC2로 50GB 객체를 내려받습니다. 단일 GET 스트림은 너무 느리고, 끝부분에서 실패하면 다운로드를 처음부터 다시 해야 합니다.\n다운로드 성능과 복원력을 높이는 방법은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move the object to S3 Standard-IA",
          "ko": "객체를 S3 Standard-IA로 옮긴다"
        },
        {
          "k": "B",
          "en": "Use parallel GET requests with byte-range fetches",
          "ko": "바이트 범위 가져오기로 병렬 GET 요청을 쓴다"
        },
        {
          "k": "C",
          "en": "Use a single larger instance",
          "ko": "더 큰 인스턴스 하나를 쓴다"
        },
        {
          "k": "D",
          "en": "Enable S3 Versioning",
          "ko": "S3 버전 관리를 켠다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Byte-range fetches** download parts of the object in parallel to use more bandwidth, and only a failed range needs to be retried.",
        "ko": "**바이트 범위 가져오기**는 객체 일부를 병렬로 내려받아 대역폭을 더 쓰고, 실패한 범위만 다시 받으면 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds retrieval fees; no speed benefit.",
          "ko": "검색 요금만 생기고 속도 이점은 없습니다."
        },
        "C": {
          "en": "A single stream is still limited.",
          "ko": "단일 스트림 한계는 그대로입니다."
        },
        "D": {
          "en": "Unrelated to download speed.",
          "ko": "다운로드 속도와 무관합니다."
        }
      }
    },
    {
      "id": "real3-16",
      "number": 16,
      "domain": "secure",
      "tags": [
        "Amazon VPC",
        "Subnet Design",
        "Defense in Depth"
      ],
      "question": {
        "en": "A company is designing a VPC for a three-tier application: an internet-facing load balancer, application servers, and a database. Only the load balancer should be reachable from the internet, and application servers need outbound internet access for updates.\nWhich design meets these requirements?",
        "ko": "회사는 인터넷용 로드 밸런서, 애플리케이션 서버, DB로 된 3계층 애플리케이션용 VPC를 설계합니다. 인터넷에서는 로드 밸런서만 접근할 수 있어야 하고, 애플리케이션 서버는 업데이트를 위해 아웃바운드 인터넷 접근이 필요합니다.\n이를 충족하는 설계는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Load balancer in public subnets; application servers in private subnets with a route to a NAT gateway; database in private subnets with no internet route",
          "ko": "로드 밸런서는 퍼블릭 서브넷, 애플리케이션 서버는 NAT 게이트웨이 경로가 있는 프라이빗 서브넷, DB는 인터넷 경로가 없는 프라이빗 서브넷"
        },
        {
          "k": "B",
          "en": "Load balancer and application servers in public subnets; database in a private subnet",
          "ko": "로드 밸런서와 애플리케이션 서버는 퍼블릭 서브넷, DB는 프라이빗 서브넷"
        },
        {
          "k": "C",
          "en": "All tiers in private subnets with a VPN",
          "ko": "모든 계층을 VPN이 있는 프라이빗 서브넷에 둔다"
        },
        {
          "k": "D",
          "en": "All tiers in public subnets protected by security groups",
          "ko": "모든 계층을 보안 그룹으로 보호한 퍼블릭 서브넷에 둔다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Only the **load balancer** needs public subnets. App servers use a **NAT gateway** for outbound-only access, and the database subnets have **no internet route** at all.",
        "ko": "퍼블릭 서브넷이 필요한 것은 **로드 밸런서**뿐입니다. 앱 서버는 **NAT 게이트웨이**로 아웃바운드만 하고, DB 서브넷에는 **인터넷 경로**가 아예 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Application servers become directly reachable from the internet.",
          "ko": "애플리케이션 서버가 인터넷에서 바로 접근 가능해집니다."
        },
        "C": {
          "en": "Internet users could not reach the load balancer.",
          "ko": "인터넷 사용자가 로드 밸런서에 접근할 수 없습니다."
        },
        "D": {
          "en": "Exposes app and database instances to the internet.",
          "ko": "앱과 DB 인스턴스가 인터넷에 노출됩니다."
        }
      }
    },
    {
      "id": "real3-17",
      "number": 17,
      "domain": "resilient",
      "tags": [
        "Amazon EFS",
        "EFS Replication",
        "Disaster Recovery"
      ],
      "question": {
        "en": "A Linux application stores shared files on Amazon EFS in us-east-1. For disaster recovery, the company needs a read-only copy in us-west-2 that is kept up to date automatically with an RPO of minutes, and can be made writable during a disaster.\nWhich solution meets these requirements?",
        "ko": "Linux 애플리케이션은 us-east-1의 Amazon EFS에 공유 파일을 저장합니다. 재해 복구를 위해 us-west-2에 RPO 몇 분으로 자동 최신화되는 읽기 전용 사본이 필요하고, 재해 시 쓰기 가능하게 바꿀 수 있어야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Take EBS snapshots of the EFS volume",
          "ko": "EFS 볼륨의 EBS 스냅샷을 만든다"
        },
        {
          "k": "B",
          "en": "Use S3 Cross-Region Replication",
          "ko": "S3 리전 간 복제를 쓴다"
        },
        {
          "k": "C",
          "en": "Enable EFS replication to a destination file system in us-west-2",
          "ko": "us-west-2의 대상 파일 시스템으로 EFS 복제를 켠다"
        },
        {
          "k": "D",
          "en": "Run rsync from an EC2 instance every hour",
          "ko": "EC2 인스턴스에서 매시간 rsync를 실행한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**EFS replication** keeps a read-only replica in another Region in sync (RPO typically minutes). During a disaster you **fail over** by deleting the replication, which makes the replica writable.",
        "ko": "**EFS 복제**는 다른 리전의 읽기 전용 복제본을 동기화합니다(RPO 보통 몇 분). 재해 시 복제를 삭제해 **장애 조치**하면 복제본이 쓰기 가능해집니다."
      },
      "why_wrong": {
        "A": {
          "en": "EFS does not use EBS snapshots.",
          "ko": "EFS는 EBS 스냅샷을 쓰지 않습니다."
        },
        "B": {
          "en": "Applies to S3, not EFS.",
          "ko": "S3용이지 EFS용이 아닙니다."
        },
        "D": {
          "en": "Self-managed and RPO of an hour.",
          "ko": "직접 관리해야 하고 RPO가 1시간입니다."
        }
      }
    },
    {
      "id": "real3-18",
      "number": 18,
      "domain": "cost",
      "tags": [
        "S3 Versioning",
        "Noncurrent Versions",
        "Lifecycle Expiration"
      ],
      "question": {
        "en": "A versioned bucket holds files that are overwritten many times per day. Storage costs keep rising because every old version is retained. The business needs to recover overwritten files only within 30 days.\nWhich solution reduces costs while meeting the requirement?",
        "ko": "버전 관리가 켜진 버킷에 하루에도 여러 번 덮어쓰는 파일이 있습니다. 이전 버전이 모두 남아 스토리지 비용이 계속 오릅니다. 덮어쓴 파일은 30일 안에서만 복구하면 됩니다.\n요구 사항을 지키면서 비용을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable MFA Delete",
          "ko": "MFA Delete를 켠다"
        },
        {
          "k": "B",
          "en": "Move current versions to Glacier",
          "ko": "현재 버전을 Glacier로 옮긴다"
        },
        {
          "k": "C",
          "en": "Suspend versioning",
          "ko": "버전 관리를 일시 중지한다"
        },
        {
          "k": "D",
          "en": "Add a lifecycle rule that permanently deletes noncurrent versions 30 days after they become noncurrent",
          "ko": "이전 버전이 된 지 30일 후 영구 삭제하는 수명 주기 규칙을 추가한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **NoncurrentVersionExpiration** rule keeps old versions for the 30-day recovery window and then deletes them automatically.",
        "ko": "**NoncurrentVersionExpiration** 규칙은 30일 복구 기간 동안 이전 버전을 보관한 뒤 자동으로 삭제합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds protection, not cost savings.",
          "ko": "보호만 늘 뿐 비용은 줄지 않습니다."
        },
        "B": {
          "en": "Current files are in active use; old versions still accumulate.",
          "ko": "현재 파일은 사용 중이고 이전 버전은 계속 쌓입니다."
        },
        "C": {
          "en": "Loses the ability to recover overwritten files.",
          "ko": "덮어쓴 파일을 복구할 수 없게 됩니다."
        }
      }
    },
    {
      "id": "real3-19",
      "number": 19,
      "domain": "secure",
      "tags": [
        "ABAC",
        "Tags",
        "IAM Policy"
      ],
      "question": {
        "en": "A company has hundreds of projects. Developers should be able to start and stop only the EC2 instances that belong to their own project. New projects are added every week, and the team wants to avoid writing a new policy for each one.\nWhich approach should be used?",
        "ko": "회사에는 수백 개의 프로젝트가 있습니다. 개발자는 자기 프로젝트에 속한 EC2 인스턴스만 시작·중지할 수 있어야 합니다. 매주 새 프로젝트가 생기며, 프로젝트마다 새 정책을 쓰지 않으려 합니다.\n어떤 방식을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Attribute-based access control: one policy that allows actions when aws:ResourceTag/Project equals aws:PrincipalTag/Project",
          "ko": "속성 기반 접근 제어: aws:ResourceTag/Project와 aws:PrincipalTag/Project가 같으면 허용하는 정책 하나"
        },
        {
          "k": "B",
          "en": "A separate AWS account per developer",
          "ko": "개발자마다 별도 AWS 계정"
        },
        {
          "k": "C",
          "en": "Security groups per project",
          "ko": "프로젝트별 보안 그룹"
        },
        {
          "k": "D",
          "en": "A separate IAM policy listing instance IDs for each project",
          "ko": "프로젝트마다 인스턴스 ID를 나열한 IAM 정책"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**ABAC** compares tags on the principal and the resource, so one policy scales to any number of projects; new projects only need correct tags.",
        "ko": "**ABAC**는 보안 주체와 리소스의 태그를 비교하므로 정책 하나로 프로젝트가 얼마나 늘어나도 대응합니다. 새 프로젝트는 태그만 맞게 달면 됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Huge overhead.",
          "ko": "부담이 매우 큽니다."
        },
        "C": {
          "en": "Security groups control network traffic, not API permissions.",
          "ko": "보안 그룹은 네트워크 트래픽을 제어할 뿐 API 권한과 무관합니다."
        },
        "D": {
          "en": "Requires constant policy updates.",
          "ko": "정책을 계속 고쳐야 합니다."
        }
      }
    },
    {
      "id": "real3-20",
      "number": 20,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon CloudFront",
        "Cache Hit Ratio",
        "Origin Shield"
      ],
      "question": {
        "en": "A CloudFront distribution in front of an image service has a low cache hit ratio. Analysis shows the cache key includes all query strings, cookies and many headers, although the images vary only by a width query parameter. The origin is overloaded by requests from many edge locations.\nWhich actions will improve performance? (Choose two.)",
        "ko": "이미지 서비스 앞의 CloudFront 배포는 캐시 적중률이 낮습니다. 분석해 보니 이미지는 width 쿼리 파라미터로만 달라지는데, 캐시 키에 모든 쿼리 문자열, 쿠키, 여러 헤더가 들어 있습니다. 원본은 많은 엣지 로케이션의 요청으로 과부하 상태입니다.\n성능을 개선하는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Set the default TTL to 0",
          "ko": "기본 TTL을 0으로 설정한다"
        },
        {
          "k": "B",
          "en": "Disable compression",
          "ko": "압축을 끈다"
        },
        {
          "k": "C",
          "en": "Use a cache policy whose cache key includes only the width query string",
          "ko": "캐시 키에 width 쿼리 문자열만 넣는 캐시 정책을 쓴다"
        },
        {
          "k": "D",
          "en": "Enable CloudFront Origin Shield in the Region closest to the origin",
          "ko": "원본에 가장 가까운 리전에 CloudFront Origin Shield를 켠다"
        },
        {
          "k": "E",
          "en": "Forward all headers to the origin",
          "ko": "모든 헤더를 원본으로 전달한다"
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": {
        "en": "A **minimal cache key** stops identical images from being cached as different objects. **Origin Shield** adds a central caching layer so edge misses are collapsed before reaching the origin.",
        "ko": "**최소한의 캐시 키**를 쓰면 같은 이미지가 다른 객체로 캐시되지 않습니다. **Origin Shield**는 중앙 캐시 계층을 더해 엣지 미스를 원본에 닿기 전에 모아 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Disables caching.",
          "ko": "캐싱이 꺼집니다."
        },
        "B": {
          "en": "Increases bytes transferred.",
          "ko": "전송량이 늘어납니다."
        },
        "E": {
          "en": "Makes the hit ratio even worse.",
          "ko": "적중률이 더 나빠집니다."
        }
      }
    },
    {
      "id": "real3-21",
      "number": 21,
      "domain": "resilient",
      "tags": [
        "AWS Elastic Disaster Recovery",
        "On-Premises",
        "Block-Level Replication"
      ],
      "question": {
        "en": "A company wants to use AWS as a disaster recovery site for 200 on-premises physical and virtual servers running various applications. It needs an RPO of seconds and an RTO of minutes, with low-cost staging resources until a failover happens.\nWhich service should be used?",
        "ko": "회사는 여러 애플리케이션을 실행하는 온프레미스 물리·가상 서버 200대의 재해 복구 사이트로 AWS를 쓰려 합니다. RPO는 초 단위, RTO는 분 단위여야 하고, 장애 조치 전까지는 저렴한 스테이징 리소스만 써야 합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Daily AMI imports with VM Import/Export",
          "ko": "VM Import/Export로 매일 AMI 가져오기"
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
          "en": "AWS Elastic Disaster Recovery (AWS DRS)",
          "ko": "AWS Elastic Disaster Recovery(AWS DRS)"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**AWS DRS** continuously replicates server block storage to a low-cost staging area in AWS (RPO of seconds) and launches recovery instances in minutes when needed.",
        "ko": "**AWS DRS**는 서버 블록 스토리지를 AWS의 저렴한 스테이징 영역에 지속적으로 복제하고(RPO 초 단위), 필요하면 몇 분 안에 복구 인스턴스를 띄웁니다."
      },
      "why_wrong": {
        "A": {
          "en": "RPO of a day and slow recovery.",
          "ko": "RPO가 하루이고 복구도 느립니다."
        },
        "B": {
          "en": "Offline transfer device; no continuous replication.",
          "ko": "오프라인 전송 장치라 지속 복제가 없습니다."
        },
        "C": {
          "en": "Copies files, not whole servers with continuous block replication.",
          "ko": "파일을 복사할 뿐 서버 전체를 블록 단위로 지속 복제하지 않습니다."
        }
      }
    },
    {
      "id": "real3-22",
      "number": 22,
      "domain": "cost",
      "tags": [
        "Reserved Instances",
        "Convertible RI",
        "Flexibility"
      ],
      "question": {
        "en": "A company will run a steady EC2 workload for 3 years and wants a Reserved Instance discount. It expects to change instance families and operating systems during the term as new generations are released.\nWhich purchasing option should be chosen?",
        "ko": "회사는 꾸준한 EC2 워크로드를 3년간 운영하며 예약 인스턴스 할인을 원합니다. 약정 기간 중 새 세대가 나오면 인스턴스 패밀리와 운영 체제를 바꿀 예정입니다.\n어떤 구매 옵션을 선택해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Convertible Reserved Instances",
          "ko": "전환형 예약 인스턴스"
        },
        {
          "k": "B",
          "en": "Standard Reserved Instances",
          "ko": "표준 예약 인스턴스"
        },
        {
          "k": "C",
          "en": "On-Demand Capacity Reservations",
          "ko": "온디맨드 용량 예약"
        },
        {
          "k": "D",
          "en": "Scheduled Reserved Instances",
          "ko": "예약된(Scheduled) 예약 인스턴스"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Convertible RIs** can be exchanged for RIs with a different instance family, OS or tenancy during the term, at a somewhat smaller discount than Standard RIs.",
        "ko": "**전환형 RI**는 약정 기간 중 다른 인스턴스 패밀리, OS, 테넌시의 RI로 교환할 수 있으며, 할인 폭은 표준 RI보다 조금 작습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Cannot change instance family.",
          "ko": "인스턴스 패밀리를 바꿀 수 없습니다."
        },
        "C": {
          "en": "Reserve capacity without a discount by themselves.",
          "ko": "용량만 예약하고 그 자체로는 할인이 없습니다."
        },
        "D": {
          "en": "No longer offered.",
          "ko": "더 이상 제공되지 않습니다."
        }
      }
    },
    {
      "id": "real3-23",
      "number": 23,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "aws:SecureTransport",
        "Encryption in Transit"
      ],
      "question": {
        "en": "An auditor finds that some clients upload objects to a sensitive S3 bucket over plain HTTP. The company must ensure that every request to the bucket uses TLS.\nWhich solution meets this requirement?",
        "ko": "감사인이 일부 클라이언트가 민감한 S3 버킷에 평문 HTTP로 객체를 업로드한다는 것을 발견했습니다. 회사는 버킷에 대한 모든 요청이 TLS를 쓰도록 해야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable default encryption with SSE-S3",
          "ko": "SSE-S3 기본 암호화를 켠다"
        },
        {
          "k": "B",
          "en": "Enable S3 Object Lock",
          "ko": "S3 객체 잠금을 켠다"
        },
        {
          "k": "C",
          "en": "Enable S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration을 켠다"
        },
        {
          "k": "D",
          "en": "Add a bucket policy statement that denies all s3:* actions when aws:SecureTransport is false",
          "ko": "aws:SecureTransport가 false이면 모든 s3:* 작업을 거부하는 버킷 정책 문을 추가한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "The condition key **aws:SecureTransport** is false for plain HTTP requests, so an explicit **Deny** on that condition rejects any non-TLS access.",
        "ko": "조건 키 **aws:SecureTransport**는 평문 HTTP 요청에서 false이므로, 이 조건으로 명시적 **Deny**를 걸면 TLS가 아닌 접근을 모두 거부합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Encrypts data at rest, not in transit.",
          "ko": "저장 데이터만 암호화하고 전송 구간과는 무관합니다."
        },
        "B": {
          "en": "Prevents deletion, unrelated to transport.",
          "ko": "삭제를 막을 뿐 전송과 무관합니다."
        },
        "C": {
          "en": "Does not enforce HTTPS for normal endpoints.",
          "ko": "일반 엔드포인트에 HTTPS를 강제하지 않습니다."
        }
      }
    },
    {
      "id": "real3-24",
      "number": 24,
      "domain": "performance",
      "tags": [
        "Amazon Kinesis Data Streams",
        "Shards",
        "Throughput"
      ],
      "question": {
        "en": "Producers writing to a Kinesis data stream receive ProvisionedThroughputExceededException errors during peak hours. Monitoring shows that incoming data exceeds 1 MB per second per shard, and partition keys are well distributed.\nWhat should a solutions architect do?",
        "ko": "Kinesis 데이터 스트림에 쓰는 생산자가 피크 시간에 ProvisionedThroughputExceededException 오류를 받습니다. 모니터링 결과 들어오는 데이터가 샤드당 초당 1MB를 넘고, 파티션 키는 잘 분산되어 있습니다.\n솔루션스 아키텍트는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the retention period",
          "ko": "보존 기간을 늘린다"
        },
        {
          "k": "B",
          "en": "Add more consumers",
          "ko": "소비자를 늘린다"
        },
        {
          "k": "C",
          "en": "Use fewer partition keys",
          "ko": "파티션 키 수를 줄인다"
        },
        {
          "k": "D",
          "en": "Increase the number of shards (or switch the stream to on-demand capacity mode)",
          "ko": "샤드 수를 늘린다(또는 스트림을 온디맨드 용량 모드로 바꾼다)"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Each shard accepts up to **1 MB/s or 1,000 records/s** for writes. With evenly distributed keys, adding shards (resharding) or using **on-demand mode** raises write capacity.",
        "ko": "샤드 하나는 쓰기를 **초당 1MB 또는 1,000레코드**까지 받습니다. 키가 고르게 분산되어 있으면 샤드를 늘리거나(리샤딩) **온디맨드 모드**를 써서 쓰기 용량을 키웁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Retention does not affect write throughput.",
          "ko": "보존 기간은 쓰기 처리량과 무관합니다."
        },
        "B": {
          "en": "Consumers affect reads, not producer limits.",
          "ko": "소비자는 읽기에 영향을 줄 뿐 생산자 한도와 무관합니다."
        },
        "C": {
          "en": "Concentrates traffic on fewer shards.",
          "ko": "트래픽이 더 적은 샤드에 몰립니다."
        }
      }
    },
    {
      "id": "real3-25",
      "number": 25,
      "domain": "secure",
      "tags": [
        "Client-Side Encryption",
        "Amazon S3",
        "Zero Trust"
      ],
      "question": {
        "en": "A company must store highly confidential files in Amazon S3. Its policy states that AWS must never have access to the plaintext data or to the encryption keys at any time.\nWhich solution meets this requirement?",
        "ko": "회사는 극비 파일을 Amazon S3에 저장해야 합니다. 정책상 AWS는 어떤 경우에도 평문 데이터나 암호화 키에 접근할 수 없어야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "DSSE-KMS",
          "ko": "DSSE-KMS"
        },
        {
          "k": "B",
          "en": "SSE-KMS with a customer managed key",
          "ko": "고객 관리형 키를 쓰는 SSE-KMS"
        },
        {
          "k": "C",
          "en": "Client-side encryption with keys managed in the company's own key management system",
          "ko": "회사 자체 키 관리 시스템의 키로 클라이언트 측 암호화"
        },
        {
          "k": "D",
          "en": "SSE-S3",
          "ko": "SSE-S3"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "With **client-side encryption** using keys kept outside AWS, data is encrypted before it leaves the company, so AWS only ever stores ciphertext.",
        "ko": "AWS 밖에 둔 키로 **클라이언트 측 암호화**를 하면 데이터가 회사를 떠나기 전에 암호화되어, AWS는 암호문만 저장합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Still server-side encryption with keys in AWS.",
          "ko": "여전히 AWS 키를 쓰는 서버 측 암호화입니다."
        },
        "B": {
          "en": "Keys live in AWS KMS and S3 sees plaintext during encryption.",
          "ko": "키가 AWS KMS에 있고 암호화 과정에서 S3가 평문을 봅니다."
        },
        "D": {
          "en": "AWS manages the keys and decrypts on read.",
          "ko": "AWS가 키를 관리하고 읽을 때 복호화합니다."
        }
      }
    },
    {
      "id": "real3-26",
      "number": 26,
      "domain": "resilient",
      "tags": [
        "Amazon Route 53",
        "Multivalue Answer Routing",
        "Health Checks"
      ],
      "question": {
        "en": "A company runs a small UDP-based service on 6 EC2 instances with public IP addresses and no load balancer. Clients should receive several healthy IP addresses in DNS responses so they can retry another IP if one fails.\nWhich Route 53 routing policy should be used?",
        "ko": "회사는 로드 밸런서 없이 퍼블릭 IP가 있는 EC2 인스턴스 6대에서 작은 UDP 서비스를 운영합니다. 클라이언트는 DNS 응답으로 정상 IP 여러 개를 받아, 하나가 실패하면 다른 IP로 재시도할 수 있어야 합니다.\n어떤 Route 53 라우팅 정책을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Multivalue answer routing with a health check on each record",
          "ko": "레코드마다 상태 확인을 둔 다중 값 응답 라우팅"
        },
        {
          "k": "B",
          "en": "Failover routing",
          "ko": "장애 조치 라우팅"
        },
        {
          "k": "C",
          "en": "Geolocation routing",
          "ko": "지리적 위치 라우팅"
        },
        {
          "k": "D",
          "en": "Simple routing with all six IPs in one record",
          "ko": "여섯 IP를 한 레코드에 넣은 단순 라우팅"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Multivalue answer routing** returns up to eight healthy records chosen at random and omits records whose **health checks** fail, providing simple DNS-level availability.",
        "ko": "**다중 값 응답 라우팅**은 정상 레코드를 최대 8개까지 무작위로 반환하고 **상태 확인**에 실패한 레코드는 뺍니다. DNS 수준의 간단한 가용성을 제공합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Supports only one primary and one secondary.",
          "ko": "기본 하나와 보조 하나만 지원합니다."
        },
        "C": {
          "en": "Routes by location, not health of multiple IPs.",
          "ko": "위치 기준이지 여러 IP의 상태 기준이 아닙니다."
        },
        "D": {
          "en": "Simple records cannot use health checks, so dead IPs are returned.",
          "ko": "단순 레코드는 상태 확인을 쓸 수 없어 죽은 IP도 반환됩니다."
        }
      }
    },
    {
      "id": "real3-27",
      "number": 27,
      "domain": "secure",
      "tags": [
        "AWS Secrets Manager",
        "Multi-Region",
        "Secret Replication"
      ],
      "question": {
        "en": "An application runs in active-passive mode across us-east-1 and us-west-2 and reads database credentials from AWS Secrets Manager in us-east-1. During a failover test, the application in us-west-2 could not start because us-east-1 was unavailable.\nWhat should a solutions architect do?",
        "ko": "애플리케이션은 us-east-1과 us-west-2에서 액티브-패시브로 실행되며, us-east-1의 AWS Secrets Manager에서 DB 자격 증명을 읽습니다. 장애 조치 테스트 때 us-east-1을 쓸 수 없어 us-west-2의 애플리케이션이 시작되지 못했습니다.\n솔루션스 아키텍트는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Replicate the secret to us-west-2 with Secrets Manager multi-Region replication, and have the app read the local replica",
          "ko": "Secrets Manager 다중 리전 복제로 보안 암호를 us-west-2에 복제하고 앱이 로컬 복제본을 읽게 한다"
        },
        {
          "k": "B",
          "en": "Copy the secret value to Parameter Store manually",
          "ko": "보안 암호 값을 Parameter Store에 수동 복사한다"
        },
        {
          "k": "C",
          "en": "Hard-code the credentials in the us-west-2 deployment",
          "ko": "us-west-2 배포에 자격 증명을 하드코딩한다"
        },
        {
          "k": "D",
          "en": "Increase the Secrets Manager API quota",
          "ko": "Secrets Manager API 할당량을 늘린다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Secret replication** keeps read-only replicas in other Regions in sync, including rotated values, so each Region can read its local copy independently.",
        "ko": "**보안 암호 복제**는 교체된 값까지 포함해 다른 리전의 읽기 전용 복제본을 동기화하므로, 각 리전이 로컬 사본을 독립적으로 읽을 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Manual copy breaks when the secret rotates.",
          "ko": "보안 암호가 교체되면 수동 사본이 맞지 않게 됩니다."
        },
        "C": {
          "en": "Insecure.",
          "ko": "안전하지 않습니다."
        },
        "D": {
          "en": "Quota is not the problem.",
          "ko": "할당량은 문제가 아닙니다."
        }
      }
    },
    {
      "id": "real3-28",
      "number": 28,
      "domain": "cost",
      "tags": [
        "AWS Direct Connect",
        "Data Transfer Out",
        "Hybrid"
      ],
      "question": {
        "en": "A company transfers about 300 TB per month from AWS back to its on-premises data center over the internet, and the data transfer out charges are high. The transfer volume is steady and expected to continue for years.\nWhich solution will reduce data transfer costs?",
        "ko": "회사는 매월 약 300TB를 인터넷으로 AWS에서 온프레미스 데이터 센터로 보내며, 데이터 송신 요금이 높습니다. 전송량은 꾸준하고 몇 년간 계속될 예정입니다.\n데이터 전송 비용을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a Site-to-Site VPN",
          "ko": "Site-to-Site VPN을 쓴다"
        },
        {
          "k": "B",
          "en": "Use an AWS Direct Connect connection",
          "ko": "AWS Direct Connect 연결을 쓴다"
        },
        {
          "k": "C",
          "en": "Use S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration을 쓴다"
        },
        {
          "k": "D",
          "en": "Use AWS Snowball every month",
          "ko": "매월 AWS Snowball을 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Data transfer out over **Direct Connect** is billed at lower per-GB rates than internet egress, so at steady high volumes the savings outweigh the port-hour cost.",
        "ko": "**Direct Connect**를 통한 데이터 송신은 인터넷 송신보다 GB당 요금이 낮아, 꾸준한 대용량이라면 포트 시간 비용보다 절감액이 큽니다."
      },
      "why_wrong": {
        "A": {
          "en": "VPN traffic is billed at internet egress rates.",
          "ko": "VPN 트래픽은 인터넷 송신 요금으로 과금됩니다."
        },
        "C": {
          "en": "Adds cost and is for uploads to S3.",
          "ko": "비용이 늘고 S3 업로드용입니다."
        },
        "D": {
          "en": "Monthly device shipping for ongoing transfers is impractical.",
          "ko": "매월 장치를 배송하는 것은 지속 전송에 비현실적입니다."
        }
      }
    },
    {
      "id": "real3-29",
      "number": 29,
      "domain": "performance",
      "tags": [
        "Choose two",
        "AWS Lambda",
        "Amazon RDS Proxy",
        "Connection Management"
      ],
      "question": {
        "en": "A Lambda function behind API Gateway queries an Aurora PostgreSQL database. During traffic spikes, thousands of concurrent invocations open new connections, the database runs out of connections, and latency rises sharply.\nWhich actions will improve performance? (Choose two.)",
        "ko": "API Gateway 뒤의 Lambda 함수가 Aurora PostgreSQL을 쿼리합니다. 트래픽 급증 때 수천 개의 동시 호출이 새 연결을 열어 DB 연결이 바닥나고 지연이 급격히 늘어납니다.\n성능을 개선하는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Create the database connection outside the handler so warm invocations reuse it",
          "ko": "핸들러 밖에서 DB 연결을 만들어 웜 호출이 재사용하게 한다"
        },
        {
          "k": "B",
          "en": "Disable the Aurora reader instances",
          "ko": "Aurora 리더 인스턴스를 끈다"
        },
        {
          "k": "C",
          "en": "Open and close a new connection inside every invocation",
          "ko": "호출마다 새 연결을 열고 닫는다"
        },
        {
          "k": "D",
          "en": "Connect through Amazon RDS Proxy to pool and share database connections",
          "ko": "Amazon RDS Proxy를 거쳐 DB 연결을 풀링하고 공유한다"
        },
        {
          "k": "E",
          "en": "Increase the Lambda timeout",
          "ko": "Lambda 제한 시간을 늘린다"
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "**RDS Proxy** pools connections so many functions share a small number of database connections. Initializing the connection **outside the handler** lets each execution environment reuse it.",
        "ko": "**RDS Proxy**는 연결을 풀링해 많은 함수가 적은 수의 DB 연결을 공유하게 합니다. **핸들러 밖에서** 연결을 초기화하면 실행 환경마다 연결을 재사용합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Reduces capacity.",
          "ko": "용량만 줄어듭니다."
        },
        "C": {
          "en": "This is the cause of the connection storm.",
          "ko": "이것이 연결 폭주의 원인입니다."
        },
        "E": {
          "en": "Does not reduce connections.",
          "ko": "연결 수가 줄지 않습니다."
        }
      }
    },
    {
      "id": "real3-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "AWS Transfer Family",
        "SFTP",
        "Managed Service"
      ],
      "question": {
        "en": "Partners upload daily files to the company over SFTP to a single on-premises server that is a frequent point of failure. The company wants a highly available, fully managed SFTP endpoint that stores files in Amazon S3, without changing the partners' SFTP clients.\nWhich solution meets these requirements?",
        "ko": "파트너들은 매일 SFTP로 온프레미스 서버 한 대에 파일을 올리는데, 이 서버가 자주 장애 지점이 됩니다. 파트너의 SFTP 클라이언트를 바꾸지 않고, 파일을 Amazon S3에 저장하는 고가용성 완전 관리형 SFTP 엔드포인트를 원합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS DataSync",
          "ko": "AWS DataSync"
        },
        {
          "k": "B",
          "en": "Amazon S3 Transfer Acceleration",
          "ko": "Amazon S3 Transfer Acceleration"
        },
        {
          "k": "C",
          "en": "AWS Transfer Family SFTP server with Amazon S3 as storage",
          "ko": "Amazon S3를 스토리지로 쓰는 AWS Transfer Family SFTP 서버"
        },
        {
          "k": "D",
          "en": "An SFTP server on an EC2 instance with an Elastic IP",
          "ko": "탄력적 IP가 있는 EC2 인스턴스의 SFTP 서버"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS Transfer Family** provides a managed, multi-AZ SFTP/FTPS/FTP endpoint that writes directly to **S3** or EFS; partners keep their existing clients.",
        "ko": "**AWS Transfer Family**는 **S3**나 EFS에 직접 쓰는 관리형 다중 AZ SFTP/FTPS/FTP 엔드포인트를 제공하며, 파트너는 기존 클라이언트를 그대로 씁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Moves data between storage systems; not an SFTP endpoint for partners.",
          "ko": "스토리지 간 데이터 이동용이지 파트너용 SFTP 엔드포인트가 아닙니다."
        },
        "B": {
          "en": "Not SFTP.",
          "ko": "SFTP가 아닙니다."
        },
        "D": {
          "en": "Still a single self-managed server.",
          "ko": "여전히 직접 관리하는 서버 한 대입니다."
        }
      }
    },
    {
      "id": "real3-31",
      "number": 31,
      "domain": "cost",
      "tags": [
        "Amazon Redshift Serverless",
        "Intermittent Analytics"
      ],
      "question": {
        "en": "A marketing team runs analytics on Amazon Redshift for a few hours at the start of each month. The rest of the time the provisioned cluster sits idle, but the team wants to keep its Redshift SQL and tools.\nWhich solution is MOST cost-effective?",
        "ko": "마케팅팀은 매월 초 몇 시간만 Amazon Redshift로 분석을 합니다. 나머지 시간에는 프로비저닝된 클러스터가 놀지만, 팀은 Redshift SQL과 도구를 계속 쓰고 싶어 합니다.\n가장 비용 효율적인 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Buy Redshift reserved nodes",
          "ko": "Redshift 예약 노드를 구매한다"
        },
        {
          "k": "B",
          "en": "Move the workload to Amazon Redshift Serverless",
          "ko": "워크로드를 Amazon Redshift Serverless로 옮긴다"
        },
        {
          "k": "C",
          "en": "Add more nodes so queries finish faster",
          "ko": "쿼리가 빨리 끝나도록 노드를 늘린다"
        },
        {
          "k": "D",
          "en": "Move the data to Amazon RDS",
          "ko": "데이터를 Amazon RDS로 옮긴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Redshift Serverless** charges only for compute used while queries run, so a workload active a few hours a month costs far less than an always-on cluster.",
        "ko": "**Redshift Serverless**는 쿼리가 실행되는 동안 쓴 컴퓨팅만 과금하므로, 한 달에 몇 시간만 쓰는 워크로드는 상시 클러스터보다 훨씬 쌉니다."
      },
      "why_wrong": {
        "A": {
          "en": "Commits to paying for idle time.",
          "ko": "놀고 있는 시간까지 약정하게 됩니다."
        },
        "C": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        },
        "D": {
          "en": "Not a data warehouse; changes tools and performance.",
          "ko": "데이터 웨어하우스가 아니라 도구와 성능이 달라집니다."
        }
      }
    },
    {
      "id": "real3-32",
      "number": 32,
      "domain": "secure",
      "tags": [
        "Amazon Detective",
        "Investigation",
        "Root Cause Analysis"
      ],
      "question": {
        "en": "GuardDuty reported that an EC2 instance communicated with a cryptocurrency mining domain. The security team needs to quickly investigate related activity over the past weeks, such as which IAM roles and IP addresses interacted with the instance, using visualizations instead of writing log queries.\nWhich service should they use?",
        "ko": "GuardDuty가 EC2 인스턴스가 암호화폐 채굴 도메인과 통신했다고 보고했습니다. 보안팀은 로그 쿼리를 작성하지 않고 시각화를 통해, 지난 몇 주간 어떤 IAM 역할과 IP가 이 인스턴스와 상호작용했는지 같은 관련 활동을 빠르게 조사해야 합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Config",
          "ko": "AWS Config"
        },
        {
          "k": "B",
          "en": "Amazon Inspector",
          "ko": "Amazon Inspector"
        },
        {
          "k": "C",
          "en": "Amazon Detective",
          "ko": "Amazon Detective"
        },
        {
          "k": "D",
          "en": "Amazon Macie",
          "ko": "Amazon Macie"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Detective** automatically builds a behavior graph from CloudTrail, VPC Flow Logs and GuardDuty findings, so analysts can visually trace the scope and root cause of an incident.",
        "ko": "**Detective**는 CloudTrail, VPC 흐름 로그, GuardDuty 탐지 결과로 행동 그래프를 자동으로 만들어, 분석가가 사고의 범위와 근본 원인을 시각적으로 추적할 수 있게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Configuration history, not activity investigation.",
          "ko": "구성 이력이지 활동 조사가 아닙니다."
        },
        "B": {
          "en": "Vulnerability scanning.",
          "ko": "취약점 스캔입니다."
        },
        "D": {
          "en": "Sensitive data discovery.",
          "ko": "민감 데이터 검색입니다."
        }
      }
    },
    {
      "id": "real3-33",
      "number": 33,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Amazon S3 Event Notifications",
        "Amazon SQS",
        "Durable Processing"
      ],
      "question": {
        "en": "S3 event notifications invoke a Lambda function directly for every uploaded file. During large bulk uploads, the function is throttled and some events are dropped after retries. The company needs every upload to be processed eventually, and failures kept for inspection.\nWhich actions should be taken? (Choose two.)",
        "ko": "S3 이벤트 알림이 업로드된 파일마다 Lambda 함수를 직접 호출합니다. 대량 업로드 때 함수가 스로틀링되어 재시도 후 일부 이벤트가 버려집니다. 모든 업로드가 결국 처리되어야 하고, 실패 건은 조사용으로 보관해야 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Send S3 event notifications to an SQS queue and configure the queue as the Lambda event source",
          "ko": "S3 이벤트 알림을 SQS 대기열로 보내고, 그 대기열을 Lambda 이벤트 소스로 구성한다"
        },
        {
          "k": "B",
          "en": "Reduce the Lambda function's memory",
          "ko": "Lambda 함수 메모리를 줄인다"
        },
        {
          "k": "C",
          "en": "Set the Lambda reserved concurrency to 0",
          "ko": "Lambda 예약된 동시성을 0으로 설정한다"
        },
        {
          "k": "D",
          "en": "Enable S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration을 켠다"
        },
        {
          "k": "E",
          "en": "Configure a dead-letter queue on the SQS queue with an appropriate maxReceiveCount",
          "ko": "SQS 대기열에 적절한 maxReceiveCount의 배달 못한 편지 대기열을 구성한다"
        }
      ],
      "answer": [
        "A",
        "E"
      ],
      "explanation": {
        "en": "An **SQS queue** stores events durably (up to 14 days) so throttling only delays processing. A **dead-letter queue** captures messages that repeatedly fail for later inspection.",
        "ko": "**SQS 대기열**은 이벤트를 최대 14일간 안전하게 보관하므로 스로틀링은 처리를 늦출 뿐입니다. **배달 못한 편지 대기열**은 반복 실패한 메시지를 나중에 조사하도록 보관합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Does not fix throttling.",
          "ko": "스로틀링을 해결하지 못합니다."
        },
        "C": {
          "en": "Stops the function from running at all.",
          "ko": "함수가 아예 실행되지 않습니다."
        },
        "D": {
          "en": "Unrelated to event delivery.",
          "ko": "이벤트 전달과 무관합니다."
        }
      }
    },
    {
      "id": "real3-34",
      "number": 34,
      "domain": "performance",
      "tags": [
        "Amazon DynamoDB",
        "Global Secondary Index",
        "Access Patterns"
      ],
      "question": {
        "en": "A DynamoDB table of users has user_id as the partition key. A new feature must look up users by email address quickly. Currently the application scans the whole table, which is slow and expensive.\nWhat should be done?",
        "ko": "사용자 DynamoDB 테이블의 파티션 키는 user_id입니다. 새 기능은 이메일 주소로 사용자를 빠르게 조회해야 합니다. 현재는 테이블 전체를 Scan해서 느리고 비쌉니다.\n무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable DAX",
          "ko": "DAX를 켠다"
        },
        {
          "k": "B",
          "en": "Add a local secondary index on email",
          "ko": "email에 로컬 보조 인덱스를 추가한다"
        },
        {
          "k": "C",
          "en": "Increase read capacity",
          "ko": "읽기 용량을 늘린다"
        },
        {
          "k": "D",
          "en": "Create a global secondary index with email as the partition key and query it",
          "ko": "email을 파티션 키로 하는 글로벌 보조 인덱스를 만들고 쿼리한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **GSI** can use a different partition key (email), so lookups become efficient `Query` calls instead of full scans. GSIs can be added to existing tables.",
        "ko": "**GSI**는 다른 파티션 키(email)를 쓸 수 있어, 전체 Scan 대신 효율적인 `Query`로 조회합니다. GSI는 기존 테이블에도 추가할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Caching does not make scans efficient.",
          "ko": "캐싱으로 Scan이 효율적이 되지 않습니다."
        },
        "B": {
          "en": "An LSI shares the table's partition key and must be created with the table.",
          "ko": "LSI는 테이블과 같은 파티션 키를 쓰고 테이블 생성 시에만 만들 수 있습니다."
        },
        "C": {
          "en": "Scans stay slow and costly.",
          "ko": "Scan은 여전히 느리고 비쌉니다."
        }
      }
    },
    {
      "id": "real3-35",
      "number": 35,
      "domain": "performance",
      "tags": [
        "Amazon EFS",
        "Elastic Throughput",
        "Spiky Workloads"
      ],
      "question": {
        "en": "A machine learning team uses Amazon EFS for shared training data. Workloads are spiky: idle most of the day, then hundreds of instances read at several GB/s for short periods. With bursting throughput, the file system runs out of burst credits and slows down.\nWhich change should be made?",
        "ko": "머신러닝팀은 공유 학습 데이터에 Amazon EFS를 씁니다. 워크로드는 들쭉날쭉해서 하루 대부분은 놀다가, 짧은 기간 동안 인스턴스 수백 대가 수 GB/s로 읽습니다. 버스팅 처리량 모드에서는 버스트 크레딧이 바닥나 느려집니다.\n어떤 변경을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add more data to earn more burst credits",
          "ko": "버스트 크레딧을 더 얻으려고 데이터를 더 넣는다"
        },
        {
          "k": "B",
          "en": "Switch the file system to Elastic throughput mode",
          "ko": "파일 시스템을 Elastic 처리량 모드로 바꾼다"
        },
        {
          "k": "C",
          "en": "Use EFS One Zone",
          "ko": "EFS One Zone을 쓴다"
        },
        {
          "k": "D",
          "en": "Move to EBS gp3 volumes",
          "ko": "EBS gp3 볼륨으로 옮긴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Elastic throughput** scales automatically with the workload and charges for the throughput used, which suits spiky, unpredictable access.",
        "ko": "**Elastic 처리량**은 워크로드에 따라 자동으로 확장되고 사용한 처리량만큼 과금되어, 들쭉날쭉하고 예측하기 어려운 접근에 맞습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Wasteful and indirect.",
          "ko": "낭비이고 우회적인 방법입니다."
        },
        "C": {
          "en": "Lowers availability, not throughput limits.",
          "ko": "가용성만 낮아지고 처리량 한계는 그대로입니다."
        },
        "D": {
          "en": "EBS cannot be shared by hundreds of instances.",
          "ko": "EBS는 인스턴스 수백 대가 공유할 수 없습니다."
        }
      }
    },
    {
      "id": "real3-36",
      "number": 36,
      "domain": "secure",
      "tags": [
        "AWS Control Tower",
        "Landing Zone",
        "Guardrails"
      ],
      "question": {
        "en": "A company is starting its AWS journey and wants to set up a secure multi-account environment quickly, following AWS best practices, with centralized logging, preventive and detective guardrails, and an automated way to create new accounts.\nWhich service should be used?",
        "ko": "AWS를 처음 도입하는 회사는 AWS 모범 사례에 따라 중앙 로깅, 예방·탐지 가드레일, 새 계정 자동 생성 기능을 갖춘 안전한 다중 계정 환경을 빠르게 구축하려 합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Config only",
          "ko": "AWS Config만"
        },
        {
          "k": "B",
          "en": "AWS Service Catalog only",
          "ko": "AWS Service Catalog만"
        },
        {
          "k": "C",
          "en": "AWS Control Tower",
          "ko": "AWS Control Tower"
        },
        {
          "k": "D",
          "en": "AWS IAM Identity Center only",
          "ko": "AWS IAM Identity Center만"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Control Tower** sets up a **landing zone** with Organizations, log archive and audit accounts, **controls (guardrails)** built on SCPs and Config, and **Account Factory** for new accounts.",
        "ko": "**Control Tower**는 Organizations, 로그 아카이브·감사 계정, SCP와 Config 기반 **컨트롤(가드레일)**, 새 계정용 **Account Factory**를 갖춘 **랜딩 존**을 구성합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Detective rules only, no account setup.",
          "ko": "탐지 규칙만 있고 계정 구성은 없습니다."
        },
        "B": {
          "en": "Distributes approved products, not a full landing zone.",
          "ko": "승인된 제품을 배포할 뿐 랜딩 존 전체가 아닙니다."
        },
        "D": {
          "en": "Handles sign-in only.",
          "ko": "로그인만 처리합니다."
        }
      }
    },
    {
      "id": "real3-37",
      "number": 37,
      "domain": "cost",
      "tags": [
        "Amazon EMR",
        "Spot Instances",
        "Task Nodes"
      ],
      "question": {
        "en": "A company runs a large daily Amazon EMR Spark job. The cluster uses On-Demand Instances for all nodes. The job can tolerate losing some processing capacity, but losing HDFS data or the primary node would fail the job.\nWhich configuration is MOST cost-effective?",
        "ko": "회사는 매일 대규모 Amazon EMR Spark 작업을 실행합니다. 클러스터의 모든 노드가 온디맨드 인스턴스입니다. 작업은 처리 용량 일부를 잃어도 되지만, HDFS 데이터나 프라이머리 노드를 잃으면 실패합니다.\n가장 비용 효율적인 구성은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "All nodes on Dedicated Hosts",
          "ko": "모든 노드를 전용 호스트로"
        },
        {
          "k": "B",
          "en": "All nodes on Spot Instances",
          "ko": "모든 노드를 스팟 인스턴스로"
        },
        {
          "k": "C",
          "en": "Primary node on Spot, others On-Demand",
          "ko": "프라이머리 노드는 스팟, 나머지는 온디맨드"
        },
        {
          "k": "D",
          "en": "Primary and core nodes On-Demand, task nodes on Spot Instances",
          "ko": "프라이머리·코어 노드는 온디맨드, 태스크 노드는 스팟 인스턴스"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Task nodes** only provide compute and store no HDFS data, so running them on **Spot** saves money safely while On-Demand primary and core nodes protect the job.",
        "ko": "**태스크 노드**는 컴퓨팅만 하고 HDFS 데이터를 저장하지 않으므로 **스팟**으로 돌려도 안전하게 절감됩니다. 프라이머리·코어 노드는 온디맨드로 작업을 보호합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Most expensive.",
          "ko": "가장 비쌉니다."
        },
        "B": {
          "en": "Losing core or primary nodes would fail the job.",
          "ko": "코어나 프라이머리 노드를 잃으면 작업이 실패합니다."
        },
        "C": {
          "en": "Interrupting the primary node kills the cluster.",
          "ko": "프라이머리 노드가 중단되면 클러스터가 끝납니다."
        }
      }
    },
    {
      "id": "real3-38",
      "number": 38,
      "domain": "secure",
      "tags": [
        "Amazon EKS",
        "IAM Roles for Service Accounts",
        "Pod Identity"
      ],
      "question": {
        "en": "Pods running on an Amazon EKS cluster need to access different AWS services: one pod needs S3 read access and another needs DynamoDB write access. Currently all pods use the node's instance role, which has both permissions.\nHow should permissions be granted following least privilege?",
        "ko": "Amazon EKS 클러스터의 파드가 서로 다른 AWS 서비스에 접근해야 합니다. 한 파드는 S3 읽기, 다른 파드는 DynamoDB 쓰기가 필요합니다. 현재 모든 파드가 두 권한을 다 가진 노드 인스턴스 역할을 씁니다.\n최소 권한에 따라 권한을 어떻게 부여해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use EKS Pod Identity or IAM roles for service accounts (IRSA) to give each workload its own IAM role",
          "ko": "EKS Pod Identity나 서비스 계정용 IAM 역할(IRSA)로 워크로드마다 자체 IAM 역할을 준다"
        },
        {
          "k": "B",
          "en": "Keep the node role and restrict access with Kubernetes network policies",
          "ko": "노드 역할을 유지하고 Kubernetes 네트워크 정책으로 제한한다"
        },
        {
          "k": "C",
          "en": "Store IAM user access keys in Kubernetes secrets",
          "ko": "IAM 사용자 액세스 키를 Kubernetes 시크릿에 저장한다"
        },
        {
          "k": "D",
          "en": "Run each pod on a separate node group with its own instance role",
          "ko": "파드마다 자체 인스턴스 역할이 있는 별도 노드 그룹에서 실행한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**EKS Pod Identity** and **IRSA** map a Kubernetes service account to an IAM role, so each pod gets temporary credentials for only its own permissions.",
        "ko": "**EKS Pod Identity**와 **IRSA**는 Kubernetes 서비스 계정을 IAM 역할에 연결해, 각 파드가 자기 권한만 있는 임시 자격 증명을 받게 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Network policies do not limit AWS API permissions.",
          "ko": "네트워크 정책은 AWS API 권한을 제한하지 않습니다."
        },
        "C": {
          "en": "Long-term keys are insecure.",
          "ko": "장기 키는 안전하지 않습니다."
        },
        "D": {
          "en": "Wasteful and hard to manage.",
          "ko": "낭비가 크고 관리가 어렵습니다."
        }
      }
    },
    {
      "id": "real3-39",
      "number": 39,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Monolith",
        "Amazon RDS Multi-AZ",
        "High Availability"
      ],
      "question": {
        "en": "A company's web application and its MySQL database both run on a single EC2 instance. An outage of that instance takes the whole application down. The company wants high availability with minimal application changes.\nWhich actions should be taken? (Choose two.)",
        "ko": "회사의 웹 애플리케이션과 MySQL DB가 모두 EC2 인스턴스 하나에서 실행됩니다. 그 인스턴스가 중단되면 애플리케이션 전체가 멈춥니다. 애플리케이션 변경을 최소화하면서 고가용성을 원합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Run the web tier in an Auto Scaling group across multiple AZs behind an Application Load Balancer",
          "ko": "웹 계층을 ALB 뒤에서 여러 AZ에 걸친 Auto Scaling 그룹으로 실행한다"
        },
        {
          "k": "B",
          "en": "Take hourly EBS snapshots of the instance",
          "ko": "인스턴스의 EBS 스냅샷을 매시간 만든다"
        },
        {
          "k": "C",
          "en": "Move the instance to a larger instance type",
          "ko": "더 큰 인스턴스 유형으로 옮긴다"
        },
        {
          "k": "D",
          "en": "Add a second database on the same instance",
          "ko": "같은 인스턴스에 두 번째 DB를 추가한다"
        },
        {
          "k": "E",
          "en": "Migrate the database to Amazon RDS for MySQL with Multi-AZ",
          "ko": "DB를 다중 AZ Amazon RDS for MySQL로 마이그레이션한다"
        }
      ],
      "answer": [
        "A",
        "E"
      ],
      "explanation": {
        "en": "Separating the tiers removes the single point of failure: **RDS Multi-AZ** handles database failover, and a **multi-AZ Auto Scaling group behind an ALB** keeps the web tier available.",
        "ko": "계층을 분리하면 단일 장애 지점이 사라집니다. **RDS 다중 AZ**가 DB 장애 조치를 맡고, **ALB 뒤의 다중 AZ Auto Scaling 그룹**이 웹 계층 가용성을 유지합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Backups need manual restore and do not provide availability.",
          "ko": "백업은 수동 복원이 필요해 가용성을 주지 않습니다."
        },
        "C": {
          "en": "Still a single instance.",
          "ko": "여전히 인스턴스 하나입니다."
        },
        "D": {
          "en": "Same instance, same failure.",
          "ko": "같은 인스턴스라 같이 장애가 납니다."
        }
      }
    },
    {
      "id": "real3-40",
      "number": 40,
      "domain": "secure",
      "tags": [
        "IAM Policy Evaluation",
        "Explicit Deny",
        "Service Control Policy"
      ],
      "question": {
        "en": "A developer's IAM user has a policy that allows ec2:* on all resources. When the developer tries to launch an instance in ap-southeast-1, the request is denied. The account belongs to an organization.\nWhat is the MOST likely reason?",
        "ko": "개발자 IAM 사용자에게 모든 리소스에 ec2:*를 허용하는 정책이 있습니다. 개발자가 ap-southeast-1에서 인스턴스를 시작하려 하자 요청이 거부되었습니다. 이 계정은 조직에 속해 있습니다.\n가장 가능성 높은 이유는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "IAM policies do not apply in ap-southeast-1",
          "ko": "IAM 정책은 ap-southeast-1에 적용되지 않는다"
        },
        {
          "k": "B",
          "en": "The user needs to enable MFA first",
          "ko": "사용자가 먼저 MFA를 켜야 한다"
        },
        {
          "k": "C",
          "en": "ec2:* does not include RunInstances",
          "ko": "ec2:*에는 RunInstances가 포함되지 않는다"
        },
        {
          "k": "D",
          "en": "An SCP applied to the account explicitly denies or does not allow actions in that Region",
          "ko": "계정에 적용된 SCP가 그 리전의 작업을 명시적으로 거부하거나 허용하지 않는다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Permissions are the intersection of all policy types. An **explicit deny** anywhere, or an **SCP** that does not allow the action, overrides any allow in identity policies.",
        "ko": "권한은 모든 정책 유형의 교집합입니다. 어디에서든 **명시적 거부**가 있거나 **SCP**가 작업을 허용하지 않으면 자격 증명 정책의 허용보다 우선합니다."
      },
      "why_wrong": {
        "A": {
          "en": "IAM is global.",
          "ko": "IAM은 글로벌 서비스입니다."
        },
        "B": {
          "en": "Nothing in the scenario requires MFA.",
          "ko": "시나리오에 MFA 요구가 없습니다."
        },
        "C": {
          "en": "ec2:* includes all EC2 actions.",
          "ko": "ec2:*는 모든 EC2 작업을 포함합니다."
        }
      }
    },
    {
      "id": "real3-41",
      "number": 41,
      "domain": "resilient",
      "tags": [
        "AWS CloudFormation",
        "Infrastructure as Code",
        "Pilot Light"
      ],
      "question": {
        "en": "A company uses a pilot light DR strategy: its database is replicated to a second Region, but the application servers, load balancers and networking there must be created only during a disaster. Recreating them manually took 6 hours in the last test.\nHow can the company reduce recovery time MOST reliably?",
        "ko": "회사는 파일럿 라이트 DR 전략을 씁니다. DB는 두 번째 리전으로 복제되지만, 그곳의 애플리케이션 서버, 로드 밸런서, 네트워크는 재해 때만 만들어야 합니다. 지난 테스트에서 수동으로 다시 만드는 데 6시간이 걸렸습니다.\n복구 시간을 가장 확실하게 줄이는 방법은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Write a detailed runbook for engineers",
          "ko": "엔지니어용 상세 런북을 작성한다"
        },
        {
          "k": "B",
          "en": "Define the infrastructure in AWS CloudFormation templates (with AMIs copied to the DR Region) and deploy the stack during failover",
          "ko": "인프라를 AWS CloudFormation 템플릿으로 정의하고(AMI는 DR 리전에 복사) 장애 조치 때 스택을 배포한다"
        },
        {
          "k": "C",
          "en": "Keep the full production stack running in the DR Region",
          "ko": "DR 리전에 전체 운영 스택을 계속 실행한다"
        },
        {
          "k": "D",
          "en": "Take more frequent database snapshots",
          "ko": "DB 스냅샷을 더 자주 만든다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Infrastructure as code** recreates the whole environment consistently in minutes. Keeping the **AMIs and templates ready** in the DR Region is a core part of a pilot light strategy.",
        "ko": "**코드형 인프라**는 전체 환경을 몇 분 안에 일관되게 다시 만듭니다. DR 리전에 **AMI와 템플릿을 준비**해 두는 것이 파일럿 라이트 전략의 핵심입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Still manual and slow.",
          "ko": "여전히 수동이고 느립니다."
        },
        "C": {
          "en": "That is multi-site, a much more expensive strategy.",
          "ko": "그건 다중 사이트로, 훨씬 비싼 전략입니다."
        },
        "D": {
          "en": "The database is already replicated; the delay is infrastructure.",
          "ko": "DB는 이미 복제되어 있고 지연 원인은 인프라입니다."
        }
      }
    },
    {
      "id": "real3-42",
      "number": 42,
      "domain": "cost",
      "tags": [
        "NAT Gateway",
        "Development Environment",
        "Cost Trade-Off"
      ],
      "question": {
        "en": "A development VPC uses three NAT gateways, one per Availability Zone, mirroring production. Development workloads do not need high availability and traffic is light.\nWhich change reduces cost while keeping outbound internet access?",
        "ko": "개발 VPC는 운영 환경을 따라 가용 영역마다 NAT 게이트웨이를 하나씩, 총 3개 씁니다. 개발 워크로드는 고가용성이 필요 없고 트래픽도 적습니다.\n아웃바운드 인터넷 접근을 유지하면서 비용을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Remove all NAT gateways",
          "ko": "NAT 게이트웨이를 모두 제거한다"
        },
        {
          "k": "B",
          "en": "Use a single NAT gateway and route all private subnets to it",
          "ko": "NAT 게이트웨이 하나만 쓰고 모든 프라이빗 서브넷을 그쪽으로 라우팅한다"
        },
        {
          "k": "C",
          "en": "Replace the NAT gateways with internet gateways",
          "ko": "NAT 게이트웨이를 인터넷 게이트웨이로 바꾼다"
        },
        {
          "k": "D",
          "en": "Add a NAT gateway per subnet",
          "ko": "서브넷마다 NAT 게이트웨이를 추가한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Each NAT gateway has an hourly charge. For non-critical environments, **one shared NAT gateway** trades AZ resilience for lower cost (cross-AZ data charges apply but are small at low traffic).",
        "ko": "NAT 게이트웨이마다 시간당 요금이 있습니다. 중요하지 않은 환경에서는 **하나를 공유**해 AZ 복원력 대신 비용을 줄입니다(AZ 간 데이터 요금이 붙지만 트래픽이 적으면 미미합니다)."
      },
      "why_wrong": {
        "A": {
          "en": "Breaks outbound access.",
          "ko": "아웃바운드 접근이 끊깁니다."
        },
        "C": {
          "en": "A VPC has one internet gateway, and private instances would need public IPs.",
          "ko": "VPC에는 인터넷 게이트웨이가 하나뿐이고, 프라이빗 인스턴스에 퍼블릭 IP가 필요해집니다."
        },
        "D": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        }
      }
    },
    {
      "id": "real3-43",
      "number": 43,
      "domain": "performance",
      "tags": [
        "Amazon Redshift Spectrum",
        "Data Lake",
        "Query S3"
      ],
      "question": {
        "en": "A company keeps recent data in Amazon Redshift and years of historical data in S3 in Parquet format. Analysts want to join current and historical data in a single SQL query without loading the historical data into Redshift.\nWhich feature should be used?",
        "ko": "회사는 최근 데이터를 Amazon Redshift에, 수년간의 과거 데이터를 Parquet 형식으로 S3에 보관합니다. 분석가는 과거 데이터를 Redshift에 적재하지 않고 현재·과거 데이터를 하나의 SQL 쿼리로 조인하려 합니다.\n어떤 기능을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Glue DataBrew",
          "ko": "AWS Glue DataBrew"
        },
        {
          "k": "B",
          "en": "Redshift COPY command",
          "ko": "Redshift COPY 명령"
        },
        {
          "k": "C",
          "en": "Amazon Redshift Spectrum with external tables",
          "ko": "외부 테이블을 쓰는 Amazon Redshift Spectrum"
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
        "en": "**Redshift Spectrum** queries data in S3 through **external tables** and can join it with local Redshift tables in the same query, without loading.",
        "ko": "**Redshift Spectrum**은 **외부 테이블**로 S3 데이터를 쿼리하며, 적재 없이 같은 쿼리에서 Redshift 로컬 테이블과 조인할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Visual data preparation tool.",
          "ko": "시각적 데이터 준비 도구입니다."
        },
        "B": {
          "en": "COPY loads data, which they want to avoid.",
          "ko": "COPY는 데이터를 적재하는데, 그것을 피하려는 것입니다."
        },
        "D": {
          "en": "Filters a single object; cannot join with Redshift.",
          "ko": "객체 하나를 필터링할 뿐 Redshift와 조인할 수 없습니다."
        }
      }
    },
    {
      "id": "real3-44",
      "number": 44,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Key Rotation",
        "Customer Managed Key"
      ],
      "question": {
        "en": "A company encrypts data with a customer managed KMS key. A new policy requires the key material to be rotated automatically at least once a year, without re-encrypting existing data or changing applications.\nWhat should a solutions architect do?",
        "ko": "회사는 고객 관리형 KMS 키로 데이터를 암호화합니다. 새 정책은 기존 데이터를 다시 암호화하거나 애플리케이션을 바꾸지 않고, 키 구성 요소를 최소 1년에 한 번 자동 교체하라고 요구합니다.\n솔루션스 아키텍트는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable automatic key rotation on the customer managed key",
          "ko": "고객 관리형 키에 자동 키 교체를 켠다"
        },
        {
          "k": "B",
          "en": "Import new key material manually every year",
          "ko": "매년 키 구성 요소를 수동으로 가져온다"
        },
        {
          "k": "C",
          "en": "Create a new key every year and update all applications",
          "ko": "매년 새 키를 만들고 모든 애플리케이션을 수정한다"
        },
        {
          "k": "D",
          "en": "Use an AWS managed key instead",
          "ko": "대신 AWS 관리형 키를 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Automatic rotation** creates new key material on a schedule (yearly by default, configurable) while keeping the same key ID. KMS keeps old material to decrypt existing data, so nothing needs to change.",
        "ko": "**자동 교체**는 같은 키 ID를 유지하면서 일정(기본 매년, 변경 가능)에 따라 새 키 구성 요소를 만듭니다. KMS가 이전 구성 요소도 보관해 기존 데이터를 복호화하므로 바꿀 것이 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Imported key material cannot be rotated automatically and needs manual work.",
          "ko": "가져온 키 구성 요소는 자동 교체가 안 되고 수작업이 필요합니다."
        },
        "C": {
          "en": "Requires application changes.",
          "ko": "애플리케이션을 수정해야 합니다."
        },
        "D": {
          "en": "Loses control of key policy; the requirement is about the company's key.",
          "ko": "키 정책 통제를 잃고, 요구 사항은 회사 키에 관한 것입니다."
        }
      }
    },
    {
      "id": "real3-45",
      "number": 45,
      "domain": "resilient",
      "tags": [
        "Amazon API Gateway",
        "Amazon SQS",
        "Write Buffering"
      ],
      "question": {
        "en": "A REST API in API Gateway writes incoming survey responses directly to a database through Lambda. During live TV events, traffic spikes overwhelm the database and requests fail. Responses do not need to be stored instantly.\nWhich design makes ingestion MOST resilient to spikes?",
        "ko": "API Gateway의 REST API가 Lambda를 통해 들어오는 설문 응답을 DB에 바로 씁니다. TV 생방송 중에는 트래픽 급증으로 DB가 과부하되어 요청이 실패합니다. 응답을 즉시 저장할 필요는 없습니다.\n수집을 급증에 가장 강하게 만드는 설계는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a bigger database instance",
          "ko": "더 큰 DB 인스턴스를 쓴다"
        },
        {
          "k": "B",
          "en": "Integrate API Gateway directly with an SQS queue, and have a Lambda function consume the queue at a controlled rate",
          "ko": "API Gateway를 SQS 대기열에 직접 통합하고, Lambda가 조절된 속도로 대기열을 소비하게 한다"
        },
        {
          "k": "C",
          "en": "Increase the Lambda timeout",
          "ko": "Lambda 제한 시간을 늘린다"
        },
        {
          "k": "D",
          "en": "Enable API Gateway caching",
          "ko": "API Gateway 캐싱을 켠다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "An **SQS queue** absorbs bursts durably, and consumers (with limited concurrency) write to the database at a sustainable rate. **API Gateway service integration** removes Lambda from the ingestion path.",
        "ko": "**SQS 대기열**이 급증을 안정적으로 흡수하고, 동시성을 제한한 소비자가 감당할 수 있는 속도로 DB에 씁니다. **API Gateway 서비스 통합**을 쓰면 수집 경로에서 Lambda도 빠집니다."
      },
      "why_wrong": {
        "A": {
          "en": "Expensive and still has a limit.",
          "ko": "비싸고 여전히 한계가 있습니다."
        },
        "C": {
          "en": "Does not reduce database load.",
          "ko": "DB 부하가 줄지 않습니다."
        },
        "D": {
          "en": "POST requests are not cached.",
          "ko": "POST 요청은 캐시되지 않습니다."
        }
      }
    },
    {
      "id": "real3-46",
      "number": 46,
      "domain": "performance",
      "tags": [
        "Amazon EBS",
        "io2 Block Express",
        "Extreme IOPS"
      ],
      "question": {
        "en": "A large Oracle database on EC2 requires 200,000 IOPS with sub-millisecond latency on a single volume and very high durability.\nWhich EBS volume type should be used?",
        "ko": "EC2의 대형 Oracle DB는 단일 볼륨에서 밀리초 미만 지연으로 200,000 IOPS와 매우 높은 내구성이 필요합니다.\n어떤 EBS 볼륨 유형을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "gp2",
          "ko": "gp2"
        },
        {
          "k": "B",
          "en": "io2 Block Express",
          "ko": "io2 Block Express"
        },
        {
          "k": "C",
          "en": "gp3",
          "ko": "gp3"
        },
        {
          "k": "D",
          "en": "st1",
          "ko": "st1"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**io2 Block Express** supports up to **256,000 IOPS** per volume with sub-millisecond latency and 99.999% durability.",
        "ko": "**io2 Block Express**는 볼륨당 최대 **256,000 IOPS**를 밀리초 미만 지연과 99.999% 내구성으로 지원합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Maximum 16,000 IOPS.",
          "ko": "최대 16,000 IOPS입니다."
        },
        "C": {
          "en": "Maximum 16,000 IOPS.",
          "ko": "최대 16,000 IOPS입니다."
        },
        "D": {
          "en": "HDD with low IOPS.",
          "ko": "IOPS가 낮은 HDD입니다."
        }
      }
    },
    {
      "id": "real3-47",
      "number": 47,
      "domain": "secure",
      "tags": [
        "S3 Block Public Access",
        "Account-Level",
        "Preventive Control"
      ],
      "question": {
        "en": "A company never wants any S3 bucket in its production account to be public, including buckets created in the future, even if a user writes a bucket policy or ACL that grants public access.\nWhich setting provides this protection with the LEAST effort?",
        "ko": "회사는 운영 계정의 어떤 S3 버킷도, 앞으로 만들 버킷까지 포함해 공개되지 않기를 원합니다. 사용자가 퍼블릭 접근을 허용하는 버킷 정책이나 ACL을 작성하더라도 마찬가지입니다.\n가장 적은 노력으로 이 보호를 제공하는 설정은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Block Public Access on each bucket as it is created",
          "ko": "버킷을 만들 때마다 퍼블릭 액세스 차단을 켠다"
        },
        {
          "k": "B",
          "en": "Use Macie to alert on public buckets",
          "ko": "Macie로 퍼블릭 버킷을 알린다"
        },
        {
          "k": "C",
          "en": "Enable S3 Block Public Access at the account level",
          "ko": "계정 수준에서 S3 퍼블릭 액세스 차단을 켠다"
        },
        {
          "k": "D",
          "en": "Enable default encryption",
          "ko": "기본 암호화를 켠다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Account-level Block Public Access** overrides any bucket policy or ACL that would grant public access, for all existing and future buckets in the account.",
        "ko": "**계정 수준 퍼블릭 액세스 차단**은 계정의 기존·향후 모든 버킷에서 퍼블릭 접근을 허용하는 버킷 정책이나 ACL을 무력화합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Relies on every creator remembering; can be turned off per bucket.",
          "ko": "만드는 사람이 매번 기억해야 하고 버킷마다 끌 수 있습니다."
        },
        "B": {
          "en": "Detects but does not prevent.",
          "ko": "탐지할 뿐 막지 않습니다."
        },
        "D": {
          "en": "Encryption does not block public access.",
          "ko": "암호화가 퍼블릭 접근을 막지는 않습니다."
        }
      }
    },
    {
      "id": "real3-48",
      "number": 48,
      "domain": "resilient",
      "tags": [
        "AWS Global Accelerator",
        "Regional Failover",
        "Health Checks"
      ],
      "question": {
        "en": "A company exposes a TCP API from ALBs in two Regions. Some enterprise clients cache DNS for hours, so DNS-based failover takes too long to reach them. The company needs failover between Regions within seconds without clients changing anything.\nWhich solution meets this requirement?",
        "ko": "회사는 두 리전의 ALB에서 TCP API를 제공합니다. 일부 기업 고객은 DNS를 몇 시간씩 캐시해 DNS 기반 장애 조치가 이들에게 너무 늦게 반영됩니다. 고객이 아무것도 바꾸지 않고 몇 초 안에 리전 간 장애 조치가 되어야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Lower the Route 53 TTL to 0",
          "ko": "Route 53 TTL을 0으로 낮춘다"
        },
        {
          "k": "B",
          "en": "Use Route 53 weighted routing",
          "ko": "Route 53 가중치 라우팅을 쓴다"
        },
        {
          "k": "C",
          "en": "Use AWS Global Accelerator with endpoint groups in both Regions",
          "ko": "두 리전에 엔드포인트 그룹을 둔 AWS Global Accelerator를 쓴다"
        },
        {
          "k": "D",
          "en": "Use CloudFront with both ALBs as origins",
          "ko": "두 ALB를 원본으로 둔 CloudFront를 쓴다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Global Accelerator** gives clients fixed anycast IPs. Failover happens inside the AWS network based on endpoint health, so it does not depend on client DNS caching.",
        "ko": "**Global Accelerator**는 클라이언트에 고정 애니캐스트 IP를 줍니다. 장애 조치가 엔드포인트 상태에 따라 AWS 네트워크 안에서 일어나므로 클라이언트 DNS 캐싱에 좌우되지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Clients that ignore TTLs still cache old answers.",
          "ko": "TTL을 무시하는 클라이언트는 여전히 옛 응답을 캐시합니다."
        },
        "B": {
          "en": "Still DNS-based.",
          "ko": "여전히 DNS 기반입니다."
        },
        "D": {
          "en": "CloudFront is for HTTP(S) and does not provide this regional failover behavior for a TCP API.",
          "ko": "CloudFront는 HTTP(S)용이라 TCP API의 이런 리전 장애 조치를 제공하지 않습니다."
        }
      }
    },
    {
      "id": "real3-49",
      "number": 49,
      "domain": "cost",
      "tags": [
        "S3 Lifecycle",
        "Incomplete Multipart Uploads"
      ],
      "question": {
        "en": "A bucket's storage bill is much higher than the total size of the visible objects. Investigation shows that a data pipeline often fails during multipart uploads, leaving parts behind.\nWhat is the MOST cost-effective fix?",
        "ko": "버킷의 스토리지 요금이 보이는 객체의 총크기보다 훨씬 큽니다. 조사해 보니 데이터 파이프라인이 멀티파트 업로드 도중 자주 실패해 파트가 남아 있습니다.\n가장 비용 효율적인 해결책은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a lifecycle rule that aborts incomplete multipart uploads after a few days",
          "ko": "며칠 뒤 완료되지 않은 멀티파트 업로드를 중단하는 수명 주기 규칙을 추가한다"
        },
        {
          "k": "B",
          "en": "Stop using multipart upload",
          "ko": "멀티파트 업로드를 쓰지 않는다"
        },
        {
          "k": "C",
          "en": "Enable S3 Versioning",
          "ko": "S3 버전 관리를 켠다"
        },
        {
          "k": "D",
          "en": "Move the bucket to S3 Intelligent-Tiering",
          "ko": "버킷을 S3 Intelligent-Tiering으로 옮긴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Uploaded parts of incomplete multipart uploads are stored and billed but not listed as objects. A **lifecycle rule** with `AbortIncompleteMultipartUpload` cleans them up automatically.",
        "ko": "완료되지 않은 멀티파트 업로드의 파트는 저장되고 과금되지만 객체 목록에는 보이지 않습니다. `AbortIncompleteMultipartUpload` **수명 주기 규칙**이 이를 자동으로 정리합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Hurts large-file upload performance.",
          "ko": "대용량 업로드 성능이 나빠집니다."
        },
        "C": {
          "en": "Adds more stored versions.",
          "ko": "저장되는 버전만 늘어납니다."
        },
        "D": {
          "en": "Parts would still accumulate.",
          "ko": "파트는 계속 쌓입니다."
        }
      }
    },
    {
      "id": "real3-50",
      "number": 50,
      "domain": "performance",
      "tags": [
        "Amazon Aurora Global Database",
        "Cross-Region Reads",
        "Low Latency"
      ],
      "question": {
        "en": "A company runs its main application on Aurora MySQL in us-east-1. It is opening an office in Europe where a reporting application needs low-latency reads of the same data. Writes will continue to happen only in us-east-1.\nWhich solution provides the lowest read latency in Europe?",
        "ko": "회사는 us-east-1의 Aurora MySQL에서 주 애플리케이션을 운영합니다. 유럽 사무소를 새로 여는데, 그곳 리포팅 애플리케이션은 같은 데이터를 낮은 지연으로 읽어야 합니다. 쓰기는 계속 us-east-1에서만 합니다.\n유럽에서 읽기 지연이 가장 낮은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Query the us-east-1 cluster over a VPN",
          "ko": "VPN으로 us-east-1 클러스터를 쿼리한다"
        },
        {
          "k": "B",
          "en": "Put CloudFront in front of the database",
          "ko": "DB 앞에 CloudFront를 둔다"
        },
        {
          "k": "C",
          "en": "Add an Aurora Global Database secondary cluster in eu-west-1 and point the reporting app to its reader endpoint",
          "ko": "eu-west-1에 Aurora Global Database 보조 클러스터를 추가하고 리포팅 앱이 그 리더 엔드포인트를 쓰게 한다"
        },
        {
          "k": "D",
          "en": "Export snapshots to Europe daily",
          "ko": "매일 스냅샷을 유럽으로 내보낸다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **Aurora Global Database secondary** in Europe receives storage-level replication with typically sub-second lag and serves local reads.",
        "ko": "유럽의 **Aurora Global Database 보조 클러스터**는 보통 1초 미만 지연의 스토리지 수준 복제를 받아 로컬 읽기를 처리합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Cross-Atlantic latency on every query.",
          "ko": "쿼리마다 대서양 횡단 지연이 생깁니다."
        },
        "B": {
          "en": "CloudFront does not cache database queries.",
          "ko": "CloudFront는 DB 쿼리를 캐시하지 않습니다."
        },
        "D": {
          "en": "Data up to a day old, and restores are slow.",
          "ko": "데이터가 최대 하루 늦고 복원도 느립니다."
        }
      }
    },
    {
      "id": "real3-51",
      "number": 51,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Amazon API Gateway",
        "Throttling",
        "AWS WAF"
      ],
      "question": {
        "en": "A public REST API in Amazon API Gateway is being abused: some partners exceed their agreed request quotas, and bots from a few countries send malicious requests. The company wants to enforce per-partner limits and block the malicious traffic.\nWhich actions should be taken? (Choose two.)",
        "ko": "Amazon API Gateway의 공개 REST API가 남용되고 있습니다. 일부 파트너는 합의한 요청 할당량을 넘고, 몇몇 국가의 봇이 악의적인 요청을 보냅니다. 파트너별 한도를 강제하고 악의적인 트래픽을 차단하려 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Associate an AWS WAF web ACL with the API stage, using geo-match and managed bot rules",
          "ko": "지역 일치와 관리형 봇 규칙을 쓰는 AWS WAF 웹 ACL을 API 스테이지에 연결한다"
        },
        {
          "k": "B",
          "en": "Create usage plans with API keys for each partner, defining throttling and quota limits",
          "ko": "파트너마다 API 키와 사용량 계획을 만들어 조절·할당량 한도를 정한다"
        },
        {
          "k": "C",
          "en": "Move the API to a private endpoint",
          "ko": "API를 프라이빗 엔드포인트로 옮긴다"
        },
        {
          "k": "D",
          "en": "Enable API Gateway caching",
          "ko": "API Gateway 캐싱을 켠다"
        },
        {
          "k": "E",
          "en": "Increase the account-level throttling limit",
          "ko": "계정 수준 조절 한도를 늘린다"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": {
        "en": "**Usage plans** enforce per-API-key rate and quota limits for each partner. **AWS WAF** on the stage blocks malicious traffic by geography, bot signatures and other rules.",
        "ko": "**사용량 계획**은 파트너마다 API 키 단위로 속도와 할당량 한도를 강제합니다. 스테이지에 붙인 **AWS WAF**는 지역, 봇 서명 등 규칙으로 악의적인 트래픽을 막습니다."
      },
      "why_wrong": {
        "C": {
          "en": "Would block legitimate public partners.",
          "ko": "정상적인 외부 파트너까지 막힙니다."
        },
        "D": {
          "en": "Improves performance but does not limit abuse.",
          "ko": "성능은 좋아지지만 남용을 제한하지 않습니다."
        },
        "E": {
          "en": "Allows even more abuse.",
          "ko": "남용을 더 허용합니다."
        }
      }
    },
    {
      "id": "real3-52",
      "number": 52,
      "domain": "resilient",
      "tags": [
        "Amazon ElastiCache for Redis",
        "Multi-AZ",
        "Automatic Failover"
      ],
      "question": {
        "en": "An application uses a single-node Amazon ElastiCache for Redis cluster to store shopping carts. When the node failed, all carts were lost and the application stopped working until the node was replaced.\nWhich change improves availability?",
        "ko": "애플리케이션이 단일 노드 Amazon ElastiCache for Redis 클러스터에 장바구니를 저장합니다. 노드가 장애 났을 때 모든 장바구니가 사라졌고, 노드가 교체될 때까지 애플리케이션이 멈췄습니다.\n가용성을 높이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a larger node type",
          "ko": "더 큰 노드 유형을 쓴다"
        },
        {
          "k": "B",
          "en": "Add read replicas in other AZs and enable Multi-AZ with automatic failover",
          "ko": "다른 AZ에 읽기 전용 복제본을 추가하고 자동 장애 조치가 있는 다중 AZ를 켠다"
        },
        {
          "k": "C",
          "en": "Switch to ElastiCache for Memcached",
          "ko": "ElastiCache for Memcached로 바꾼다"
        },
        {
          "k": "D",
          "en": "Enable encryption at rest",
          "ko": "저장 데이터 암호화를 켠다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "With **replicas in other AZs** and **Multi-AZ automatic failover**, ElastiCache promotes a replica if the primary fails, keeping the data and the endpoint available.",
        "ko": "**다른 AZ의 복제본**과 **다중 AZ 자동 장애 조치**가 있으면, 기본 노드가 장애 날 때 ElastiCache가 복제본을 승격해 데이터와 엔드포인트를 유지합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Still a single node.",
          "ko": "여전히 단일 노드입니다."
        },
        "C": {
          "en": "Memcached has no replication or failover.",
          "ko": "Memcached는 복제나 장애 조치가 없습니다."
        },
        "D": {
          "en": "Unrelated to availability.",
          "ko": "가용성과 무관합니다."
        }
      }
    },
    {
      "id": "real3-53",
      "number": 53,
      "domain": "secure",
      "tags": [
        "AWS WAF",
        "SQL Injection",
        "Managed Rules"
      ],
      "question": {
        "en": "A web application behind CloudFront is being targeted with SQL injection and cross-site scripting attempts. The team wants protection quickly without writing and maintaining its own detection rules.\nWhich solution meets this requirement?",
        "ko": "CloudFront 뒤의 웹 애플리케이션이 SQL 인젝션과 크로스 사이트 스크립팅 공격을 받고 있습니다. 팀은 탐지 규칙을 직접 작성·유지하지 않고 빠르게 보호하려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS WAF on the distribution with AWS Managed Rules such as the SQL database and Core rule sets",
          "ko": "배포에 SQL 데이터베이스·Core 규칙 세트 같은 AWS 관리형 규칙을 둔 AWS WAF"
        },
        {
          "k": "B",
          "en": "Security groups on the origin",
          "ko": "원본의 보안 그룹"
        },
        {
          "k": "C",
          "en": "Network ACLs on the origin subnets",
          "ko": "원본 서브넷의 네트워크 ACL"
        },
        {
          "k": "D",
          "en": "AWS Shield Standard",
          "ko": "AWS Shield Standard"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**AWS WAF** inspects HTTP requests at layer 7, and **AWS Managed Rules** provide maintained rule groups for SQL injection, XSS and other common exploits.",
        "ko": "**AWS WAF**는 7계층에서 HTTP 요청을 검사하고, **AWS 관리형 규칙**은 SQL 인젝션, XSS 등 흔한 공격에 대한 규칙 그룹을 유지 관리해 제공합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Cannot inspect HTTP content.",
          "ko": "HTTP 내용을 검사하지 못합니다."
        },
        "C": {
          "en": "Layer 3/4 only.",
          "ko": "3·4계층만 다룹니다."
        },
        "D": {
          "en": "DDoS protection, not application-layer exploits.",
          "ko": "DDoS 보호이지 애플리케이션 계층 공격 방어가 아닙니다."
        }
      }
    },
    {
      "id": "real3-54",
      "number": 54,
      "domain": "performance",
      "tags": [
        "Amazon EC2",
        "Enhanced Networking",
        "ENA"
      ],
      "question": {
        "en": "A network-intensive application on EC2 needs higher packets-per-second performance, lower latency and lower jitter between instances. The instances use a current-generation instance type.\nWhat should be enabled?",
        "ko": "EC2의 네트워크 집약적 애플리케이션은 인스턴스 간 초당 패킷 성능을 높이고, 지연과 지터를 낮춰야 합니다. 인스턴스는 최신 세대 유형을 씁니다.\n무엇을 활성화해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enhanced networking with the Elastic Network Adapter (ENA)",
          "ko": "Elastic Network Adapter(ENA) 향상된 네트워킹"
        },
        {
          "k": "B",
          "en": "A larger EBS volume",
          "ko": "더 큰 EBS 볼륨"
        },
        {
          "k": "C",
          "en": "Detailed CloudWatch monitoring",
          "ko": "CloudWatch 세부 모니터링"
        },
        {
          "k": "D",
          "en": "A second Elastic IP address",
          "ko": "두 번째 탄력적 IP"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Enhanced networking (ENA)** uses SR-IOV to provide higher bandwidth, higher PPS and consistently lower latency.",
        "ko": "**향상된 네트워킹(ENA)**은 SR-IOV로 더 높은 대역폭, 더 높은 PPS, 일관되게 낮은 지연을 제공합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Storage size is unrelated to network performance.",
          "ko": "스토리지 크기는 네트워크 성능과 무관합니다."
        },
        "C": {
          "en": "Monitoring only.",
          "ko": "모니터링일 뿐입니다."
        },
        "D": {
          "en": "Addresses do not change network performance.",
          "ko": "주소는 네트워크 성능과 무관합니다."
        }
      }
    },
    {
      "id": "real3-55",
      "number": 55,
      "domain": "cost",
      "tags": [
        "AWS Cost Anomaly Detection",
        "Spend Monitoring"
      ],
      "question": {
        "en": "Last month a misconfigured job ran thousands of instances for a week before anyone noticed the cost. The company wants to be alerted automatically about unusual spending patterns by service or account, without setting fixed thresholds for each.\nWhich service should be used?",
        "ko": "지난달 잘못 설정된 작업이 인스턴스 수천 대를 일주일 동안 돌렸는데 아무도 비용을 알아채지 못했습니다. 서비스나 계정마다 고정 임계값을 정하지 않고, 비정상 지출 패턴을 자동으로 알림 받고 싶습니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Budgets with fixed budgets per service",
          "ko": "서비스별 고정 예산의 AWS Budgets"
        },
        {
          "k": "B",
          "en": "AWS CloudTrail",
          "ko": "AWS CloudTrail"
        },
        {
          "k": "C",
          "en": "AWS Cost Anomaly Detection",
          "ko": "AWS Cost Anomaly Detection"
        },
        {
          "k": "D",
          "en": "AWS Trusted Advisor",
          "ko": "AWS Trusted Advisor"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Cost Anomaly Detection** uses machine learning to learn normal spending and alerts on anomalies by service, account, cost category or tag, without manual thresholds.",
        "ko": "**Cost Anomaly Detection**은 머신러닝으로 평소 지출을 학습해, 수동 임계값 없이 서비스, 계정, 비용 범주, 태그별 이상 지출을 알립니다."
      },
      "why_wrong": {
        "A": {
          "en": "Requires fixed thresholds for each budget.",
          "ko": "예산마다 고정 임계값이 필요합니다."
        },
        "B": {
          "en": "Logs API calls, not spending.",
          "ko": "API 호출 기록이지 지출과 무관합니다."
        },
        "D": {
          "en": "Periodic best-practice checks, not anomaly alerts.",
          "ko": "주기적인 모범 사례 점검이지 이상 알림이 아닙니다."
        }
      }
    },
    {
      "id": "real3-56",
      "number": 56,
      "domain": "resilient",
      "tags": [
        "Placement Group",
        "Spread Placement",
        "Hardware Failure"
      ],
      "question": {
        "en": "A company runs a small cluster of 5 critical instances, such as quorum nodes, in one AZ for low-latency reasons. It wants to minimize the chance that a single hardware failure affects more than one of these instances.\nWhich placement strategy should be used?",
        "ko": "회사는 낮은 지연 때문에 한 AZ에 쿼럼 노드 같은 핵심 인스턴스 5대로 된 작은 클러스터를 운영합니다. 하드웨어 장애 하나가 여러 인스턴스에 영향을 줄 가능성을 최소화하려 합니다.\n어떤 배치 전략을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Spread placement group",
          "ko": "분산 배치 그룹"
        },
        {
          "k": "B",
          "en": "No placement group",
          "ko": "배치 그룹 없음"
        },
        {
          "k": "C",
          "en": "Cluster placement group",
          "ko": "클러스터 배치 그룹"
        },
        {
          "k": "D",
          "en": "Partition placement group with all instances in one partition",
          "ko": "모든 인스턴스를 한 파티션에 둔 파티션 배치 그룹"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **spread placement group** places each instance on **distinct racks** with separate power and network, supporting up to 7 instances per AZ.",
        "ko": "**분산 배치 그룹**은 인스턴스를 전원과 네트워크가 분리된 **서로 다른 랙**에 배치하며, AZ당 최대 7대까지 지원합니다."
      },
      "why_wrong": {
        "B": {
          "en": "No guarantee of separation.",
          "ko": "분리가 보장되지 않습니다."
        },
        "C": {
          "en": "Packs instances close together, increasing shared-failure risk.",
          "ko": "인스턴스를 가까이 몰아 공동 장애 위험이 커집니다."
        },
        "D": {
          "en": "Instances in the same partition share racks.",
          "ko": "같은 파티션의 인스턴스는 랙을 공유합니다."
        }
      }
    },
    {
      "id": "real3-57",
      "number": 57,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "Object Ownership",
        "Cross-Account Uploads"
      ],
      "question": {
        "en": "Several partner AWS accounts upload files into a company's S3 bucket. The company finds it cannot read some uploaded objects because they are owned by the uploading accounts.\nWhich setting resolves this so the bucket owner owns and controls every object?",
        "ko": "여러 파트너 AWS 계정이 회사의 S3 버킷에 파일을 업로드합니다. 회사는 업로드한 계정이 객체를 소유하는 바람에 일부 객체를 읽을 수 없습니다.\n버킷 소유자가 모든 객체를 소유하고 제어하도록 해결하는 설정은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Grant the partners s3:PutObjectAcl",
          "ko": "파트너에게 s3:PutObjectAcl을 허용한다"
        },
        {
          "k": "B",
          "en": "Enable Requester Pays",
          "ko": "요청자 지불을 켠다"
        },
        {
          "k": "C",
          "en": "Enable S3 Versioning",
          "ko": "S3 버전 관리를 켠다"
        },
        {
          "k": "D",
          "en": "Set S3 Object Ownership to Bucket owner enforced (ACLs disabled)",
          "ko": "S3 객체 소유권을 버킷 소유자 적용(ACL 비활성화)으로 설정한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Bucket owner enforced** disables ACLs and makes the bucket owner the owner of every object, regardless of which account uploads it. Access is then governed only by policies.",
        "ko": "**버킷 소유자 적용**은 ACL을 끄고, 어느 계정이 업로드하든 버킷 소유자가 모든 객체를 소유하게 합니다. 이후 접근은 정책으로만 제어됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Relies on partners setting ACLs correctly every time.",
          "ko": "파트너가 매번 ACL을 정확히 설정해야 합니다."
        },
        "B": {
          "en": "Changes who pays for requests.",
          "ko": "요청 비용 부담자만 바꿉니다."
        },
        "C": {
          "en": "Unrelated to ownership.",
          "ko": "소유권과 무관합니다."
        }
      }
    },
    {
      "id": "real3-58",
      "number": 58,
      "domain": "cost",
      "tags": [
        "Choose two",
        "AWS Lambda",
        "arm64",
        "Memory Right-Sizing"
      ],
      "question": {
        "en": "A company runs millions of Lambda invocations per day. Most functions are written in Python with no native x86 dependencies and are configured with 3 GB of memory, although they use less than 300 MB.\nWhich actions will reduce Lambda costs? (Choose two.)",
        "ko": "회사는 하루 수백만 건의 Lambda 호출을 실행합니다. 대부분 x86 네이티브 의존성이 없는 Python 함수이고, 300MB도 안 쓰는데 메모리가 3GB로 설정되어 있습니다.\nLambda 비용을 줄이는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable provisioned concurrency for all functions",
          "ko": "모든 함수에 프로비저닝된 동시성을 켠다"
        },
        {
          "k": "B",
          "en": "Increase the timeout of all functions",
          "ko": "모든 함수의 제한 시간을 늘린다"
        },
        {
          "k": "C",
          "en": "Right-size the memory using measured duration and memory data (for example, with Lambda Power Tuning)",
          "ko": "측정한 실행 시간과 메모리 데이터로 메모리를 적정화한다(예: Lambda Power Tuning)"
        },
        {
          "k": "D",
          "en": "Move the functions into a VPC",
          "ko": "함수를 VPC로 옮긴다"
        },
        {
          "k": "E",
          "en": "Switch the functions to the arm64 (Graviton2) architecture",
          "ko": "함수를 arm64(Graviton2) 아키텍처로 바꾼다"
        }
      ],
      "answer": [
        "C",
        "E"
      ],
      "explanation": {
        "en": "**arm64** functions cost about 20% less per GB-second. Lambda bills by allocated memory, so **right-sizing** from 3 GB toward what is needed cuts cost directly, as long as duration stays acceptable.",
        "ko": "**arm64** 함수는 GB-초당 약 20% 쌉니다. Lambda는 할당 메모리로 과금하므로 3GB에서 필요한 만큼으로 **적정화**하면, 실행 시간이 괜찮은 한 비용이 바로 줄어듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds an always-on charge.",
          "ko": "상시 요금이 추가됩니다."
        },
        "B": {
          "en": "Does not reduce cost.",
          "ko": "비용이 줄지 않습니다."
        },
        "D": {
          "en": "May add NAT costs.",
          "ko": "NAT 비용이 생길 수 있습니다."
        }
      }
    },
    {
      "id": "real3-59",
      "number": 59,
      "domain": "performance",
      "tags": [
        "Amazon API Gateway",
        "WebSocket API",
        "Real-Time"
      ],
      "question": {
        "en": "A company is building a customer support chat feature. Messages must be pushed instantly from the server to connected browsers, and clients must not poll the server repeatedly. The backend uses Lambda and DynamoDB.\nWhich solution meets these requirements?",
        "ko": "회사는 고객 지원 채팅 기능을 만들고 있습니다. 메시지는 서버에서 연결된 브라우저로 즉시 푸시되어야 하고, 클라이언트가 서버를 반복 폴링하면 안 됩니다. 백엔드는 Lambda와 DynamoDB를 씁니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "An API Gateway REST API polled every second",
          "ko": "1초마다 폴링하는 API Gateway REST API"
        },
        {
          "k": "B",
          "en": "Amazon SQS long polling from the browser",
          "ko": "브라우저에서 Amazon SQS 긴 폴링"
        },
        {
          "k": "C",
          "en": "Amazon SNS email notifications",
          "ko": "Amazon SNS 이메일 알림"
        },
        {
          "k": "D",
          "en": "An API Gateway WebSocket API that stores connection IDs in DynamoDB",
          "ko": "연결 ID를 DynamoDB에 저장하는 API Gateway WebSocket API"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **WebSocket API** keeps persistent two-way connections, so the backend can push messages to a client's **connection ID** at any time with no polling.",
        "ko": "**WebSocket API**는 지속적인 양방향 연결을 유지해, 백엔드가 폴링 없이 언제든 클라이언트의 **연결 ID**로 메시지를 푸시할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Polling adds latency and load.",
          "ko": "폴링은 지연과 부하를 늘립니다."
        },
        "B": {
          "en": "Browsers should not hold AWS credentials to poll queues; still polling.",
          "ko": "브라우저가 대기열 폴링용 AWS 자격 증명을 가지면 안 되고, 여전히 폴링입니다."
        },
        "C": {
          "en": "Email is not real-time chat.",
          "ko": "이메일은 실시간 채팅이 아닙니다."
        }
      }
    },
    {
      "id": "real3-60",
      "number": 60,
      "domain": "cost",
      "tags": [
        "S3 Storage Class Analysis",
        "Lifecycle Planning"
      ],
      "question": {
        "en": "A company wants to create S3 Lifecycle rules to move data to S3 Standard-IA, but does not know after how many days objects in each prefix stop being accessed frequently. It wants data-driven recommendations before creating rules.\nWhich feature should be used?",
        "ko": "회사는 데이터를 S3 Standard-IA로 옮기는 S3 수명 주기 규칙을 만들려 하지만, 접두사별로 객체가 며칠 후부터 자주 접근되지 않는지 모릅니다. 규칙을 만들기 전에 데이터에 기반한 권장 사항을 원합니다.\n어떤 기능을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Inventory",
          "ko": "S3 인벤토리"
        },
        {
          "k": "B",
          "en": "S3 Storage Class Analysis",
          "ko": "S3 스토리지 클래스 분석"
        },
        {
          "k": "C",
          "en": "AWS Cost and Usage Report",
          "ko": "AWS 비용 및 사용 보고서"
        },
        {
          "k": "D",
          "en": "S3 server access logs read manually",
          "ko": "S3 서버 액세스 로그를 직접 읽는다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Storage Class Analysis** observes access patterns per bucket, prefix or tag and shows when data becomes infrequently accessed, which helps set Standard-IA transition ages.",
        "ko": "**스토리지 클래스 분석**은 버킷, 접두사, 태그별 접근 패턴을 관찰해 데이터가 언제부터 드물게 접근되는지 보여 주어, Standard-IA 전환 시점을 정하는 데 도움이 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Lists objects and metadata, not access patterns.",
          "ko": "객체와 메타데이터 목록일 뿐 접근 패턴이 아닙니다."
        },
        "C": {
          "en": "Shows costs, not per-object access age.",
          "ko": "비용만 보여 줄 뿐 객체 접근 시기를 보여 주지 않습니다."
        },
        "D": {
          "en": "Possible but manual and laborious.",
          "ko": "가능하지만 수작업이고 번거롭습니다."
        }
      }
    },
    {
      "id": "real3-61",
      "number": 61,
      "domain": "resilient",
      "tags": [
        "EC2 Auto Scaling",
        "Capacity Planning",
        "AZ Failure"
      ],
      "question": {
        "en": "A web application needs at least 6 running instances to handle normal peak load. The company wants the application to keep handling peak load even if an entire Availability Zone fails, using the smallest total number of instances.\nWhich configuration meets this requirement?",
        "ko": "웹 애플리케이션은 평상시 피크 부하를 처리하려면 최소 6대의 인스턴스가 실행되어야 합니다. 가용 영역 하나가 통째로 장애 나도 피크 부하를 계속 처리하되, 전체 인스턴스 수는 가장 적게 하려 합니다.\n이를 충족하는 구성은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "9 instances spread across 3 AZs (3 each)",
          "ko": "3개 AZ에 3대씩 총 9대"
        },
        {
          "k": "B",
          "en": "6 instances in one AZ",
          "ko": "한 AZ에 6대"
        },
        {
          "k": "C",
          "en": "12 instances spread across 2 AZs (6 each)",
          "ko": "2개 AZ에 6대씩 총 12대"
        },
        {
          "k": "D",
          "en": "6 instances spread across 2 AZs (3 each)",
          "ko": "2개 AZ에 3대씩 총 6대"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "With 3 AZs × 3 instances, losing one AZ leaves **6 instances**, enough for peak. With 2 AZs you would need 6 in each (12 total) to survive the loss of one.",
        "ko": "3개 AZ에 3대씩이면 AZ 하나를 잃어도 **6대**가 남아 피크를 감당합니다. 2개 AZ라면 하나를 잃어도 버티려면 각 6대씩 총 12대가 필요합니다."
      },
      "why_wrong": {
        "B": {
          "en": "An AZ failure leaves zero instances.",
          "ko": "AZ가 장애 나면 0대가 됩니다."
        },
        "C": {
          "en": "Works but uses more instances than needed.",
          "ko": "동작하지만 필요 이상으로 많습니다."
        },
        "D": {
          "en": "Losing one AZ leaves only 3 instances.",
          "ko": "AZ 하나를 잃으면 3대만 남습니다."
        }
      }
    },
    {
      "id": "real3-62",
      "number": 62,
      "domain": "secure",
      "tags": [
        "AWS Lake Formation",
        "Fine-Grained Access",
        "Data Lake"
      ],
      "question": {
        "en": "A company's data lake in S3 is queried with Athena by several teams. The HR team may see all columns of the employees table, but other teams must not see the salary and national ID columns. Managing this with S3 bucket policies is impossible.\nWhich solution meets these requirements?",
        "ko": "회사의 S3 데이터 레이크는 여러 팀이 Athena로 쿼리합니다. 인사팀은 직원 테이블의 모든 열을 볼 수 있지만, 다른 팀은 급여와 주민번호 열을 보면 안 됩니다. S3 버킷 정책으로는 관리할 수 없습니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use IAM policies on the Athena workgroups only",
          "ko": "Athena 작업 그룹의 IAM 정책만 쓴다"
        },
        {
          "k": "B",
          "en": "Encrypt the columns with different KMS keys",
          "ko": "열마다 다른 KMS 키로 암호화한다"
        },
        {
          "k": "C",
          "en": "Use AWS Lake Formation with column-level permissions on the table",
          "ko": "테이블에 열 수준 권한을 거는 AWS Lake Formation을 쓴다"
        },
        {
          "k": "D",
          "en": "Create a separate S3 bucket per team with copies of the data",
          "ko": "팀마다 데이터 사본이 있는 S3 버킷을 따로 만든다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Lake Formation** centrally grants table-, column-, row- and cell-level permissions on Glue Data Catalog tables, which Athena enforces at query time.",
        "ko": "**Lake Formation**은 Glue 데이터 카탈로그 테이블에 테이블·열·행·셀 수준 권한을 중앙에서 부여하며, Athena가 쿼리할 때 이를 적용합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Workgroups do not control column access.",
          "ko": "작업 그룹으로는 열 접근을 제어하지 못합니다."
        },
        "B": {
          "en": "Athena cannot apply per-column KMS keys this way; complex.",
          "ko": "Athena는 이런 식으로 열별 KMS 키를 적용할 수 없고 복잡합니다."
        },
        "D": {
          "en": "Duplicated data and pipelines are costly and error-prone.",
          "ko": "데이터와 파이프라인 중복은 비싸고 실수하기 쉽습니다."
        }
      }
    },
    {
      "id": "real3-63",
      "number": 63,
      "domain": "secure",
      "tags": [
        "Amazon DynamoDB",
        "Customer Managed Key",
        "Audit"
      ],
      "question": {
        "en": "A compliance team requires that a DynamoDB table holding customer data be encrypted with a key the company controls, that the company can disable the key to make the data unreadable, and that every use of the key be logged.\nWhich solution meets these requirements?",
        "ko": "규정 준수팀은 고객 데이터가 있는 DynamoDB 테이블을 회사가 통제하는 키로 암호화하고, 키를 비활성화해 데이터를 읽을 수 없게 만들 수 있으며, 키 사용이 모두 기록되기를 요구합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Encrypt items in the application and store the key in the table",
          "ko": "애플리케이션에서 항목을 암호화하고 키를 테이블에 저장한다"
        },
        {
          "k": "B",
          "en": "Use the default AWS owned key",
          "ko": "기본 AWS 소유 키를 쓴다"
        },
        {
          "k": "C",
          "en": "Use the AWS managed key aws/dynamodb",
          "ko": "AWS 관리형 키 aws/dynamodb를 쓴다"
        },
        {
          "k": "D",
          "en": "Encrypt the table with a customer managed KMS key and rely on CloudTrail logging of KMS API calls",
          "ko": "고객 관리형 KMS 키로 테이블을 암호화하고, KMS API 호출의 CloudTrail 로깅을 활용한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **customer managed key** can be disabled or scheduled for deletion by the company, and every KMS operation on it is recorded in **CloudTrail**.",
        "ko": "**고객 관리형 키**는 회사가 비활성화하거나 삭제를 예약할 수 있고, 키에 대한 모든 KMS 작업은 **CloudTrail**에 기록됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Storing the key with the data defeats encryption.",
          "ko": "키를 데이터와 함께 두면 암호화 의미가 없습니다."
        },
        "B": {
          "en": "Owned by AWS; the company cannot control or audit it.",
          "ko": "AWS 소유라 회사가 통제하거나 감사할 수 없습니다."
        },
        "C": {
          "en": "Cannot be disabled by the customer.",
          "ko": "고객이 비활성화할 수 없습니다."
        }
      }
    },
    {
      "id": "real3-64",
      "number": 64,
      "domain": "resilient",
      "tags": [
        "EC2 Auto Scaling",
        "Lifecycle Hooks",
        "Graceful Shutdown"
      ],
      "question": {
        "en": "Instances in an Auto Scaling group process long-running jobs. When the group scales in, instances are terminated in the middle of jobs and work is lost. The team needs instances to finish their current job and upload logs before terminating.\nWhat should be used?",
        "ko": "Auto Scaling 그룹의 인스턴스가 오래 걸리는 작업을 처리합니다. 그룹이 축소될 때 작업 도중 인스턴스가 종료되어 작업이 사라집니다. 인스턴스가 현재 작업을 끝내고 로그를 업로드한 뒤 종료되어야 합니다.\n무엇을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Scheduled scaling",
          "ko": "예약 조정"
        },
        {
          "k": "B",
          "en": "A termination lifecycle hook that pauses the instance in Terminating:Wait until the job completes",
          "ko": "작업이 끝날 때까지 인스턴스를 Terminating:Wait 상태로 멈추는 종료 수명 주기 후크"
        },
        {
          "k": "C",
          "en": "A longer health check grace period",
          "ko": "더 긴 상태 확인 유예 기간"
        },
        {
          "k": "D",
          "en": "A launch lifecycle hook",
          "ko": "시작 수명 주기 후크"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **termination lifecycle hook** holds the instance in `Terminating:Wait` so a script can finish work and upload logs, then signal `CompleteLifecycleAction`. Scale-in protection can also be set on busy instances.",
        "ko": "**종료 수명 주기 후크**는 인스턴스를 `Terminating:Wait` 상태로 붙잡아 스크립트가 작업과 로그 업로드를 끝낸 뒤 `CompleteLifecycleAction`을 보내게 합니다. 바쁜 인스턴스에 축소 보호를 거는 방법도 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not protect running jobs.",
          "ko": "실행 중인 작업을 보호하지 않습니다."
        },
        "C": {
          "en": "Affects health checks of new instances only.",
          "ko": "새 인스턴스의 상태 확인에만 영향을 줍니다."
        },
        "D": {
          "en": "Runs at launch, not termination.",
          "ko": "종료가 아니라 시작 때 실행됩니다."
        }
      }
    },
    {
      "id": "real3-65",
      "number": 65,
      "domain": "performance",
      "tags": [
        "Amazon ElastiCache",
        "Write-Through",
        "Cache Consistency"
      ],
      "question": {
        "en": "An application uses lazy loading to cache user profiles in ElastiCache for Redis. Users complain that profile changes take minutes to appear because stale cached values are returned until the TTL expires. Profile reads must stay fast.\nWhich caching strategy should be added?",
        "ko": "애플리케이션은 지연 로딩으로 사용자 프로필을 ElastiCache for Redis에 캐시합니다. 사용자는 TTL이 만료될 때까지 오래된 캐시 값이 반환되어 프로필 변경이 몇 분 뒤에야 보인다고 불평합니다. 프로필 읽기는 계속 빨라야 합니다.\n어떤 캐싱 전략을 추가해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Memcached instead",
          "ko": "대신 Memcached를 쓴다"
        },
        {
          "k": "B",
          "en": "Write-through: update the cache whenever the database is updated",
          "ko": "write-through: DB를 갱신할 때마다 캐시도 갱신한다"
        },
        {
          "k": "C",
          "en": "Remove the cache and read from the database",
          "ko": "캐시를 없애고 DB에서 읽는다"
        },
        {
          "k": "D",
          "en": "Increase the TTL",
          "ko": "TTL을 늘린다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Write-through** writes to the cache at the same time as the database, so reads see fresh data immediately while keeping cache speed. It is often combined with lazy loading and a TTL.",
        "ko": "**write-through**는 DB와 동시에 캐시에도 써서, 캐시 속도를 유지하면서 읽기에서 바로 최신 데이터가 보입니다. 보통 지연 로딩, TTL과 함께 씁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Engine choice does not fix the strategy problem.",
          "ko": "엔진을 바꿔도 전략 문제는 그대로입니다."
        },
        "C": {
          "en": "Slower reads and more database load.",
          "ko": "읽기가 느려지고 DB 부하가 늘어납니다."
        },
        "D": {
          "en": "Makes staleness worse.",
          "ko": "오래된 데이터 문제가 더 심해집니다."
        }
      }
    }
  ]
});

/* 같은 문제를 실전 시험 세트 목록에도 노출한다 (mock-exams.js 다음에 로드되어야 함). */
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "real3",
  title: "실전 모의고사 14",
  note: "실전 난이도 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
