/* 실전 모의고사 14
 * 실제 SAA-C03 출제 범위·난이도 분포를 따라 새로 만든 실전형 세트 (오답 통계와 무관하게 전 범위를 고르게 출제).
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 * 2026-12 개편: 덤프처럼 상황·제약을 주고 고르게 하며, 오답도 실제로 쓰이는 그럴듯한 해법(조건 하나를 못 맞춤)으로 구성.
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
      "id": "real3-v2-1",
      "number": 1,
      "domain": "secure",
      "tags": [
        "Choose two",
        "AWS Systems Manager",
        "Patch Management",
        "Amazon Inspector"
      ],
      "question": {
        "en": "A company runs 500 Amazon EC2 instances with a mix of Linux and Windows. Auditors require that security patches be applied automatically during a weekly maintenance window. The auditors also require a report that shows which instances are missing patches or have known software vulnerabilities.\nWhich combination of steps will meet these requirements with the LEAST operational overhead? (Choose two.)",
        "ko": "회사는 Linux와 Windows가 섞인 Amazon EC2 인스턴스 500대를 운영합니다. 감사인은 매주 유지 관리 기간에 보안 패치가 자동 적용되기를 요구합니다. 또한 어떤 인스턴스에 패치가 빠졌거나 알려진 소프트웨어 취약점이 있는지 보여 주는 보고서를 요구합니다.\n운영 오버헤드가 가장 적은 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Use EC2 Image Builder to create patched AMIs every month, and replace the instances with instances launched from the new AMIs.",
          "ko": "EC2 Image Builder로 매달 패치된 AMI를 만들고, 새 AMI로 시작한 인스턴스로 기존 인스턴스를 교체한다."
        },
        {
          "k": "B",
          "en": "Use AWS Systems Manager Patch Manager with patch baselines and a maintenance window to install patches.",
          "ko": "패치 기준선과 유지 관리 기간을 쓰는 AWS Systems Manager Patch Manager로 패치를 설치한다."
        },
        {
          "k": "C",
          "en": "Review the AWS Trusted Advisor security checks each week and export them as the audit report.",
          "ko": "매주 AWS Trusted Advisor 보안 검사를 검토하고 감사 보고서로 내보낸다."
        },
        {
          "k": "D",
          "en": "Enable Amazon Inspector to continuously scan the instances for software vulnerabilities.",
          "ko": "Amazon Inspector를 켜서 인스턴스의 소프트웨어 취약점을 지속적으로 스캔한다."
        },
        {
          "k": "E",
          "en": "Enable Amazon GuardDuty Malware Protection for EC2 on all instances.",
          "ko": "모든 인스턴스에 Amazon GuardDuty Malware Protection for EC2를 켠다."
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": {
        "en": "**Patch Manager** applies patches on a schedule through **maintenance windows** and reports patch compliance for Linux and Windows. **Amazon Inspector** continuously finds known vulnerabilities (CVEs) on the instances.",
        "ko": "**Patch Manager**는 **유지 관리 기간**에 맞춰 패치를 적용하고 Linux와 Windows의 패치 규정 준수를 보고합니다. **Amazon Inspector**는 인스턴스의 알려진 취약점(CVE)을 지속적으로 찾아냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Rebuilding and replacing 500 instances every month is far more work, and it does not report vulnerabilities between builds.",
          "ko": "매달 500대를 다시 만들고 교체하는 것은 훨씬 큰 작업이고, 빌드 사이의 취약점은 보고하지 않습니다."
        },
        "C": {
          "en": "Trusted Advisor does not check OS patch levels or software CVEs on instances.",
          "ko": "Trusted Advisor는 인스턴스의 OS 패치 수준이나 소프트웨어 CVE를 검사하지 않습니다."
        },
        "E": {
          "en": "Malware Protection scans for malicious files; it does not install patches or list missing patches.",
          "ko": "Malware Protection은 악성 파일을 스캔할 뿐 패치를 설치하거나 누락 패치를 알려 주지 않습니다."
        }
      }
    },
    {
      "id": "real3-v2-2",
      "number": 2,
      "domain": "cost",
      "tags": [
        "S3 Glacier Flexible Retrieval",
        "Bulk Retrieval",
        "Restore Cost"
      ],
      "question": {
        "en": "A company must restore 200 TB of archived data from S3 Glacier Flexible Retrieval for an annual audit. The auditors need the data within 2 days. The company wants the lowest possible retrieval cost.\nWhich solution will meet these requirements?",
        "ko": "회사는 연례 감사를 위해 S3 Glacier Flexible Retrieval에서 아카이브 데이터 200TB를 복원해야 합니다. 감사인은 2일 안에 데이터가 필요합니다. 회사는 검색 비용을 가능한 한 낮추려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Restore the objects with Expedited retrievals and purchase provisioned retrieval capacity.",
          "ko": "신속 검색으로 객체를 복원하고 프로비저닝된 검색 용량을 구매한다."
        },
        {
          "k": "B",
          "en": "Restore the objects with Standard retrievals by using S3 Batch Operations.",
          "ko": "S3 Batch Operations로 표준 검색을 사용해 객체를 복원한다."
        },
        {
          "k": "C",
          "en": "Restore the objects with Bulk retrievals by using S3 Batch Operations.",
          "ko": "S3 Batch Operations로 대량 검색을 사용해 객체를 복원한다."
        },
        {
          "k": "D",
          "en": "Create an AWS Snowball Edge export job for the archived objects and ship the device to the auditors.",
          "ko": "보관된 객체에 대한 AWS Snowball Edge 내보내기 작업을 만들고 디바이스를 감사인에게 보낸다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Bulk retrievals** from S3 Glacier Flexible Retrieval typically complete within 5 to 12 hours and are the lowest-cost (free) retrieval option, which fits the 2-day deadline.",
        "ko": "S3 Glacier Flexible Retrieval의 **대량 검색**은 보통 5~12시간 안에 끝나고 가장 저렴한(무료) 검색 옵션이라 2일 기한에 맞습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Expedited retrievals are the most expensive option and are not needed when 2 days are available.",
          "ko": "신속 검색은 가장 비싼 옵션이고, 2일의 여유가 있으면 필요 없습니다."
        },
        "B": {
          "en": "Standard retrievals are faster (3 to 5 hours) but cost more than Bulk, and the extra speed is not needed.",
          "ko": "표준 검색은 더 빠르지만(3~5시간) 대량 검색보다 비싸고, 그만큼의 속도는 필요 없습니다."
        },
        "D": {
          "en": "Archived objects must be restored before they can be exported, and device preparation and shipping usually take longer than 2 days.",
          "ko": "보관된 객체는 내보내기 전에 먼저 복원해야 하고, 디바이스 준비와 배송은 보통 2일보다 오래 걸립니다."
        }
      }
    },
    {
      "id": "real3-v2-3",
      "number": 3,
      "domain": "resilient",
      "tags": [
        "AWS Backup",
        "Vault Lock",
        "Ransomware Protection"
      ],
      "question": {
        "en": "After a ransomware incident at a peer company, management wants to ensure that no one can delete the company's backups or shorten their retention for 90 days. This must include administrators with full permissions and a compromised root user.\nWhich solution will meet these requirements?",
        "ko": "동종 업계 회사의 랜섬웨어 사고 이후, 경영진은 누구도 90일 동안 회사 백업을 삭제하거나 보존 기간을 줄일 수 없도록 하려 합니다. 여기에는 전체 권한을 가진 관리자와 탈취된 루트 사용자도 포함되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Apply AWS Backup Vault Lock in governance mode with a minimum retention of 90 days.",
          "ko": "최소 보존 기간 90일의 거버넌스 모드 AWS Backup Vault Lock을 적용한다."
        },
        {
          "k": "B",
          "en": "Attach a service control policy (SCP) that denies backup:DeleteRecoveryPoint and backup:UpdateRecoveryPointLifecycle to all accounts.",
          "ko": "모든 계정에 backup:DeleteRecoveryPoint와 backup:UpdateRecoveryPointLifecycle을 거부하는 서비스 제어 정책(SCP)을 연결한다."
        },
        {
          "k": "C",
          "en": "Copy the backups to a vault in a separate AWS account that only the security team can access.",
          "ko": "보안팀만 접근할 수 있는 별도 AWS 계정의 볼트로 백업을 복사한다."
        },
        {
          "k": "D",
          "en": "Apply AWS Backup Vault Lock in compliance mode with a minimum retention of 90 days.",
          "ko": "최소 보존 기간 90일의 규정 준수 모드 AWS Backup Vault Lock을 적용한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Vault Lock in compliance mode** becomes immutable after its grace period: no user, including the root user or AWS, can delete recovery points or change the lock until retention expires.",
        "ko": "**규정 준수 모드 Vault Lock**은 유예 기간이 지나면 변경할 수 없게 되어, 루트 사용자나 AWS를 포함한 누구도 보존 기간이 끝날 때까지 복구 지점을 삭제하거나 잠금을 바꿀 수 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Governance mode can be removed or bypassed by users with sufficient IAM permissions.",
          "ko": "거버넌스 모드는 IAM 권한이 충분한 사용자가 제거하거나 우회할 수 있습니다."
        },
        "B": {
          "en": "SCPs do not restrict the management account, and an administrator of the organization could detach the SCP.",
          "ko": "SCP는 관리 계정을 제한하지 않고, 조직 관리자가 SCP를 분리할 수 있습니다."
        },
        "C": {
          "en": "Isolation helps, but an administrator or root user of the backup account could still delete the backups.",
          "ko": "격리는 도움이 되지만 백업 계정의 관리자나 루트 사용자는 여전히 백업을 삭제할 수 있습니다."
        }
      }
    },
    {
      "id": "real3-v2-4",
      "number": 4,
      "domain": "performance",
      "tags": [
        "AWS Direct Connect",
        "Consistent Throughput",
        "Hybrid Networking"
      ],
      "question": {
        "en": "Every night, a company replicates about 5 TB from its data center to AWS over an internet-based AWS Site-to-Site VPN. Throughput varies widely from night to night, and the job sometimes misses its morning deadline.\nWhich solution will provide the MOST consistent network performance?",
        "ko": "회사는 매일 밤 인터넷 기반 AWS Site-to-Site VPN으로 데이터 센터에서 AWS로 약 5TB를 복제합니다. 밤마다 처리량 변동이 커서 작업이 아침 마감을 넘기기도 합니다.\n가장 일관된 네트워크 성능을 제공하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Set up an AWS Direct Connect connection and route the replication traffic over it.",
          "ko": "AWS Direct Connect 연결을 설정하고 복제 트래픽을 그 연결로 보낸다."
        },
        {
          "k": "B",
          "en": "Convert the VPN to an accelerated Site-to-Site VPN that uses AWS Global Accelerator.",
          "ko": "VPN을 AWS Global Accelerator를 쓰는 가속 Site-to-Site VPN으로 바꾼다."
        },
        {
          "k": "C",
          "en": "Attach the VPN to a transit gateway and add a second VPN connection with ECMP to aggregate bandwidth.",
          "ko": "VPN을 전송 게이트웨이에 연결하고, ECMP로 대역폭을 합치도록 두 번째 VPN 연결을 추가한다."
        },
        {
          "k": "D",
          "en": "Use AWS DataSync over the existing VPN, and enable compression and bandwidth throttling for the task.",
          "ko": "기존 VPN 위에서 AWS DataSync를 쓰고, 작업에 압축과 대역폭 제한을 켠다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**AWS Direct Connect** is a dedicated private connection that does not traverse the public internet, so it provides consistent bandwidth and latency that internet-based VPNs cannot guarantee.",
        "ko": "**AWS Direct Connect**는 공용 인터넷을 거치지 않는 전용 사설 연결이라 인터넷 기반 VPN이 보장하지 못하는 일관된 대역폭과 지연을 제공합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Acceleration improves the path to AWS, but the traffic still starts on the public internet, so performance is less predictable than a dedicated link.",
          "ko": "가속은 AWS까지의 경로를 개선하지만 트래픽이 여전히 공용 인터넷에서 시작해 전용 회선보다 성능 예측이 어렵습니다."
        },
        "C": {
          "en": "ECMP can add bandwidth, but every tunnel still runs over the internet with the same variability.",
          "ko": "ECMP로 대역폭은 늘릴 수 있지만 모든 터널이 여전히 같은 변동성을 가진 인터넷 위에서 동작합니다."
        },
        "D": {
          "en": "DataSync makes the transfer more efficient, but it cannot remove the variability of the internet path underneath.",
          "ko": "DataSync는 전송을 더 효율적으로 만들지만 그 아래 인터넷 경로의 변동성을 없애지는 못합니다."
        }
      }
    },
    {
      "id": "real3-v2-5",
      "number": 5,
      "domain": "secure",
      "tags": [
        "Instance Metadata Service",
        "IMDSv2",
        "SSRF"
      ],
      "question": {
        "en": "A penetration test found that a server-side request forgery (SSRF) flaw in a web application lets an attacker read the IAM role credentials of an Amazon EC2 instance from the instance metadata service. The company wants an infrastructure-level fix while the application code is being corrected. The application must keep using its IAM role.\nWhich solution will meet these requirements?",
        "ko": "모의 해킹 결과, 웹 애플리케이션의 서버 측 요청 위조(SSRF) 결함으로 공격자가 인스턴스 메타데이터 서비스에서 Amazon EC2 인스턴스의 IAM 역할 자격 증명을 읽을 수 있음이 드러났습니다. 회사는 애플리케이션 코드를 고치는 동안 인프라 수준의 해결책을 원합니다. 애플리케이션은 계속 IAM 역할을 써야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a network ACL rule to the subnet that denies outbound traffic to 169.254.169.254.",
          "ko": "서브넷에 169.254.169.254로 가는 아웃바운드 트래픽을 거부하는 네트워크 ACL 규칙을 추가한다."
        },
        {
          "k": "B",
          "en": "Remove the IAM role from the instance and store an access key in the application's configuration file.",
          "ko": "인스턴스에서 IAM 역할을 제거하고 애플리케이션 구성 파일에 액세스 키를 저장한다."
        },
        {
          "k": "C",
          "en": "Set the metadata response hop limit to 1 and keep both IMDSv1 and IMDSv2 enabled.",
          "ko": "메타데이터 응답 홉 제한을 1로 설정하고 IMDSv1과 IMDSv2를 모두 켜 둔다."
        },
        {
          "k": "D",
          "en": "Modify the instance metadata options to require IMDSv2 (HttpTokens set to required).",
          "ko": "인스턴스 메타데이터 옵션을 IMDSv2 필수(HttpTokens를 required)로 변경한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**IMDSv2** requires a session token obtained with a PUT request that has a custom header. Typical SSRF flaws can only make simple GET requests, so they can no longer read the role credentials, while the SDK keeps working.",
        "ko": "**IMDSv2**는 사용자 지정 헤더가 있는 PUT 요청으로 받은 세션 토큰을 요구합니다. 일반적인 SSRF 결함은 단순 GET 요청만 보낼 수 있어 역할 자격 증명을 더 이상 읽지 못하고, SDK는 그대로 동작합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Network ACLs do not filter traffic to the link-local metadata address, and blocking it would also break the role credentials.",
          "ko": "네트워크 ACL은 링크 로컬 메타데이터 주소로 가는 트래픽을 걸러내지 않으며, 막으면 역할 자격 증명도 쓸 수 없게 됩니다."
        },
        "B": {
          "en": "Long-term keys in a file are a worse risk, and the SSRF flaw could expose the file instead.",
          "ko": "파일에 둔 장기 키는 더 큰 위험이고, SSRF 결함이 대신 그 파일을 노출할 수 있습니다."
        },
        "C": {
          "en": "While IMDSv1 is enabled, a simple GET request from the application still returns the credentials.",
          "ko": "IMDSv1이 켜져 있는 한 애플리케이션의 단순 GET 요청으로 자격 증명이 여전히 반환됩니다."
        }
      }
    },
    {
      "id": "real3-v2-6",
      "number": 6,
      "domain": "performance",
      "tags": [
        "AWS Glue",
        "Serverless ETL",
        "AWS Glue Data Catalog"
      ],
      "question": {
        "en": "Every night, a company must convert 2 TB of raw CSV files in Amazon S3 into partitioned Apache Parquet files for analytics. The company does not want to provision or manage clusters, and it wants the schema to be discovered automatically and stored in a data catalog.\nWhich solution will meet these requirements?",
        "ko": "회사는 매일 밤 Amazon S3의 원시 CSV 파일 2TB를 분석용으로 파티션된 Apache Parquet 파일로 변환해야 합니다. 회사는 클러스터를 프로비저닝하거나 관리하고 싶지 않고, 스키마가 자동으로 발견되어 데이터 카탈로그에 저장되기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run an AWS Glue crawler on the raw data, and run an AWS Glue ETL job on a schedule to write partitioned Parquet files.",
          "ko": "원시 데이터에 AWS Glue 크롤러를 실행하고, 예약된 AWS Glue ETL 작업으로 파티션된 Parquet 파일을 쓴다."
        },
        {
          "k": "B",
          "en": "Launch a transient Amazon EMR cluster each night that runs a Spark job to convert the files and then terminates.",
          "ko": "매일 밤 파일을 변환하는 Spark 작업을 실행하고 종료되는 임시 Amazon EMR 클러스터를 시작한다."
        },
        {
          "k": "C",
          "en": "Invoke an AWS Lambda function for each new CSV file that converts the file to Parquet and writes it back to S3.",
          "ko": "새 CSV 파일마다 파일을 Parquet로 변환해 S3에 다시 쓰는 AWS Lambda 함수를 호출한다."
        },
        {
          "k": "D",
          "en": "Send the CSV files to Amazon Data Firehose with record format conversion enabled and an S3 destination.",
          "ko": "레코드 형식 변환을 켜고 S3를 대상으로 하는 Amazon Data Firehose로 CSV 파일을 보낸다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**AWS Glue crawlers** infer schemas and register them in the **Glue Data Catalog**, and **Glue ETL jobs** run serverless Spark to write partitioned Parquet without managing any cluster.",
        "ko": "**AWS Glue 크롤러**는 스키마를 추론해 **Glue 데이터 카탈로그**에 등록하고, **Glue ETL 작업**은 클러스터 관리 없이 서버리스 Spark로 파티션된 Parquet를 씁니다."
      },
      "why_wrong": {
        "B": {
          "en": "A transient EMR cluster still has to be configured, sized, and launched by the company, and it does not discover schemas into a catalog.",
          "ko": "임시 EMR 클러스터도 회사가 구성하고 크기를 정해 시작해야 하며, 스키마를 카탈로그에 발견해 주지 않습니다."
        },
        "C": {
          "en": "Large files can exceed Lambda's time and memory limits, and the company must write the conversion and partitioning code itself.",
          "ko": "큰 파일은 Lambda의 시간·메모리 한도를 넘을 수 있고, 변환과 파티셔닝 코드를 직접 짜야 합니다."
        },
        "D": {
          "en": "Firehose converts streaming records by using a schema that already exists in the catalog; it does not discover schemas or batch-convert existing files.",
          "ko": "Firehose는 카탈로그에 이미 있는 스키마로 스트리밍 레코드를 변환할 뿐 스키마를 발견하거나 기존 파일을 일괄 변환하지 않습니다."
        }
      }
    },
    {
      "id": "real3-v2-7",
      "number": 7,
      "domain": "cost",
      "tags": [
        "Amazon CloudFront",
        "Price Class",
        "Edge Locations"
      ],
      "question": {
        "en": "Almost all visitors to a company's website are in North America and Europe. The Amazon CloudFront distribution uses all edge locations worldwide. The company wants to lower CloudFront costs without affecting its main visitors, and visitors from other regions must still be able to reach the site.\nWhich solution will meet these requirements?",
        "ko": "회사 웹사이트 방문자는 거의 모두 북미와 유럽에 있습니다. Amazon CloudFront 배포는 전 세계 모든 엣지 로케이션을 씁니다. 회사는 주요 방문자에게 영향 없이 CloudFront 비용을 낮추려 하며, 다른 지역 방문자도 여전히 사이트에 접속할 수 있어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure CloudFront geographic restrictions with an allow list that contains only North American and European countries.",
          "ko": "북미와 유럽 국가만 들어 있는 허용 목록으로 CloudFront 지리적 제한을 구성한다."
        },
        {
          "k": "B",
          "en": "Enable Origin Shield in the Region closest to the origin to reduce the number of requests to the origin.",
          "ko": "원본에 가장 가까운 리전에서 Origin Shield를 켜서 원본으로 가는 요청 수를 줄인다."
        },
        {
          "k": "C",
          "en": "Replace CloudFront with S3 Transfer Acceleration for the static content.",
          "ko": "정적 콘텐츠에 대해 CloudFront 대신 S3 Transfer Acceleration을 쓴다."
        },
        {
          "k": "D",
          "en": "Change the distribution's price class to Price Class 100.",
          "ko": "배포의 가격 등급을 Price Class 100으로 변경한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Price Class 100** serves content only from the lower-cost edge locations in North America and Europe. Visitors elsewhere are still served, just from those locations with higher latency.",
        "ko": "**Price Class 100**은 북미와 유럽의 저렴한 엣지 로케이션에서만 콘텐츠를 제공합니다. 다른 지역 방문자도 계속 제공받지만, 그 로케이션에서 더 높은 지연으로 받습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Geographic restrictions block visitors from other countries, which violates the requirement.",
          "ko": "지리적 제한은 다른 나라 방문자를 차단해 요구 사항을 위반합니다."
        },
        "B": {
          "en": "Origin Shield adds an extra caching layer that is billed per request; it does not lower edge delivery prices.",
          "ko": "Origin Shield는 요청당 과금되는 캐싱 계층을 추가할 뿐 엣지 전송 가격을 낮추지 않습니다."
        },
        "C": {
          "en": "Transfer Acceleration speeds up transfers to and from a bucket; it is not a CDN and does not cache content near visitors.",
          "ko": "Transfer Acceleration은 버킷과의 전송을 빠르게 할 뿐 CDN이 아니며 방문자 가까이 콘텐츠를 캐시하지 않습니다."
        }
      }
    },
    {
      "id": "real3-v2-8",
      "number": 8,
      "domain": "resilient",
      "tags": [
        "Amazon EC2",
        "Auto Recovery",
        "Status Checks"
      ],
      "question": {
        "en": "A legacy application runs on a single Amazon EC2 instance that must keep the same private IP address, instance ID, and attached EBS volumes, so it cannot be placed in an Auto Scaling group. The company wants the instance to recover automatically if the underlying host hardware fails.\nWhich solution will meet these requirements?",
        "ko": "레거시 애플리케이션이 단일 Amazon EC2 인스턴스에서 실행되며, 같은 프라이빗 IP 주소, 인스턴스 ID, 연결된 EBS 볼륨을 유지해야 해서 Auto Scaling 그룹에 넣을 수 없습니다. 회사는 기반 호스트 하드웨어가 장애 나면 인스턴스가 자동으로 복구되기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Place the instance in an Auto Scaling group with a minimum, maximum, and desired capacity of 1.",
          "ko": "최소, 최대, 원하는 용량이 1인 Auto Scaling 그룹에 인스턴스를 넣는다."
        },
        {
          "k": "B",
          "en": "Create a CloudWatch alarm on the StatusCheckFailed_System metric with the EC2 recover action.",
          "ko": "StatusCheckFailed_System 지표에 EC2 복구 작업을 쓰는 CloudWatch 경보를 만든다."
        },
        {
          "k": "C",
          "en": "Create a CloudWatch alarm on the StatusCheckFailed_Instance metric with the EC2 reboot action.",
          "ko": "StatusCheckFailed_Instance 지표에 EC2 재부팅 작업을 쓰는 CloudWatch 경보를 만든다."
        },
        {
          "k": "D",
          "en": "Create an AMI of the instance every hour, and launch a new instance from the latest AMI when the host fails.",
          "ko": "매시간 인스턴스의 AMI를 만들고, 호스트가 장애 나면 최신 AMI로 새 인스턴스를 시작한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "The **recover action** on a **system status check** alarm moves the instance to new hardware while keeping its instance ID, private IP address, Elastic IP address, and EBS volumes.",
        "ko": "**시스템 상태 확인** 경보의 **복구 작업**은 인스턴스 ID, 프라이빗 IP 주소, 탄력적 IP 주소, EBS 볼륨을 유지한 채 인스턴스를 새 하드웨어로 옮깁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Auto Scaling replaces a failed instance with a new instance that has a new instance ID and IP address.",
          "ko": "Auto Scaling은 장애 인스턴스를 새 인스턴스 ID와 IP 주소를 가진 새 인스턴스로 교체합니다."
        },
        "C": {
          "en": "Instance status checks cover OS-level problems; a reboot does not move the instance off failed host hardware.",
          "ko": "인스턴스 상태 확인은 OS 수준 문제를 다루며, 재부팅은 장애 호스트 하드웨어에서 인스턴스를 옮기지 않습니다."
        },
        "D": {
          "en": "A new instance from an AMI gets a new instance ID, and the recovery is manual and loses data since the last AMI.",
          "ko": "AMI로 만든 새 인스턴스는 새 인스턴스 ID를 받고, 복구가 수동이며 마지막 AMI 이후 데이터를 잃습니다."
        }
      }
    },
    {
      "id": "real3-v2-9",
      "number": 9,
      "domain": "secure",
      "tags": [
        "Amazon API Gateway",
        "Cognito Authorizer",
        "JWT"
      ],
      "question": {
        "en": "Users of a mobile app sign in through an Amazon Cognito user pool. The app calls a REST API in Amazon API Gateway. The API must accept only requests from signed-in users, and the team does not want to write or maintain custom authorization code.\nWhich solution will meet these requirements?",
        "ko": "모바일 앱 사용자는 Amazon Cognito 사용자 풀로 로그인합니다. 앱은 Amazon API Gateway의 REST API를 호출합니다. API는 로그인한 사용자의 요청만 받아야 하며, 팀은 사용자 지정 권한 부여 코드를 작성하거나 유지하고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable IAM authorization on the API methods, and have the app sign requests with Signature Version 4.",
          "ko": "API 메서드에 IAM 권한 부여를 켜고, 앱이 Signature Version 4로 요청에 서명하게 한다."
        },
        {
          "k": "B",
          "en": "Create a Lambda authorizer that validates the user pool's JWT signature and expiration on every request.",
          "ko": "요청마다 사용자 풀 JWT의 서명과 만료를 검증하는 Lambda 권한 부여자를 만든다."
        },
        {
          "k": "C",
          "en": "Create a Cognito user pool authorizer for the API, and require it on the methods.",
          "ko": "API에 Cognito 사용자 풀 권한 부여자를 만들고 메서드에 필수로 지정한다."
        },
        {
          "k": "D",
          "en": "Require an API key on every method, and distribute the key to the app through a usage plan.",
          "ko": "모든 메서드에 API 키를 요구하고, 사용량 계획으로 앱에 키를 배포한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **Cognito user pool authorizer** validates the ID or access token that the user pool issued, with no custom code, and rejects requests that do not carry a valid token.",
        "ko": "**Cognito 사용자 풀 권한 부여자**는 사용자 풀이 발급한 ID 토큰이나 액세스 토큰을 사용자 지정 코드 없이 검증하고, 유효한 토큰이 없는 요청을 거부합니다."
      },
      "why_wrong": {
        "A": {
          "en": "IAM authorization needs AWS credentials, which would require adding a Cognito identity pool and signing logic to the app.",
          "ko": "IAM 권한 부여에는 AWS 자격 증명이 필요해 Cognito 자격 증명 풀과 서명 로직을 앱에 추가해야 합니다."
        },
        "B": {
          "en": "It works, but it is exactly the custom authorization code the team wants to avoid.",
          "ko": "동작은 하지만 팀이 피하려는 사용자 지정 권한 부여 코드 그 자체입니다."
        },
        "D": {
          "en": "API keys identify the calling app for throttling and quotas; they do not prove that a user has signed in.",
          "ko": "API 키는 스로틀링과 할당량을 위해 호출하는 앱을 식별할 뿐 사용자가 로그인했음을 증명하지 않습니다."
        }
      }
    },
    {
      "id": "real3-v2-10",
      "number": 10,
      "domain": "performance",
      "tags": [
        "Amazon S3 Express One Zone",
        "Low Latency",
        "Machine Learning"
      ],
      "question": {
        "en": "A machine learning training job runs on Amazon EC2 instances in a single Availability Zone. The job repeatedly reads millions of small objects from Amazon S3 and is bottlenecked by the latency of each request. The data is a copy that can be regenerated from the main S3 bucket at any time.\nWhich solution will improve performance the MOST?",
        "ko": "머신러닝 학습 작업이 단일 가용 영역의 Amazon EC2 인스턴스에서 실행됩니다. 작업은 Amazon S3에서 수백만 개의 작은 객체를 반복해서 읽으며, 요청마다의 지연 때문에 병목이 생깁니다. 이 데이터는 언제든 주 S3 버킷에서 다시 만들 수 있는 사본입니다.\n성능을 가장 많이 개선하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Transfer Acceleration on the bucket and use the accelerate endpoint for the reads.",
          "ko": "버킷에 S3 Transfer Acceleration을 켜고 읽기에 가속 엔드포인트를 쓴다."
        },
        {
          "k": "B",
          "en": "Spread the objects across more prefixes in the existing bucket to increase the request rate.",
          "ko": "요청 속도를 높이기 위해 기존 버킷에서 객체를 더 많은 접두사에 분산한다."
        },
        {
          "k": "C",
          "en": "Copy the data to an S3 Express One Zone directory bucket in the same Availability Zone as the instances.",
          "ko": "인스턴스와 같은 가용 영역의 S3 Express One Zone 디렉터리 버킷으로 데이터를 복사한다."
        },
        {
          "k": "D",
          "en": "Download each object with parallel byte-range GET requests to increase throughput.",
          "ko": "처리량을 높이기 위해 각 객체를 병렬 바이트 범위 GET 요청으로 내려받는다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**S3 Express One Zone** stores data in a single AZ next to the compute and delivers consistent single-digit millisecond latency, up to 10 times faster than S3 Standard, which suits latency-bound small-object reads of reproducible data.",
        "ko": "**S3 Express One Zone**은 컴퓨팅 옆의 단일 AZ에 데이터를 저장해 S3 Standard보다 최대 10배 빠른 일관된 한 자릿수 밀리초 지연을 제공하므로, 다시 만들 수 있는 데이터의 지연에 민감한 작은 객체 읽기에 맞습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Transfer Acceleration helps long-distance internet transfers; the instances are already in the same Region.",
          "ko": "Transfer Acceleration은 먼 거리의 인터넷 전송을 돕는데, 인스턴스는 이미 같은 리전에 있습니다."
        },
        "B": {
          "en": "More prefixes raise the maximum request rate but do not reduce the latency of each request.",
          "ko": "접두사를 늘리면 최대 요청 속도는 오르지만 요청마다의 지연은 줄지 않습니다."
        },
        "D": {
          "en": "Byte-range requests help with large objects; small objects gain nothing and the per-request latency remains.",
          "ko": "바이트 범위 요청은 큰 객체에 도움이 될 뿐 작은 객체에는 이득이 없고 요청당 지연은 그대로입니다."
        }
      }
    },
    {
      "id": "real3-v2-11",
      "number": 11,
      "domain": "resilient",
      "tags": [
        "Amazon DynamoDB",
        "On-Demand Capacity",
        "Spiky Traffic"
      ],
      "question": {
        "en": "A flash-sale application stores orders in an Amazon DynamoDB table that uses provisioned capacity with auto scaling. When a sale starts at an unannounced time, traffic jumps 50 times within seconds, and writes are throttled before auto scaling can react. Previous sales reached similar peaks.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "반짝 세일 애플리케이션은 Auto Scaling이 있는 프로비저닝 용량의 Amazon DynamoDB 테이블에 주문을 저장합니다. 예고 없는 시점에 세일이 시작되면 몇 초 만에 트래픽이 50배로 뛰고, Auto Scaling이 반응하기 전에 쓰기가 스로틀링됩니다. 이전 세일도 비슷한 피크에 도달했습니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Lower the target utilization of the write capacity auto scaling policy to 20%.",
          "ko": "쓰기 용량 Auto Scaling 정책의 목표 사용률을 20%로 낮춘다."
        },
        {
          "k": "B",
          "en": "Create scheduled scaling actions that raise the write capacity before each sale starts.",
          "ko": "세일이 시작되기 전에 쓰기 용량을 올리는 예약 조정 작업을 만든다."
        },
        {
          "k": "C",
          "en": "Place a DynamoDB Accelerator (DAX) cluster in front of the table to absorb the write spike.",
          "ko": "쓰기 급증을 흡수하도록 테이블 앞에 DynamoDB Accelerator(DAX) 클러스터를 둔다."
        },
        {
          "k": "D",
          "en": "Switch the table to on-demand capacity mode.",
          "ko": "테이블을 온디맨드 용량 모드로 전환한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**On-demand capacity mode** instantly accommodates traffic up to double the previous peak without capacity planning, so sudden spikes to known levels are not throttled.",
        "ko": "**온디맨드 용량 모드**는 용량 계획 없이 이전 피크의 두 배까지 트래픽을 즉시 수용하므로, 이미 겪은 수준의 갑작스러운 급증이 스로틀링되지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Lower target utilization keeps more headroom, but auto scaling still takes minutes to react to a 50x jump.",
          "ko": "목표 사용률을 낮추면 여유는 커지지만 Auto Scaling이 50배 급증에 반응하는 데는 여전히 몇 분이 걸립니다."
        },
        "B": {
          "en": "The sales start at unannounced times, so the schedules cannot be set in advance.",
          "ko": "세일이 예고 없이 시작되어 일정을 미리 잡을 수 없습니다."
        },
        "C": {
          "en": "DAX caches reads; writes still go to the table and are throttled.",
          "ko": "DAX는 읽기를 캐시할 뿐 쓰기는 여전히 테이블로 가서 스로틀링됩니다."
        }
      }
    },
    {
      "id": "real3-v2-12",
      "number": 12,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Multi-Region Keys",
        "Client-Side Encryption"
      ],
      "question": {
        "en": "An application performs client-side encryption in us-east-1 with an AWS KMS key and replicates the encrypted data to eu-west-1. During a Regional outage, the application in eu-west-1 must decrypt the data without calling AWS KMS in us-east-1 and without re-encrypting the data.\nWhich solution will meet these requirements?",
        "ko": "애플리케이션은 us-east-1에서 AWS KMS 키로 클라이언트 측 암호화를 하고 암호화된 데이터를 eu-west-1로 복제합니다. 리전 장애 중에 eu-west-1의 애플리케이션은 us-east-1의 AWS KMS를 호출하지 않고, 데이터를 다시 암호화하지도 않고 데이터를 복호화해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a separate KMS key in eu-west-1, and re-encrypt each object with that key after it is replicated.",
          "ko": "eu-west-1에 별도 KMS 키를 만들고, 각 객체가 복제된 뒤 그 키로 다시 암호화한다."
        },
        {
          "k": "B",
          "en": "Update the key policy of the us-east-1 key to allow the eu-west-1 application role to use the key.",
          "ko": "us-east-1 키의 키 정책을 eu-west-1 애플리케이션 역할이 키를 쓸 수 있도록 수정한다."
        },
        {
          "k": "C",
          "en": "Use an AWS KMS multi-Region primary key in us-east-1 and a replica key in eu-west-1.",
          "ko": "us-east-1의 AWS KMS 다중 리전 기본 키와 eu-west-1의 복제본 키를 쓴다."
        },
        {
          "k": "D",
          "en": "Export the key material from the us-east-1 key, and import it into a new key in eu-west-1.",
          "ko": "us-east-1 키의 키 자료를 내보내 eu-west-1의 새 키로 가져온다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Multi-Region keys** share the same key ID and key material across Regions, so data encrypted with the primary key in us-east-1 can be decrypted by the **replica key** in eu-west-1 locally.",
        "ko": "**다중 리전 키**는 리전 간에 같은 키 ID와 키 자료를 공유하므로, us-east-1의 기본 키로 암호화한 데이터를 eu-west-1의 **복제본 키**로 그 리전 안에서 복호화할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "This requires re-encrypting the data, which violates the requirement.",
          "ko": "데이터를 다시 암호화해야 해서 요구 사항을 위반합니다."
        },
        "B": {
          "en": "Using the us-east-1 key still requires calls to KMS in us-east-1, which is unavailable during the outage.",
          "ko": "us-east-1 키를 쓰려면 여전히 us-east-1의 KMS를 호출해야 하는데 장애 중에는 사용할 수 없습니다."
        },
        "D": {
          "en": "Key material generated in AWS KMS cannot be exported.",
          "ko": "AWS KMS에서 생성된 키 자료는 내보낼 수 없습니다."
        }
      }
    },
    {
      "id": "real3-v2-13",
      "number": 13,
      "domain": "cost",
      "tags": [
        "Amazon EFS",
        "Lifecycle Management",
        "Infrequent Access"
      ],
      "question": {
        "en": "A company stores 50 TB of project files in Amazon EFS Standard. Analysis shows that 80% of the files have not been accessed for more than 60 days. Any file might be needed again without notice, and applications must keep accessing the files through the same file system path.\nWhich solution will reduce storage costs the MOST?",
        "ko": "회사는 Amazon EFS Standard에 프로젝트 파일 50TB를 저장합니다. 분석 결과 파일의 80%가 60일 넘게 접근되지 않았습니다. 어떤 파일이든 예고 없이 다시 필요할 수 있고, 애플리케이션은 같은 파일 시스템 경로로 계속 파일에 접근해야 합니다.\n스토리지 비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a script to move files that are older than 60 days to S3 Glacier Flexible Retrieval, and delete them from EFS.",
          "ko": "스크립트로 60일이 지난 파일을 S3 Glacier Flexible Retrieval로 옮기고 EFS에서 삭제한다."
        },
        {
          "k": "B",
          "en": "Enable EFS lifecycle management to move files to EFS Infrequent Access after 30 days and back to Standard on first access.",
          "ko": "EFS 수명 주기 관리를 켜서 30일 후 파일을 EFS Infrequent Access로 옮기고, 처음 접근하면 Standard로 되돌린다."
        },
        {
          "k": "C",
          "en": "Migrate the data to a new EFS One Zone file system by using AWS DataSync.",
          "ko": "AWS DataSync로 데이터를 새 EFS One Zone 파일 시스템으로 마이그레이션한다."
        },
        {
          "k": "D",
          "en": "Change the file system throughput mode from Elastic to Bursting.",
          "ko": "파일 시스템 처리량 모드를 Elastic에서 Bursting으로 변경한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**EFS lifecycle management** moves files that are not accessed to the **Infrequent Access** storage class, which costs far less than Standard, while the files stay in the same file system path and remain readable at any time.",
        "ko": "**EFS 수명 주기 관리**는 접근되지 않는 파일을 Standard보다 훨씬 저렴한 **Infrequent Access** 스토리지 클래스로 옮기며, 파일은 같은 경로에 남아 언제든 읽을 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Files in Glacier are no longer in the file system path and must be restored before use, which breaks the applications.",
          "ko": "Glacier의 파일은 더 이상 파일 시스템 경로에 없고 쓰기 전에 복원해야 해서 애플리케이션이 깨집니다."
        },
        "C": {
          "en": "One Zone lowers the price of all data a little but reduces resilience and requires a migration; tiering the cold 80% saves more.",
          "ko": "One Zone은 모든 데이터 가격을 조금 낮추지만 복원력이 떨어지고 마이그레이션이 필요하며, 차가운 80%를 계층화하는 편이 더 절감됩니다."
        },
        "D": {
          "en": "Throughput mode affects throughput charges, not the storage price of the files.",
          "ko": "처리량 모드는 처리량 요금에 영향을 줄 뿐 파일의 스토리지 가격과는 무관합니다."
        }
      }
    },
    {
      "id": "real3-v2-14",
      "number": 14,
      "domain": "resilient",
      "tags": [
        "AWS Lambda",
        "Amazon SQS",
        "Partial Batch Response"
      ],
      "question": {
        "en": "An AWS Lambda function processes messages from an Amazon SQS queue in batches of 10. When one message in a batch fails, the whole batch returns to the queue, and the 9 successful messages are processed again, which causes duplicate side effects. The company wants to keep batching for throughput.\nWhich solution will meet these requirements?",
        "ko": "AWS Lambda 함수가 Amazon SQS 대기열의 메시지를 10개씩 배치로 처리합니다. 배치 중 메시지 하나가 실패하면 배치 전체가 대기열로 돌아가고, 성공한 9개도 다시 처리되어 중복 부작용이 생깁니다. 회사는 처리량을 위해 배치 처리를 유지하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable ReportBatchItemFailures on the event source mapping, and return the IDs of only the failed messages.",
          "ko": "이벤트 소스 매핑에서 ReportBatchItemFailures를 켜고, 실패한 메시지의 ID만 반환한다."
        },
        {
          "k": "B",
          "en": "Set the batch size of the event source mapping to 1.",
          "ko": "이벤트 소스 매핑의 배치 크기를 1로 설정한다."
        },
        {
          "k": "C",
          "en": "Replace the standard queue with a FIFO queue that has content-based deduplication enabled.",
          "ko": "표준 대기열을 콘텐츠 기반 중복 제거가 켜진 FIFO 대기열로 바꾼다."
        },
        {
          "k": "D",
          "en": "Configure a dead-letter queue with maxReceiveCount set to 1 on the source queue.",
          "ko": "원본 대기열에 maxReceiveCount를 1로 설정한 배달 못한 편지 대기열을 구성한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "With **partial batch responses** (ReportBatchItemFailures), the function reports which messages failed. Lambda deletes the successful messages and returns only the failed ones to the queue, so batching continues without reprocessing successes.",
        "ko": "**부분 배치 응답**(ReportBatchItemFailures)을 쓰면 함수가 실패한 메시지를 알려 줍니다. Lambda는 성공한 메시지를 삭제하고 실패한 것만 대기열로 돌려보내므로, 성공 건을 다시 처리하지 않고 배치 처리를 유지합니다."
      },
      "why_wrong": {
        "B": {
          "en": "A batch size of 1 avoids reprocessing but gives up batching and lowers throughput, which the company wants to keep.",
          "ko": "배치 크기 1은 재처리를 피하지만 배치를 포기해 처리량이 떨어지는데, 회사는 이를 유지하려 합니다."
        },
        "C": {
          "en": "Deduplication works only within the 5-minute deduplication interval when messages are sent; it does not stop a returned batch from being processed again.",
          "ko": "중복 제거는 메시지를 보낼 때 5분 간격 안에서만 동작할 뿐, 돌아온 배치가 다시 처리되는 것은 막지 못합니다."
        },
        "D": {
          "en": "The whole failed batch still returns together, and the successful messages would be moved to the dead-letter queue as well.",
          "ko": "실패한 배치 전체가 여전히 함께 돌아오고, 성공한 메시지까지 DLQ로 옮겨집니다."
        }
      }
    },
    {
      "id": "real3-v2-15",
      "number": 15,
      "domain": "performance",
      "tags": [
        "Amazon S3",
        "Byte-Range Fetch",
        "Parallel Download"
      ],
      "question": {
        "en": "An application on Amazon EC2 downloads 50 GB objects from Amazon S3 in the same Region for processing. A single GET stream is too slow, and if the download fails near the end, it must start over from the beginning.\nWhich solution will improve download performance and resilience?",
        "ko": "Amazon EC2의 애플리케이션이 처리를 위해 같은 리전의 Amazon S3에서 50GB 객체를 내려받습니다. 단일 GET 스트림은 너무 느리고, 끝부분에서 다운로드가 실패하면 처음부터 다시 해야 합니다.\n다운로드 성능과 복원력을 개선하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Transfer Acceleration and download the objects through the accelerate endpoint.",
          "ko": "S3 Transfer Acceleration을 켜고 가속 엔드포인트로 객체를 내려받는다."
        },
        {
          "k": "B",
          "en": "Download each object with parallel GET requests that use byte-range fetches, and retry only the failed ranges.",
          "ko": "바이트 범위 가져오기를 쓰는 병렬 GET 요청으로 각 객체를 내려받고, 실패한 범위만 다시 시도한다."
        },
        {
          "k": "C",
          "en": "Move the instance to a larger instance type with enhanced networking and keep a single GET stream.",
          "ko": "향상된 네트워킹이 있는 더 큰 인스턴스 유형으로 옮기고 단일 GET 스트림을 유지한다."
        },
        {
          "k": "D",
          "en": "Upload the objects with multipart upload so that they are stored in parts that download faster.",
          "ko": "객체를 멀티파트 업로드로 올려 더 빨리 내려받을 수 있는 파트로 저장되게 한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Byte-range fetches** let the application download different parts of the object in parallel to increase throughput, and a failed range can be retried on its own instead of restarting the whole object.",
        "ko": "**바이트 범위 가져오기**를 쓰면 객체의 여러 부분을 병렬로 내려받아 처리량을 높이고, 실패한 범위만 따로 다시 시도해 전체를 처음부터 다시 받지 않아도 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Transfer Acceleration helps long-distance internet transfers; the instance is already in the same Region as the bucket.",
          "ko": "Transfer Acceleration은 먼 거리의 인터넷 전송을 돕는데, 인스턴스는 이미 버킷과 같은 리전에 있습니다."
        },
        "C": {
          "en": "A single stream is limited per connection regardless of instance size, and a failure still restarts the whole download.",
          "ko": "단일 스트림은 인스턴스 크기와 관계없이 연결당 한계가 있고, 실패하면 여전히 전체 다운로드를 다시 해야 합니다."
        },
        "D": {
          "en": "Multipart upload speeds up uploads; downloads still use a single stream unless the client requests ranges.",
          "ko": "멀티파트 업로드는 업로드를 빠르게 할 뿐, 클라이언트가 범위를 요청하지 않으면 다운로드는 여전히 단일 스트림입니다."
        }
      }
    },
    {
      "id": "real3-v2-16",
      "number": 16,
      "domain": "secure",
      "tags": [
        "Amazon VPC",
        "Subnet Design",
        "Defense in Depth"
      ],
      "question": {
        "en": "A company is designing a VPC for a three-tier application with an internet-facing load balancer, application servers, and a database. Only the load balancer may be reachable from the internet. The application servers need outbound internet access for updates, and the database must have no route to the internet at all.\nWhich design will meet these requirements?",
        "ko": "회사는 인터넷용 로드 밸런서, 애플리케이션 서버, 데이터베이스로 된 3계층 애플리케이션용 VPC를 설계하고 있습니다. 인터넷에서는 로드 밸런서만 접근할 수 있어야 합니다. 애플리케이션 서버는 업데이트를 위해 아웃바운드 인터넷 접근이 필요하고, 데이터베이스에는 인터넷으로 가는 경로가 전혀 없어야 합니다.\n어떤 설계가 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Load balancer in public subnets, application servers in private subnets that route through a NAT gateway, and the database in private subnets with no route to the NAT gateway or internet gateway.",
          "ko": "로드 밸런서는 퍼블릭 서브넷, 애플리케이션 서버는 NAT 게이트웨이로 라우팅되는 프라이빗 서브넷, 데이터베이스는 NAT 게이트웨이나 인터넷 게이트웨이로 가는 경로가 없는 프라이빗 서브넷에 둔다."
        },
        {
          "k": "B",
          "en": "All three tiers in public subnets, with security groups that allow inbound internet traffic only to the load balancer.",
          "ko": "세 계층 모두 퍼블릭 서브넷에 두고, 보안 그룹으로 인터넷 인바운드 트래픽을 로드 밸런서에만 허용한다."
        },
        {
          "k": "C",
          "en": "Load balancer in public subnets, and the application servers and database together in private subnets that route through a NAT gateway.",
          "ko": "로드 밸런서는 퍼블릭 서브넷에 두고, 애플리케이션 서버와 데이터베이스는 NAT 게이트웨이로 라우팅되는 같은 프라이빗 서브넷에 둔다."
        },
        {
          "k": "D",
          "en": "Load balancer and application servers in public subnets with Elastic IP addresses, and the database in a private subnet.",
          "ko": "로드 밸런서와 애플리케이션 서버는 탄력적 IP 주소와 함께 퍼블릭 서브넷에, 데이터베이스는 프라이빗 서브넷에 둔다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Separate subnet tiers give **defense in depth**: only the public tier has an internet gateway route, the application tier gets outbound-only access through a **NAT gateway**, and the database tier's route table has no internet route at all.",
        "ko": "서브넷 계층을 나누면 **심층 방어**가 됩니다. 퍼블릭 계층만 인터넷 게이트웨이 경로가 있고, 애플리케이션 계층은 **NAT 게이트웨이**로 아웃바운드 전용 접근을 받으며, 데이터베이스 계층의 라우팅 테이블에는 인터넷 경로가 아예 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Every tier has a route to the internet gateway, so a single security group mistake would expose the servers and database.",
          "ko": "모든 계층이 인터넷 게이트웨이 경로를 가져 보안 그룹 실수 하나로 서버와 데이터베이스가 노출됩니다."
        },
        "C": {
          "en": "The database subnet routes through the NAT gateway, so it has a route to the internet.",
          "ko": "데이터베이스 서브넷이 NAT 게이트웨이로 라우팅되어 인터넷으로 가는 경로가 생깁니다."
        },
        "D": {
          "en": "Application servers with public IP addresses in public subnets are reachable from the internet if a rule is misconfigured.",
          "ko": "퍼블릭 서브넷에서 퍼블릭 IP를 가진 애플리케이션 서버는 규칙이 잘못되면 인터넷에서 접근할 수 있습니다."
        }
      }
    },
    {
      "id": "real3-v2-17",
      "number": 17,
      "domain": "resilient",
      "tags": [
        "Amazon EFS",
        "EFS Replication",
        "Disaster Recovery"
      ],
      "question": {
        "en": "A Linux application stores shared files in Amazon EFS in us-east-1. For disaster recovery, the company needs a read-only copy in us-west-2 that is kept up to date automatically with an RPO of minutes. During a disaster, the copy must be made writable quickly. The company wants the least operational overhead.\nWhich solution will meet these requirements?",
        "ko": "Linux 애플리케이션은 us-east-1의 Amazon EFS에 공유 파일을 저장합니다. 재해 복구를 위해 회사는 us-west-2에 RPO 몇 분으로 자동 최신화되는 읽기 전용 사본이 필요합니다. 재해 시에는 사본을 빠르게 쓰기 가능하게 만들어야 합니다. 회사는 운영 오버헤드를 최소화하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a daily AWS Backup plan for the file system with a copy job to a backup vault in us-west-2.",
          "ko": "파일 시스템에 us-west-2 백업 볼트로 복사 작업이 있는 일일 AWS Backup 계획을 만든다."
        },
        {
          "k": "B",
          "en": "Schedule an AWS DataSync task every 15 minutes from the file system to a new EFS file system in us-west-2.",
          "ko": "15분마다 파일 시스템에서 us-west-2의 새 EFS 파일 시스템으로 가는 AWS DataSync 작업을 예약한다."
        },
        {
          "k": "C",
          "en": "Enable EFS replication to a destination file system in us-west-2, and delete the replication configuration during a disaster.",
          "ko": "us-west-2의 대상 파일 시스템으로 EFS 복제를 켜고, 재해 시에는 복제 구성을 삭제한다."
        },
        {
          "k": "D",
          "en": "Mount the file system from instances in us-west-2 through inter-Region VPC peering.",
          "ko": "리전 간 VPC 피어링으로 us-west-2의 인스턴스에서 파일 시스템을 마운트한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**EFS replication** keeps a read-only replica in another Region up to date automatically, with most changes replicated within minutes. Deleting the replication configuration makes the destination file system writable for failover.",
        "ko": "**EFS 복제**는 다른 리전의 읽기 전용 복제본을 자동으로 최신 상태로 유지하며, 대부분의 변경이 몇 분 안에 복제됩니다. 장애 조치 시 복제 구성을 삭제하면 대상 파일 시스템이 쓰기 가능해집니다."
      },
      "why_wrong": {
        "A": {
          "en": "Daily backups give an RPO of up to 24 hours, and a restore is required before the data can be used.",
          "ko": "일일 백업은 RPO가 최대 24시간이고, 데이터를 쓰려면 먼저 복원해야 합니다."
        },
        "B": {
          "en": "It can meet the RPO, but the company must schedule, monitor, and maintain the tasks, and the copy is not read-only.",
          "ko": "RPO는 맞출 수 있지만 작업을 직접 예약·모니터링·유지해야 하고, 사본이 읽기 전용이 아닙니다."
        },
        "D": {
          "en": "This uses the same file system in us-east-1, so there is no copy when that Region fails.",
          "ko": "us-east-1의 같은 파일 시스템을 쓰므로 그 리전이 장애 나면 사본이 없습니다."
        }
      }
    },
    {
      "id": "real3-v2-18",
      "number": 18,
      "domain": "cost",
      "tags": [
        "S3 Versioning",
        "Noncurrent Versions",
        "Lifecycle Expiration"
      ],
      "question": {
        "en": "A versioning-enabled S3 bucket stores files that are overwritten several times a day. Every previous version is kept, so storage costs keep growing. The company only needs to be able to recover an overwritten file for 30 days, and versioning must stay enabled.\nWhich solution will meet these requirements MOST cost-effectively?",
        "ko": "버전 관리가 켜진 S3 버킷에 하루에도 여러 번 덮어쓰는 파일이 있습니다. 이전 버전이 모두 남아 스토리지 비용이 계속 오릅니다. 회사는 덮어쓴 파일을 30일 동안만 복구할 수 있으면 되고, 버전 관리는 계속 켜 두어야 합니다.\n가장 비용 효율적으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a lifecycle rule that permanently deletes noncurrent versions 30 days after they become noncurrent.",
          "ko": "이전 버전이 된 지 30일이 지나면 영구 삭제하는 수명 주기 규칙을 추가한다."
        },
        {
          "k": "B",
          "en": "Add a lifecycle rule that transitions noncurrent versions to S3 Glacier Deep Archive after 30 days.",
          "ko": "30일 후 이전 버전을 S3 Glacier Deep Archive로 전환하는 수명 주기 규칙을 추가한다."
        },
        {
          "k": "C",
          "en": "Add a lifecycle rule that expires current versions 30 days after creation.",
          "ko": "현재 버전을 생성 30일 후 만료하는 수명 주기 규칙을 추가한다."
        },
        {
          "k": "D",
          "en": "Move the bucket to S3 Intelligent-Tiering so that old versions move to cheaper tiers automatically.",
          "ko": "이전 버전이 자동으로 저렴한 계층으로 가도록 버킷을 S3 Intelligent-Tiering으로 옮긴다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **NoncurrentVersionExpiration** lifecycle action permanently deletes previous versions after they have been noncurrent for the given number of days, so storage stops growing while 30 days of recovery remain.",
        "ko": "**NoncurrentVersionExpiration** 수명 주기 작업은 이전 버전이 된 지 지정한 일수가 지나면 영구 삭제하므로, 30일의 복구 기간을 지키면서 스토리지 증가를 멈춥니다."
      },
      "why_wrong": {
        "B": {
          "en": "Versions that are no longer needed would be kept forever at a lower price, which still costs more than deleting them.",
          "ko": "필요 없는 버전을 더 싼 가격에 영원히 보관하는 것이라, 삭제보다 여전히 비쌉니다."
        },
        "C": {
          "en": "Expiring current versions adds delete markers to live files and does not remove the noncurrent versions that cause the cost.",
          "ko": "현재 버전을 만료하면 살아 있는 파일에 삭제 마커가 붙고, 비용의 원인인 이전 버전은 지워지지 않습니다."
        },
        "D": {
          "en": "Intelligent-Tiering lowers the price per GB, but every old version is still stored and the total keeps growing.",
          "ko": "Intelligent-Tiering은 GB당 가격을 낮출 뿐 모든 이전 버전이 계속 저장되어 총량이 계속 늘어납니다."
        }
      }
    },
    {
      "id": "real3-v2-19",
      "number": 19,
      "domain": "secure",
      "tags": [
        "ABAC",
        "Tags",
        "IAM Policy"
      ],
      "question": {
        "en": "A company has hundreds of projects. Developers must be able to start and stop only the Amazon EC2 instances that belong to their own project. New projects are created every week, and the company does not want to write a new policy for each project.\nWhich solution will meet these requirements?",
        "ko": "회사에는 수백 개의 프로젝트가 있습니다. 개발자는 자기 프로젝트에 속한 Amazon EC2 인스턴스만 시작하고 중지할 수 있어야 합니다. 매주 새 프로젝트가 생기며, 회사는 프로젝트마다 새 정책을 작성하고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an IAM group for each project with a policy that lists the instance ARNs of that project.",
          "ko": "프로젝트마다 그 프로젝트의 인스턴스 ARN을 나열한 정책이 있는 IAM 그룹을 만든다."
        },
        {
          "k": "B",
          "en": "Tag instances and developer principals with a project tag, and use one policy that allows the actions when aws:ResourceTag/project matches aws:PrincipalTag/project.",
          "ko": "인스턴스와 개발자 주체에 project 태그를 달고, aws:ResourceTag/project가 aws:PrincipalTag/project와 같을 때 작업을 허용하는 정책 하나를 쓴다."
        },
        {
          "k": "C",
          "en": "Create a separate AWS account for each project, and give developers access only to their project's account.",
          "ko": "프로젝트마다 별도 AWS 계정을 만들고, 개발자에게 자기 프로젝트 계정에만 접근 권한을 준다."
        },
        {
          "k": "D",
          "en": "Use one policy that allows ec2:StartInstances and ec2:StopInstances on instances whose Name tag starts with the developer's user name.",
          "ko": "Name 태그가 개발자 사용자 이름으로 시작하는 인스턴스에 ec2:StartInstances와 ec2:StopInstances를 허용하는 정책 하나를 쓴다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Attribute-based access control (ABAC)** compares the principal's tag with the resource's tag in a single policy, so new projects only need tags, not new policies.",
        "ko": "**속성 기반 액세스 제어(ABAC)**는 하나의 정책에서 주체 태그와 리소스 태그를 비교하므로, 새 프로젝트에는 새 정책 없이 태그만 있으면 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Every new project and every new instance requires a policy change, which the company wants to avoid.",
          "ko": "새 프로젝트와 새 인스턴스마다 정책을 바꿔야 해서 회사가 피하려는 방식입니다."
        },
        "C": {
          "en": "Hundreds of accounts add large management overhead, and developers on several projects would need many accounts.",
          "ko": "수백 개의 계정은 관리 부담이 크고, 여러 프로젝트에 속한 개발자는 많은 계정이 필요합니다."
        },
        "D": {
          "en": "This scopes access to the individual developer instead of the project, so teammates could not manage each other's project instances.",
          "ko": "프로젝트가 아니라 개인 단위로 접근이 정해져 팀원끼리 같은 프로젝트 인스턴스를 관리할 수 없습니다."
        }
      }
    },
    {
      "id": "real3-v2-20",
      "number": 20,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon CloudFront",
        "Cache Key",
        "Origin Shield"
      ],
      "question": {
        "en": "An Amazon CloudFront distribution in front of an image service has a low cache hit ratio. Analysis shows that the images vary only by a width query string parameter, but the cache key includes all query strings, cookies, and several headers. The origin is in one Region, and requests from many edge locations still reach it separately.\nWhich combination of actions will increase the cache hit ratio and reduce load on the origin? (Choose two.)",
        "ko": "이미지 서비스 앞의 Amazon CloudFront 배포는 캐시 적중률이 낮습니다. 분석해 보니 이미지는 width 쿼리 문자열 파라미터로만 달라지는데, 캐시 키에 모든 쿼리 문자열, 쿠키, 여러 헤더가 들어 있습니다. 원본은 한 리전에 있고, 여러 엣지 로케이션의 요청이 여전히 따로따로 원본에 도달합니다.\n캐시 적중률을 높이고 원본 부하를 줄이는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a cache policy whose cache key includes only the width query string parameter.",
          "ko": "캐시 키에 width 쿼리 문자열 파라미터만 포함하는 캐시 정책을 만든다."
        },
        {
          "k": "B",
          "en": "Lower the default TTL in the cache behavior so that cached objects are refreshed more often.",
          "ko": "캐시 동작의 기본 TTL을 낮춰 캐시된 객체가 더 자주 갱신되게 한다."
        },
        {
          "k": "C",
          "en": "Add a second origin in another Region and create an origin group for failover.",
          "ko": "다른 리전에 두 번째 원본을 추가하고 장애 조치용 원본 그룹을 만든다."
        },
        {
          "k": "D",
          "en": "Use an origin request policy that forwards all cookies and headers to the origin.",
          "ko": "모든 쿠키와 헤더를 원본에 전달하는 원본 요청 정책을 쓴다."
        },
        {
          "k": "E",
          "en": "Enable Origin Shield in the Region closest to the origin.",
          "ko": "원본에 가장 가까운 리전에서 Origin Shield를 켠다."
        }
      ],
      "answer": [
        "A",
        "E"
      ],
      "explanation": {
        "en": "A minimal **cache key** (only width) makes identical images share one cache entry. **Origin Shield** adds a central caching layer, so misses from many edge locations are collapsed into one request to the origin.",
        "ko": "**캐시 키**를 최소화(width만)하면 같은 이미지가 캐시 항목 하나를 공유합니다. **Origin Shield**는 중앙 캐시 계층을 더해 여러 엣지 로케이션의 캐시 누락을 원본에 대한 요청 하나로 모읍니다."
      },
      "why_wrong": {
        "B": {
          "en": "A lower TTL makes objects expire sooner, which lowers the cache hit ratio.",
          "ko": "TTL을 낮추면 객체가 더 빨리 만료되어 캐시 적중률이 떨어집니다."
        },
        "C": {
          "en": "An origin group improves availability, not the cache hit ratio, and adds a second origin to maintain.",
          "ko": "원본 그룹은 가용성을 높일 뿐 캐시 적중률과는 무관하고 관리할 원본이 하나 늘어납니다."
        },
        "D": {
          "en": "Forwarding values to the origin does not reduce the cache key, and the origin still receives every miss from every edge location.",
          "ko": "원본으로 값을 전달해도 캐시 키는 줄지 않고, 원본은 여전히 모든 엣지의 모든 누락을 받습니다."
        }
      }
    },
    {
      "id": "real3-v2-21",
      "number": 21,
      "domain": "resilient",
      "tags": [
        "AWS Elastic Disaster Recovery",
        "On-Premises",
        "Block-Level Replication"
      ],
      "question": {
        "en": "A company wants to use AWS as the disaster recovery site for 200 on-premises physical and virtual servers that run many different applications. The RPO must be seconds and the RTO minutes. Until a failover, the company wants to pay only for low-cost staging resources, not for full-size servers.\nWhich solution will meet these requirements?",
        "ko": "회사는 여러 애플리케이션을 실행하는 온프레미스 물리·가상 서버 200대의 재해 복구 사이트로 AWS를 쓰려 합니다. RPO는 초 단위, RTO는 분 단위여야 합니다. 장애 조치 전까지는 전체 크기 서버가 아니라 저렴한 스테이징 리소스 비용만 내고 싶습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Back up all servers to Amazon S3 every hour by using AWS Backup, and restore them to EC2 during a disaster.",
          "ko": "AWS Backup으로 모든 서버를 매시간 Amazon S3에 백업하고, 재해 시 EC2로 복원한다."
        },
        {
          "k": "B",
          "en": "Run a warm standby copy of every application on smaller EC2 instances, and scale them up during a disaster.",
          "ko": "모든 애플리케이션의 웜 스탠바이 사본을 작은 EC2 인스턴스에서 실행하고, 재해 시 키운다."
        },
        {
          "k": "C",
          "en": "Import VM images of the servers into AMIs every night with VM Import/Export, and launch them during a disaster.",
          "ko": "VM Import/Export로 매일 밤 서버의 VM 이미지를 AMI로 가져오고, 재해 시 시작한다."
        },
        {
          "k": "D",
          "en": "Use AWS Elastic Disaster Recovery to continuously replicate the servers, and launch recovery instances during a failover.",
          "ko": "AWS Elastic Disaster Recovery로 서버를 지속적으로 복제하고, 장애 조치 시 복구 인스턴스를 시작한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**AWS Elastic Disaster Recovery** uses continuous block-level replication into a low-cost staging area, giving an RPO of seconds. Full recovery instances are launched only during a failover, giving an RTO of minutes.",
        "ko": "**AWS Elastic Disaster Recovery**는 저렴한 스테이징 영역으로 블록 수준 지속 복제를 해서 초 단위 RPO를 냅니다. 전체 복구 인스턴스는 장애 조치 때만 시작되어 분 단위 RTO를 냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Hourly backups give an RPO of up to an hour, and restoring 200 servers takes far longer than minutes.",
          "ko": "매시간 백업은 RPO가 최대 1시간이고, 서버 200대 복원은 몇 분보다 훨씬 오래 걸립니다."
        },
        "B": {
          "en": "Warm standby keeps running instances for every application, which costs much more than staging resources, and it requires building every stack.",
          "ko": "웜 스탠바이는 모든 애플리케이션의 인스턴스를 계속 실행해 스테이징 리소스보다 훨씬 비싸고, 모든 스택을 직접 구축해야 합니다."
        },
        "C": {
          "en": "Nightly images give an RPO of up to 24 hours, and image imports are slow and manual.",
          "ko": "매일 밤 이미지는 RPO가 최대 24시간이고, 이미지 가져오기는 느리고 수동입니다."
        }
      }
    },
    {
      "id": "real3-v2-22",
      "number": 22,
      "domain": "cost",
      "tags": [
        "Reserved Instances",
        "Convertible RI",
        "Flexibility"
      ],
      "question": {
        "en": "A company runs a steady Amazon EC2 workload and will keep it for 3 years. The company wants a large discount but plans to change the instance family and operating system during the term when new generations are released. The workload will stay on EC2.\nWhich purchasing option should the company choose to get the LARGEST discount that still allows these changes?",
        "ko": "회사는 꾸준한 Amazon EC2 워크로드를 3년간 운영할 예정입니다. 큰 할인을 원하지만, 약정 기간 중 새 세대가 나오면 인스턴스 패밀리와 운영 체제를 바꿀 계획입니다. 워크로드는 계속 EC2에 있습니다.\n이러한 변경을 허용하면서 가장 큰 할인을 받으려면 어떤 구매 옵션을 선택해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "3-year Standard Reserved Instances",
          "ko": "3년 표준 예약 인스턴스"
        },
        {
          "k": "B",
          "en": "1-year Standard Reserved Instances renewed every year",
          "ko": "매년 갱신하는 1년 표준 예약 인스턴스"
        },
        {
          "k": "C",
          "en": "3-year Convertible Reserved Instances",
          "ko": "3년 전환형 예약 인스턴스"
        },
        {
          "k": "D",
          "en": "On-Demand Capacity Reservations for the full 3 years",
          "ko": "3년 내내 온디맨드 용량 예약"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Convertible Reserved Instances** can be exchanged for different instance families, operating systems, and tenancies during the term, and the 3-year term gives a larger discount than the 1-year term.",
        "ko": "**전환형 예약 인스턴스**는 약정 기간 중 다른 인스턴스 패밀리, 운영 체제, 테넌시로 교환할 수 있고, 3년 약정이 1년 약정보다 할인이 큽니다."
      },
      "why_wrong": {
        "A": {
          "en": "Standard RIs cannot be exchanged for a different instance family or operating system.",
          "ko": "표준 RI는 다른 인스턴스 패밀리나 운영 체제로 교환할 수 없습니다."
        },
        "B": {
          "en": "1-year terms give a smaller discount, and Standard RIs still cannot change family within the year.",
          "ko": "1년 약정은 할인이 작고, 표준 RI는 그 1년 동안에도 패밀리를 바꿀 수 없습니다."
        },
        "D": {
          "en": "Capacity Reservations reserve capacity at On-Demand prices and give no discount by themselves.",
          "ko": "용량 예약은 온디맨드 가격으로 용량을 확보할 뿐 그 자체로 할인이 없습니다."
        }
      }
    },
    {
      "id": "real3-v2-23",
      "number": 23,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "aws:SecureTransport",
        "Encryption in Transit"
      ],
      "question": {
        "en": "An auditor found that some clients upload objects to a sensitive S3 bucket over plain HTTP. The company must ensure that every request to the bucket uses TLS, regardless of which client or tool sends it.\nWhich solution will meet these requirements?",
        "ko": "감사인이 일부 클라이언트가 민감한 S3 버킷에 평문 HTTP로 객체를 업로드한다는 것을 발견했습니다. 회사는 어떤 클라이언트나 도구가 보내든 버킷에 대한 모든 요청이 TLS를 쓰도록 해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable default encryption with SSE-KMS on the bucket.",
          "ko": "버킷에 SSE-KMS 기본 암호화를 켠다."
        },
        {
          "k": "B",
          "en": "Put a CloudFront distribution in front of the bucket with the viewer protocol policy set to redirect HTTP to HTTPS.",
          "ko": "뷰어 프로토콜 정책을 HTTP에서 HTTPS로 리디렉션하도록 설정한 CloudFront 배포를 버킷 앞에 둔다."
        },
        {
          "k": "C",
          "en": "Create a gateway VPC endpoint for S3 so that traffic from the VPC stays on the AWS network.",
          "ko": "VPC의 트래픽이 AWS 네트워크에 머물도록 S3용 게이트웨이 VPC 엔드포인트를 만든다."
        },
        {
          "k": "D",
          "en": "Add a bucket policy that denies all S3 actions when the aws:SecureTransport condition key is false.",
          "ko": "aws:SecureTransport 조건 키가 false이면 모든 S3 작업을 거부하는 버킷 정책을 추가한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A bucket policy with a **Deny** when **aws:SecureTransport** is **false** rejects every request made over HTTP, from any client, so only TLS requests are accepted.",
        "ko": "**aws:SecureTransport**가 **false**일 때 **거부**하는 버킷 정책은 어떤 클라이언트든 HTTP로 보낸 모든 요청을 거부하므로 TLS 요청만 받아들여집니다."
      },
      "why_wrong": {
        "A": {
          "en": "Default encryption protects data at rest; it does not reject requests sent over HTTP.",
          "ko": "기본 암호화는 저장 데이터를 보호할 뿐 HTTP로 보낸 요청을 거부하지 않습니다."
        },
        "B": {
          "en": "Clients can still call the S3 endpoint directly over HTTP and bypass the distribution.",
          "ko": "클라이언트가 여전히 S3 엔드포인트를 HTTP로 직접 호출해 배포를 우회할 수 있습니다."
        },
        "C": {
          "en": "Private routing is not encryption, and clients outside the VPC are not affected at all.",
          "ko": "사설 라우팅은 암호화가 아니며, VPC 밖의 클라이언트에는 아무 영향이 없습니다."
        }
      }
    },
    {
      "id": "real3-v2-24",
      "number": 24,
      "domain": "performance",
      "tags": [
        "Amazon Kinesis Data Streams",
        "Shards",
        "Throughput"
      ],
      "question": {
        "en": "Producers that write to an Amazon Kinesis data stream receive ProvisionedThroughputExceededException errors during peak hours. Monitoring shows that incoming data exceeds 1 MB per second per shard, and the partition keys are evenly distributed. The consumers keep up without problems.\nWhich solution will resolve the errors?",
        "ko": "Amazon Kinesis 데이터 스트림에 쓰는 생산자가 피크 시간에 ProvisionedThroughputExceededException 오류를 받습니다. 모니터링 결과 들어오는 데이터가 샤드당 초당 1MB를 넘고, 파티션 키는 고르게 분산되어 있습니다. 소비자는 문제없이 따라가고 있습니다.\n어떤 솔루션이 이 오류를 해결합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable enhanced fan-out for the consumers of the stream.",
          "ko": "스트림 소비자에 향상된 팬아웃을 켠다."
        },
        {
          "k": "B",
          "en": "Increase the number of shards, or switch the stream to on-demand capacity mode.",
          "ko": "샤드 수를 늘리거나, 스트림을 온디맨드 용량 모드로 전환한다."
        },
        {
          "k": "C",
          "en": "Increase the data retention period of the stream to 7 days.",
          "ko": "스트림의 데이터 보존 기간을 7일로 늘린다."
        },
        {
          "k": "D",
          "en": "Replace the partition keys with a single fixed key so that records stay in order.",
          "ko": "레코드 순서가 유지되도록 파티션 키를 고정된 키 하나로 바꾼다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Each shard accepts up to **1 MB/s or 1,000 records/s** of writes. With evenly spread keys, the only fix is more write capacity: **more shards** or **on-demand mode**, which scales shards automatically.",
        "ko": "샤드 하나는 쓰기를 **초당 1MB 또는 1,000개 레코드**까지 받습니다. 키가 고르게 분산되어 있으므로 해결책은 쓰기 용량을 늘리는 것, 즉 **샤드를 늘리거나** 샤드를 자동으로 조정하는 **온디맨드 모드**뿐입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Enhanced fan-out raises read throughput for consumers; the errors come from writes.",
          "ko": "향상된 팬아웃은 소비자의 읽기 처리량을 높이는데, 오류는 쓰기에서 납니다."
        },
        "C": {
          "en": "Retention controls how long records are kept, not how fast they can be written.",
          "ko": "보존 기간은 레코드를 얼마나 오래 두는지를 정할 뿐 쓰기 속도와는 무관합니다."
        },
        "D": {
          "en": "A single key sends all records to one shard, which makes the throttling much worse.",
          "ko": "키 하나면 모든 레코드가 샤드 하나로 가서 스로틀링이 훨씬 심해집니다."
        }
      }
    },
    {
      "id": "real3-v2-25",
      "number": 25,
      "domain": "secure",
      "tags": [
        "Client-Side Encryption",
        "Amazon S3",
        "Key Management"
      ],
      "question": {
        "en": "A company must store top-secret files in Amazon S3. Policy states that AWS must never have access to the plaintext data or to the encryption keys under any circumstances.\nWhich solution will meet these requirements?",
        "ko": "회사는 극비 파일을 Amazon S3에 저장해야 합니다. 정책상 AWS는 어떤 경우에도 평문 데이터나 암호화 키에 접근할 수 없어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Encrypt the files on premises with keys that the company manages outside AWS before uploading them.",
          "ko": "업로드 전에 회사가 AWS 밖에서 관리하는 키로 온프레미스에서 파일을 암호화한다."
        },
        {
          "k": "B",
          "en": "Use SSE-KMS with a customer managed key whose key policy allows only the company's administrators.",
          "ko": "키 정책이 회사 관리자만 허용하는 고객 관리형 키로 SSE-KMS를 쓴다."
        },
        {
          "k": "C",
          "en": "Use SSE-C, and send the company's own key with every upload and download request.",
          "ko": "SSE-C를 쓰고, 업로드와 다운로드 요청마다 회사 자체 키를 보낸다."
        },
        {
          "k": "D",
          "en": "Use SSE-KMS with imported key material that the company can delete at any time.",
          "ko": "회사가 언제든 삭제할 수 있는 가져온 키 자료로 SSE-KMS를 쓴다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "With **client-side encryption** using keys kept outside AWS, data is encrypted before it leaves the company, so AWS only ever stores ciphertext and never sees the key.",
        "ko": "AWS 밖에 둔 키로 **클라이언트 측 암호화**를 하면 데이터가 회사를 떠나기 전에 암호화되므로, AWS는 암호문만 저장하고 키를 볼 일이 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "With server-side encryption, S3 receives the plaintext and KMS performs the encryption inside AWS.",
          "ko": "서버 측 암호화에서는 S3가 평문을 받고 KMS가 AWS 안에서 암호화를 수행합니다."
        },
        "C": {
          "en": "With SSE-C, the key and the plaintext are sent to S3 with each request; S3 uses them to encrypt and then discards the key.",
          "ko": "SSE-C에서는 요청마다 키와 평문이 S3로 전송되며, S3가 그것으로 암호화한 뒤 키를 버립니다."
        },
        "D": {
          "en": "Imported key material is still used inside AWS KMS, and S3 still receives the plaintext.",
          "ko": "가져온 키 자료도 여전히 AWS KMS 안에서 쓰이고, S3는 여전히 평문을 받습니다."
        }
      }
    },
    {
      "id": "real3-v2-26",
      "number": 26,
      "domain": "resilient",
      "tags": [
        "Amazon Route 53",
        "Multivalue Answer Routing",
        "Health Checks"
      ],
      "question": {
        "en": "A company runs a small UDP service on six Amazon EC2 instances that have public IP addresses and no load balancer. Clients must receive several healthy IP addresses in each DNS response so they can retry another address if one fails. Unhealthy instances must not be returned.\nWhich solution will meet these requirements at the LOWEST cost?",
        "ko": "회사는 로드 밸런서 없이 퍼블릭 IP가 있는 Amazon EC2 인스턴스 6대에서 작은 UDP 서비스를 운영합니다. 클라이언트는 DNS 응답마다 정상 IP 여러 개를 받아, 하나가 실패하면 다른 주소로 재시도할 수 있어야 합니다. 비정상 인스턴스는 반환되면 안 됩니다.\n가장 낮은 비용으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create one simple routing record that contains all six IP addresses.",
          "ko": "IP 주소 6개를 모두 담은 단순 라우팅 레코드 하나를 만든다."
        },
        {
          "k": "B",
          "en": "Put a Network Load Balancer with a UDP listener in front of the instances, and create an alias record for it.",
          "ko": "UDP 리스너가 있는 Network Load Balancer를 인스턴스 앞에 두고, 그것에 대한 별칭 레코드를 만든다."
        },
        {
          "k": "C",
          "en": "Create multivalue answer routing records for each IP address with a Route 53 health check on each.",
          "ko": "IP 주소마다 Route 53 상태 확인이 있는 다중 값 응답 라우팅 레코드를 만든다."
        },
        {
          "k": "D",
          "en": "Create weighted routing records with equal weights and health checks for each IP address.",
          "ko": "IP 주소마다 같은 가중치와 상태 확인이 있는 가중치 기반 라우팅 레코드를 만든다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Multivalue answer routing** returns up to eight healthy records in each response, and the attached **health checks** remove unhealthy addresses, giving simple client-side failover without a load balancer.",
        "ko": "**다중 값 응답 라우팅**은 응답마다 정상 레코드를 최대 8개까지 돌려주고, 연결된 **상태 확인**이 비정상 주소를 빼므로 로드 밸런서 없이 클라이언트 측 장애 조치가 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Simple routing returns all values but cannot use health checks, so failed instances are still returned.",
          "ko": "단순 라우팅은 모든 값을 돌려주지만 상태 확인을 쓸 수 없어 장애 인스턴스도 계속 반환됩니다."
        },
        "B": {
          "en": "It works, but a load balancer adds hourly and capacity charges, so it is not the lowest cost.",
          "ko": "동작은 하지만 로드 밸런서는 시간당 요금과 용량 요금이 붙어 가장 저렴하지 않습니다."
        },
        "D": {
          "en": "Weighted routing returns only one record per response, so clients cannot retry another address on their own.",
          "ko": "가중치 기반 라우팅은 응답마다 레코드 하나만 돌려줘 클라이언트가 스스로 다른 주소로 재시도할 수 없습니다."
        }
      }
    },
    {
      "id": "real3-v2-27",
      "number": 27,
      "domain": "secure",
      "tags": [
        "AWS Secrets Manager",
        "Multi-Region",
        "Secret Replication"
      ],
      "question": {
        "en": "An application runs active-passive in us-east-1 and us-west-2 and reads database credentials from AWS Secrets Manager in us-east-1. During a failover test with us-east-1 unavailable, the application in us-west-2 could not start. The credentials are rotated automatically every 30 days.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "애플리케이션은 us-east-1과 us-west-2에서 액티브-패시브로 실행되며, us-east-1의 AWS Secrets Manager에서 데이터베이스 자격 증명을 읽습니다. us-east-1을 사용할 수 없게 한 장애 조치 테스트에서 us-west-2의 애플리케이션이 시작되지 못했습니다. 자격 증명은 30일마다 자동 교체됩니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a separate secret in us-west-2, and use a Lambda function to copy the value after each rotation.",
          "ko": "us-west-2에 별도 보안 암호를 만들고, 교체할 때마다 Lambda 함수로 값을 복사한다."
        },
        {
          "k": "B",
          "en": "Replicate the secret to us-west-2 by using Secrets Manager multi-Region secrets, and read the replica in us-west-2.",
          "ko": "Secrets Manager 다중 리전 보안 암호로 보안 암호를 us-west-2에 복제하고, us-west-2에서는 복제본을 읽는다."
        },
        {
          "k": "C",
          "en": "Store the credentials in an encrypted file in the application's AMI in both Regions.",
          "ko": "두 리전 모두에서 애플리케이션 AMI 안의 암호화된 파일에 자격 증명을 저장한다."
        },
        {
          "k": "D",
          "en": "Store the credentials as SecureString parameters in Systems Manager Parameter Store in both Regions, and update them manually after each rotation.",
          "ko": "두 리전의 Systems Manager Parameter Store에 SecureString 파라미터로 자격 증명을 저장하고, 교체할 때마다 수동으로 갱신한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Replicated secrets** keep a read-only replica in another Region, and rotations on the primary are propagated automatically, so the application in us-west-2 can read current credentials during an outage.",
        "ko": "**복제된 보안 암호**는 다른 리전에 읽기 전용 복제본을 두며, 기본 보안 암호의 교체가 자동으로 전파되어 장애 중에도 us-west-2의 애플리케이션이 최신 자격 증명을 읽을 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "It works, but the company must build and maintain the copy function, which is more overhead than built-in replication.",
          "ko": "동작은 하지만 복사 함수를 직접 만들고 유지해야 해서 기본 제공 복제보다 오버헤드가 큽니다."
        },
        "C": {
          "en": "Credentials baked into an AMI become outdated after every rotation and are harder to protect.",
          "ko": "AMI에 넣은 자격 증명은 교체할 때마다 낡게 되고 보호하기도 더 어렵습니다."
        },
        "D": {
          "en": "Manual updates after every rotation add overhead and risk the two Regions drifting apart.",
          "ko": "교체할 때마다 수동으로 갱신하면 오버헤드가 늘고 두 리전 값이 어긋날 위험이 있습니다."
        }
      }
    },
    {
      "id": "real3-v2-28",
      "number": 28,
      "domain": "cost",
      "tags": [
        "AWS Direct Connect",
        "Data Transfer Out",
        "Hybrid Networking"
      ],
      "question": {
        "en": "A company sends about 300 TB per month from AWS to its on-premises data center over the internet, and data transfer out charges are high. The volume is steady and will continue for several years.\nWhich solution will reduce data transfer costs the MOST?",
        "ko": "회사는 매월 약 300TB를 인터넷으로 AWS에서 온프레미스 데이터 센터로 보내며, 데이터 송신 요금이 높습니다. 전송량은 꾸준하고 몇 년간 계속될 예정입니다.\n데이터 전송 비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Send the data through an AWS Site-to-Site VPN connection instead of the public internet.",
          "ko": "공용 인터넷 대신 AWS Site-to-Site VPN 연결로 데이터를 보낸다."
        },
        {
          "k": "B",
          "en": "Ship the data to the data center each month on AWS Snowball Edge devices.",
          "ko": "매달 AWS Snowball Edge 디바이스로 데이터를 데이터 센터에 보낸다."
        },
        {
          "k": "C",
          "en": "Put an Amazon CloudFront distribution in front of the data source and have the data center download through it.",
          "ko": "데이터 원본 앞에 Amazon CloudFront 배포를 두고, 데이터 센터가 그것을 통해 내려받게 한다."
        },
        {
          "k": "D",
          "en": "Set up an AWS Direct Connect connection and send the data over it.",
          "ko": "AWS Direct Connect 연결을 설정하고 그것으로 데이터를 보낸다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Data transfer out over **AWS Direct Connect** is billed at a much lower per-GB rate than internet data transfer out. At a steady 300 TB per month, the savings far exceed the port-hour charges.",
        "ko": "**AWS Direct Connect**를 통한 데이터 송신은 인터넷 송신보다 GB당 요금이 훨씬 낮습니다. 매월 꾸준한 300TB라면 절감액이 포트 시간 요금을 크게 넘습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A VPN runs over the internet, so the traffic is still billed at internet data transfer out rates, plus VPN charges.",
          "ko": "VPN은 인터넷 위에서 동작해 트래픽이 여전히 인터넷 송신 요금으로 과금되고 VPN 요금이 더해집니다."
        },
        "B": {
          "en": "Monthly device jobs add handling fees and delays, and a continuous flow does not fit a shipping cycle.",
          "ko": "매달 디바이스 작업은 처리 요금과 지연이 생기고, 지속적인 흐름은 배송 주기와 맞지 않습니다."
        },
        "C": {
          "en": "CloudFront lowers costs for content delivered to many users; one site downloading unique data gets little benefit.",
          "ko": "CloudFront는 많은 사용자에게 전달하는 콘텐츠의 비용을 줄이며, 고유 데이터를 받는 한 사이트에는 이득이 적습니다."
        }
      }
    },
    {
      "id": "real3-v2-29",
      "number": 29,
      "domain": "performance",
      "tags": [
        "Choose two",
        "AWS Lambda",
        "Amazon RDS Proxy",
        "Connection Management"
      ],
      "question": {
        "en": "AWS Lambda functions behind Amazon API Gateway query an Amazon Aurora PostgreSQL database. During traffic spikes, thousands of concurrent invocations each open a new connection, which exhausts the database connections and causes high latency. The company wants to solve this without moving off Aurora.\nWhich combination of actions will meet these requirements? (Choose two.)",
        "ko": "Amazon API Gateway 뒤의 AWS Lambda 함수가 Amazon Aurora PostgreSQL을 쿼리합니다. 트래픽 급증 때 수천 개의 동시 호출이 각각 새 연결을 열어 데이터베이스 연결이 바닥나고 지연이 크게 늘어납니다. 회사는 Aurora를 떠나지 않고 이를 해결하려 합니다.\n이 요구 사항을 충족하는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the memory setting of the Lambda functions so that each invocation finishes faster.",
          "ko": "각 호출이 더 빨리 끝나도록 Lambda 함수의 메모리 설정을 늘린다."
        },
        {
          "k": "B",
          "en": "Put Amazon RDS Proxy between the functions and the database to pool and share connections.",
          "ko": "연결을 풀링하고 공유하도록 함수와 데이터베이스 사이에 Amazon RDS Proxy를 둔다."
        },
        {
          "k": "C",
          "en": "Add Aurora Replicas and send all queries to the reader endpoint.",
          "ko": "Aurora 복제본을 추가하고 모든 쿼리를 리더 엔드포인트로 보낸다."
        },
        {
          "k": "D",
          "en": "Configure provisioned concurrency so that the functions are always initialized.",
          "ko": "함수가 항상 초기화되어 있도록 프로비저닝된 동시성을 구성한다."
        },
        {
          "k": "E",
          "en": "Open the database connection outside the function handler so that warm execution environments reuse it.",
          "ko": "웜 실행 환경이 연결을 재사용하도록 함수 핸들러 밖에서 데이터베이스 연결을 연다."
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "**RDS Proxy** pools connections so thousands of invocations share a small number of database connections. Opening the connection **outside the handler** lets each warm execution environment reuse it instead of reconnecting on every invocation.",
        "ko": "**RDS Proxy**는 연결을 풀링해 수천 개의 호출이 적은 수의 데이터베이스 연결을 공유하게 합니다. **핸들러 밖에서** 연결을 열면 웜 실행 환경마다 매번 다시 연결하지 않고 그 연결을 재사용합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Faster invocations help a little, but each concurrent invocation still opens its own connection.",
          "ko": "호출이 빨라지면 조금은 도움이 되지만 동시 호출마다 여전히 자기 연결을 엽니다."
        },
        "C": {
          "en": "Replicas spread read load, but connections still grow with concurrency, and writes cannot go to the reader endpoint.",
          "ko": "복제본은 읽기 부하를 분산하지만 연결은 여전히 동시성만큼 늘고, 쓰기는 리더 엔드포인트로 보낼 수 없습니다."
        },
        "D": {
          "en": "Provisioned concurrency reduces cold starts but does not limit or share database connections.",
          "ko": "프로비저닝된 동시성은 콜드 스타트를 줄일 뿐 데이터베이스 연결을 제한하거나 공유하지 않습니다."
        }
      }
    },
    {
      "id": "real3-v2-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "AWS Transfer Family",
        "SFTP",
        "Managed Service"
      ],
      "question": {
        "en": "Partners upload files every day by SFTP to a single on-premises server, which is often a point of failure. The company wants a highly available, managed SFTP endpoint that stores the files in Amazon S3. Partners must not have to change their SFTP clients or workflows.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "파트너들은 매일 온프레미스 서버 한 대에 SFTP로 파일을 올리는데, 이 서버가 자주 장애 지점이 됩니다. 회사는 파일을 Amazon S3에 저장하는 고가용성 관리형 SFTP 엔드포인트를 원합니다. 파트너는 SFTP 클라이언트나 작업 방식을 바꾸지 않아야 합니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an AWS Transfer Family SFTP server with Amazon S3 as the storage.",
          "ko": "Amazon S3를 스토리지로 쓰는 AWS Transfer Family SFTP 서버를 만든다."
        },
        {
          "k": "B",
          "en": "Run an SFTP server on EC2 instances in an Auto Scaling group across two AZs behind a Network Load Balancer, and mount S3 with Mountpoint for Amazon S3.",
          "ko": "Network Load Balancer 뒤에서 두 AZ에 걸친 Auto Scaling 그룹의 EC2 인스턴스로 SFTP 서버를 실행하고, Mountpoint for Amazon S3로 S3를 마운트한다."
        },
        {
          "k": "C",
          "en": "Give each partner an IAM user and ask them to upload with the AWS CLI by using presigned URLs.",
          "ko": "파트너마다 IAM 사용자를 주고, 미리 서명된 URL로 AWS CLI를 써서 업로드하도록 요청한다."
        },
        {
          "k": "D",
          "en": "Deploy an Amazon S3 File Gateway on premises, and have the SFTP server write to its NFS share.",
          "ko": "온프레미스에 Amazon S3 파일 게이트웨이를 배포하고, SFTP 서버가 그 NFS 공유에 쓰게 한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**AWS Transfer Family** provides a fully managed, highly available SFTP endpoint that writes directly to Amazon S3. Partners keep their SFTP clients and workflows.",
        "ko": "**AWS Transfer Family**는 Amazon S3에 바로 쓰는 완전 관리형 고가용성 SFTP 엔드포인트를 제공합니다. 파트너는 SFTP 클라이언트와 작업 방식을 그대로 씁니다."
      },
      "why_wrong": {
        "B": {
          "en": "It can be highly available, but the company must run, patch, and scale the SFTP servers itself.",
          "ko": "고가용성으로 만들 수는 있지만 SFTP 서버를 직접 운영·패치·확장해야 합니다."
        },
        "C": {
          "en": "Partners would have to change their tools and workflows to use the AWS CLI.",
          "ko": "파트너가 AWS CLI를 쓰도록 도구와 작업 방식을 바꿔야 합니다."
        },
        "D": {
          "en": "The single on-premises SFTP server is still the point of failure.",
          "ko": "온프레미스 SFTP 서버 한 대가 여전히 장애 지점입니다."
        }
      }
    },
    {
      "id": "real3-v2-31",
      "number": 31,
      "domain": "cost",
      "tags": [
        "Amazon Redshift Serverless",
        "Intermittent Analytics",
        "Cost Optimization"
      ],
      "question": {
        "en": "A marketing team runs analytics on Amazon Redshift for only a few hours at the beginning of each month. The rest of the time, the provisioned cluster is idle. The team wants to keep using Redshift SQL and its existing tools, without managing pause and resume schedules.\nWhich solution is MOST cost-effective?",
        "ko": "마케팅팀은 매월 초 몇 시간만 Amazon Redshift로 분석을 합니다. 나머지 시간에는 프로비저닝된 클러스터가 놀고 있습니다. 팀은 일시 중지와 재개 일정을 관리하지 않고, Redshift SQL과 기존 도구를 계속 쓰려 합니다.\n가장 비용 효율적인 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Purchase Reserved Nodes for the provisioned cluster with a 1-year term.",
          "ko": "프로비저닝된 클러스터에 1년 약정 예약 노드를 구매한다."
        },
        {
          "k": "B",
          "en": "Create EventBridge Scheduler rules that pause the cluster after the monthly analysis and resume it before the next one.",
          "ko": "월간 분석 후 클러스터를 일시 중지하고 다음 분석 전에 재개하는 EventBridge Scheduler 규칙을 만든다."
        },
        {
          "k": "C",
          "en": "Migrate to Amazon Redshift Serverless, which charges only for the compute used when queries run.",
          "ko": "쿼리가 실행될 때 쓴 컴퓨팅에 대해서만 과금하는 Amazon Redshift Serverless로 마이그레이션한다."
        },
        {
          "k": "D",
          "en": "Unload the data to Amazon S3 and query it with Amazon Athena instead.",
          "ko": "데이터를 Amazon S3로 언로드하고 대신 Amazon Athena로 쿼리한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Redshift Serverless** charges for compute only while queries run and scales automatically, so a workload that is idle most of the month costs little, and the team keeps Redshift SQL and tools.",
        "ko": "**Redshift Serverless**는 쿼리가 실행되는 동안만 컴퓨팅 요금을 받고 자동으로 확장되므로, 한 달 대부분 노는 워크로드는 비용이 적고 팀은 Redshift SQL과 도구를 그대로 씁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Reserved Nodes discount a cluster that is paid for 24/7, while it is used only a few hours a month.",
          "ko": "예약 노드는 24시간 과금되는 클러스터를 할인할 뿐인데, 클러스터는 한 달에 몇 시간만 쓰입니다."
        },
        "B": {
          "en": "Pausing saves compute cost, but the team said it does not want to manage pause and resume schedules.",
          "ko": "일시 중지로 컴퓨팅 비용을 아낄 수 있지만 팀은 일시 중지와 재개 일정을 관리하고 싶지 않다고 했습니다."
        },
        "D": {
          "en": "Athena uses a different SQL engine and would require changing queries and tools, which the team wants to avoid.",
          "ko": "Athena는 다른 SQL 엔진을 써서 쿼리와 도구를 바꿔야 하는데, 팀은 그것을 피하려 합니다."
        }
      }
    },
    {
      "id": "real3-v2-32",
      "number": 32,
      "domain": "secure",
      "tags": [
        "Amazon Detective",
        "Investigation",
        "Root Cause Analysis"
      ],
      "question": {
        "en": "Amazon GuardDuty reported that an EC2 instance communicated with a cryptocurrency mining domain. The security team wants to see, through visualizations and without writing log queries, which IAM roles and IP addresses interacted with the instance over the past several weeks.\nWhich solution will meet these requirements?",
        "ko": "Amazon GuardDuty가 EC2 인스턴스가 암호화폐 채굴 도메인과 통신했다고 보고했습니다. 보안팀은 로그 쿼리를 작성하지 않고 시각화로, 지난 몇 주간 어떤 IAM 역할과 IP 주소가 이 인스턴스와 상호 작용했는지 보려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Query the CloudTrail logs and VPC Flow Logs in Amazon S3 by using Amazon Athena.",
          "ko": "Amazon Athena로 Amazon S3의 CloudTrail 로그와 VPC 흐름 로그를 쿼리한다."
        },
        {
          "k": "B",
          "en": "Open the finding in AWS Security Hub and review the aggregated findings for the instance.",
          "ko": "AWS Security Hub에서 결과를 열고 인스턴스에 대해 집계된 결과를 검토한다."
        },
        {
          "k": "C",
          "en": "Run an Amazon Inspector scan on the instance to find the vulnerability that was exploited.",
          "ko": "인스턴스에 Amazon Inspector 스캔을 실행해 악용된 취약점을 찾는다."
        },
        {
          "k": "D",
          "en": "Use Amazon Detective to investigate the finding with its behavior graph.",
          "ko": "Amazon Detective의 동작 그래프로 해당 결과를 조사한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Amazon Detective** automatically builds a **behavior graph** from CloudTrail, VPC Flow Logs, and GuardDuty findings, and lets analysts explore related entities and activity over time through visualizations, with no queries.",
        "ko": "**Amazon Detective**는 CloudTrail, VPC 흐름 로그, GuardDuty 결과로 **동작 그래프**를 자동으로 만들고, 쿼리 없이 시각화로 관련 엔터티와 시간에 따른 활동을 살펴보게 해 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Athena can answer the question, but it requires writing log queries, which the team wants to avoid.",
          "ko": "Athena로도 답을 찾을 수 있지만 로그 쿼리를 작성해야 해서 팀이 피하려는 방식입니다."
        },
        "B": {
          "en": "Security Hub aggregates and prioritizes findings; it does not show the interactions of roles and IP addresses over time.",
          "ko": "Security Hub는 결과를 모으고 우선순위를 매길 뿐 시간에 따른 역할과 IP의 상호 작용을 보여 주지 않습니다."
        },
        "C": {
          "en": "Inspector finds software vulnerabilities; it does not investigate which identities and addresses interacted with the instance.",
          "ko": "Inspector는 소프트웨어 취약점을 찾을 뿐 어떤 자격 증명과 주소가 인스턴스와 상호 작용했는지 조사하지 않습니다."
        }
      }
    },
    {
      "id": "real3-v2-33",
      "number": 33,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Amazon S3 Event Notifications",
        "Amazon SQS",
        "Durable Processing"
      ],
      "question": {
        "en": "S3 event notifications invoke an AWS Lambda function directly for every uploaded file. During bulk uploads, the function is throttled, and some events are dropped after the retries are exhausted. Every upload must eventually be processed, and files that repeatedly fail must be kept aside for investigation.\nWhich combination of actions will meet these requirements? (Choose two.)",
        "ko": "S3 이벤트 알림이 업로드된 파일마다 AWS Lambda 함수를 직접 호출합니다. 대량 업로드 때 함수가 스로틀링되고, 재시도가 다 끝나면 일부 이벤트가 버려집니다. 모든 업로드가 결국 처리되어야 하고, 계속 실패하는 파일은 조사를 위해 따로 보관해야 합니다.\n이 요구 사항을 충족하는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the reserved concurrency of the function to the account's maximum.",
          "ko": "함수의 예약된 동시성을 계정 최대치로 늘린다."
        },
        {
          "k": "B",
          "en": "Send the event notifications to an Amazon SQS queue, and configure the queue as the function's event source.",
          "ko": "이벤트 알림을 Amazon SQS 대기열로 보내고, 그 대기열을 함수의 이벤트 소스로 구성한다."
        },
        {
          "k": "C",
          "en": "Configure an on-failure destination for the function's asynchronous invocations that sends events to Amazon SNS email.",
          "ko": "함수의 비동기 호출 실패 대상으로 이벤트를 Amazon SNS 이메일로 보내도록 구성한다."
        },
        {
          "k": "D",
          "en": "Configure a dead-letter queue with a maxReceiveCount on the SQS queue.",
          "ko": "SQS 대기열에 maxReceiveCount가 있는 배달 못한 편지 대기열을 구성한다."
        },
        {
          "k": "E",
          "en": "Enable S3 Event Notifications with Amazon EventBridge and add a second Lambda target.",
          "ko": "Amazon EventBridge로 S3 이벤트 알림을 켜고 두 번째 Lambda 대상을 추가한다."
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": {
        "en": "An **SQS queue** durably buffers every event, and Lambda polls it at a rate it can handle, so throttling only delays processing. A **dead-letter queue** captures messages that fail repeatedly for investigation.",
        "ko": "**SQS 대기열**이 모든 이벤트를 내구성 있게 버퍼링하고 Lambda가 감당할 수 있는 속도로 가져가므로, 스로틀링은 처리를 늦출 뿐입니다. **배달 못한 편지 대기열**이 계속 실패하는 메시지를 조사용으로 붙잡아 둡니다."
      },
      "why_wrong": {
        "A": {
          "en": "More concurrency helps but has a hard account limit, and events can still be dropped in a large enough burst.",
          "ko": "동시성을 늘리면 도움은 되지만 계정 한도가 있어, 충분히 큰 급증에서는 여전히 이벤트가 버려질 수 있습니다."
        },
        "C": {
          "en": "An email notification tells people about failures but does not keep the events in a form that can be reprocessed.",
          "ko": "이메일 알림은 실패를 알릴 뿐 이벤트를 다시 처리할 수 있는 형태로 보관하지 않습니다."
        },
        "E": {
          "en": "A second target doubles the invocations and is throttled in the same way; it adds no durable buffer.",
          "ko": "두 번째 대상은 호출을 두 배로 늘리고 똑같이 스로틀링되며, 내구성 있는 버퍼를 더하지 않습니다."
        }
      }
    },
    {
      "id": "real3-v2-34",
      "number": 34,
      "domain": "performance",
      "tags": [
        "Amazon DynamoDB",
        "Global Secondary Index",
        "Access Patterns"
      ],
      "question": {
        "en": "A DynamoDB users table has user_id as the partition key. A new feature must look up a user by email address with single-digit millisecond latency. The application currently scans the whole table to do this, which is slow and expensive.\nWhich solution will meet these requirements?",
        "ko": "DynamoDB users 테이블의 파티션 키는 user_id입니다. 새 기능은 이메일 주소로 사용자를 한 자릿수 밀리초 지연으로 조회해야 합니다. 지금 애플리케이션은 이를 위해 테이블 전체를 Scan해서 느리고 비쌉니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a global secondary index with email as the partition key, and query the index.",
          "ko": "email을 파티션 키로 하는 글로벌 보조 인덱스를 만들고, 그 인덱스를 쿼리한다."
        },
        {
          "k": "B",
          "en": "Create a local secondary index with email as the sort key, and query the index.",
          "ko": "email을 정렬 키로 하는 로컬 보조 인덱스를 만들고, 그 인덱스를 쿼리한다."
        },
        {
          "k": "C",
          "en": "Keep the Scan, and add a filter expression on email with parallel scan segments.",
          "ko": "Scan을 유지하고, email 필터 표현식과 병렬 스캔 세그먼트를 추가한다."
        },
        {
          "k": "D",
          "en": "Put DynamoDB Accelerator (DAX) in front of the table so that the Scan results are cached.",
          "ko": "Scan 결과가 캐시되도록 테이블 앞에 DynamoDB Accelerator(DAX)를 둔다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **global secondary index** with email as its partition key supports a fast **Query** by email, with the same low latency as the base table, and it can be added to an existing table.",
        "ko": "email을 파티션 키로 하는 **글로벌 보조 인덱스**는 email로 빠른 **Query**를 지원해 기본 테이블과 같은 낮은 지연을 내며, 기존 테이블에도 추가할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "An LSI keeps the same partition key (user_id), so it cannot look up by email without knowing the user_id, and it can only be created with the table.",
          "ko": "LSI는 같은 파티션 키(user_id)를 써서 user_id를 모르면 email로 조회할 수 없고, 테이블을 만들 때만 생성할 수 있습니다."
        },
        "C": {
          "en": "A filter is applied after the whole table is read, so the cost stays the same and parallel scans only consume capacity faster.",
          "ko": "필터는 테이블 전체를 읽은 뒤에 적용되어 비용은 그대로이고, 병렬 스캔은 용량을 더 빨리 소모할 뿐입니다."
        },
        "D": {
          "en": "DAX caches results, but every uncached lookup is still a full Scan, and new users would not be found in the cache.",
          "ko": "DAX는 결과를 캐시하지만 캐시에 없는 조회는 여전히 전체 Scan이고, 새 사용자는 캐시에서 찾을 수 없습니다."
        }
      }
    },
    {
      "id": "real3-v2-35",
      "number": 35,
      "domain": "performance",
      "tags": [
        "Amazon EFS",
        "Elastic Throughput",
        "Spiky Workloads"
      ],
      "question": {
        "en": "A machine learning team uses Amazon EFS for shared training data. The workload is spiky: the file system is idle most of the day, then hundreds of instances read at several GB/s for short periods. In Bursting throughput mode, burst credits run out and jobs slow down. The team does not want to pay for throughput it does not use.\nWhich solution will meet these requirements?",
        "ko": "머신러닝팀은 공유 학습 데이터에 Amazon EFS를 씁니다. 워크로드는 들쭉날쭉해서 하루 대부분은 놀다가, 짧은 기간 동안 인스턴스 수백 대가 수 GB/s로 읽습니다. 버스팅 처리량 모드에서는 버스트 크레딧이 바닥나 작업이 느려집니다. 팀은 쓰지 않는 처리량에 비용을 내고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Switch the file system to Provisioned Throughput mode set to the peak throughput.",
          "ko": "파일 시스템을 최대 처리량으로 설정한 프로비저닝된 처리량 모드로 바꾼다."
        },
        {
          "k": "B",
          "en": "Add large dummy files to the file system so that it earns more burst credits.",
          "ko": "버스트 크레딧을 더 얻도록 파일 시스템에 큰 더미 파일을 추가한다."
        },
        {
          "k": "C",
          "en": "Move the file system to the EFS Infrequent Access storage class.",
          "ko": "파일 시스템을 EFS Infrequent Access 스토리지 클래스로 옮긴다."
        },
        {
          "k": "D",
          "en": "Switch the file system to Elastic Throughput mode.",
          "ko": "파일 시스템을 Elastic 처리량 모드로 바꾼다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Elastic Throughput** scales throughput up and down automatically with the workload and charges only for the data read and written, so it fits spiky, unpredictable access without paying for idle throughput.",
        "ko": "**Elastic 처리량**은 워크로드에 맞춰 처리량을 자동으로 늘리고 줄이며 읽고 쓴 데이터에 대해서만 과금하므로, 유휴 처리량 비용 없이 들쭉날쭉하고 예측하기 어려운 접근에 맞습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Provisioned Throughput at the peak level is billed all day, even while the file system is idle.",
          "ko": "최대치로 잡은 프로비저닝된 처리량은 파일 시스템이 노는 동안에도 하루 종일 과금됩니다."
        },
        "B": {
          "en": "Dummy files raise storage costs just to earn credits, and the burst may still not cover the peaks.",
          "ko": "더미 파일은 크레딧을 위해 스토리지 비용만 늘리고, 그래도 버스트가 피크를 감당하지 못할 수 있습니다."
        },
        "C": {
          "en": "Infrequent Access lowers storage cost but adds per-access charges and does not increase throughput.",
          "ko": "Infrequent Access는 스토리지 비용을 낮추지만 접근당 요금이 붙고 처리량은 늘지 않습니다."
        }
      }
    },
    {
      "id": "real3-v2-36",
      "number": 36,
      "domain": "secure",
      "tags": [
        "AWS Control Tower",
        "Landing Zone",
        "Guardrails"
      ],
      "question": {
        "en": "A company that is new to AWS wants to quickly set up a secure multi-account environment that follows AWS best practices. The environment must include centralized logging, preventive and detective guardrails, and a way to provision new accounts automatically. The company has a small cloud team.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "AWS를 처음 도입하는 회사는 AWS 모범 사례를 따르는 안전한 다중 계정 환경을 빠르게 구축하려 합니다. 이 환경에는 중앙 로깅, 예방·탐지 가드레일, 새 계정을 자동으로 만드는 방법이 있어야 합니다. 회사의 클라우드팀은 작습니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an organization in AWS Organizations, write SCPs and AWS Config rules, and script account creation with the Organizations API.",
          "ko": "AWS Organizations에 조직을 만들고, SCP와 AWS Config 규칙을 직접 작성하며, Organizations API로 계정 생성을 스크립트로 만든다."
        },
        {
          "k": "B",
          "en": "Deploy AWS CloudFormation StackSets that create CloudTrail, Config, and IAM roles in every account.",
          "ko": "모든 계정에 CloudTrail, Config, IAM 역할을 만드는 AWS CloudFormation StackSets를 배포한다."
        },
        {
          "k": "C",
          "en": "Set up a landing zone with AWS Control Tower, and use Account Factory to provision new accounts.",
          "ko": "AWS Control Tower로 랜딩 존을 설정하고, Account Factory로 새 계정을 만든다."
        },
        {
          "k": "D",
          "en": "Enable AWS Security Hub and Amazon GuardDuty in every account, and aggregate the findings in one account.",
          "ko": "모든 계정에 AWS Security Hub와 Amazon GuardDuty를 켜고, 결과를 한 계정에 모은다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS Control Tower** sets up a best-practice **landing zone** with centralized log archive and audit accounts, prebuilt preventive and detective **controls**, and **Account Factory** for automated account provisioning.",
        "ko": "**AWS Control Tower**는 중앙 로그 보관·감사 계정, 미리 만들어진 예방·탐지 **컨트롤**, 자동 계정 생성을 위한 **Account Factory**를 갖춘 모범 사례 **랜딩 존**을 구성합니다."
      },
      "why_wrong": {
        "A": {
          "en": "It can produce the same result, but the small team must design, build, and maintain all of it.",
          "ko": "같은 결과를 낼 수는 있지만 작은 팀이 그 모든 것을 설계·구축·유지해야 합니다."
        },
        "B": {
          "en": "StackSets deploy resources but do not provide guardrails or account provisioning, which must still be built.",
          "ko": "StackSets는 리소스를 배포할 뿐 가드레일이나 계정 생성을 제공하지 않아 여전히 직접 만들어야 합니다."
        },
        "D": {
          "en": "These services detect threats and findings, but they do not create accounts, centralize logging, or prevent actions.",
          "ko": "이 서비스들은 위협과 결과를 탐지할 뿐 계정을 만들거나 로깅을 중앙화하거나 작업을 막지 않습니다."
        }
      }
    },
    {
      "id": "real3-v2-37",
      "number": 37,
      "domain": "cost",
      "tags": [
        "Amazon EMR",
        "Spot Instances",
        "Task Nodes"
      ],
      "question": {
        "en": "A company runs a large Amazon EMR Spark job every day. All nodes in the cluster are On-Demand Instances. The job can tolerate losing some processing capacity, but it must not lose HDFS data or the primary node.\nWhich solution will reduce costs the MOST while meeting these requirements?",
        "ko": "회사는 매일 대규모 Amazon EMR Spark 작업을 실행합니다. 클러스터의 모든 노드가 온디맨드 인스턴스입니다. 작업은 처리 용량 일부를 잃어도 되지만, HDFS 데이터나 프라이머리 노드를 잃으면 안 됩니다.\n이 요구 사항을 충족하면서 비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run all primary, core, and task nodes on Spot Instances with instance fleets.",
          "ko": "인스턴스 플릿으로 프라이머리, 코어, 작업 노드를 모두 스팟 인스턴스에서 실행한다."
        },
        {
          "k": "B",
          "en": "Keep the primary and core nodes On-Demand, and add task nodes on Spot Instances for most of the compute capacity.",
          "ko": "프라이머리와 코어 노드는 온디맨드로 두고, 컴퓨팅 용량 대부분은 스팟 인스턴스 작업 노드로 추가한다."
        },
        {
          "k": "C",
          "en": "Run the primary node On-Demand and the core nodes on Spot Instances, with no task nodes.",
          "ko": "프라이머리 노드는 온디맨드로, 코어 노드는 스팟 인스턴스로 실행하고 작업 노드는 두지 않는다."
        },
        {
          "k": "D",
          "en": "Purchase Reserved Instances for all nodes of the cluster.",
          "ko": "클러스터의 모든 노드에 예약 인스턴스를 구매한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Task nodes** run computation but store no HDFS data, so they can use **Spot Instances** safely. The primary node and the core nodes, which hold HDFS, stay On-Demand.",
        "ko": "**작업 노드**는 계산만 하고 HDFS 데이터를 저장하지 않아 **스팟 인스턴스**를 안전하게 쓸 수 있습니다. HDFS를 가진 프라이머리 노드와 코어 노드는 온디맨드로 둡니다."
      },
      "why_wrong": {
        "A": {
          "en": "A Spot interruption of the primary node ends the cluster, and losing core nodes loses HDFS data.",
          "ko": "프라이머리 노드가 스팟 중단되면 클러스터가 끝나고, 코어 노드를 잃으면 HDFS 데이터를 잃습니다."
        },
        "C": {
          "en": "Core nodes store HDFS data, so Spot interruptions could lose data.",
          "ko": "코어 노드는 HDFS 데이터를 저장해 스팟 중단 시 데이터를 잃을 수 있습니다."
        },
        "D": {
          "en": "Reserved Instances commit to 24/7 usage for a cluster that runs one job per day, and save less than Spot.",
          "ko": "예약 인스턴스는 하루 한 번 작업하는 클러스터에 24시간 사용을 약정하는 것이고, 스팟보다 절감이 작습니다."
        }
      }
    },
    {
      "id": "real3-v2-38",
      "number": 38,
      "domain": "secure",
      "tags": [
        "Amazon EKS",
        "IAM Roles for Service Accounts",
        "Least Privilege"
      ],
      "question": {
        "en": "Pods in an Amazon EKS cluster need access to different AWS services: one pod needs to read from Amazon S3, and another needs to write to Amazon DynamoDB. Currently, all pods use the node's instance role, which has both permissions. The company wants each pod to have only the permissions it needs.\nWhich solution will meet these requirements?",
        "ko": "Amazon EKS 클러스터의 파드가 서로 다른 AWS 서비스에 접근해야 합니다. 한 파드는 Amazon S3 읽기, 다른 파드는 Amazon DynamoDB 쓰기가 필요합니다. 지금은 모든 파드가 두 권한을 다 가진 노드 인스턴스 역할을 씁니다. 회사는 각 파드가 필요한 권한만 갖기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an IAM role for each workload and associate it with the pod's Kubernetes service account by using IRSA or EKS Pod Identity.",
          "ko": "워크로드마다 IAM 역할을 만들고, IRSA나 EKS Pod Identity로 파드의 Kubernetes 서비스 계정과 연결한다."
        },
        {
          "k": "B",
          "en": "Run each workload on a separate managed node group whose instance role has only that workload's permissions.",
          "ko": "워크로드마다 그 권한만 가진 인스턴스 역할을 쓰는 별도 관리형 노드 그룹에서 실행한다."
        },
        {
          "k": "C",
          "en": "Create an IAM user for each workload, and store its access keys in Kubernetes secrets.",
          "ko": "워크로드마다 IAM 사용자를 만들고, 액세스 키를 Kubernetes 시크릿에 저장한다."
        },
        {
          "k": "D",
          "en": "Use Kubernetes RBAC roles to limit which AWS API calls each pod can make.",
          "ko": "Kubernetes RBAC 역할로 파드마다 호출할 수 있는 AWS API를 제한한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**IAM roles for service accounts (IRSA)** and **EKS Pod Identity** give each pod's service account its own IAM role with temporary credentials, so each workload gets least-privilege access regardless of the node it runs on.",
        "ko": "**서비스 계정용 IAM 역할(IRSA)**과 **EKS Pod Identity**는 파드의 서비스 계정마다 임시 자격 증명이 있는 자체 IAM 역할을 주므로, 어느 노드에서 실행되든 워크로드마다 최소 권한이 적용됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "It works, but it wastes capacity and adds node groups to manage for every new workload.",
          "ko": "동작은 하지만 용량이 낭비되고 새 워크로드마다 관리할 노드 그룹이 늘어납니다."
        },
        "C": {
          "en": "Long-term access keys in secrets must be rotated and can leak, which is worse than temporary role credentials.",
          "ko": "시크릿의 장기 액세스 키는 교체해야 하고 유출될 수 있어 임시 역할 자격 증명보다 나쁩니다."
        },
        "D": {
          "en": "Kubernetes RBAC controls access to the Kubernetes API, not to AWS service APIs.",
          "ko": "Kubernetes RBAC는 Kubernetes API 접근을 제어할 뿐 AWS 서비스 API는 제어하지 않습니다."
        }
      }
    },
    {
      "id": "real3-v2-39",
      "number": 39,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Monolith",
        "Amazon RDS Multi-AZ",
        "High Availability"
      ],
      "question": {
        "en": "A company's web application and its MySQL database both run on a single Amazon EC2 instance. If that instance fails, the whole application goes down. The company wants high availability with minimal changes to the application.\nWhich combination of steps will meet these requirements? (Choose two.)",
        "ko": "회사의 웹 애플리케이션과 MySQL 데이터베이스가 모두 Amazon EC2 인스턴스 하나에서 실행됩니다. 그 인스턴스가 장애 나면 애플리케이션 전체가 멈춥니다. 회사는 애플리케이션 변경을 최소화하면서 고가용성을 원합니다.\n이 요구 사항을 충족하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Take hourly EBS snapshots of the instance and copy them to another Region.",
          "ko": "인스턴스의 EBS 스냅샷을 매시간 만들어 다른 리전으로 복사한다."
        },
        {
          "k": "B",
          "en": "Move the instance to a larger instance type and enable EC2 auto recovery.",
          "ko": "인스턴스를 더 큰 유형으로 옮기고 EC2 자동 복구를 켠다."
        },
        {
          "k": "C",
          "en": "Migrate the database to Amazon RDS for MySQL in a Multi-AZ deployment.",
          "ko": "데이터베이스를 다중 AZ 배포의 Amazon RDS for MySQL로 마이그레이션한다."
        },
        {
          "k": "D",
          "en": "Migrate the database to Amazon DynamoDB global tables.",
          "ko": "데이터베이스를 Amazon DynamoDB 글로벌 테이블로 마이그레이션한다."
        },
        {
          "k": "E",
          "en": "Run the web tier in an Auto Scaling group across multiple AZs behind an Application Load Balancer.",
          "ko": "웹 계층을 Application Load Balancer 뒤에서 여러 AZ에 걸친 Auto Scaling 그룹으로 실행한다."
        }
      ],
      "answer": [
        "C",
        "E"
      ],
      "explanation": {
        "en": "Separating the tiers removes the single point of failure: **RDS Multi-AZ** keeps a synchronous standby and fails over automatically, and an **Auto Scaling group across AZs behind an ALB** keeps the web tier running if an instance or AZ fails. The application still uses MySQL.",
        "ko": "계층을 분리하면 단일 장애 지점이 사라집니다. **RDS 다중 AZ**는 동기식 대기 인스턴스를 두고 자동으로 장애 조치하며, **ALB 뒤의 여러 AZ에 걸친 Auto Scaling 그룹**은 인스턴스나 AZ가 장애 나도 웹 계층을 유지합니다. 애플리케이션은 계속 MySQL을 씁니다."
      },
      "why_wrong": {
        "A": {
          "en": "Snapshots help recovery, but restoring from them is manual and slow, so the application is still down during a failure.",
          "ko": "스냅샷은 복구에 도움이 되지만 복원이 수동이고 느려 장애 중에는 여전히 애플리케이션이 멈춥니다."
        },
        "B": {
          "en": "Auto recovery handles host failures, but the single instance is still a single point of failure for both tiers and for an AZ outage.",
          "ko": "자동 복구는 호스트 장애를 처리하지만 인스턴스 하나가 여전히 두 계층과 AZ 장애의 단일 장애 지점입니다."
        },
        "D": {
          "en": "Moving from MySQL to DynamoDB requires rewriting the data access layer, which is not a minimal change.",
          "ko": "MySQL에서 DynamoDB로 옮기면 데이터 접근 계층을 다시 짜야 해서 최소 변경이 아닙니다."
        }
      }
    },
    {
      "id": "real3-v2-40",
      "number": 40,
      "domain": "secure",
      "tags": [
        "IAM Policy Evaluation",
        "Explicit Deny",
        "Service Control Policy"
      ],
      "question": {
        "en": "A developer's IAM user has a policy that allows ec2:* on all resources. When the developer tries to launch an instance in ap-southeast-1, the request is denied. The same request succeeds in us-east-1. The account is a member of an organization in AWS Organizations, and no permissions boundary is attached to the user.\nWhat is the MOST likely cause?",
        "ko": "개발자 IAM 사용자에게 모든 리소스에 ec2:*를 허용하는 정책이 있습니다. 개발자가 ap-southeast-1에서 인스턴스를 시작하려 하자 요청이 거부되었습니다. 같은 요청이 us-east-1에서는 성공합니다. 계정은 AWS Organizations 조직의 멤버이고, 사용자에게 권한 경계는 연결되어 있지 않습니다.\n가장 가능성 높은 원인은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "The EC2 service is not supported in ap-southeast-1.",
          "ko": "ap-southeast-1에서는 EC2 서비스가 지원되지 않는다."
        },
        {
          "k": "B",
          "en": "The developer's IAM policy applies only to the Region where the user was created.",
          "ko": "개발자의 IAM 정책은 사용자가 만들어진 리전에만 적용된다."
        },
        {
          "k": "C",
          "en": "The account's EC2 On-Demand vCPU quota in ap-southeast-1 is set to zero.",
          "ko": "ap-southeast-1의 계정 EC2 온디맨드 vCPU 할당량이 0으로 설정되어 있다."
        },
        {
          "k": "D",
          "en": "A service control policy denies actions outside approved Regions by using the aws:RequestedRegion condition key.",
          "ko": "서비스 제어 정책이 aws:RequestedRegion 조건 키로 승인된 리전 밖의 작업을 거부한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "An **SCP** sets the maximum permissions for every principal in the account. An explicit **Deny** based on **aws:RequestedRegion** overrides the user's Allow, which is a common way to restrict Regions.",
        "ko": "**SCP**는 계정의 모든 주체에 대한 최대 권한을 정합니다. **aws:RequestedRegion** 기반의 명시적 **거부**는 사용자의 허용보다 우선하며, 리전을 제한하는 흔한 방법입니다."
      },
      "why_wrong": {
        "A": {
          "en": "EC2 is available in ap-southeast-1.",
          "ko": "ap-southeast-1에서도 EC2를 쓸 수 있습니다."
        },
        "B": {
          "en": "IAM is a global service, and IAM policies apply in every Region.",
          "ko": "IAM은 글로벌 서비스이고 IAM 정책은 모든 리전에 적용됩니다."
        },
        "C": {
          "en": "A quota problem returns a limit-exceeded error, not an authorization denial.",
          "ko": "할당량 문제는 권한 거부가 아니라 한도 초과 오류를 반환합니다."
        }
      }
    },
    {
      "id": "real3-v2-41",
      "number": 41,
      "domain": "resilient",
      "tags": [
        "AWS CloudFormation",
        "Infrastructure as Code",
        "Pilot Light"
      ],
      "question": {
        "en": "A company uses a pilot light disaster recovery strategy. The database is replicated to a second Region, but the application servers, load balancers, and networking there must be created only during a disaster. In the last DR test, rebuilding them manually took 6 hours and had configuration errors. The RTO is 1 hour.\nWhich solution will meet these requirements?",
        "ko": "회사는 파일럿 라이트 재해 복구 전략을 씁니다. 데이터베이스는 두 번째 리전으로 복제되지만, 그곳의 애플리케이션 서버, 로드 밸런서, 네트워크는 재해 시에만 만들어야 합니다. 지난 DR 테스트에서 수동으로 다시 만드는 데 6시간이 걸렸고 구성 오류도 있었습니다. RTO는 1시간입니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Write a detailed runbook with console screenshots, and train more engineers to follow it.",
          "ko": "콘솔 스크린숏이 담긴 상세 런북을 쓰고, 더 많은 엔지니어가 따라 하도록 교육한다."
        },
        {
          "k": "B",
          "en": "Define the application infrastructure in AWS CloudFormation templates, and deploy the stack in the DR Region during a disaster.",
          "ko": "애플리케이션 인프라를 AWS CloudFormation 템플릿으로 정의하고, 재해 시 DR 리전에 스택을 배포한다."
        },
        {
          "k": "C",
          "en": "Run a full copy of the application in the DR Region at all times, behind Route 53 failover routing.",
          "ko": "DR 리전에서 애플리케이션 전체 사본을 항상 실행하고, Route 53 장애 조치 라우팅 뒤에 둔다."
        },
        {
          "k": "D",
          "en": "Copy AMIs of the application servers to the DR Region every day.",
          "ko": "애플리케이션 서버의 AMI를 매일 DR 리전으로 복사한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Infrastructure as code** with **CloudFormation** recreates the whole stack quickly, consistently, and without manual errors, keeping the low cost of pilot light while meeting the 1-hour RTO.",
        "ko": "**CloudFormation**을 쓴 **코드형 인프라**는 전체 스택을 수동 오류 없이 빠르고 일관되게 다시 만들어, 파일럿 라이트의 낮은 비용을 유지하면서 1시간 RTO를 맞춥니다."
      },
      "why_wrong": {
        "A": {
          "en": "A runbook still relies on slow manual work, which caused the errors and the 6-hour recovery.",
          "ko": "런북은 여전히 느린 수작업에 의존하는데, 그것이 오류와 6시간 복구의 원인이었습니다."
        },
        "C": {
          "en": "A full running copy is a multi-site strategy that costs much more than the pilot light strategy the company chose.",
          "ko": "항상 실행되는 전체 사본은 다중 사이트 전략이라, 회사가 고른 파일럿 라이트보다 훨씬 비쌉니다."
        },
        "D": {
          "en": "AMIs cover only the servers; the load balancers and networking would still be built manually.",
          "ko": "AMI는 서버만 다룰 뿐 로드 밸런서와 네트워크는 여전히 수동으로 만들어야 합니다."
        }
      }
    },
    {
      "id": "real3-v2-42",
      "number": 42,
      "domain": "cost",
      "tags": [
        "NAT Gateway",
        "Development Environment",
        "Cost Trade-Off"
      ],
      "question": {
        "en": "A development VPC copies the production design and uses one NAT gateway in each of three Availability Zones. The development workloads do not need high availability and send little traffic. The company wants to keep outbound internet access for the private subnets while reducing costs.\nWhich solution is MOST cost-effective?",
        "ko": "개발 VPC는 운영 환경 설계를 따라 세 가용 영역마다 NAT 게이트웨이를 하나씩 씁니다. 개발 워크로드는 고가용성이 필요 없고 트래픽도 적습니다. 회사는 프라이빗 서브넷의 아웃바운드 인터넷 접근을 유지하면서 비용을 줄이려 합니다.\n가장 비용 효율적인 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Replace the NAT gateways with an egress-only internet gateway.",
          "ko": "NAT 게이트웨이를 송신 전용 인터넷 게이트웨이로 바꾼다."
        },
        {
          "k": "B",
          "en": "Move all development instances to public subnets with public IP addresses, and delete the NAT gateways.",
          "ko": "모든 개발 인스턴스를 퍼블릭 IP가 있는 퍼블릭 서브넷으로 옮기고, NAT 게이트웨이를 삭제한다."
        },
        {
          "k": "C",
          "en": "Keep one NAT gateway, and route the private subnets in all three AZs through it.",
          "ko": "NAT 게이트웨이 하나만 남기고, 세 AZ의 프라이빗 서브넷을 모두 그것으로 라우팅한다."
        },
        {
          "k": "D",
          "en": "Add gateway VPC endpoints for Amazon S3 and DynamoDB, and keep the three NAT gateways.",
          "ko": "Amazon S3와 DynamoDB용 게이트웨이 VPC 엔드포인트를 추가하고, NAT 게이트웨이 3개는 유지한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Each NAT gateway has an hourly charge. Because development does not need AZ-level resilience, **one shared NAT gateway** removes two-thirds of the hourly cost, and the small cross-AZ traffic adds little.",
        "ko": "NAT 게이트웨이마다 시간당 요금이 있습니다. 개발 환경은 AZ 수준 복원력이 필요 없으므로 **NAT 게이트웨이 하나를 공유**하면 시간당 비용의 3분의 2가 사라지고, 적은 AZ 간 트래픽은 비용을 거의 늘리지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Egress-only internet gateways work only for IPv6 traffic; IPv4 instances would lose internet access.",
          "ko": "송신 전용 인터넷 게이트웨이는 IPv6 트래픽에만 동작해 IPv4 인스턴스는 인터넷 접근을 잃습니다."
        },
        "B": {
          "en": "Public IPv4 addresses are billed per hour as well, and exposing the instances weakens security.",
          "ko": "퍼블릭 IPv4 주소도 시간당 과금되고, 인스턴스를 노출하면 보안이 약해집니다."
        },
        "D": {
          "en": "Endpoints cut data processing charges for S3 and DynamoDB, but the hourly charges of three NAT gateways remain.",
          "ko": "엔드포인트는 S3와 DynamoDB의 데이터 처리 요금을 줄일 뿐 NAT 게이트웨이 3개의 시간당 요금은 그대로입니다."
        }
      }
    },
    {
      "id": "real3-v2-43",
      "number": 43,
      "domain": "performance",
      "tags": [
        "Amazon Redshift Spectrum",
        "Data Lake",
        "Query S3"
      ],
      "question": {
        "en": "A company keeps recent data in Amazon Redshift and several years of historical data in Amazon S3 in Parquet format. Analysts want to join current and historical data in a single SQL query without loading the historical data into Redshift.\nWhich solution will meet these requirements with the LEAST effort?",
        "ko": "회사는 최근 데이터를 Amazon Redshift에, 수년간의 과거 데이터를 Parquet 형식으로 Amazon S3에 보관합니다. 분석가는 과거 데이터를 Redshift에 적재하지 않고 현재·과거 데이터를 SQL 쿼리 하나로 조인하려 합니다.\n가장 적은 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run nightly COPY commands that load only the historical partitions the analysts need into Redshift.",
          "ko": "분석가가 필요한 과거 파티션만 Redshift로 적재하는 COPY 명령을 매일 밤 실행한다."
        },
        {
          "k": "B",
          "en": "Query the historical data in Amazon Athena and the current data in Redshift, and join the results in a spreadsheet.",
          "ko": "과거 데이터는 Amazon Athena로, 현재 데이터는 Redshift로 쿼리하고 결과를 스프레드시트에서 조인한다."
        },
        {
          "k": "C",
          "en": "Unload the current Redshift data to S3 every hour, and query all the data with Amazon Athena.",
          "ko": "현재 Redshift 데이터를 매시간 S3로 언로드하고, 모든 데이터를 Amazon Athena로 쿼리한다."
        },
        {
          "k": "D",
          "en": "Create external tables for the S3 data with Amazon Redshift Spectrum, and join them with local tables.",
          "ko": "Amazon Redshift Spectrum으로 S3 데이터에 대한 외부 테이블을 만들고, 로컬 테이블과 조인한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Redshift Spectrum** queries data in S3 through **external tables** directly from Redshift, so a single SQL query can join local tables with S3 data without loading it.",
        "ko": "**Redshift Spectrum**은 Redshift에서 **외부 테이블**로 S3 데이터를 바로 쿼리하므로, 데이터를 적재하지 않고 SQL 쿼리 하나로 로컬 테이블과 S3 데이터를 조인할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "This loads historical data into Redshift, which the analysts want to avoid.",
          "ko": "과거 데이터를 Redshift에 적재하는 것이라 분석가가 피하려는 방식입니다."
        },
        "B": {
          "en": "Two separate queries joined by hand are not a single SQL query and add manual effort.",
          "ko": "손으로 조인하는 두 개의 쿼리는 SQL 쿼리 하나가 아니고 수작업이 늘어납니다."
        },
        "C": {
          "en": "Hourly unloads add a pipeline to maintain, and the current data is up to an hour old in Athena.",
          "ko": "매시간 언로드는 유지할 파이프라인을 늘리고, Athena의 현재 데이터는 최대 1시간 늦습니다."
        }
      }
    },
    {
      "id": "real3-v2-44",
      "number": 44,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Key Rotation",
        "Customer Managed Key"
      ],
      "question": {
        "en": "A company encrypts data with a customer managed AWS KMS key. A new policy requires the key material to be rotated automatically at least once a year, without re-encrypting existing data and without changing the applications.\nWhich solution will meet these requirements?",
        "ko": "회사는 고객 관리형 AWS KMS 키로 데이터를 암호화합니다. 새 정책은 기존 데이터를 다시 암호화하거나 애플리케이션을 바꾸지 않고, 키 자료를 최소 1년에 한 번 자동으로 교체하도록 요구합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable automatic key rotation on the customer managed key with a rotation period of 365 days or less.",
          "ko": "고객 관리형 키에 교체 주기 365일 이하로 자동 키 교체를 켠다."
        },
        {
          "k": "B",
          "en": "Create a new KMS key every year, and update the key alias to point to the new key.",
          "ko": "매년 새 KMS 키를 만들고, 키 별칭이 새 키를 가리키도록 바꾼다."
        },
        {
          "k": "C",
          "en": "Create a new KMS key every year, and re-encrypt all existing data with it by using a scheduled job.",
          "ko": "매년 새 KMS 키를 만들고, 예약 작업으로 기존 데이터를 모두 그 키로 다시 암호화한다."
        },
        {
          "k": "D",
          "en": "Switch to the AWS managed key for each service, which AWS rotates automatically.",
          "ko": "AWS가 자동으로 교체하는 서비스별 AWS 관리형 키로 바꾼다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Automatic key rotation** creates new key material on schedule while keeping the same key ID and ARN. KMS keeps the old material to decrypt existing data, so no re-encryption or application change is needed.",
        "ko": "**자동 키 교체**는 같은 키 ID와 ARN을 유지한 채 일정에 따라 새 키 자료를 만듭니다. KMS가 이전 자료를 보관해 기존 데이터를 복호화하므로 재암호화나 애플리케이션 변경이 필요 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Manual rotation with an alias works only if every application uses the alias, and someone must create keys each year.",
          "ko": "별칭을 이용한 수동 교체는 모든 애플리케이션이 별칭을 쓸 때만 되고, 누군가 매년 키를 만들어야 합니다."
        },
        "C": {
          "en": "Re-encrypting all existing data violates the requirement and adds a large recurring job.",
          "ko": "기존 데이터를 모두 다시 암호화하는 것은 요구 사항을 위반하고 큰 반복 작업을 늘립니다."
        },
        "D": {
          "en": "Switching keys requires re-encrypting data and changing configurations, and the company loses control of the key policy.",
          "ko": "키를 바꾸려면 데이터를 다시 암호화하고 구성을 바꿔야 하며, 회사가 키 정책을 통제할 수 없게 됩니다."
        }
      }
    },
    {
      "id": "real3-v2-45",
      "number": 45,
      "domain": "resilient",
      "tags": [
        "Amazon API Gateway",
        "Amazon SQS",
        "Write Buffering"
      ],
      "question": {
        "en": "A REST API in Amazon API Gateway receives survey responses through AWS Lambda, which writes them directly to a database. During live TV broadcasts, traffic spikes overload the database and requests fail. Responses must be accepted immediately and must not be lost, but they can be saved to the database a few minutes later.\nWhich solution will meet these requirements?",
        "ko": "Amazon API Gateway의 REST API가 AWS Lambda를 통해 설문 응답을 받아 데이터베이스에 바로 씁니다. TV 생방송 중에는 트래픽 급증으로 데이터베이스가 과부하되어 요청이 실패합니다. 응답은 즉시 받아들여야 하고 잃어버리면 안 되지만, 데이터베이스에는 몇 분 뒤에 저장해도 됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable API Gateway caching on the method that receives the responses.",
          "ko": "응답을 받는 메서드에 API Gateway 캐싱을 켠다."
        },
        {
          "k": "B",
          "en": "Lower the API Gateway throttling limits so that the database is not overloaded.",
          "ko": "데이터베이스가 과부하되지 않도록 API Gateway 스로틀링 한도를 낮춘다."
        },
        {
          "k": "C",
          "en": "Have the API send the responses to an Amazon SQS queue, and process the queue with a Lambda function that writes to the database at a controlled rate.",
          "ko": "API가 응답을 Amazon SQS 대기열로 보내고, 제어된 속도로 데이터베이스에 쓰는 Lambda 함수로 대기열을 처리한다."
        },
        {
          "k": "D",
          "en": "Scale the database to the largest instance class before each broadcast.",
          "ko": "방송 전마다 데이터베이스를 가장 큰 인스턴스 클래스로 키운다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **SQS queue** durably accepts every response immediately and acts as a buffer. A consumer with limited concurrency writes to the database at a rate it can sustain, so spikes no longer cause failures.",
        "ko": "**SQS 대기열**이 모든 응답을 즉시 내구성 있게 받아 버퍼 역할을 합니다. 동시성을 제한한 소비자가 데이터베이스가 버틸 수 있는 속도로 쓰므로 급증이 더 이상 실패로 이어지지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Caching serves repeated reads; each survey response is a unique write and still reaches the database.",
          "ko": "캐싱은 반복되는 읽기를 처리할 뿐이고, 설문 응답은 각각 고유한 쓰기라 여전히 데이터베이스로 갑니다."
        },
        "B": {
          "en": "Throttling rejects the excess requests, so responses are lost instead of accepted.",
          "ko": "스로틀링은 초과 요청을 거부해 응답을 받아들이는 대신 잃게 됩니다."
        },
        "D": {
          "en": "Scaling up costs more and still has a limit, and an unexpected spike can still overload it.",
          "ko": "크게 키우면 비용이 늘고 여전히 한계가 있어, 예상 밖의 급증은 또 과부하를 일으킬 수 있습니다."
        }
      }
    },
    {
      "id": "real3-v2-46",
      "number": 46,
      "domain": "performance",
      "tags": [
        "Amazon EBS",
        "io2 Block Express",
        "Extreme IOPS"
      ],
      "question": {
        "en": "A large Oracle database on Amazon EC2 needs 200,000 IOPS from a single volume, with sub-millisecond latency and the highest durability that EBS offers. The instance is a current-generation Nitro instance that supports the required throughput.\nWhich EBS volume type should the company use?",
        "ko": "Amazon EC2의 대형 Oracle 데이터베이스는 단일 볼륨에서 밀리초 미만 지연으로 200,000 IOPS와 EBS가 제공하는 가장 높은 내구성이 필요합니다. 인스턴스는 필요한 처리량을 지원하는 최신 세대 Nitro 인스턴스입니다.\n회사는 어떤 EBS 볼륨 유형을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "General Purpose SSD (gp3) with the maximum provisioned IOPS",
          "ko": "최대 IOPS로 프로비저닝한 범용 SSD(gp3)"
        },
        {
          "k": "B",
          "en": "Provisioned IOPS SSD (io2 Block Express)",
          "ko": "프로비저닝된 IOPS SSD(io2 Block Express)"
        },
        {
          "k": "C",
          "en": "Throughput Optimized HDD (st1) in a RAID 0 array",
          "ko": "RAID 0 배열로 묶은 처리량 최적화 HDD(st1)"
        },
        {
          "k": "D",
          "en": "Provisioned IOPS SSD (io1) with Multi-Attach enabled",
          "ko": "Multi-Attach를 켠 프로비저닝된 IOPS SSD(io1)"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**io2 Block Express** supports up to 256,000 IOPS per volume with sub-millisecond latency and 99.999% durability, which is the highest that EBS offers.",
        "ko": "**io2 Block Express**는 볼륨당 최대 256,000 IOPS를 밀리초 미만 지연으로 지원하고, 내구성은 EBS 최고 수준인 99.999%입니다."
      },
      "why_wrong": {
        "A": {
          "en": "gp3 tops out at 16,000 IOPS per volume.",
          "ko": "gp3는 볼륨당 최대 16,000 IOPS입니다."
        },
        "C": {
          "en": "HDD volumes are built for throughput, not IOPS, and RAID 0 spans several volumes and reduces durability.",
          "ko": "HDD 볼륨은 IOPS가 아니라 처리량용이고, RAID 0은 여러 볼륨에 걸쳐 내구성을 떨어뜨립니다."
        },
        "D": {
          "en": "io1 supports up to 64,000 IOPS per volume and has lower durability than io2; Multi-Attach does not add IOPS.",
          "ko": "io1은 볼륨당 최대 64,000 IOPS이고 io2보다 내구성이 낮으며, Multi-Attach는 IOPS를 늘려 주지 않습니다."
        }
      }
    },
    {
      "id": "real3-v2-47",
      "number": 47,
      "domain": "secure",
      "tags": [
        "S3 Block Public Access",
        "Account-Level",
        "Preventive Control"
      ],
      "question": {
        "en": "A company wants to make sure that no S3 bucket in its production account, including buckets created in the future, can ever be made public, even if a user writes a bucket policy or ACL that grants public access.\nWhich solution will meet these requirements with the LEAST effort?",
        "ko": "회사는 운영 계정의 어떤 S3 버킷도, 앞으로 만들 버킷까지 포함해 공개될 수 없게 하려 합니다. 사용자가 퍼블릭 접근을 허용하는 버킷 정책이나 ACL을 작성하더라도 마찬가지여야 합니다.\n가장 적은 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Turn on Block Public Access on each existing bucket, and add the setting to the bucket creation template.",
          "ko": "기존 버킷마다 퍼블릭 액세스 차단을 켜고, 버킷 생성 템플릿에 그 설정을 추가한다."
        },
        {
          "k": "B",
          "en": "Create an AWS Config rule that detects public buckets and removes their public policies with automatic remediation.",
          "ko": "퍼블릭 버킷을 탐지하고 자동 수정으로 퍼블릭 정책을 제거하는 AWS Config 규칙을 만든다."
        },
        {
          "k": "C",
          "en": "Turn on S3 Block Public Access at the account level.",
          "ko": "계정 수준에서 S3 퍼블릭 액세스 차단을 켠다."
        },
        {
          "k": "D",
          "en": "Use IAM Access Analyzer to review bucket access every week and remove public grants.",
          "ko": "IAM Access Analyzer로 매주 버킷 접근을 검토하고 퍼블릭 권한을 제거한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Account-level Block Public Access** applies to every current and future bucket in the account and overrides any bucket policy or ACL that grants public access.",
        "ko": "**계정 수준 퍼블릭 액세스 차단**은 계정의 현재와 미래의 모든 버킷에 적용되며, 퍼블릭 접근을 허용하는 어떤 버킷 정책이나 ACL보다 우선합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Bucket-level settings can be turned off by users, and buckets created outside the template are not covered.",
          "ko": "버킷 수준 설정은 사용자가 끌 수 있고, 템플릿 밖에서 만든 버킷은 적용되지 않습니다."
        },
        "B": {
          "en": "This is detective and reacts after a bucket is already public.",
          "ko": "탐지형이라 버킷이 이미 공개된 뒤에 대응합니다."
        },
        "D": {
          "en": "A weekly review leaves buckets public for days and relies on manual work.",
          "ko": "주간 검토는 버킷이 며칠 동안 공개된 상태로 남고 수작업에 의존합니다."
        }
      }
    },
    {
      "id": "real3-v2-48",
      "number": 48,
      "domain": "resilient",
      "tags": [
        "AWS Global Accelerator",
        "Regional Failover",
        "Static Anycast IP"
      ],
      "question": {
        "en": "A company serves a TCP API from Application Load Balancers in two Regions. Some enterprise customers cache DNS for hours, so DNS-based failover reaches them too late. The company needs failover between Regions within seconds, without customers changing anything after the initial setup.\nWhich solution will meet these requirements?",
        "ko": "회사는 두 리전의 Application Load Balancer에서 TCP API를 제공합니다. 일부 기업 고객은 DNS를 몇 시간씩 캐시해 DNS 기반 장애 조치가 너무 늦게 반영됩니다. 회사는 최초 설정 후 고객이 아무것도 바꾸지 않고 몇 초 안에 리전 간 장애 조치가 되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Put AWS Global Accelerator in front of both ALBs, and give customers its static anycast IP addresses.",
          "ko": "두 ALB 앞에 AWS Global Accelerator를 두고, 고객에게 그 고정 애니캐스트 IP 주소를 준다."
        },
        {
          "k": "B",
          "en": "Lower the TTL of the Route 53 failover records to 10 seconds.",
          "ko": "Route 53 장애 조치 레코드의 TTL을 10초로 낮춘다."
        },
        {
          "k": "C",
          "en": "Put an Amazon CloudFront distribution with an origin group in front of both ALBs.",
          "ko": "두 ALB 앞에 원본 그룹이 있는 Amazon CloudFront 배포를 둔다."
        },
        {
          "k": "D",
          "en": "Use Route 53 latency-based routing with health checks for both Regions.",
          "ko": "두 리전에 상태 확인이 있는 Route 53 지연 시간 기반 라우팅을 쓴다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Global Accelerator** provides **static anycast IP addresses** that never change. Health checks shift traffic between Regional endpoints within seconds, with no dependence on client DNS caching.",
        "ko": "**Global Accelerator**는 절대 바뀌지 않는 **고정 애니캐스트 IP 주소**를 제공합니다. 상태 확인으로 리전 엔드포인트 간 트래픽을 몇 초 안에 옮기며, 클라이언트의 DNS 캐시에 의존하지 않습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Customers who ignore the TTL and cache DNS for hours still keep the old address.",
          "ko": "TTL을 무시하고 DNS를 몇 시간씩 캐시하는 고객은 여전히 옛 주소를 씁니다."
        },
        "C": {
          "en": "CloudFront serves HTTP and HTTPS, not a raw TCP API.",
          "ko": "CloudFront는 HTTP와 HTTPS를 제공할 뿐 일반 TCP API는 제공하지 않습니다."
        },
        "D": {
          "en": "This is still DNS-based, so cached answers keep sending customers to the failed Region.",
          "ko": "여전히 DNS 기반이라 캐시된 응답이 고객을 장애 난 리전으로 계속 보냅니다."
        }
      }
    },
    {
      "id": "real3-v2-49",
      "number": 49,
      "domain": "cost",
      "tags": [
        "S3 Lifecycle",
        "Incomplete Multipart Uploads"
      ],
      "question": {
        "en": "The storage bill for an S3 bucket is much larger than the total size of the objects that are listed in it. Investigation shows that a data pipeline often fails in the middle of multipart uploads and leaves the uploaded parts behind. Versioning is not enabled on the bucket.\nWhich solution will resolve this MOST cost-effectively?",
        "ko": "S3 버킷의 스토리지 요금이 목록에 보이는 객체의 총크기보다 훨씬 큽니다. 조사해 보니 데이터 파이프라인이 멀티파트 업로드 도중 자주 실패해 업로드된 파트가 남아 있습니다. 버킷에는 버전 관리가 켜져 있지 않습니다.\n가장 비용 효율적으로 이를 해결하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Intelligent-Tiering on the bucket so that the unused parts move to cheaper tiers.",
          "ko": "쓰이지 않는 파트가 더 싼 계층으로 가도록 버킷에 S3 Intelligent-Tiering을 켠다."
        },
        {
          "k": "B",
          "en": "Add a lifecycle rule that aborts incomplete multipart uploads 7 days after they start.",
          "ko": "시작 후 7일이 지난 미완료 멀티파트 업로드를 중단하는 수명 주기 규칙을 추가한다."
        },
        {
          "k": "C",
          "en": "Add a lifecycle rule that expires all objects 7 days after creation.",
          "ko": "모든 객체를 생성 7일 후 만료하는 수명 주기 규칙을 추가한다."
        },
        {
          "k": "D",
          "en": "Use S3 Storage Lens to find the incomplete uploads every month, and delete them with a script.",
          "ko": "매달 S3 Storage Lens로 미완료 업로드를 찾아 스크립트로 삭제한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Parts of **incomplete multipart uploads** are billed but not listed as objects. A lifecycle rule with **AbortIncompleteMultipartUpload** deletes them automatically after the chosen number of days.",
        "ko": "**미완료 멀티파트 업로드**의 파트는 과금되지만 객체로 나열되지 않습니다. **AbortIncompleteMultipartUpload** 수명 주기 규칙은 지정한 일수 후 이를 자동으로 삭제합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Incomplete upload parts are not objects and are not tiered; they keep being billed until they are aborted.",
          "ko": "미완료 업로드 파트는 객체가 아니라 계층화되지 않고, 중단될 때까지 계속 과금됩니다."
        },
        "C": {
          "en": "This deletes the real data and does not target the leftover parts.",
          "ko": "실제 데이터를 지우고, 남은 파트를 겨냥하지도 않습니다."
        },
        "D": {
          "en": "It works, but it is manual, and parts keep accumulating between monthly runs.",
          "ko": "동작은 하지만 수동이고, 매달 실행하는 사이에 파트가 계속 쌓입니다."
        }
      }
    },
    {
      "id": "real3-v2-50",
      "number": 50,
      "domain": "performance",
      "tags": [
        "Amazon Aurora Global Database",
        "Cross-Region Reads",
        "Low Latency"
      ],
      "question": {
        "en": "A company runs its main application on Amazon Aurora MySQL in us-east-1. It is opening a European office, where a reporting application must read the same data with low latency. Writes will continue to happen only in us-east-1, and replication lag must be about 1 second or less.\nWhich solution will meet these requirements?",
        "ko": "회사는 us-east-1의 Amazon Aurora MySQL에서 주 애플리케이션을 운영합니다. 유럽 사무소를 새로 여는데, 그곳 리포팅 애플리케이션은 같은 데이터를 낮은 지연으로 읽어야 합니다. 쓰기는 계속 us-east-1에서만 일어나며, 복제 지연은 약 1초 이하여야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add Aurora Replicas in us-east-1, and have the European application connect to the reader endpoint.",
          "ko": "us-east-1에 Aurora 복제본을 추가하고, 유럽 애플리케이션이 리더 엔드포인트에 연결하게 한다."
        },
        {
          "k": "B",
          "en": "Export snapshots to eu-west-1 every hour, and restore them for the reporting application.",
          "ko": "매시간 eu-west-1로 스냅샷을 내보내고, 리포팅 애플리케이션용으로 복원한다."
        },
        {
          "k": "C",
          "en": "Convert the cluster to an Aurora global database with a secondary cluster in eu-west-1.",
          "ko": "클러스터를 eu-west-1에 보조 클러스터가 있는 Aurora 글로벌 데이터베이스로 바꾼다."
        },
        {
          "k": "D",
          "en": "Use AWS DMS with ongoing replication to an Amazon RDS for MySQL instance in eu-west-1.",
          "ko": "eu-west-1의 Amazon RDS for MySQL 인스턴스로 지속 복제하는 AWS DMS를 쓴다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **Aurora global database** replicates at the storage layer to secondary Regions with typical lag under 1 second, and the secondary cluster serves local low-latency reads.",
        "ko": "**Aurora 글로벌 데이터베이스**는 스토리지 계층에서 보조 리전으로 복제하며 지연이 보통 1초 미만이고, 보조 클러스터가 현지에서 낮은 지연의 읽기를 제공합니다."
      },
      "why_wrong": {
        "A": {
          "en": "The replicas are still in us-east-1, so reads from Europe cross the Atlantic with high latency.",
          "ko": "복제본이 여전히 us-east-1에 있어 유럽에서 읽으면 대서양을 건너 지연이 큽니다."
        },
        "B": {
          "en": "Hourly snapshots give data up to an hour old, not about 1 second.",
          "ko": "매시간 스냅샷은 데이터가 최대 1시간 늦어 약 1초에 못 미칩니다."
        },
        "D": {
          "en": "DMS adds a replication instance to manage, and its lag is usually higher and less predictable than Aurora's storage-level replication.",
          "ko": "DMS는 관리할 복제 인스턴스가 늘고, 지연이 보통 Aurora 스토리지 수준 복제보다 크고 예측하기 어렵습니다."
        }
      }
    },
    {
      "id": "real3-v2-51",
      "number": 51,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Amazon API Gateway",
        "Usage Plans",
        "AWS WAF"
      ],
      "question": {
        "en": "A public REST API in Amazon API Gateway is being abused. Some partners exceed their agreed request quotas, and bots from a few countries send malicious requests. The company wants to enforce per-partner limits and block the malicious traffic before it reaches the backend.\nWhich combination of actions will meet these requirements? (Choose two.)",
        "ko": "Amazon API Gateway의 공개 REST API가 남용되고 있습니다. 일부 파트너는 합의한 요청 할당량을 넘고, 몇몇 국가의 봇이 악의적인 요청을 보냅니다. 회사는 파트너별 한도를 강제하고 악의적인 트래픽을 백엔드에 닿기 전에 막으려 합니다.\n이 요구 사항을 충족하는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a usage plan with throttling and quota limits for each partner's API key.",
          "ko": "파트너 API 키마다 스로틀링과 할당량 한도가 있는 사용량 계획을 만든다."
        },
        {
          "k": "B",
          "en": "Set the account-level throttling limit for API Gateway to a lower value.",
          "ko": "API Gateway의 계정 수준 스로틀링 한도를 낮춘다."
        },
        {
          "k": "C",
          "en": "Add a Lambda authorizer that counts each partner's requests in DynamoDB and rejects excess requests.",
          "ko": "파트너별 요청을 DynamoDB에 세고 초과 요청을 거부하는 Lambda 권한 부여자를 추가한다."
        },
        {
          "k": "D",
          "en": "Associate an AWS WAF web ACL with the API that has geographic match and rate-based rules.",
          "ko": "지리적 일치 규칙과 속도 기반 규칙이 있는 AWS WAF 웹 ACL을 API에 연결한다."
        },
        {
          "k": "E",
          "en": "Enable AWS Shield Advanced on the API Gateway stage.",
          "ko": "API Gateway 스테이지에 AWS Shield Advanced를 켠다."
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "**Usage plans** with **API keys** enforce throttling and quotas per partner. **AWS WAF** with geographic match and rate-based rules blocks malicious traffic at the API before it reaches the backend.",
        "ko": "**API 키**를 쓰는 **사용량 계획**은 파트너별 스로틀링과 할당량을 강제합니다. 지리적 일치·속도 기반 규칙을 쓰는 **AWS WAF**는 악의적인 트래픽을 백엔드에 닿기 전에 API에서 막습니다."
      },
      "why_wrong": {
        "B": {
          "en": "An account-level limit applies to everyone together, so good partners would be throttled too.",
          "ko": "계정 수준 한도는 모두에게 함께 적용되어 정상 파트너도 스로틀링됩니다."
        },
        "C": {
          "en": "It could work, but it is custom code and a database to maintain when usage plans do this natively.",
          "ko": "가능은 하지만 사용량 계획이 기본으로 하는 일을 위해 직접 코드와 데이터베이스를 유지해야 합니다."
        },
        "E": {
          "en": "Shield Advanced protects against DDoS attacks; it does not enforce partner quotas or block by country.",
          "ko": "Shield Advanced는 DDoS 공격을 방어할 뿐 파트너 할당량을 강제하거나 국가별로 차단하지 않습니다."
        }
      }
    },
    {
      "id": "real3-v2-52",
      "number": 52,
      "domain": "resilient",
      "tags": [
        "Amazon ElastiCache for Redis",
        "Multi-AZ",
        "Automatic Failover"
      ],
      "question": {
        "en": "An application stores shopping carts in a single-node Amazon ElastiCache for Redis cluster. When the node failed, all carts were lost, and the application stopped working until the node was replaced. The company wants carts to survive a node failure and the cache to recover automatically within seconds.\nWhich solution will meet these requirements?",
        "ko": "애플리케이션이 단일 노드 Amazon ElastiCache for Redis 클러스터에 장바구니를 저장합니다. 노드가 장애 났을 때 모든 장바구니가 사라졌고, 노드가 교체될 때까지 애플리케이션이 멈췄습니다. 회사는 장바구니가 노드 장애에도 남고 캐시가 몇 초 안에 자동 복구되기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable daily automatic backups of the cluster, and restore from the latest backup after a failure.",
          "ko": "클러스터의 일일 자동 백업을 켜고, 장애 후 최신 백업에서 복원한다."
        },
        {
          "k": "B",
          "en": "Replace the node with a larger node type that has more memory.",
          "ko": "노드를 메모리가 더 큰 노드 유형으로 바꾼다."
        },
        {
          "k": "C",
          "en": "Switch to an ElastiCache for Memcached cluster with three nodes.",
          "ko": "노드 3개의 ElastiCache for Memcached 클러스터로 바꾼다."
        },
        {
          "k": "D",
          "en": "Add replicas in other Availability Zones, and enable Multi-AZ with automatic failover.",
          "ko": "다른 가용 영역에 복제본을 추가하고, 자동 장애 조치가 있는 다중 AZ를 켠다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "With **replicas** in other AZs and **Multi-AZ automatic failover**, ElastiCache promotes a replica that already holds the data when the primary fails, usually within seconds.",
        "ko": "다른 AZ의 **복제본**과 **다중 AZ 자동 장애 조치**를 쓰면, 기본 노드가 장애 날 때 ElastiCache가 이미 데이터를 가진 복제본을 보통 몇 초 안에 승격합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A daily backup loses up to a day of carts, and a manual restore takes far longer than seconds.",
          "ko": "일일 백업은 최대 하루 치 장바구니를 잃고, 수동 복원은 몇 초보다 훨씬 오래 걸립니다."
        },
        "B": {
          "en": "A larger single node is still a single point of failure.",
          "ko": "큰 노드도 하나면 여전히 단일 장애 지점입니다."
        },
        "C": {
          "en": "Memcached has no replication or persistence, so carts on a failed node are still lost.",
          "ko": "Memcached는 복제나 영속성이 없어 장애 노드의 장바구니는 여전히 사라집니다."
        }
      }
    },
    {
      "id": "real3-v2-53",
      "number": 53,
      "domain": "secure",
      "tags": [
        "AWS WAF",
        "SQL Injection",
        "Managed Rules"
      ],
      "question": {
        "en": "A web application behind Amazon CloudFront is being hit by SQL injection and cross-site scripting attacks. The team wants protection quickly and does not want to write or maintain its own detection rules.\nWhich solution will meet these requirements?",
        "ko": "Amazon CloudFront 뒤의 웹 애플리케이션이 SQL 인젝션과 크로스 사이트 스크립팅 공격을 받고 있습니다. 팀은 빠르게 보호를 원하며, 탐지 규칙을 직접 작성하거나 유지하고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Associate an AWS WAF web ACL with the distribution that uses AWS Managed Rules, including the SQL database and core rule sets.",
          "ko": "SQL 데이터베이스 규칙 그룹과 핵심 규칙 집합을 포함한 AWS 관리형 규칙을 쓰는 AWS WAF 웹 ACL을 배포에 연결한다."
        },
        {
          "k": "B",
          "en": "Enable AWS Shield Advanced on the distribution, and engage the Shield Response Team.",
          "ko": "배포에 AWS Shield Advanced를 켜고, Shield 대응팀의 지원을 받는다."
        },
        {
          "k": "C",
          "en": "Restrict the origin security group to allow traffic only from the CloudFront managed prefix list.",
          "ko": "원본 보안 그룹이 CloudFront 관리형 접두사 목록의 트래픽만 허용하도록 제한한다."
        },
        {
          "k": "D",
          "en": "Enable Amazon GuardDuty Runtime Monitoring on the instances to block the malicious requests.",
          "ko": "악의적인 요청을 막도록 인스턴스에 Amazon GuardDuty Runtime Monitoring을 켠다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**AWS WAF** **managed rule groups** maintained by AWS, such as the core rule set and the SQL database rule set, block common SQL injection and XSS patterns without the team writing rules.",
        "ko": "AWS가 유지하는 **AWS WAF** **관리형 규칙 그룹**(핵심 규칙 집합, SQL 데이터베이스 규칙 집합 등)은 팀이 규칙을 작성하지 않아도 흔한 SQL 인젝션과 XSS 패턴을 막습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Shield Advanced protects against DDoS attacks; it does not inspect requests for SQL injection or XSS.",
          "ko": "Shield Advanced는 DDoS 공격을 방어할 뿐 요청에서 SQL 인젝션이나 XSS를 검사하지 않습니다."
        },
        "C": {
          "en": "This stops traffic that bypasses CloudFront, but the attacks come through CloudFront and are still allowed.",
          "ko": "CloudFront를 우회하는 트래픽은 막지만, 공격은 CloudFront를 통해 들어와 여전히 허용됩니다."
        },
        "D": {
          "en": "GuardDuty detects threats and reports findings; it does not block web requests.",
          "ko": "GuardDuty는 위협을 탐지하고 결과를 보고할 뿐 웹 요청을 차단하지 않습니다."
        }
      }
    },
    {
      "id": "real3-v2-54",
      "number": 54,
      "domain": "performance",
      "tags": [
        "Amazon EC2",
        "Cluster Placement Group",
        "Enhanced Networking"
      ],
      "question": {
        "en": "A tightly coupled HPC application runs on 16 Amazon EC2 instances that constantly exchange small messages. The application needs the lowest possible latency and the highest packet-per-second performance between the instances. The instances are current-generation types with enhanced networking.\nWhich solution will meet these requirements?",
        "ko": "강하게 결합된 HPC 애플리케이션이 작은 메시지를 계속 주고받는 Amazon EC2 인스턴스 16대에서 실행됩니다. 애플리케이션은 인스턴스 간에 가능한 가장 낮은 지연과 가장 높은 초당 패킷 성능이 필요합니다. 인스턴스는 향상된 네트워킹이 있는 최신 세대 유형입니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Launch the instances in a spread placement group across three Availability Zones.",
          "ko": "세 가용 영역에 걸친 분산 배치 그룹에서 인스턴스를 시작한다."
        },
        {
          "k": "B",
          "en": "Launch the instances in a partition placement group with one partition per rack.",
          "ko": "랙마다 파티션 하나인 파티션 배치 그룹에서 인스턴스를 시작한다."
        },
        {
          "k": "C",
          "en": "Launch the instances in a cluster placement group in one Availability Zone.",
          "ko": "한 가용 영역의 클러스터 배치 그룹에서 인스턴스를 시작한다."
        },
        {
          "k": "D",
          "en": "Attach a second elastic network interface to each instance to double the bandwidth.",
          "ko": "대역폭을 두 배로 늘리도록 인스턴스마다 두 번째 탄력적 네트워크 인터페이스를 연결한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **cluster placement group** packs instances close together inside one AZ, giving the lowest latency and highest packet-per-second network performance for tightly coupled workloads.",
        "ko": "**클러스터 배치 그룹**은 한 AZ 안에서 인스턴스를 가까이 모아, 강하게 결합된 워크로드에 가장 낮은 지연과 가장 높은 초당 패킷 네트워크 성능을 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Spread placement deliberately puts instances on separate hardware, and spreading across AZs adds latency.",
          "ko": "분산 배치는 일부러 인스턴스를 서로 다른 하드웨어에 두고, AZ 간에 분산하면 지연이 늘어납니다."
        },
        "B": {
          "en": "Partition placement isolates failure domains for large distributed systems; it does not minimize latency between all nodes.",
          "ko": "파티션 배치는 대규모 분산 시스템의 장애 도메인을 격리할 뿐 모든 노드 간 지연을 최소화하지 않습니다."
        },
        "D": {
          "en": "Extra network interfaces do not lower latency or raise the instance's network performance limit.",
          "ko": "네트워크 인터페이스를 추가해도 지연이 낮아지거나 인스턴스의 네트워크 성능 한도가 오르지 않습니다."
        }
      }
    },
    {
      "id": "real3-v2-55",
      "number": 55,
      "domain": "cost",
      "tags": [
        "AWS Cost Anomaly Detection",
        "Spend Monitoring"
      ],
      "question": {
        "en": "Last month, a misconfigured job ran thousands of instances for a week, and nobody noticed the cost. The company wants to be alerted automatically about unusual spending patterns across services and accounts, without setting a fixed threshold for each one.\nWhich solution will meet these requirements with the LEAST effort?",
        "ko": "지난달 잘못 설정된 작업이 인스턴스 수천 대를 일주일 동안 돌렸는데 아무도 비용을 알아채지 못했습니다. 회사는 서비스나 계정마다 고정 임계값을 정하지 않고, 서비스와 계정 전반의 비정상 지출 패턴을 자동으로 알림 받고 싶습니다.\n가장 적은 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an AWS Budgets budget for each service in each account with an alert at 80%.",
          "ko": "계정별·서비스별로 80%에서 알림이 가는 AWS Budgets 예산을 만든다."
        },
        {
          "k": "B",
          "en": "Create a CloudWatch billing alarm on the EstimatedCharges metric for the whole organization.",
          "ko": "조직 전체의 EstimatedCharges 지표에 CloudWatch 결제 경보를 만든다."
        },
        {
          "k": "C",
          "en": "Review AWS Cost Explorer every week and investigate any increase.",
          "ko": "매주 AWS Cost Explorer를 검토하고 증가한 부분을 조사한다."
        },
        {
          "k": "D",
          "en": "Create AWS Cost Anomaly Detection monitors with alert subscriptions.",
          "ko": "알림 구독이 있는 AWS Cost Anomaly Detection 모니터를 만든다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**AWS Cost Anomaly Detection** uses machine learning to learn normal spending patterns and alerts on unusual spend by service, account, or cost category, with no fixed thresholds to maintain.",
        "ko": "**AWS Cost Anomaly Detection**은 머신러닝으로 평상시 지출 패턴을 학습하고, 서비스·계정·비용 범주별 비정상 지출을 알려 주며 관리할 고정 임계값이 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Per-service budgets need a fixed threshold for each one, which the company wants to avoid, and they are many to maintain.",
          "ko": "서비스별 예산은 각각 고정 임계값이 필요해 회사가 피하려는 방식이고, 관리할 것도 많습니다."
        },
        "B": {
          "en": "One fixed alarm on total charges may not fire until the month is far along, and it cannot point to the service or account.",
          "ko": "총요금에 대한 고정 경보 하나는 월말이 가까워서야 울릴 수 있고, 어느 서비스나 계정인지 알려 주지 못합니다."
        },
        "C": {
          "en": "A weekly manual review is slow and is how the problem went unnoticed for a week.",
          "ko": "주간 수동 검토는 느리고, 바로 그 방식 때문에 문제가 일주일 동안 발견되지 않았습니다."
        }
      }
    },
    {
      "id": "real3-v2-56",
      "number": 56,
      "domain": "resilient",
      "tags": [
        "Placement Group",
        "Spread Placement",
        "Hardware Failure"
      ],
      "question": {
        "en": "A company runs a small cluster of five critical instances, such as quorum nodes, in one Availability Zone for low latency. The company wants to minimize the chance that a single hardware failure affects more than one of these instances.\nWhich placement strategy should the company use?",
        "ko": "회사는 낮은 지연을 위해 한 가용 영역에서 쿼럼 노드 같은 핵심 인스턴스 5대로 된 작은 클러스터를 운영합니다. 회사는 하드웨어 장애 하나가 이 인스턴스 여러 대에 영향을 줄 가능성을 최소화하려 합니다.\n회사는 어떤 배치 전략을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A cluster placement group",
          "ko": "클러스터 배치 그룹"
        },
        {
          "k": "B",
          "en": "A spread placement group",
          "ko": "분산 배치 그룹"
        },
        {
          "k": "C",
          "en": "A partition placement group with two partitions",
          "ko": "파티션 2개의 파티션 배치 그룹"
        },
        {
          "k": "D",
          "en": "Dedicated Hosts with host affinity",
          "ko": "호스트 선호도가 있는 전용 호스트"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **spread placement group** places each instance on distinct underlying hardware with its own network and power source, supporting up to seven instances per AZ, so one hardware failure affects only one instance.",
        "ko": "**분산 배치 그룹**은 각 인스턴스를 자체 네트워크와 전원을 가진 서로 다른 하드웨어에 두며 AZ당 최대 7대를 지원하므로, 하드웨어 장애 하나는 인스턴스 하나에만 영향을 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "A cluster placement group packs instances close together, which increases the chance that one failure affects several of them.",
          "ko": "클러스터 배치 그룹은 인스턴스를 가까이 모아 장애 하나가 여러 대에 영향을 줄 가능성을 높입니다."
        },
        "C": {
          "en": "With two partitions, several of the five instances share a partition and can fail together.",
          "ko": "파티션이 2개면 5대 중 여러 대가 한 파티션을 공유해 함께 장애 날 수 있습니다."
        },
        "D": {
          "en": "Affinity keeps instances on the same Dedicated Host, so one host failure can affect several instances.",
          "ko": "선호도는 인스턴스를 같은 전용 호스트에 두므로 호스트 장애 하나가 여러 대에 영향을 줄 수 있습니다."
        }
      }
    },
    {
      "id": "real3-v2-57",
      "number": 57,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "Object Ownership",
        "Cross-Account Uploads"
      ],
      "question": {
        "en": "Several partner AWS accounts upload files to a company's S3 bucket. Because the uploading accounts own the objects, the company cannot read some of them. The company wants the bucket owner to own and control every object, including future uploads, without asking partners to change how they upload.\nWhich solution will meet these requirements?",
        "ko": "여러 파트너 AWS 계정이 회사의 S3 버킷에 파일을 업로드합니다. 업로드한 계정이 객체를 소유하는 바람에 회사는 일부 객체를 읽을 수 없습니다. 회사는 파트너에게 업로드 방식을 바꾸게 하지 않고, 앞으로의 업로드를 포함한 모든 객체를 버킷 소유자가 소유하고 제어하기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a bucket policy that requires the bucket-owner-full-control canned ACL on every upload.",
          "ko": "모든 업로드에 bucket-owner-full-control 미리 준비된 ACL을 요구하는 버킷 정책을 추가한다."
        },
        {
          "k": "B",
          "en": "Ask each partner to grant the company read access through an object ACL after every upload.",
          "ko": "파트너마다 업로드 후 객체 ACL로 회사에 읽기 권한을 주도록 요청한다."
        },
        {
          "k": "C",
          "en": "Set S3 Object Ownership on the bucket to bucket owner enforced.",
          "ko": "버킷의 S3 객체 소유권을 버킷 소유자 적용으로 설정한다."
        },
        {
          "k": "D",
          "en": "Enable S3 Cross-Region Replication to a second bucket that the company owns.",
          "ko": "회사가 소유한 두 번째 버킷으로 S3 교차 리전 복제를 켠다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Object Ownership** set to **bucket owner enforced** disables ACLs, and the bucket owner automatically owns every object in the bucket, including those uploaded by other accounts, with no change for uploaders.",
        "ko": "**객체 소유권**을 **버킷 소유자 적용**으로 설정하면 ACL이 꺼지고, 다른 계정이 올린 것을 포함해 버킷의 모든 객체를 버킷 소유자가 자동으로 소유하며 업로드하는 쪽은 바꿀 것이 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Partners must add the ACL to every request, which changes how they upload, and uploads without it fail.",
          "ko": "파트너가 모든 요청에 ACL을 붙여야 해서 업로드 방식이 바뀌고, 붙이지 않은 업로드는 실패합니다."
        },
        "B": {
          "en": "This relies on partners doing extra steps, and the partners still own the objects.",
          "ko": "파트너의 추가 작업에 의존하고, 객체는 여전히 파트너가 소유합니다."
        },
        "D": {
          "en": "Replication cannot copy objects that the bucket owner cannot read, and it adds cost.",
          "ko": "복제는 버킷 소유자가 읽을 수 없는 객체를 복사하지 못하고 비용만 늘립니다."
        }
      }
    },
    {
      "id": "real3-v2-58",
      "number": 58,
      "domain": "cost",
      "tags": [
        "Choose two",
        "AWS Lambda",
        "arm64",
        "Memory Right-Sizing"
      ],
      "question": {
        "en": "A company runs millions of AWS Lambda invocations each day. Most functions are Python code with no native x86 dependencies. The functions are configured with 3 GB of memory but use less than 300 MB, and they are not CPU-bound. The company wants to reduce Lambda costs without changing the code.\nWhich combination of actions will meet these requirements? (Choose two.)",
        "ko": "회사는 하루 수백만 건의 AWS Lambda 호출을 실행합니다. 대부분 x86 네이티브 의존성이 없는 Python 코드입니다. 함수는 메모리 3GB로 설정되어 있지만 300MB도 쓰지 않으며, CPU 집약적이지도 않습니다. 회사는 코드를 바꾸지 않고 Lambda 비용을 줄이려 합니다.\n이 요구 사항을 충족하는 작업 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure provisioned concurrency for all functions.",
          "ko": "모든 함수에 프로비저닝된 동시성을 구성한다."
        },
        {
          "k": "B",
          "en": "Change the function architecture to arm64 (AWS Graviton).",
          "ko": "함수 아키텍처를 arm64(AWS Graviton)로 바꾼다."
        },
        {
          "k": "C",
          "en": "Increase the function timeout so that fewer invocations fail and are retried.",
          "ko": "실패하고 재시도되는 호출이 줄도록 함수 제한 시간을 늘린다."
        },
        {
          "k": "D",
          "en": "Move the functions into a VPC so that traffic uses private networking.",
          "ko": "트래픽이 사설 네트워크를 쓰도록 함수를 VPC로 옮긴다."
        },
        {
          "k": "E",
          "en": "Lower the memory setting based on measurements from AWS Compute Optimizer or Lambda Power Tuning.",
          "ko": "AWS Compute Optimizer나 Lambda Power Tuning의 측정치를 바탕으로 메모리 설정을 낮춘다."
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "Lambda bills by **memory × duration**, so right-sizing memory from 3 GB toward actual needs cuts cost directly for non-CPU-bound code. **arm64 (Graviton)** has a lower price per GB-second and offers better price performance for portable Python code.",
        "ko": "Lambda는 **메모리 × 실행 시간**으로 과금되므로, CPU 집약적이지 않은 코드는 메모리를 3GB에서 실제 필요량으로 맞추면 비용이 바로 줄어듭니다. **arm64(Graviton)**는 GB-초당 가격이 낮고, 이식 가능한 Python 코드의 가격 대비 성능이 더 좋습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Provisioned concurrency adds a charge for keeping environments warm; it does not lower the cost of these functions.",
          "ko": "프로비저닝된 동시성은 환경을 미리 띄워 두는 요금을 더할 뿐 이 함수들의 비용을 낮추지 않습니다."
        },
        "C": {
          "en": "A longer timeout does not lower the price, and functions that hang would be billed for longer.",
          "ko": "제한 시간을 늘려도 가격은 내려가지 않고, 멈춘 함수는 더 오래 과금됩니다."
        },
        "D": {
          "en": "VPC attachment does not reduce Lambda pricing and may add NAT gateway costs for internet access.",
          "ko": "VPC 연결은 Lambda 가격을 낮추지 않고, 인터넷 접근에 NAT 게이트웨이 비용이 더해질 수 있습니다."
        }
      }
    },
    {
      "id": "real3-v2-59",
      "number": 59,
      "domain": "performance",
      "tags": [
        "Amazon API Gateway",
        "WebSocket API",
        "Real-Time"
      ],
      "question": {
        "en": "A company is building a customer support chat feature. Messages must be pushed from the server to connected browsers immediately, and clients must not poll the server repeatedly. The backend uses AWS Lambda and Amazon DynamoDB, and the company wants a serverless, managed solution.\nWhich solution will meet these requirements?",
        "ko": "회사는 고객 지원 채팅 기능을 만들고 있습니다. 메시지는 서버에서 연결된 브라우저로 즉시 푸시되어야 하고, 클라이언트가 서버를 반복해서 폴링하면 안 됩니다. 백엔드는 AWS Lambda와 Amazon DynamoDB를 쓰며, 회사는 서버리스 관리형 솔루션을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use an Amazon API Gateway WebSocket API, and send messages to connected clients through the connection IDs stored in DynamoDB.",
          "ko": "Amazon API Gateway WebSocket API를 쓰고, DynamoDB에 저장한 연결 ID로 연결된 클라이언트에 메시지를 보낸다."
        },
        {
          "k": "B",
          "en": "Use an API Gateway REST API, and have the browsers call it every second to check for new messages.",
          "ko": "API Gateway REST API를 쓰고, 브라우저가 매초 호출해 새 메시지를 확인하게 한다."
        },
        {
          "k": "C",
          "en": "Publish the messages to an Amazon SNS topic, and subscribe each browser through an HTTPS subscription.",
          "ko": "메시지를 Amazon SNS 주제에 게시하고, 브라우저마다 HTTPS 구독으로 구독하게 한다."
        },
        {
          "k": "D",
          "en": "Put the messages in an Amazon SQS queue, and have each browser long-poll the queue.",
          "ko": "메시지를 Amazon SQS 대기열에 넣고, 브라우저마다 대기열을 롱 폴링하게 한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "An **API Gateway WebSocket API** keeps a persistent two-way connection with each client. The backend can push messages at any time by posting to the stored **connection ID**, fully serverless.",
        "ko": "**API Gateway WebSocket API**는 클라이언트마다 지속적인 양방향 연결을 유지합니다. 백엔드는 저장된 **연결 ID**로 보내 언제든 메시지를 푸시할 수 있으며, 완전히 서버리스입니다."
      },
      "why_wrong": {
        "B": {
          "en": "Calling every second is polling, which the requirements forbid, and it adds cost and delay.",
          "ko": "매초 호출은 요구 사항이 금지한 폴링이고, 비용과 지연이 늘어납니다."
        },
        "C": {
          "en": "SNS HTTPS subscriptions require a public endpoint that can receive requests; browsers cannot be subscription endpoints.",
          "ko": "SNS HTTPS 구독은 요청을 받을 수 있는 공개 엔드포인트가 필요하며, 브라우저는 구독 엔드포인트가 될 수 없습니다."
        },
        "D": {
          "en": "Long polling is still polling, and browsers would need AWS credentials; one queue also delivers each message to only one consumer.",
          "ko": "롱 폴링도 폴링이고 브라우저에 AWS 자격 증명이 필요하며, 대기열 하나는 각 메시지를 소비자 하나에만 전달합니다."
        }
      }
    },
    {
      "id": "real3-v2-60",
      "number": 60,
      "domain": "cost",
      "tags": [
        "S3 Storage Class Analysis",
        "Lifecycle Planning"
      ],
      "question": {
        "en": "A company wants to create S3 Lifecycle rules that move data to S3 Standard-IA, but it does not know after how many days the objects under each prefix stop being accessed frequently. The company wants data-driven recommendations before it creates the rules.\nWhich solution will meet these requirements?",
        "ko": "회사는 데이터를 S3 Standard-IA로 옮기는 S3 수명 주기 규칙을 만들려 하지만, 접두사별로 객체가 며칠 후부터 자주 접근되지 않는지 모릅니다. 회사는 규칙을 만들기 전에 데이터에 기반한 권장 사항을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 server access logging, and analyze the logs with Amazon Athena.",
          "ko": "S3 서버 액세스 로깅을 켜고, Amazon Athena로 로그를 분석한다."
        },
        {
          "k": "B",
          "en": "Move all data to S3 Intelligent-Tiering now, and create the rules later.",
          "ko": "지금 모든 데이터를 S3 Intelligent-Tiering으로 옮기고, 규칙은 나중에 만든다."
        },
        {
          "k": "C",
          "en": "Use S3 Inventory to list object creation dates, and pick transition days from object age.",
          "ko": "S3 Inventory로 객체 생성일을 나열하고, 객체 나이로 전환 일수를 정한다."
        },
        {
          "k": "D",
          "en": "Configure S3 Storage Class Analysis for each prefix, and review its access pattern results.",
          "ko": "접두사마다 S3 Storage Class Analysis를 구성하고, 접근 패턴 결과를 검토한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**S3 Storage Class Analysis** observes access patterns by bucket, prefix, or tag and shows when data becomes infrequently accessed, which tells the company the right age for each Standard-IA transition.",
        "ko": "**S3 Storage Class Analysis**는 버킷, 접두사, 태그별 접근 패턴을 관찰해 데이터가 언제부터 드물게 접근되는지 보여 주므로, 접두사마다 Standard-IA로 전환할 적절한 나이를 알려 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "It can be done, but it requires building and running custom queries instead of using a built-in analysis.",
          "ko": "가능은 하지만 기본 제공 분석 대신 직접 쿼리를 만들고 실행해야 합니다."
        },
        "B": {
          "en": "This skips the analysis the company asked for and adds monitoring charges for every object.",
          "ko": "회사가 요청한 분석을 건너뛰고, 모든 객체에 모니터링 요금이 붙습니다."
        },
        "C": {
          "en": "Inventory shows object age, not how often objects are accessed.",
          "ko": "인벤토리는 객체 나이를 보여 줄 뿐 얼마나 자주 접근되는지는 보여 주지 않습니다."
        }
      }
    },
    {
      "id": "real3-v2-61",
      "number": 61,
      "domain": "resilient",
      "tags": [
        "EC2 Auto Scaling",
        "Capacity Planning",
        "AZ Failure"
      ],
      "question": {
        "en": "A web application needs at least 6 instances running to handle its normal peak load. The company wants to keep handling peak load even if an entire Availability Zone fails, while running the fewest instances in total. The Auto Scaling group can span three Availability Zones.\nHow should the company configure the Auto Scaling group?",
        "ko": "웹 애플리케이션은 평상시 피크 부하를 처리하려면 최소 6대의 인스턴스가 실행되어야 합니다. 회사는 가용 영역 하나가 통째로 장애 나도 피크 부하를 계속 처리하되, 전체 인스턴스 수는 가장 적게 하려 합니다. Auto Scaling 그룹은 세 가용 영역에 걸칠 수 있습니다.\nAuto Scaling 그룹을 어떻게 구성해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Three Availability Zones with 3 instances in each, for 9 instances in total",
          "ko": "세 가용 영역에 3대씩 총 9대"
        },
        {
          "k": "B",
          "en": "Two Availability Zones with 3 instances in each, for 6 instances in total",
          "ko": "두 가용 영역에 3대씩 총 6대"
        },
        {
          "k": "C",
          "en": "Two Availability Zones with 6 instances in each, for 12 instances in total",
          "ko": "두 가용 영역에 6대씩 총 12대"
        },
        {
          "k": "D",
          "en": "Three Availability Zones with 2 instances in each, for 6 instances in total",
          "ko": "세 가용 영역에 2대씩 총 6대"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "With **3 instances in each of 3 AZs**, losing any one AZ leaves 6 instances, which still handles the peak. Two AZs would need 6 in each (12 total) to survive the loss of one.",
        "ko": "**3개 AZ에 3대씩** 두면 어느 AZ 하나를 잃어도 6대가 남아 피크를 처리합니다. AZ 2개로는 하나를 잃어도 버티려면 각각 6대(총 12대)가 필요합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Losing one AZ leaves only 3 instances, which cannot handle the peak.",
          "ko": "AZ 하나를 잃으면 3대만 남아 피크를 처리할 수 없습니다."
        },
        "C": {
          "en": "It survives an AZ failure, but uses 12 instances when 9 are enough.",
          "ko": "AZ 장애는 견디지만 9대면 충분한데 12대를 씁니다."
        },
        "D": {
          "en": "Losing one AZ leaves only 4 instances, which cannot handle the peak.",
          "ko": "AZ 하나를 잃으면 4대만 남아 피크를 처리할 수 없습니다."
        }
      }
    },
    {
      "id": "real3-v2-62",
      "number": 62,
      "domain": "secure",
      "tags": [
        "AWS Lake Formation",
        "Fine-Grained Access",
        "Data Lake"
      ],
      "question": {
        "en": "Several teams query a company's S3 data lake with Amazon Athena. The HR team must see all columns of the employees table, but other teams must not see the salary and national ID columns. The data is stored in large Parquet files, so the permissions cannot be managed with S3 bucket policies.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "ko": "여러 팀이 회사의 S3 데이터 레이크를 Amazon Athena로 쿼리합니다. 인사팀은 employees 테이블의 모든 열을 볼 수 있어야 하지만, 다른 팀은 급여와 주민번호 열을 보면 안 됩니다. 데이터는 큰 Parquet 파일에 저장되어 있어 S3 버킷 정책으로는 권한을 관리할 수 없습니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a second copy of the table without the sensitive columns in another S3 prefix, and grant other teams access only to that prefix.",
          "ko": "민감한 열을 뺀 테이블 사본을 다른 S3 접두사에 만들고, 다른 팀에는 그 접두사 접근만 준다."
        },
        {
          "k": "B",
          "en": "Create Athena views without the sensitive columns, and tell the other teams to query only the views.",
          "ko": "민감한 열을 뺀 Athena 뷰를 만들고, 다른 팀에는 뷰만 쿼리하라고 안내한다."
        },
        {
          "k": "C",
          "en": "Register the data lake with AWS Lake Formation, and grant column-level permissions on the table to each team.",
          "ko": "데이터 레이크를 AWS Lake Formation에 등록하고, 팀마다 테이블에 열 수준 권한을 부여한다."
        },
        {
          "k": "D",
          "en": "Encrypt the sensitive columns with a KMS key that only the HR team can use.",
          "ko": "민감한 열을 인사팀만 쓸 수 있는 KMS 키로 암호화한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS Lake Formation** enforces **column-level** (and row- and cell-level) permissions on Data Catalog tables, and Athena honors those permissions, so one table serves every team without copies.",
        "ko": "**AWS Lake Formation**은 데이터 카탈로그 테이블에 **열 수준**(행·셀 수준 포함) 권한을 강제하고 Athena가 그 권한을 따르므로, 사본 없이 테이블 하나로 모든 팀을 지원합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A second copy must be kept in sync by a pipeline and doubles storage.",
          "ko": "두 번째 사본은 파이프라인으로 계속 동기화해야 하고 스토리지가 두 배가 됩니다."
        },
        "B": {
          "en": "Telling teams to use views is not enforced; they can still query the base table if they have access to it.",
          "ko": "뷰만 쓰라는 안내는 강제되지 않아, 기본 테이블 접근 권한이 있으면 여전히 쿼리할 수 있습니다."
        },
        "D": {
          "en": "Encrypting individual columns requires custom application logic for writes and reads, which is much more overhead.",
          "ko": "열 단위 암호화는 쓰기와 읽기에 직접 애플리케이션 로직이 필요해 오버헤드가 훨씬 큽니다."
        }
      }
    },
    {
      "id": "real3-v2-63",
      "number": 63,
      "domain": "secure",
      "tags": [
        "Amazon DynamoDB",
        "Customer Managed Key",
        "Audit"
      ],
      "question": {
        "en": "A compliance team requires that a DynamoDB table containing customer data be encrypted with a key that the company controls. The company must be able to make the data unreadable by disabling the key, and every use of the key must be logged.\nWhich solution will meet these requirements?",
        "ko": "규정 준수팀은 고객 데이터가 있는 DynamoDB 테이블을 회사가 통제하는 키로 암호화하라고 요구합니다. 회사는 키를 비활성화해 데이터를 읽을 수 없게 만들 수 있어야 하고, 키 사용이 모두 기록되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Keep the default encryption with the AWS owned key, and enable CloudTrail data events for the table.",
          "ko": "AWS 소유 키로 하는 기본 암호화를 유지하고, 테이블에 CloudTrail 데이터 이벤트를 켠다."
        },
        {
          "k": "B",
          "en": "Configure the table to use a customer managed AWS KMS key, and log key usage with AWS CloudTrail.",
          "ko": "테이블이 고객 관리형 AWS KMS 키를 쓰도록 구성하고, AWS CloudTrail로 키 사용을 기록한다."
        },
        {
          "k": "C",
          "en": "Configure the table to use the AWS managed key (aws/dynamodb), and log key usage with AWS CloudTrail.",
          "ko": "테이블이 AWS 관리형 키(aws/dynamodb)를 쓰도록 구성하고, AWS CloudTrail로 키 사용을 기록한다."
        },
        {
          "k": "D",
          "en": "Encrypt each item in the application with a key stored in AWS Secrets Manager.",
          "ko": "AWS Secrets Manager에 저장한 키로 애플리케이션에서 항목마다 암호화한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **customer managed KMS key** is fully controlled by the company: it can be disabled to block access to the table, and every use of it is recorded in **CloudTrail**.",
        "ko": "**고객 관리형 KMS 키**는 회사가 완전히 통제합니다. 키를 비활성화해 테이블 접근을 막을 수 있고, 모든 사용이 **CloudTrail**에 기록됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "AWS owned keys are not visible in the account, cannot be disabled by the company, and their use is not logged in CloudTrail.",
          "ko": "AWS 소유 키는 계정에서 보이지 않고 회사가 비활성화할 수 없으며, 사용 기록이 CloudTrail에 남지 않습니다."
        },
        "C": {
          "en": "Use of the AWS managed key is logged, but the company cannot disable it or change its key policy.",
          "ko": "AWS 관리형 키는 사용이 기록되지만 회사가 비활성화하거나 키 정책을 바꿀 수 없습니다."
        },
        "D": {
          "en": "Application-level encryption adds custom code, and the key in Secrets Manager does not give the per-use audit trail of KMS.",
          "ko": "애플리케이션 수준 암호화는 직접 코드를 늘리고, Secrets Manager의 키로는 KMS 같은 사용별 감사 기록이 남지 않습니다."
        }
      }
    },
    {
      "id": "real3-v2-64",
      "number": 64,
      "domain": "resilient",
      "tags": [
        "EC2 Auto Scaling",
        "Lifecycle Hooks",
        "Graceful Shutdown"
      ],
      "question": {
        "en": "Instances in an Auto Scaling group process long-running jobs. When the group scales in, instances are terminated in the middle of a job, and the work is lost. The company wants each instance to finish its current job and upload its logs before it is terminated, while scale-in still happens automatically.\nWhich solution will meet these requirements?",
        "ko": "Auto Scaling 그룹의 인스턴스가 오래 걸리는 작업을 처리합니다. 그룹이 축소될 때 작업 도중 인스턴스가 종료되어 작업이 사라집니다. 회사는 축소는 계속 자동으로 하면서, 인스턴스가 현재 작업을 끝내고 로그를 업로드한 뒤 종료되기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable termination protection on all instances in the group.",
          "ko": "그룹의 모든 인스턴스에 종료 방지를 켠다."
        },
        {
          "k": "B",
          "en": "Increase the health check grace period of the group to the length of the longest job.",
          "ko": "그룹의 상태 확인 유예 기간을 가장 긴 작업 시간으로 늘린다."
        },
        {
          "k": "C",
          "en": "Change the termination policy to terminate the newest instances first.",
          "ko": "가장 새 인스턴스부터 종료하도록 종료 정책을 바꾼다."
        },
        {
          "k": "D",
          "en": "Add a termination lifecycle hook, and complete the lifecycle action after the job finishes and the logs are uploaded.",
          "ko": "종료 수명 주기 후크를 추가하고, 작업이 끝나고 로그가 업로드되면 수명 주기 작업을 완료한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **termination lifecycle hook** puts the instance in a Terminating:Wait state, so it can finish its work and upload logs, then signal **complete-lifecycle-action** to let the termination proceed.",
        "ko": "**종료 수명 주기 후크**는 인스턴스를 Terminating:Wait 상태로 두어 작업을 끝내고 로그를 올리게 한 뒤, **complete-lifecycle-action** 신호로 종료가 진행되게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "EC2 termination protection does not stop Auto Scaling scale-in, and instance scale-in protection would block scale-in entirely.",
          "ko": "EC2 종료 방지는 Auto Scaling 축소를 막지 못하고, 인스턴스 축소 방지는 축소 자체를 막아 버립니다."
        },
        "B": {
          "en": "The grace period delays health checks after launch; it does not delay termination during scale-in.",
          "ko": "유예 기간은 시작 후 상태 확인을 늦출 뿐 축소 시 종료를 늦추지 않습니다."
        },
        "C": {
          "en": "Any instance chosen for termination can still be in the middle of a job.",
          "ko": "종료 대상으로 뽑힌 인스턴스는 어느 것이든 여전히 작업 중일 수 있습니다."
        }
      }
    },
    {
      "id": "real3-v2-65",
      "number": 65,
      "domain": "performance",
      "tags": [
        "Amazon ElastiCache",
        "Write-Through",
        "Cache Consistency"
      ],
      "question": {
        "en": "An application caches user profiles in Amazon ElastiCache for Redis by using lazy loading with a 30-minute TTL. Users complain that profile changes appear only after several minutes because stale cached values are returned until the TTL expires. Profiles are read far more often than they are updated.\nWhich solution will resolve this issue while keeping the cache benefits?",
        "ko": "애플리케이션은 30분 TTL의 지연 로딩으로 사용자 프로필을 Amazon ElastiCache for Redis에 캐시합니다. 사용자는 TTL이 만료될 때까지 오래된 캐시 값이 반환되어 프로필 변경이 몇 분 뒤에야 보인다고 불평합니다. 프로필은 수정보다 조회가 훨씬 많습니다.\n캐시 이점을 유지하면서 이 문제를 해결하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Remove the cache and read profiles directly from the database.",
          "ko": "캐시를 없애고 데이터베이스에서 프로필을 직접 읽는다."
        },
        {
          "k": "B",
          "en": "Lower the TTL of the cached profiles to 5 seconds.",
          "ko": "캐시된 프로필의 TTL을 5초로 낮춘다."
        },
        {
          "k": "C",
          "en": "Use a write-through strategy that updates the cache whenever a profile is written to the database.",
          "ko": "프로필을 데이터베이스에 쓸 때마다 캐시도 갱신하는 write-through 전략을 쓴다."
        },
        {
          "k": "D",
          "en": "Add read replicas to the Redis cluster so that more reads are served.",
          "ko": "더 많은 읽기를 처리하도록 Redis 클러스터에 읽기 복제본을 추가한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "With **write-through**, every update is written to the cache at the same time as the database, so reads return the new value immediately while still being served from the cache.",
        "ko": "**write-through**를 쓰면 모든 수정이 데이터베이스와 동시에 캐시에도 쓰여, 읽기가 여전히 캐시에서 처리되면서도 새 값을 바로 돌려줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "This removes staleness but also removes the cache benefits for a read-heavy workload.",
          "ko": "오래된 값 문제는 없어지지만 읽기 위주 워크로드에서 캐시 이점도 사라집니다."
        },
        "B": {
          "en": "A very short TTL causes many more cache misses and database reads, and values can still be stale for a few seconds.",
          "ko": "매우 짧은 TTL은 캐시 누락과 데이터베이스 읽기를 크게 늘리고, 몇 초 동안은 여전히 오래된 값이 나올 수 있습니다."
        },
        "D": {
          "en": "Replicas add read capacity, but they serve the same stale value until the TTL expires.",
          "ko": "복제본은 읽기 용량을 늘리지만 TTL이 만료될 때까지 같은 오래된 값을 제공합니다."
        }
      }
    }
  ]
});

// 실전 시험 세트로도 등록 (문항 순서 그대로)
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "real3",
  title: "실전 모의고사 14",
  note: "실전 난이도 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
