/* 실전 모의고사 21
 * 실제 SAA-C03 출제 범위·난이도 분포를 따라 새로 만든 실전형 세트 (오답 통계와 무관하게 전 범위를 고르게 출제).
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 *
 * 파일 이름이 exam*.js 가 아니므로 scripts/build-mock-exams.js 의 원본 풀에 섞이지 않는다
 * (기존 실전 모의고사 배치와 응시 기록이 그대로 유지됨). index.html 에서 mock-exams.js 다음에 로드한다.
 */
window.SAA_EXAMS = window.SAA_EXAMS || [];
window.SAA_EXAMS.push({
  "id": "real10",
  "title": "실전 모의고사 21",
  "note": "실전 난이도 · 65문항",
  "questions": [
    {
      "id": "real10-1",
      "number": 1,
      "domain": "resilient",
      "tags": [
        "Aurora Global Database",
        "Managed Switchover",
        "Planned Region Rotation"
      ],
      "question": {
        "en": "A company runs an Aurora Global Database with the primary in us-east-1. For a planned exercise, it wants to move the primary role to eu-west-1 with no data loss, then later move it back.\nWhich operation should be used?",
        "ko": "회사는 기본 클러스터가 us-east-1에 있는 Aurora Global Database를 운영합니다. 계획된 훈련으로 데이터 손실 없이 기본 역할을 eu-west-1로 옮겼다가 나중에 다시 돌리려 합니다.\n어떤 작업을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Detach and promote the secondary cluster",
          "ko": "보조 클러스터를 분리해 승격한다"
        },
        {
          "k": "B",
          "en": "Restore a snapshot in eu-west-1",
          "ko": "eu-west-1에서 스냅샷을 복원한다"
        },
        {
          "k": "C",
          "en": "Create a cross-Region read replica",
          "ko": "리전 간 읽기 전용 복제본을 만든다"
        },
        {
          "k": "D",
          "en": "A managed switchover (planned failover) of the global database to eu-west-1",
          "ko": "글로벌 데이터베이스를 eu-west-1로 관리형 전환(계획된 장애 조치)한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **switchover** waits for the secondary to fully synchronize before changing roles (**RPO 0**) and keeps the global topology intact. A detach-and-promote **failover** is for unplanned outages and may lose recent data.",
        "ko": "**전환(switchover)**은 역할을 바꾸기 전에 보조 클러스터가 완전히 동기화되기를 기다려(**RPO 0**) 글로벌 구성을 그대로 유지합니다. 분리 후 승격하는 **장애 조치**는 예기치 않은 장애용이며 최근 데이터를 잃을 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Breaks the global database and may lose data.",
          "ko": "글로벌 데이터베이스가 깨지고 데이터를 잃을 수 있습니다."
        },
        "B": {
          "en": "Slow and loses changes.",
          "ko": "느리고 변경 사항을 잃습니다."
        },
        "C": {
          "en": "Does not move the primary role.",
          "ko": "기본 역할이 옮겨지지 않습니다."
        }
      }
    },
    {
      "id": "real10-2",
      "number": 2,
      "domain": "secure",
      "tags": [
        "AWS Organizations",
        "Resource Control Policies",
        "Data Perimeter"
      ],
      "question": {
        "en": "A company wants to guarantee that S3 buckets and KMS keys in all member accounts can never be accessed by principals outside its organization, even if an account administrator writes a permissive bucket or key policy.\nWhich solution meets this requirement centrally?",
        "ko": "회사는 계정 관리자가 느슨한 버킷 정책이나 키 정책을 써도, 모든 멤버 계정의 S3 버킷과 KMS 키에 조직 밖 보안 주체가 절대 접근할 수 없게 보장하려 합니다.\n이를 중앙에서 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A resource control policy (RCP) that denies access to S3 and KMS resources unless aws:PrincipalOrgID matches the organization",
          "ko": "aws:PrincipalOrgID가 조직과 일치하지 않으면 S3·KMS 리소스 접근을 거부하는 리소스 제어 정책(RCP)"
        },
        {
          "k": "B",
          "en": "IAM Access Analyzer findings",
          "ko": "IAM Access Analyzer 탐지 결과"
        },
        {
          "k": "C",
          "en": "SCPs attached to the member accounts",
          "ko": "멤버 계정에 붙인 SCP"
        },
        {
          "k": "D",
          "en": "AWS Config rules",
          "ko": "AWS Config 규칙"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Resource control policies** set the maximum permissions on **resources** in member accounts, so a deny for external principals applies regardless of resource policies. SCPs only limit the account's own principals.",
        "ko": "**리소스 제어 정책**은 멤버 계정 **리소스**에 대한 최대 권한을 정하므로, 외부 보안 주체 거부는 리소스 정책과 관계없이 적용됩니다. SCP는 그 계정 자신의 보안 주체만 제한합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Detect but do not prevent.",
          "ko": "감지할 뿐 막지 않습니다."
        },
        "C": {
          "en": "SCPs do not restrict principals from other accounts.",
          "ko": "SCP는 다른 계정의 보안 주체를 제한하지 않습니다."
        },
        "D": {
          "en": "Detective controls.",
          "ko": "사후 탐지 통제입니다."
        }
      }
    },
    {
      "id": "real10-3",
      "number": 3,
      "domain": "cost",
      "tags": [
        "NAT Gateway",
        "Centralized Egress",
        "Transit Gateway"
      ],
      "question": {
        "en": "A company has 40 VPCs, each with NAT gateways in three AZs, but internet-bound traffic from most VPCs is small. The hourly NAT gateway charges are significant.\nWhich design reduces cost?",
        "ko": "회사의 VPC 40개에는 각각 3개 AZ에 NAT 게이트웨이가 있지만, 대부분 VPC의 인터넷 방향 트래픽은 적습니다. NAT 게이트웨이의 시간당 요금이 큽니다.\n비용을 줄이는 설계는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Route internet-bound traffic through a Transit Gateway to a central egress VPC with shared NAT gateways",
          "ko": "인터넷 방향 트래픽을 Transit Gateway를 통해 NAT 게이트웨이를 공유하는 중앙 송신 VPC로 보낸다"
        },
        {
          "k": "B",
          "en": "Replace NAT gateways with internet gateways in private subnets",
          "ko": "프라이빗 서브넷의 NAT 게이트웨이를 인터넷 게이트웨이로 바꾼다"
        },
        {
          "k": "C",
          "en": "Use NAT instances in every VPC",
          "ko": "모든 VPC에 NAT 인스턴스를 둔다"
        },
        {
          "k": "D",
          "en": "Add more NAT gateways per AZ",
          "ko": "AZ마다 NAT 게이트웨이를 더 둔다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **centralized egress VPC** behind a **Transit Gateway** lets many VPCs share a few NAT gateways. Weigh the TGW data processing charge, which is usually smaller than many idle NAT gateways when traffic is low.",
        "ko": "**Transit Gateway** 뒤에 **중앙 송신 VPC**를 두면 여러 VPC가 NAT 게이트웨이 몇 개를 함께 씁니다. TGW 데이터 처리 요금도 따져야 하지만, 트래픽이 적으면 보통 유휴 NAT 게이트웨이 여러 개보다 쌉니다."
      },
      "why_wrong": {
        "B": {
          "en": "Exposes private subnets and breaks the design.",
          "ko": "프라이빗 서브넷이 노출되고 설계가 깨집니다."
        },
        "C": {
          "en": "Many instances to manage and still per-VPC cost.",
          "ko": "관리할 인스턴스가 많고 여전히 VPC마다 비용이 듭니다."
        },
        "D": {
          "en": "Increases cost.",
          "ko": "비용이 늘어납니다."
        }
      }
    },
    {
      "id": "real10-4",
      "number": 4,
      "domain": "performance",
      "tags": [
        "EC2 Placement Groups",
        "Partition Strategy",
        "Distributed Data Stores"
      ],
      "question": {
        "en": "A company runs a large Cassandra cluster on EC2. It wants to spread replicas across distinct groups of racks so that a hardware failure affects only part of the cluster, while keeping topology information available to the application for replica placement.\nWhich placement strategy should be used?",
        "ko": "회사는 EC2에서 대형 Cassandra 클러스터를 운영합니다. 하드웨어 장애가 클러스터 일부에만 영향을 주도록 복제본을 서로 다른 랙 그룹에 나누고, 애플리케이션이 복제본 배치에 쓸 토폴로지 정보도 알 수 있기를 원합니다.\n어떤 배치 전략을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Cluster placement group",
          "ko": "클러스터 배치 그룹"
        },
        {
          "k": "B",
          "en": "Partition placement group",
          "ko": "파티션 배치 그룹"
        },
        {
          "k": "C",
          "en": "No placement group",
          "ko": "배치 그룹 없음"
        },
        {
          "k": "D",
          "en": "Spread placement group",
          "ko": "분산 배치 그룹"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Partition placement groups** divide instances into partitions on separate racks and expose the **partition number** to instances, which suits HDFS, HBase and Cassandra. Spread groups are limited to 7 instances per AZ.",
        "ko": "**파티션 배치 그룹**은 인스턴스를 서로 다른 랙의 파티션으로 나누고 **파티션 번호**를 인스턴스에 알려 주므로 HDFS, HBase, Cassandra에 맞습니다. 분산 배치 그룹은 AZ당 7대로 제한됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Packs instances close together, sharing failure risk.",
          "ko": "인스턴스를 가까이 모아 장애 위험을 함께 집니다."
        },
        "C": {
          "en": "No rack-level guarantees.",
          "ko": "랙 수준 보장이 없습니다."
        },
        "D": {
          "en": "Too few instances for a large cluster.",
          "ko": "대형 클러스터에는 인스턴스 수가 모자랍니다."
        }
      }
    },
    {
      "id": "real10-5",
      "number": 5,
      "domain": "performance",
      "tags": [
        "AWS Storage Gateway",
        "S3 File Gateway",
        "Local Cache"
      ],
      "question": {
        "en": "Branch office users open design files stored in Amazon S3 through an SMB share. Recently used files must open with LAN-like latency, while the full dataset stays in S3.\nWhich solution meets these requirements?",
        "ko": "지사 사용자는 Amazon S3에 저장된 설계 파일을 SMB 공유로 엽니다. 최근 쓴 파일은 LAN 수준 지연 시간으로 열려야 하고, 전체 데이터셋은 S3에 남아야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Amazon EFS over the internet",
          "ko": "인터넷을 통해 Amazon EFS를 쓴다"
        },
        {
          "k": "B",
          "en": "Use Tape Gateway",
          "ko": "Tape Gateway를 쓴다"
        },
        {
          "k": "C",
          "en": "Deploy an S3 File Gateway at the branch with a local cache sized for the working set",
          "ko": "작업 데이터 크기에 맞춘 로컬 캐시를 둔 S3 File Gateway를 지사에 배포한다"
        },
        {
          "k": "D",
          "en": "Mount the bucket with an S3 website endpoint",
          "ko": "S3 웹 사이트 엔드포인트로 버킷을 마운트한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**S3 File Gateway** presents S3 as SMB/NFS shares and keeps recently used data in a **local cache** for low-latency access on premises.",
        "ko": "**S3 File Gateway**는 S3를 SMB/NFS 공유로 보여 주고, 최근 쓴 데이터를 **로컬 캐시**에 두어 온프레미스에서 지연 시간 낮게 접근하게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "NFS only and high latency over the internet.",
          "ko": "NFS만 되고 인터넷 경유라 지연이 큽니다."
        },
        "B": {
          "en": "For backup tapes.",
          "ko": "백업 테이프용입니다."
        },
        "D": {
          "en": "Not a file share.",
          "ko": "파일 공유가 아닙니다."
        }
      }
    },
    {
      "id": "real10-6",
      "number": 6,
      "domain": "secure",
      "tags": [
        "AWS CloudTrail",
        "Event History",
        "Investigation"
      ],
      "question": {
        "en": "An S3 bucket disappeared from a development account yesterday. The team, which has not configured any trails, needs to find out who deleted it and from which IP address.\nWhere should they look?",
        "ko": "어제 개발 계정에서 S3 버킷 하나가 사라졌습니다. 추적(trail)을 하나도 구성하지 않은 팀이 누가 어떤 IP 주소에서 삭제했는지 알아내야 합니다.\n어디를 봐야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 server access logs on the deleted bucket",
          "ko": "삭제된 버킷의 S3 서버 액세스 로그"
        },
        {
          "k": "B",
          "en": "AWS Config timeline",
          "ko": "AWS Config 타임라인"
        },
        {
          "k": "C",
          "en": "VPC Flow Logs",
          "ko": "VPC 흐름 로그"
        },
        {
          "k": "D",
          "en": "CloudTrail Event history, which records the last 90 days of management events by default",
          "ko": "기본으로 최근 90일 관리 이벤트를 기록하는 CloudTrail 이벤트 기록"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**CloudTrail Event history** is available without creating a trail and shows the past **90 days** of management events, including `DeleteBucket`, the caller identity and source IP.",
        "ko": "**CloudTrail 이벤트 기록**은 추적을 만들지 않아도 쓸 수 있고, `DeleteBucket`을 포함한 최근 **90일** 관리 이벤트를 호출자 ID와 소스 IP와 함께 보여 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Were not enabled and would not show bucket deletion by itself reliably.",
          "ko": "켜져 있지 않았고, 버킷 삭제 자체를 안정적으로 보여 주지도 않습니다."
        },
        "B": {
          "en": "Requires Config to be enabled and does not show the caller IP.",
          "ko": "Config가 켜져 있어야 하고 호출자 IP를 보여 주지 않습니다."
        },
        "C": {
          "en": "Network metadata, not API calls.",
          "ko": "네트워크 메타데이터이지 API 호출이 아닙니다."
        }
      }
    },
    {
      "id": "real10-7",
      "number": 7,
      "domain": "resilient",
      "tags": [
        "Static Stability",
        "Pre-Provisioned Capacity",
        "AZ Failure"
      ],
      "question": {
        "en": "A critical service needs 12 instances to handle peak load and runs in 3 AZs. The team wants the service to keep handling peak load immediately if one AZ fails, without depending on launching new instances during the event.\nHow should capacity be provisioned?",
        "ko": "중요한 서비스가 피크 부하를 처리하려면 인스턴스 12대가 필요하며, 3개 AZ에서 실행됩니다. 팀은 AZ 하나가 장애 나도 그 순간 새 인스턴스를 띄우는 데 의존하지 않고 바로 피크 부하를 처리하기를 원합니다.\n용량을 어떻게 프로비저닝해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "3 instances per AZ with larger types",
          "ko": "더 큰 유형으로 AZ마다 3대"
        },
        {
          "k": "B",
          "en": "12 instances in one AZ",
          "ko": "한 AZ에 12대"
        },
        {
          "k": "C",
          "en": "6 instances per AZ (18 total), so any two AZs still provide 12",
          "ko": "AZ마다 6대(총 18대)를 두어 어느 두 AZ만으로도 12대가 되게 한다"
        },
        {
          "k": "D",
          "en": "4 instances per AZ (12 total) and rely on Auto Scaling during failure",
          "ko": "AZ마다 4대(총 12대)를 두고 장애 시 Auto Scaling에 의존한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Static stability** means pre-provisioning enough capacity so that losing one AZ leaves sufficient capacity, without needing control-plane actions such as launching instances during the incident.",
        "ko": "**정적 안정성**은 AZ 하나를 잃어도 충분한 용량이 남도록 미리 확보해 두어, 장애 중 인스턴스 시작 같은 컨트롤 플레인 작업이 필요 없게 하는 것입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Still depends on scaling and may lack capacity.",
          "ko": "여전히 확장에 의존하며 용량이 모자랄 수 있습니다."
        },
        "B": {
          "en": "An AZ failure takes everything down.",
          "ko": "AZ 장애 시 전부 내려갑니다."
        },
        "D": {
          "en": "Losing an AZ leaves only 8 until scaling succeeds.",
          "ko": "AZ를 잃으면 확장이 성공할 때까지 8대뿐입니다."
        }
      }
    },
    {
      "id": "real10-8",
      "number": 8,
      "domain": "secure",
      "tags": [
        "Amazon CloudWatch Logs",
        "Log Retention Compliance",
        "Encryption and Access"
      ],
      "question": {
        "en": "An application writes audit logs to CloudWatch Logs. Compliance requires that the logs be encrypted with a key the company controls, retained for 7 years, and readable only by the audit team.\nWhich configuration meets these requirements?",
        "ko": "애플리케이션이 CloudWatch Logs에 감사 로그를 씁니다. 규정상 로그는 회사가 통제하는 키로 암호화되고, 7년간 보관되며, 감사팀만 읽을 수 있어야 합니다.\n이를 충족하는 구성은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use the default settings",
          "ko": "기본 설정을 쓴다"
        },
        {
          "k": "B",
          "en": "Export logs to a public bucket",
          "ko": "로그를 공개 버킷으로 내보낸다"
        },
        {
          "k": "C",
          "en": "Store logs on an EBS volume",
          "ko": "로그를 EBS 볼륨에 저장한다"
        },
        {
          "k": "D",
          "en": "Associate a customer managed KMS key with the log group, set retention to 7 years, and restrict logs:GetLogEvents/FilterLogEvents and kms:Decrypt to the audit team's role",
          "ko": "로그 그룹에 고객 관리형 KMS 키를 연결하고, 보존 기간을 7년으로 설정하며, logs:GetLogEvents/FilterLogEvents와 kms:Decrypt를 감사팀 역할로 제한한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A log group can be encrypted with a **customer managed KMS key**, configured with a **retention period**, and access limited through IAM and the key policy.",
        "ko": "로그 그룹은 **고객 관리형 KMS 키**로 암호화하고, **보존 기간**을 설정하며, IAM과 키 정책으로 접근을 제한할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Default retention is indefinite and no customer key is used.",
          "ko": "기본 보존은 무기한이고 고객 키를 쓰지 않습니다."
        },
        "B": {
          "en": "Exposes audit logs.",
          "ko": "감사 로그가 노출됩니다."
        },
        "C": {
          "en": "Not durable or centrally controlled.",
          "ko": "내구성이 없고 중앙 통제도 안 됩니다."
        }
      }
    },
    {
      "id": "real10-9",
      "number": 9,
      "domain": "resilient",
      "tags": [
        "Amazon CloudWatch",
        "Heartbeat Monitoring",
        "Missing Data"
      ],
      "question": {
        "en": "A nightly batch job publishes a custom metric JobSucceeded=1 when it completes. Last week the job silently failed to start, no metric was published, and no alarm fired.\nHow should the alarm be configured to catch this?",
        "ko": "야간 배치 작업이 완료되면 사용자 지정 지표 JobSucceeded=1을 게시합니다. 지난주 작업이 조용히 시작조차 못 해 지표가 게시되지 않았고, 경보도 울리지 않았습니다.\n이를 잡으려면 경보를 어떻게 구성해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Delete the alarm and check logs manually",
          "ko": "경보를 지우고 로그를 수동으로 확인한다"
        },
        {
          "k": "B",
          "en": "Treat missing data as ignore",
          "ko": "누락 데이터를 무시로 처리한다"
        },
        {
          "k": "C",
          "en": "Set the alarm to treat missing data as breaching",
          "ko": "경보가 누락 데이터를 위반으로 처리하게 설정한다"
        },
        {
          "k": "D",
          "en": "Increase the alarm period to 7 days",
          "ko": "경보 기간을 7일로 늘린다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "For heartbeat-style metrics, configuring **missing data as breaching** makes the alarm fire when the expected data point does not arrive.",
        "ko": "하트비트형 지표에서는 **누락 데이터를 위반으로** 설정하면, 기대한 데이터가 오지 않을 때 경보가 울립니다."
      },
      "why_wrong": {
        "A": {
          "en": "Manual and unreliable.",
          "ko": "수작업이라 믿을 수 없습니다."
        },
        "B": {
          "en": "Exactly the behavior that missed the failure.",
          "ko": "바로 장애를 놓친 동작입니다."
        },
        "D": {
          "en": "Detects far too late.",
          "ko": "너무 늦게 감지합니다."
        }
      }
    },
    {
      "id": "real10-10",
      "number": 10,
      "domain": "cost",
      "tags": [
        "Amazon OpenSearch Service",
        "Reserved Instances",
        "Steady Clusters"
      ],
      "question": {
        "en": "An OpenSearch Service domain for application logs runs 12 data nodes of the same instance type 24/7, and the size has been stable for a year with no change expected.\nWhich option reduces cost for these nodes?",
        "ko": "애플리케이션 로그용 OpenSearch Service 도메인이 같은 인스턴스 유형의 데이터 노드 12개를 24시간 운영하며, 크기는 1년간 안정적이고 앞으로도 바뀔 예정이 없습니다.\n이 노드들의 비용을 줄이는 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Spot Instances for data nodes",
          "ko": "데이터 노드에 스팟 인스턴스를 쓴다"
        },
        {
          "k": "B",
          "en": "Purchase OpenSearch Service Reserved Instances",
          "ko": "OpenSearch Service 예약 인스턴스를 구매한다"
        },
        {
          "k": "C",
          "en": "Buy EC2 Reserved Instances",
          "ko": "EC2 예약 인스턴스를 구매한다"
        },
        {
          "k": "D",
          "en": "Delete the dedicated master nodes",
          "ko": "전용 마스터 노드를 지운다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "OpenSearch Service offers its own **Reserved Instances** with 1- or 3-year terms for steady domains; EC2 RIs do not apply.",
        "ko": "OpenSearch Service는 꾸준한 도메인을 위해 1년이나 3년 약정의 자체 **예약 인스턴스**를 제공합니다. EC2 RI는 적용되지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Not offered for OpenSearch Service data nodes.",
          "ko": "OpenSearch Service 데이터 노드에는 제공되지 않습니다."
        },
        "C": {
          "en": "Do not apply to OpenSearch Service.",
          "ko": "OpenSearch Service에 적용되지 않습니다."
        },
        "D": {
          "en": "Reduces cluster stability.",
          "ko": "클러스터 안정성이 떨어집니다."
        }
      }
    },
    {
      "id": "real10-11",
      "number": 11,
      "domain": "performance",
      "tags": [
        "Amazon EBS",
        "Multi-Attach",
        "Clustered Applications"
      ],
      "question": {
        "en": "A clustered Linux application that manages concurrent writes itself needs several EC2 instances in the same AZ to attach the same high-performance block volume at the same time.\nWhich solution meets this requirement?",
        "ko": "동시 쓰기를 스스로 관리하는 클러스터형 Linux 애플리케이션이, 같은 AZ의 EC2 인스턴스 여러 대에서 같은 고성능 블록 볼륨을 동시에 연결해야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "An io2 volume with EBS Multi-Attach enabled and a cluster-aware file system",
          "ko": "EBS Multi-Attach를 켠 io2 볼륨과 클러스터 인식 파일 시스템"
        },
        {
          "k": "B",
          "en": "A gp2 volume attached to all instances",
          "ko": "모든 인스턴스에 붙인 gp2 볼륨"
        },
        {
          "k": "C",
          "en": "Instance store volumes",
          "ko": "인스턴스 스토어 볼륨"
        },
        {
          "k": "D",
          "en": "An st1 volume shared over NFS",
          "ko": "NFS로 공유한 st1 볼륨"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**EBS Multi-Attach** (Provisioned IOPS io1/io2) attaches one volume to up to 16 Nitro instances in the same AZ; the application or a **cluster-aware file system** must coordinate writes.",
        "ko": "**EBS Multi-Attach**(프로비저닝된 IOPS io1/io2)는 볼륨 하나를 같은 AZ의 Nitro 인스턴스 최대 16대에 붙이며, 쓰기는 애플리케이션이나 **클러스터 인식 파일 시스템**이 조율해야 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "gp2 does not support Multi-Attach.",
          "ko": "gp2는 Multi-Attach를 지원하지 않습니다."
        },
        "C": {
          "en": "Local to one instance.",
          "ko": "인스턴스 하나에 국한됩니다."
        },
        "D": {
          "en": "Not shared block storage and adds a bottleneck.",
          "ko": "공유 블록 스토리지가 아니고 병목이 생깁니다."
        }
      }
    },
    {
      "id": "real10-12",
      "number": 12,
      "domain": "secure",
      "tags": [
        "Amazon ElastiCache",
        "In-Transit Encryption",
        "Access Control"
      ],
      "question": {
        "en": "A Redis OSS cache in ElastiCache stores session tokens. Compliance requires that traffic between the application and the cache be encrypted and that clients authenticate before running commands.\nWhich configuration meets these requirements?",
        "ko": "ElastiCache의 Redis OSS 캐시에 세션 토큰이 저장됩니다. 규정상 애플리케이션과 캐시 간 트래픽은 암호화되어야 하고, 클라이언트는 명령을 실행하기 전에 인증해야 합니다.\n이를 충족하는 구성은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable in-transit encryption (TLS) and use Redis AUTH or role-based access control (RBAC) users",
          "ko": "전송 중 암호화(TLS)를 켜고 Redis AUTH나 역할 기반 접근 제어(RBAC) 사용자를 쓴다"
        },
        {
          "k": "B",
          "en": "Place the cache in a public subnet",
          "ko": "캐시를 퍼블릭 서브넷에 둔다"
        },
        {
          "k": "C",
          "en": "Enable at-rest encryption only",
          "ko": "저장 시 암호화만 켠다"
        },
        {
          "k": "D",
          "en": "Use security groups only",
          "ko": "보안 그룹만 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "ElastiCache supports **TLS in-transit encryption** and client authentication with **AUTH tokens** or **RBAC** user groups, in addition to at-rest encryption.",
        "ko": "ElastiCache는 저장 시 암호화와 함께 **TLS 전송 중 암호화**와 **AUTH 토큰** 또는 **RBAC** 사용자 그룹을 통한 클라이언트 인증을 지원합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Increases exposure.",
          "ko": "노출이 늘어납니다."
        },
        "C": {
          "en": "Does not protect traffic or require authentication.",
          "ko": "트래픽을 보호하거나 인증을 요구하지 않습니다."
        },
        "D": {
          "en": "Network filtering only; no encryption or authentication.",
          "ko": "네트워크 필터링뿐 암호화나 인증이 없습니다."
        }
      }
    },
    {
      "id": "real10-13",
      "number": 13,
      "domain": "cost",
      "tags": [
        "Amazon CloudWatch",
        "Metric Streams",
        "Third-Party Monitoring"
      ],
      "question": {
        "en": "A third-party monitoring tool polls CloudWatch with GetMetricData every minute for thousands of metrics across many accounts, causing high API charges and data that is several minutes late.\nWhich solution reduces cost and latency?",
        "ko": "서드파티 모니터링 도구가 여러 계정의 지표 수천 개를 GetMetricData로 1분마다 폴링해, API 요금이 크고 데이터도 몇 분씩 늦습니다.\n비용과 지연을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable detailed monitoring on all instances",
          "ko": "모든 인스턴스에 세부 모니터링을 켠다"
        },
        {
          "k": "B",
          "en": "Use CloudWatch metric streams to push metrics through Kinesis Data Firehose to the tool",
          "ko": "CloudWatch 지표 스트림으로 Kinesis Data Firehose를 거쳐 지표를 도구에 푸시한다"
        },
        {
          "k": "C",
          "en": "Use high-resolution custom metrics",
          "ko": "고해상도 사용자 지정 지표를 쓴다"
        },
        {
          "k": "D",
          "en": "Increase the polling interval to every 10 seconds",
          "ko": "폴링 간격을 10초로 줄인다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Metric streams** continuously push metrics in near real time to Firehose and on to partners or S3, priced per metric update, which is typically cheaper and fresher than heavy API polling.",
        "ko": "**지표 스트림**은 지표를 거의 실시간으로 Firehose를 거쳐 파트너나 S3로 계속 푸시하고 지표 업데이트당 과금되어, 대량 API 폴링보다 보통 싸고 최신입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds cost.",
          "ko": "비용이 늘어납니다."
        },
        "C": {
          "en": "Adds cost; does not fix polling.",
          "ko": "비용이 늘고 폴링 문제를 고치지 못합니다."
        },
        "D": {
          "en": "Increases API calls and cost.",
          "ko": "API 호출과 비용이 늘어납니다."
        }
      }
    },
    {
      "id": "real10-14",
      "number": 14,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Multi-AZ Maintenance",
        "Patching Downtime"
      ],
      "question": {
        "en": "A Single-AZ RDS for MySQL instance has 10–20 minutes of downtime whenever OS patches or instance class changes are applied during the maintenance window.\nWhich change reduces downtime during these operations the MOST?",
        "ko": "단일 AZ RDS for MySQL 인스턴스는 유지 관리 기간에 OS 패치나 인스턴스 클래스 변경을 적용할 때마다 10~20분간 중단됩니다.\n이런 작업 중 중단을 가장 크게 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Disable automatic minor version upgrades",
          "ko": "자동 마이너 버전 업그레이드를 끈다"
        },
        {
          "k": "B",
          "en": "Add a read replica",
          "ko": "읽기 전용 복제본을 추가한다"
        },
        {
          "k": "C",
          "en": "Move the maintenance window to the weekend",
          "ko": "유지 관리 기간을 주말로 옮긴다"
        },
        {
          "k": "D",
          "en": "Convert to a Multi-AZ deployment",
          "ko": "다중 AZ 배포로 바꾼다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "With **Multi-AZ**, many maintenance operations are applied to the **standby first**, followed by a failover, so downtime is reduced to the failover time.",
        "ko": "**다중 AZ**에서는 많은 유지 관리 작업이 **대기 인스턴스에 먼저** 적용되고 장애 조치가 이어지므로, 중단이 장애 조치 시간 정도로 줄어듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Avoids some changes but not OS patching or scaling downtime.",
          "ko": "일부 변경만 피할 뿐 OS 패치나 크기 변경 중단은 그대로입니다."
        },
        "B": {
          "en": "The primary still goes down during maintenance.",
          "ko": "유지 관리 중 기본 인스턴스는 여전히 내려갑니다."
        },
        "C": {
          "en": "Same downtime, just at a different time.",
          "ko": "중단 시간은 같고 시점만 달라집니다."
        }
      }
    },
    {
      "id": "real10-15",
      "number": 15,
      "domain": "secure",
      "tags": [
        "Network Access Analyzer",
        "Network Paths",
        "Compliance Verification"
      ],
      "question": {
        "en": "Auditors require proof that no database subnet in any VPC has a network path to or from the internet, now and after future changes.\nWhich tool can identify such unintended network paths?",
        "ko": "감사인은 어느 VPC의 DB 서브넷도 지금과 앞으로의 변경 후에도 인터넷과 오가는 네트워크 경로가 없다는 증거를 요구합니다.\n이런 의도치 않은 네트워크 경로를 찾을 수 있는 도구는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "VPC Flow Logs",
          "ko": "VPC 흐름 로그"
        },
        {
          "k": "B",
          "en": "AWS Trusted Advisor",
          "ko": "AWS Trusted Advisor"
        },
        {
          "k": "C",
          "en": "Amazon VPC Network Access Analyzer with a scope for internet access to database subnets",
          "ko": "DB 서브넷의 인터넷 접근을 범위로 둔 Amazon VPC Network Access Analyzer"
        },
        {
          "k": "D",
          "en": "Amazon CloudWatch",
          "ko": "Amazon CloudWatch"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Network Access Analyzer** analyzes route tables, security groups, NACLs and gateways to find network paths that violate defined requirements, without sending traffic.",
        "ko": "**Network Access Analyzer**는 트래픽을 보내지 않고 라우팅 테이블, 보안 그룹, NACL, 게이트웨이를 분석해 정의한 요구 사항을 어기는 네트워크 경로를 찾습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Show traffic that occurred, not possible paths.",
          "ko": "실제 발생한 트래픽만 보일 뿐 가능한 경로는 아닙니다."
        },
        "B": {
          "en": "Limited checks such as open ports.",
          "ko": "열린 포트 같은 제한된 점검뿐입니다."
        },
        "D": {
          "en": "Metrics and logs, not path analysis.",
          "ko": "지표와 로그이지 경로 분석이 아닙니다."
        }
      }
    },
    {
      "id": "real10-16",
      "number": 16,
      "domain": "performance",
      "tags": [
        "Amazon Route 53",
        "Latency-Based Routing",
        "Multi-Region"
      ],
      "question": {
        "en": "An API is deployed behind ALBs in us-east-1, eu-west-1 and ap-northeast-1. Users should be sent to the Region that gives them the lowest network latency, not necessarily the geographically closest one.\nWhich Route 53 routing policy should be used?",
        "ko": "API가 us-east-1, eu-west-1, ap-northeast-1의 ALB 뒤에 배포되어 있습니다. 사용자는 지리적으로 가장 가까운 곳이 아니라 네트워크 지연 시간이 가장 짧은 리전으로 보내져야 합니다.\n어떤 Route 53 라우팅 정책을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Multivalue answer routing",
          "ko": "다중 값 응답 라우팅"
        },
        {
          "k": "B",
          "en": "Latency-based routing",
          "ko": "지연 시간 기반 라우팅"
        },
        {
          "k": "C",
          "en": "Simple routing",
          "ko": "단순 라우팅"
        },
        {
          "k": "D",
          "en": "Weighted routing",
          "ko": "가중치 라우팅"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Latency-based routing** answers with the record for the Region that has the lowest measured latency from the user's network.",
        "ko": "**지연 시간 기반 라우팅**은 사용자 네트워크에서 측정 지연 시간이 가장 짧은 리전의 레코드로 응답합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Returns several random healthy records.",
          "ko": "정상 레코드 여러 개를 무작위로 반환합니다."
        },
        "C": {
          "en": "Returns the same answer to everyone.",
          "ko": "모두에게 같은 응답을 줍니다."
        },
        "D": {
          "en": "Splits traffic by percentage, not latency.",
          "ko": "지연 시간이 아니라 비율로 나눕니다."
        }
      }
    },
    {
      "id": "real10-17",
      "number": 17,
      "domain": "secure",
      "tags": [
        "IAM Access Analyzer",
        "Policy Validation",
        "CI/CD Guardrails"
      ],
      "question": {
        "en": "Developers write IAM policies in infrastructure-as-code templates. Security wants the pipeline to automatically block policies that grant new public access or more permissions than an approved reference policy, before deployment.\nWhich solution meets this requirement?",
        "ko": "개발자는 IaC 템플릿에 IAM 정책을 씁니다. 보안팀은 배포 전에 새 공개 접근을 주거나 승인된 기준 정책보다 많은 권한을 주는 정책을 파이프라인이 자동으로 막기를 원합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Amazon Inspector",
          "ko": "Amazon Inspector를 쓴다"
        },
        {
          "k": "B",
          "en": "Review policies manually once a quarter",
          "ko": "분기마다 정책을 수동 검토한다"
        },
        {
          "k": "C",
          "en": "Enable AWS Config after deployment",
          "ko": "배포 후 AWS Config를 켠다"
        },
        {
          "k": "D",
          "en": "Run IAM Access Analyzer policy validation and custom policy checks (for example CheckNoNewAccess, CheckNoPublicAccess) in the pipeline",
          "ko": "파이프라인에서 IAM Access Analyzer 정책 검증과 사용자 지정 정책 검사(예: CheckNoNewAccess, CheckNoPublicAccess)를 실행한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Access Analyzer policy validation** flags errors and security warnings, and **custom policy checks** can fail a build when a policy grants new or public access compared with a reference.",
        "ko": "**Access Analyzer 정책 검증**은 오류와 보안 경고를 표시하고, **사용자 지정 정책 검사**는 기준보다 새롭거나 공개된 접근을 주는 정책이면 빌드를 실패시킬 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Scans workloads for vulnerabilities, not policies.",
          "ko": "정책이 아니라 워크로드 취약점을 스캔합니다."
        },
        "B": {
          "en": "Slow and after the fact.",
          "ko": "느리고 사후 조치입니다."
        },
        "C": {
          "en": "Detects after deployment.",
          "ko": "배포 뒤에 감지합니다."
        }
      }
    },
    {
      "id": "real10-18",
      "number": 18,
      "domain": "cost",
      "tags": [
        "Amazon Athena",
        "Query Result Reuse",
        "Repeated Dashboards"
      ],
      "question": {
        "en": "Dozens of analysts open the same dashboards, which run identical Athena queries over large datasets many times an hour. The underlying data is updated only once a day.\nWhich change reduces Athena cost with the LEAST effort?",
        "ko": "분석가 수십 명이 같은 대시보드를 열고, 대시보드는 큰 데이터셋에 같은 Athena 쿼리를 한 시간에 여러 번 실행합니다. 기반 데이터는 하루에 한 번만 갱신됩니다.\n가장 적은 노력으로 Athena 비용을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Copy the data into DynamoDB",
          "ko": "데이터를 DynamoDB로 복사한다"
        },
        {
          "k": "B",
          "en": "Enable Athena query result reuse with a maximum age that fits the daily refresh",
          "ko": "하루 갱신 주기에 맞는 최대 기간으로 Athena 쿼리 결과 재사용을 켠다"
        },
        {
          "k": "C",
          "en": "Run the queries on a provisioned Redshift cluster",
          "ko": "프로비저닝된 Redshift 클러스터에서 쿼리를 실행한다"
        },
        {
          "k": "D",
          "en": "Use larger S3 objects",
          "ko": "더 큰 S3 객체를 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Query result reuse** returns stored results for identical queries within the configured age, so repeated dashboard queries do not scan the data again.",
        "ko": "**쿼리 결과 재사용**은 설정한 기간 안의 같은 쿼리에 저장된 결과를 돌려주므로, 반복되는 대시보드 쿼리가 데이터를 다시 스캔하지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Wrong tool for analytics.",
          "ko": "분석에 맞지 않는 도구입니다."
        },
        "C": {
          "en": "Adds a large fixed cost.",
          "ko": "큰 고정 비용이 생깁니다."
        },
        "D": {
          "en": "May help scans but still reruns every query.",
          "ko": "스캔에 도움이 될 수 있지만 쿼리는 매번 다시 돕니다."
        }
      }
    },
    {
      "id": "real10-19",
      "number": 19,
      "domain": "resilient",
      "tags": [
        "DynamoDB Streams",
        "24-Hour Retention",
        "Kinesis Data Streams for DynamoDB"
      ],
      "question": {
        "en": "A downstream consumer of a DynamoDB table's change stream may be offline for up to 3 days during migrations. The team wants to make sure no change records are lost during that time.\nWhich solution meets this requirement?",
        "ko": "DynamoDB 테이블 변경 스트림의 하위 소비자가 마이그레이션 중 최대 3일간 오프라인일 수 있습니다. 팀은 그동안 변경 레코드가 하나도 유실되지 않게 하려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use DAX",
          "ko": "DAX를 쓴다"
        },
        {
          "k": "B",
          "en": "Increase the DynamoDB Streams retention to 7 days",
          "ko": "DynamoDB Streams 보존 기간을 7일로 늘린다"
        },
        {
          "k": "C",
          "en": "Enable Kinesis Data Streams for DynamoDB with a retention period longer than 3 days",
          "ko": "보존 기간이 3일보다 긴 Kinesis Data Streams for DynamoDB를 켠다"
        },
        {
          "k": "D",
          "en": "Enable point-in-time recovery only",
          "ko": "특정 시점 복구만 켠다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**DynamoDB Streams** keeps records for a fixed **24 hours**. **Kinesis Data Streams for DynamoDB** sends change records to a Kinesis stream whose retention can be extended up to 365 days.",
        "ko": "**DynamoDB Streams**는 레코드를 고정 **24시간** 보관합니다. **Kinesis Data Streams for DynamoDB**는 변경 레코드를 보존 기간을 최대 365일까지 늘릴 수 있는 Kinesis 스트림으로 보냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "A read cache.",
          "ko": "읽기 캐시입니다."
        },
        "B": {
          "en": "DynamoDB Streams retention cannot be changed.",
          "ko": "DynamoDB Streams 보존 기간은 바꿀 수 없습니다."
        },
        "D": {
          "en": "Restores table state, not a change stream for consumers.",
          "ko": "테이블 상태를 복원할 뿐 소비자용 변경 스트림이 아닙니다."
        }
      }
    },
    {
      "id": "real10-20",
      "number": 20,
      "domain": "resilient",
      "tags": [
        "Application Load Balancer",
        "LCU Reservations",
        "Anticipated Spikes"
      ],
      "question": {
        "en": "A ticketing company expects traffic to jump from near zero to millions of requests within seconds when a major concert goes on sale. It worries that the ALB will not scale fast enough for this instant surge.\nWhat should the company do?",
        "ko": "티켓 회사는 대형 공연 판매가 열리면 트래픽이 몇 초 만에 거의 0에서 수백만 요청으로 뛸 것으로 예상합니다. ALB가 이런 순간적 급증에 맞춰 충분히 빨리 확장되지 않을까 걱정합니다.\n회사는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Lower the health check interval",
          "ko": "상태 확인 간격을 줄인다"
        },
        {
          "k": "B",
          "en": "Use a Classic Load Balancer",
          "ko": "Classic Load Balancer를 쓴다"
        },
        {
          "k": "C",
          "en": "Reserve ALB capacity in advance with Load Balancer Capacity Unit (LCU) reservations for the event",
          "ko": "행사를 위해 로드 밸런서 용량 단위(LCU) 예약으로 ALB 용량을 미리 확보한다"
        },
        {
          "k": "D",
          "en": "Put the ALB in a single AZ",
          "ko": "ALB를 한 AZ에 둔다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**LCU reservations** pre-provision a minimum capacity for the load balancer ahead of a known event, so it can absorb an instant surge without waiting to scale.",
        "ko": "**LCU 예약**은 알려진 행사 전에 로드 밸런서의 최소 용량을 미리 확보해, 확장을 기다리지 않고 순간 급증을 흡수할 수 있게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Unrelated to capacity.",
          "ko": "용량과 무관합니다."
        },
        "B": {
          "en": "Legacy and no better at scaling.",
          "ko": "구형이고 확장도 낫지 않습니다."
        },
        "D": {
          "en": "Reduces capacity and availability.",
          "ko": "용량과 가용성이 줄어듭니다."
        }
      }
    },
    {
      "id": "real10-21",
      "number": 21,
      "domain": "performance",
      "tags": [
        "Amazon FSx for Windows File Server",
        "SMB",
        "Active Directory"
      ],
      "question": {
        "en": "A company is moving Windows applications that use SMB file shares with NTFS permissions, Active Directory integration and DFS namespaces to AWS. The file system must deliver consistent sub-millisecond latency.\nWhich storage service should be used?",
        "ko": "회사가 NTFS 권한, Active Directory 통합, DFS 네임스페이스와 함께 SMB 파일 공유를 쓰는 Windows 애플리케이션을 AWS로 옮깁니다. 파일 시스템은 일관된 밀리초 미만 지연 시간을 내야 합니다.\n어떤 스토리지 서비스를 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon FSx for Lustre",
          "ko": "Amazon FSx for Lustre"
        },
        {
          "k": "B",
          "en": "Amazon EFS",
          "ko": "Amazon EFS"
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
        "C"
      ],
      "explanation": {
        "en": "**FSx for Windows File Server** is a native Windows file system with SMB, NTFS ACLs, AD integration and DFS support, on SSD storage for low latency.",
        "ko": "**FSx for Windows File Server**는 SMB, NTFS ACL, AD 통합, DFS를 지원하는 기본 Windows 파일 시스템이며, SSD 스토리지로 지연 시간이 낮습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Built for HPC on Linux.",
          "ko": "Linux HPC용입니다."
        },
        "B": {
          "en": "NFS for Linux.",
          "ko": "Linux용 NFS입니다."
        },
        "D": {
          "en": "Object storage, not SMB.",
          "ko": "객체 스토리지이지 SMB가 아닙니다."
        }
      }
    },
    {
      "id": "real10-22",
      "number": 22,
      "domain": "secure",
      "tags": [
        "S3 Object Lock",
        "Governance Mode",
        "Privileged Override"
      ],
      "question": {
        "en": "A company needs to protect backup objects from deletion for 90 days, but a small group of senior administrators must be able to delete objects early in exceptional cases, such as storing data by mistake.\nWhich Object Lock configuration meets these requirements?",
        "ko": "회사는 백업 객체를 90일간 삭제되지 않게 보호해야 하지만, 실수로 저장한 데이터 같은 예외 상황에서는 소수의 선임 관리자가 일찍 삭제할 수 있어야 합니다.\n이를 충족하는 Object Lock 구성은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Governance mode with 90-day retention, granting s3:BypassGovernanceRetention only to the senior administrators",
          "ko": "90일 보존의 거버넌스 모드를 쓰고, 선임 관리자에게만 s3:BypassGovernanceRetention을 준다"
        },
        {
          "k": "B",
          "en": "Compliance mode with 90-day retention",
          "ko": "90일 보존의 규정 준수 모드"
        },
        {
          "k": "C",
          "en": "Legal hold only",
          "ko": "법적 보존만"
        },
        {
          "k": "D",
          "en": "No Object Lock, with versioning only",
          "ko": "Object Lock 없이 버전 관리만"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Governance mode** protects objects from most users but allows principals with **`s3:BypassGovernanceRetention`** to override. **Compliance mode** cannot be overridden by anyone, including root.",
        "ko": "**거버넌스 모드**는 대부분의 사용자로부터 객체를 보호하되 **`s3:BypassGovernanceRetention`** 권한이 있는 보안 주체는 재정의할 수 있게 합니다. **규정 준수 모드**는 루트를 포함해 누구도 재정의할 수 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "No one could delete early.",
          "ko": "아무도 일찍 지울 수 없습니다."
        },
        "C": {
          "en": "No fixed retention period.",
          "ko": "고정 보존 기간이 없습니다."
        },
        "D": {
          "en": "Anyone with permissions can delete versions.",
          "ko": "권한만 있으면 누구나 버전을 지울 수 있습니다."
        }
      }
    },
    {
      "id": "real10-23",
      "number": 23,
      "domain": "performance",
      "tags": [
        "Amazon ElastiCache",
        "Session Store",
        "Stateless Web Tier"
      ],
      "question": {
        "en": "A web application stores user sessions in instance memory and uses sticky sessions. Scaling in logs users out, and load is uneven across instances.\nWhich change improves scalability and load distribution?",
        "ko": "웹 애플리케이션이 사용자 세션을 인스턴스 메모리에 저장하고 고정 세션을 씁니다. 축소하면 사용자가 로그아웃되고, 인스턴스 간 부하가 고르지 않습니다.\n확장성과 부하 분산을 개선하는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store sessions in Amazon ElastiCache and disable sticky sessions",
          "ko": "세션을 Amazon ElastiCache에 저장하고 고정 세션을 끈다"
        },
        {
          "k": "B",
          "en": "Use a single larger instance",
          "ko": "더 큰 인스턴스 하나를 쓴다"
        },
        {
          "k": "C",
          "en": "Store sessions on each instance's EBS volume",
          "ko": "세션을 인스턴스마다 EBS 볼륨에 저장한다"
        },
        {
          "k": "D",
          "en": "Increase the stickiness duration",
          "ko": "고정 기간을 늘린다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Moving session state to a fast shared store such as **ElastiCache** makes the web tier **stateless**, so any instance can serve any request and scaling in no longer drops sessions.",
        "ko": "세션 상태를 **ElastiCache** 같은 빠른 공유 저장소로 옮기면 웹 계층이 **상태 비저장**이 되어, 어떤 인스턴스든 어떤 요청이든 처리하고 축소해도 세션이 사라지지 않습니다."
      },
      "why_wrong": {
        "B": {
          "en": "No horizontal scaling.",
          "ko": "수평 확장이 없습니다."
        },
        "C": {
          "en": "Still tied to one instance.",
          "ko": "여전히 인스턴스 하나에 묶입니다."
        },
        "D": {
          "en": "Makes imbalance worse.",
          "ko": "불균형이 더 심해집니다."
        }
      }
    },
    {
      "id": "real10-24",
      "number": 24,
      "domain": "cost",
      "tags": [
        "Amazon DynamoDB",
        "GSI Projections",
        "Write and Storage Cost"
      ],
      "question": {
        "en": "A DynamoDB table has items of about 30 KB and a GSI that projects ALL attributes. Queries on the GSI only need the order ID and status. Write and storage costs for the index are high.\nWhich change reduces cost?",
        "ko": "DynamoDB 테이블 항목은 약 30KB이고, 모든 속성을 프로젝션하는(ALL) GSI가 있습니다. GSI 쿼리에는 주문 ID와 상태만 필요합니다. 인덱스의 쓰기와 스토리지 비용이 큽니다.\n비용을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use strongly consistent reads on the GSI",
          "ko": "GSI에 강력한 일관성 읽기를 쓴다"
        },
        {
          "k": "B",
          "en": "Add another GSI with ALL",
          "ko": "ALL로 GSI를 하나 더 추가한다"
        },
        {
          "k": "C",
          "en": "Enable DynamoDB Streams",
          "ko": "DynamoDB Streams를 켠다"
        },
        {
          "k": "D",
          "en": "Recreate the GSI with a KEYS_ONLY or INCLUDE projection containing only the needed attributes",
          "ko": "필요한 속성만 담은 KEYS_ONLY나 INCLUDE 프로젝션으로 GSI를 다시 만든다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Index writes and storage depend on the **projected item size**. Projecting only the needed attributes shrinks the index entries, cutting write units and storage.",
        "ko": "인덱스 쓰기와 스토리지는 **프로젝션된 항목 크기**에 따라 정해집니다. 필요한 속성만 프로젝션하면 인덱스 항목이 작아져 쓰기 단위와 스토리지가 줄어듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "GSIs do not support strongly consistent reads.",
          "ko": "GSI는 강력한 일관성 읽기를 지원하지 않습니다."
        },
        "B": {
          "en": "Doubles the problem.",
          "ko": "문제가 두 배가 됩니다."
        },
        "C": {
          "en": "Unrelated and adds cost.",
          "ko": "무관하고 비용이 늘어납니다."
        }
      }
    },
    {
      "id": "real10-25",
      "number": 25,
      "domain": "resilient",
      "tags": [
        "Amazon EventBridge",
        "Global Endpoints",
        "Regional Failover"
      ],
      "question": {
        "en": "Producers send business events to an EventBridge custom event bus in us-east-1. The company wants event ingestion to fail over automatically to us-west-2 if us-east-1 has issues, without changing producer code during an outage.\nWhich solution meets this requirement?",
        "ko": "생산자가 us-east-1의 EventBridge 사용자 지정 이벤트 버스로 업무 이벤트를 보냅니다. 회사는 us-east-1에 문제가 생기면 장애 중 생산자 코드를 바꾸지 않고 이벤트 수집이 us-west-2로 자동 장애 조치되기를 원합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use EventBridge archive and replay",
          "ko": "EventBridge 보관 및 재생을 쓴다"
        },
        {
          "k": "B",
          "en": "Use an EventBridge global endpoint with a Route 53 health check, event buses in both Regions and event replication",
          "ko": "Route 53 상태 확인, 두 리전의 이벤트 버스, 이벤트 복제를 쓰는 EventBridge 글로벌 엔드포인트를 쓴다"
        },
        {
          "k": "C",
          "en": "Have producers send every event to both Regions",
          "ko": "생산자가 모든 이벤트를 두 리전에 보낸다"
        },
        {
          "k": "D",
          "en": "Use an SQS queue in us-east-1",
          "ko": "us-east-1의 SQS 대기열을 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**EventBridge global endpoints** give producers one endpoint that routes to a primary or secondary Region based on a **Route 53 health check**, with optional replication of events.",
        "ko": "**EventBridge 글로벌 엔드포인트**는 생산자에게 엔드포인트 하나를 주고, **Route 53 상태 확인**에 따라 기본 또는 보조 리전으로 보내며, 이벤트 복제도 선택할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Replays within one Region; no failover.",
          "ko": "한 리전 안에서 재생할 뿐 장애 조치가 없습니다."
        },
        "C": {
          "en": "Duplicates events and changes producers.",
          "ko": "이벤트가 중복되고 생산자를 바꿔야 합니다."
        },
        "D": {
          "en": "Still a single Region.",
          "ko": "여전히 단일 리전입니다."
        }
      }
    },
    {
      "id": "real10-26",
      "number": 26,
      "domain": "secure",
      "tags": [
        "Choose two",
        "EBS Encryption",
        "Preventive Controls",
        "SCP"
      ],
      "question": {
        "en": "A company requires that every EBS volume in all accounts be encrypted. New volumes created by any method, including the API, must be encrypted even if a developer forgets to request it, and attempts to create unencrypted volumes must fail.\nWhich actions should be taken? (Choose two.)",
        "ko": "회사는 모든 계정의 모든 EBS 볼륨이 암호화되기를 요구합니다. API를 포함해 어떤 방법으로 만든 새 볼륨도 개발자가 요청을 깜빡해도 암호화되어야 하고, 암호화되지 않은 볼륨 생성 시도는 실패해야 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable EBS encryption by default in every account and Region",
          "ko": "모든 계정과 리전에서 EBS 기본 암호화를 켠다"
        },
        {
          "k": "B",
          "en": "Enable Amazon Macie",
          "ko": "Amazon Macie를 켠다"
        },
        {
          "k": "C",
          "en": "Attach an SCP that denies ec2:CreateVolume and ec2:RunInstances when ec2:Encrypted is false",
          "ko": "ec2:Encrypted가 false면 ec2:CreateVolume과 ec2:RunInstances를 거부하는 SCP를 붙인다"
        },
        {
          "k": "D",
          "en": "Use instance store volumes instead",
          "ko": "대신 인스턴스 스토어 볼륨을 쓴다"
        },
        {
          "k": "E",
          "en": "Run a weekly script that deletes unencrypted volumes",
          "ko": "암호화되지 않은 볼륨을 지우는 주간 스크립트를 실행한다"
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "**Encryption by default** ensures new volumes are encrypted automatically, and an **SCP** on the `ec2:Encrypted` condition blocks any request that explicitly creates an unencrypted volume.",
        "ko": "**기본 암호화**는 새 볼륨이 자동으로 암호화되게 하고, `ec2:Encrypted` 조건의 **SCP**는 암호화되지 않은 볼륨을 명시적으로 만들려는 요청을 막습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Scans S3 for sensitive data.",
          "ko": "S3의 민감 데이터를 스캔합니다."
        },
        "D": {
          "en": "Ephemeral and not a solution for EBS.",
          "ko": "임시 스토리지이고 EBS 문제의 해결책이 아닙니다."
        },
        "E": {
          "en": "Reactive and destructive.",
          "ko": "사후 대응이고 파괴적입니다."
        }
      }
    },
    {
      "id": "real10-27",
      "number": 27,
      "domain": "cost",
      "tags": [
        "Amazon S3",
        "Requester Pays",
        "Shared Datasets"
      ],
      "question": {
        "en": "A research institute shares a 500 TB public dataset in S3 with partner organizations that each have their own AWS accounts. Data transfer and request charges from partner downloads have become the institute's largest cost.\nWhich solution shifts these costs to the partners?",
        "ko": "연구소가 각자 AWS 계정이 있는 협력 기관들과 S3의 500TB 공개 데이터셋을 공유합니다. 협력 기관의 다운로드로 생기는 데이터 전송과 요청 요금이 연구소의 가장 큰 비용이 되었습니다.\n이 비용을 협력 기관에 넘기는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration을 쓴다"
        },
        {
          "k": "B",
          "en": "Enable S3 Requester Pays on the bucket",
          "ko": "버킷에 S3 요청자 지불(Requester Pays)을 켠다"
        },
        {
          "k": "C",
          "en": "Copy the data to every partner account",
          "ko": "데이터를 협력 기관 계정마다 복사한다"
        },
        {
          "k": "D",
          "en": "Move the data to S3 Glacier",
          "ko": "데이터를 S3 Glacier로 옮긴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "With **Requester Pays**, the requester's account pays for requests and data transfer out, while the bucket owner pays only for storage. Requests must be authenticated.",
        "ko": "**요청자 지불**을 쓰면 요청과 데이터 송신 비용은 요청자 계정이 내고, 버킷 소유자는 스토리지 비용만 냅니다. 요청은 인증되어야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds cost.",
          "ko": "비용이 늘어납니다."
        },
        "C": {
          "en": "The institute pays for transfer and duplicates storage.",
          "ko": "연구소가 전송 비용을 내고 스토리지도 중복됩니다."
        },
        "D": {
          "en": "Downloads become slow and retrievals add cost.",
          "ko": "다운로드가 느려지고 검색 비용이 붙습니다."
        }
      }
    },
    {
      "id": "real10-28",
      "number": 28,
      "domain": "secure",
      "tags": [
        "Amazon Cognito",
        "User Pool Groups",
        "Role-Based Access"
      ],
      "question": {
        "en": "A mobile app has regular users and premium users in a Cognito user pool. Premium users must be able to download files from a premium S3 prefix, while regular users must not, using temporary AWS credentials.\nWhich solution meets these requirements?",
        "ko": "모바일 앱의 Cognito 사용자 풀에 일반 사용자와 프리미엄 사용자가 있습니다. 임시 AWS 자격 증명을 써서 프리미엄 사용자는 프리미엄 S3 접두사의 파일을 받을 수 있고 일반 사용자는 받을 수 없어야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Put user pool groups with IAM roles (premium and regular) and have the identity pool assign the role from the token's group claim",
          "ko": "IAM 역할(프리미엄, 일반)을 연결한 사용자 풀 그룹을 두고, 자격 증명 풀이 토큰의 그룹 클레임으로 역할을 정하게 한다"
        },
        {
          "k": "B",
          "en": "Give all users the same role and check the plan in the app only",
          "ko": "모든 사용자에게 같은 역할을 주고 앱에서만 요금제를 확인한다"
        },
        {
          "k": "C",
          "en": "Create an IAM user for each premium customer",
          "ko": "프리미엄 고객마다 IAM 사용자를 만든다"
        },
        {
          "k": "D",
          "en": "Make the premium prefix public",
          "ko": "프리미엄 접두사를 공개한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**User pool groups** can carry an IAM role, and the **identity pool** can choose the role from the token (role-based access), so each group gets least-privilege credentials.",
        "ko": "**사용자 풀 그룹**에는 IAM 역할을 붙일 수 있고, **자격 증명 풀**이 토큰에서 역할을 고를 수 있어(역할 기반 접근) 그룹마다 최소 권한 자격 증명을 받습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Client-side checks can be bypassed.",
          "ko": "클라이언트 측 확인은 우회할 수 있습니다."
        },
        "C": {
          "en": "Does not scale and uses long-term credentials.",
          "ko": "확장되지 않고 장기 자격 증명을 씁니다."
        },
        "D": {
          "en": "Anyone could download premium files.",
          "ko": "누구나 프리미엄 파일을 받을 수 있습니다."
        }
      }
    },
    {
      "id": "real10-29",
      "number": 29,
      "domain": "performance",
      "tags": [
        "AWS DataSync",
        "Online Data Transfer",
        "NFS Migration"
      ],
      "question": {
        "en": "A company must copy 60 TB from an on-premises NFS server to Amazon EFS over a 10 Gbps Direct Connect link within a week, preserving metadata and verifying data integrity. A previous attempt with rsync was too slow.\nWhich solution should be used?",
        "ko": "회사는 온프레미스 NFS 서버의 60TB를 10Gbps Direct Connect로 1주일 안에 Amazon EFS에 복사해야 하며, 메타데이터를 보존하고 데이터 무결성을 검증해야 합니다. 이전에 rsync로 시도했지만 너무 느렸습니다.\n어떤 솔루션을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Snowcone",
          "ko": "AWS Snowcone"
        },
        {
          "k": "B",
          "en": "Run more rsync processes on a single thread",
          "ko": "단일 스레드로 rsync 프로세스를 더 돌린다"
        },
        {
          "k": "C",
          "en": "S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration"
        },
        {
          "k": "D",
          "en": "AWS DataSync with an agent on premises",
          "ko": "온프레미스 에이전트를 둔 AWS DataSync"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**DataSync** uses a parallel, optimized protocol to move data to EFS, FSx or S3, preserves metadata, and **verifies integrity**, often far faster than rsync over the same link.",
        "ko": "**DataSync**는 병렬화·최적화된 프로토콜로 EFS, FSx, S3로 데이터를 옮기고, 메타데이터를 보존하며 **무결성을 검증**해, 같은 회선에서 rsync보다 훨씬 빠른 경우가 많습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Too small for 60 TB.",
          "ko": "60TB에는 너무 작습니다."
        },
        "B": {
          "en": "Still slow and unmanaged.",
          "ko": "여전히 느리고 관리되지 않습니다."
        },
        "C": {
          "en": "Targets S3 uploads over the internet, not EFS.",
          "ko": "인터넷을 통한 S3 업로드용이지 EFS용이 아닙니다."
        }
      }
    },
    {
      "id": "real10-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "Amazon SQS",
        "ChangeMessageVisibility",
        "Variable Processing Time"
      ],
      "question": {
        "en": "Workers process SQS messages whose processing time varies from 10 seconds to 40 minutes. A fixed 45-minute visibility timeout delays retries of messages from crashed workers, while a short one causes duplicates for long jobs.\nWhich approach handles both cases?",
        "ko": "워커가 처리 시간이 10초에서 40분까지 다양한 SQS 메시지를 처리합니다. 45분 고정 가시성 제한 시간은 죽은 워커의 메시지 재시도를 늦추고, 짧게 두면 긴 작업에서 중복이 생깁니다.\n두 경우를 모두 처리하는 방식은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a FIFO queue",
          "ko": "FIFO 대기열을 쓴다"
        },
        {
          "k": "B",
          "en": "Set the visibility timeout to 12 hours",
          "ko": "가시성 제한 시간을 12시간으로 설정한다"
        },
        {
          "k": "C",
          "en": "Use long polling",
          "ko": "긴 폴링을 쓴다"
        },
        {
          "k": "D",
          "en": "Set a short initial visibility timeout and have workers periodically extend it with ChangeMessageVisibility while still working",
          "ko": "가시성 제한 시간을 짧게 두고, 워커가 작업하는 동안 ChangeMessageVisibility로 주기적으로 연장한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **heartbeat** that calls `ChangeMessageVisibility` keeps long jobs invisible while they run, and if the worker crashes, the short timeout expires quickly so the message is retried soon.",
        "ko": "`ChangeMessageVisibility`를 호출하는 **하트비트**는 긴 작업이 도는 동안 메시지를 계속 숨기고, 워커가 죽으면 짧은 제한 시간이 곧 끝나 메시지가 빨리 재시도됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not solve variable processing times.",
          "ko": "가변 처리 시간을 해결하지 못합니다."
        },
        "B": {
          "en": "Delays retries even more.",
          "ko": "재시도가 더 늦어집니다."
        },
        "C": {
          "en": "Affects receive behavior, not visibility.",
          "ko": "수신 동작에 관한 것이지 가시성과 무관합니다."
        }
      }
    },
    {
      "id": "real10-31",
      "number": 31,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon SQS",
        "Auto Scaling",
        "Backlog per Instance"
      ],
      "question": {
        "en": "A video processing service receives jobs through an API, and EC2 workers process each job in about 2 minutes. During bursts, the API times out because it processes jobs synchronously, and the worker fleet does not grow fast enough.\nWhich actions will improve performance? (Choose two.)",
        "ko": "영상 처리 서비스가 API로 작업을 받고, EC2 워커가 작업마다 약 2분씩 처리합니다. 급증 때 API가 작업을 동기 처리하느라 시간 초과가 나고, 워커 플릿은 충분히 빨리 늘지 않습니다.\n성능을 개선하는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the API timeout to 10 minutes",
          "ko": "API 제한 시간을 10분으로 늘린다"
        },
        {
          "k": "B",
          "en": "Have the API place jobs in an SQS queue and return immediately",
          "ko": "API가 작업을 SQS 대기열에 넣고 바로 응답하게 한다"
        },
        {
          "k": "C",
          "en": "Scale the worker Auto Scaling group on a backlog-per-instance metric (queue depth divided by running instances)",
          "ko": "인스턴스당 백로그 지표(대기열 깊이 ÷ 실행 인스턴스 수)로 워커 Auto Scaling 그룹을 조정한다"
        },
        {
          "k": "D",
          "en": "Scale the workers on network traffic",
          "ko": "네트워크 트래픽 기준으로 워커를 조정한다"
        },
        {
          "k": "E",
          "en": "Use a single larger worker",
          "ko": "더 큰 워커 하나를 쓴다"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": {
        "en": "**SQS** decouples the API from processing so requests return fast, and scaling on **backlog per instance** grows the worker fleet in proportion to waiting work.",
        "ko": "**SQS**가 API와 처리를 분리해 요청이 빨리 응답하고, **인스턴스당 백로그**로 조정하면 기다리는 작업량에 비례해 워커 플릿이 늘어납니다."
      },
      "why_wrong": {
        "A": {
          "en": "Clients still wait and time out elsewhere.",
          "ko": "클라이언트는 여전히 기다리고 다른 곳에서 시간 초과가 납니다."
        },
        "D": {
          "en": "Does not reflect queued work.",
          "ko": "대기 중인 작업량을 반영하지 않습니다."
        },
        "E": {
          "en": "No horizontal scaling.",
          "ko": "수평 확장이 없습니다."
        }
      }
    },
    {
      "id": "real10-32",
      "number": 32,
      "domain": "secure",
      "tags": [
        "Managed Prefix Lists",
        "Security Groups",
        "Centralized IP Management"
      ],
      "question": {
        "en": "The corporate office IP ranges change a few times a year and are referenced in about 300 security groups across many accounts. Updating each security group is slow and error-prone.\nWhich solution simplifies this?",
        "ko": "회사 사무실 IP 범위가 1년에 몇 번 바뀌고, 여러 계정의 보안 그룹 약 300개에서 참조됩니다. 보안 그룹마다 고치는 일은 느리고 실수하기 쉽습니다.\n이를 단순하게 만드는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a customer-managed prefix list with the office ranges, share it with AWS RAM, and reference it in the security groups",
          "ko": "사무실 범위로 고객 관리형 접두사 목록을 만들어 AWS RAM으로 공유하고, 보안 그룹에서 이를 참조한다"
        },
        {
          "k": "B",
          "en": "Use network ACLs instead",
          "ko": "대신 네트워크 ACL을 쓴다"
        },
        {
          "k": "C",
          "en": "Write a script that edits all 300 groups",
          "ko": "300개 그룹을 모두 고치는 스크립트를 작성한다"
        },
        {
          "k": "D",
          "en": "Allow 0.0.0.0/0",
          "ko": "0.0.0.0/0을 허용한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **managed prefix list** is a reusable set of CIDRs. Security groups that reference it pick up changes automatically, and **RAM** shares it across accounts.",
        "ko": "**관리형 접두사 목록**은 재사용할 수 있는 CIDR 묶음입니다. 이를 참조하는 보안 그룹은 변경을 자동으로 반영하고, **RAM**으로 계정 간 공유합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Same update problem, and stateless rules are harder.",
          "ko": "같은 갱신 문제가 있고 상태 비저장 규칙은 더 어렵습니다."
        },
        "C": {
          "en": "Still error-prone custom work.",
          "ko": "여전히 실수하기 쉬운 직접 작업입니다."
        },
        "D": {
          "en": "Opens access to everyone.",
          "ko": "모두에게 접근을 엽니다."
        }
      }
    },
    {
      "id": "real10-33",
      "number": 33,
      "domain": "cost",
      "tags": [
        "AWS Step Functions",
        "Express Workflows",
        "High-Volume Short Workflows"
      ],
      "question": {
        "en": "A Step Functions Standard workflow with 8 state transitions runs 50 million times a month. Each execution finishes in under 2 seconds and is idempotent. State transition charges dominate the bill.\nWhich change reduces cost the MOST?",
        "ko": "상태 전환이 8개인 Step Functions 표준 워크플로가 한 달에 5천만 번 실행됩니다. 실행마다 2초 안에 끝나고 멱등성이 있습니다. 상태 전환 요금이 청구서 대부분을 차지합니다.\n비용을 가장 많이 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Convert it to an Express workflow, which is billed by executions, duration and memory instead of state transitions",
          "ko": "상태 전환 대신 실행 횟수, 실행 시간, 메모리로 과금되는 Express 워크플로로 바꾼다"
        },
        {
          "k": "B",
          "en": "Run the workflow on EC2",
          "ko": "워크플로를 EC2에서 실행한다"
        },
        {
          "k": "C",
          "en": "Add Wait states",
          "ko": "Wait 상태를 추가한다"
        },
        {
          "k": "D",
          "en": "Split the workflow into more states",
          "ko": "워크플로를 더 많은 상태로 나눈다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Express workflows** suit high-volume, short (up to 5 minutes) executions and are priced per request and duration, typically far cheaper than Standard's per-transition pricing at this scale.",
        "ko": "**Express 워크플로**는 대량·단시간(최대 5분) 실행에 맞고, 요청 수와 실행 시간으로 과금되어 이 규모에서는 전환마다 과금되는 표준보다 보통 훨씬 쌉니다."
      },
      "why_wrong": {
        "B": {
          "en": "Adds servers to manage.",
          "ko": "관리할 서버가 생깁니다."
        },
        "C": {
          "en": "Adds transitions.",
          "ko": "전환이 늘어납니다."
        },
        "D": {
          "en": "Adds transitions and cost.",
          "ko": "전환과 비용이 늘어납니다."
        }
      }
    },
    {
      "id": "real10-34",
      "number": 34,
      "domain": "secure",
      "tags": [
        "AWS Organizations",
        "SCP Scope",
        "Management Account"
      ],
      "question": {
        "en": "A company attached an SCP that denies leaving approved Regions to the organization root. During testing, users in the management account can still launch resources in unapproved Regions.\nWhy?",
        "ko": "회사가 승인된 리전 밖 사용을 거부하는 SCP를 조직 루트에 붙였습니다. 테스트해 보니 관리 계정의 사용자는 여전히 승인되지 않은 리전에 리소스를 띄울 수 있습니다.\n왜 그렇습니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "SCPs take 24 hours to apply",
          "ko": "SCP가 적용되는 데 24시간이 걸린다"
        },
        {
          "k": "B",
          "en": "SCPs do not affect users or roles in the management account",
          "ko": "SCP는 관리 계정의 사용자나 역할에 영향을 주지 않는다"
        },
        {
          "k": "C",
          "en": "Region restrictions require IAM policies, not SCPs",
          "ko": "리전 제한에는 SCP가 아니라 IAM 정책이 필요하다"
        },
        {
          "k": "D",
          "en": "The SCP must also be attached to each user",
          "ko": "SCP를 사용자마다 붙여야 한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**SCPs never restrict the management account.** This is a key reason to keep workloads out of the management account.",
        "ko": "**SCP는 관리 계정을 제한하지 않습니다.** 관리 계정에 워크로드를 두지 말아야 하는 중요한 이유입니다."
      },
      "why_wrong": {
        "A": {
          "en": "SCPs apply quickly.",
          "ko": "SCP는 빠르게 적용됩니다."
        },
        "C": {
          "en": "SCPs are commonly used for Region restrictions.",
          "ko": "리전 제한에는 SCP를 흔히 씁니다."
        },
        "D": {
          "en": "SCPs attach to the root, OUs or accounts, not users.",
          "ko": "SCP는 루트, OU, 계정에 붙이며 사용자에게 붙이지 않습니다."
        }
      }
    },
    {
      "id": "real10-35",
      "number": 35,
      "domain": "resilient",
      "tags": [
        "AWS Backup",
        "Organizations Backup Policies",
        "Centralized Backup"
      ],
      "question": {
        "en": "A company has 120 accounts and finds that some teams forget to configure backups. It wants every account to automatically back up resources tagged backup=daily, with consistent retention, managed centrally.\nWhich solution meets this requirement?",
        "ko": "회사에는 계정이 120개 있고, 일부 팀은 백업 구성을 잊습니다. backup=daily 태그가 붙은 리소스를 모든 계정이 일관된 보존 기간으로 자동 백업하고, 이를 중앙에서 관리하길 원합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Ask each team to create a backup plan",
          "ko": "팀마다 백업 계획을 만들라고 요청한다"
        },
        {
          "k": "B",
          "en": "Use AWS Organizations backup policies that deploy AWS Backup plans selecting resources by tag",
          "ko": "태그로 리소스를 고르는 AWS Backup 계획을 배포하는 AWS Organizations 백업 정책을 쓴다"
        },
        {
          "k": "C",
          "en": "Use AWS Config rules to report missing backups",
          "ko": "AWS Config 규칙으로 누락된 백업을 보고한다"
        },
        {
          "k": "D",
          "en": "Run a Lambda function in each account to snapshot resources",
          "ko": "계정마다 Lambda 함수로 리소스 스냅샷을 만든다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Backup policies** in Organizations centrally define AWS Backup plans (schedules, retention, tag-based selection) that apply automatically to member accounts.",
        "ko": "Organizations의 **백업 정책**은 일정, 보존 기간, 태그 기반 선택을 담은 AWS Backup 계획을 중앙에서 정의해 멤버 계정에 자동으로 적용합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Relies on teams; the problem continues.",
          "ko": "팀에 의존하므로 문제가 계속됩니다."
        },
        "C": {
          "en": "Detects but does not create backups.",
          "ko": "감지할 뿐 백업을 만들지 않습니다."
        },
        "D": {
          "en": "Custom code in 120 accounts.",
          "ko": "120개 계정에 직접 코드를 둡니다."
        }
      }
    },
    {
      "id": "real10-36",
      "number": 36,
      "domain": "resilient",
      "tags": [
        "AWS Cloud Map",
        "Service Discovery",
        "Health Checking"
      ],
      "question": {
        "en": "Dozens of internal microservices on ECS call each other using hardcoded IP addresses in configuration files. When tasks are replaced, calls fail until someone updates the files.\nWhich solution provides resilient service discovery?",
        "ko": "ECS의 내부 마이크로서비스 수십 개가 구성 파일에 하드코딩한 IP 주소로 서로를 호출합니다. 작업이 교체되면 누군가 파일을 고칠 때까지 호출이 실패합니다.\n복원력 있는 서비스 검색을 제공하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a single larger task per service",
          "ko": "서비스마다 더 큰 작업 하나를 쓴다"
        },
        {
          "k": "B",
          "en": "Assign Elastic IPs to every task",
          "ko": "작업마다 탄력적 IP를 할당한다"
        },
        {
          "k": "C",
          "en": "Store IPs in an S3 file updated nightly",
          "ko": "매일 밤 갱신되는 S3 파일에 IP를 저장한다"
        },
        {
          "k": "D",
          "en": "Use ECS service discovery with AWS Cloud Map (or ECS Service Connect) so services resolve healthy task endpoints by name",
          "ko": "AWS Cloud Map을 쓰는 ECS 서비스 검색(또는 ECS Service Connect)으로 서비스가 이름으로 정상 작업 엔드포인트를 찾게 한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Cloud Map** registers tasks automatically as they start and stop, and returns only **healthy** endpoints, so callers always find current instances by name.",
        "ko": "**Cloud Map**은 작업이 시작·중지될 때 자동으로 등록·해제하고 **정상** 엔드포인트만 반환하므로, 호출자는 항상 이름으로 현재 인스턴스를 찾습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Single point of failure.",
          "ko": "단일 장애 지점입니다."
        },
        "B": {
          "en": "Tasks cannot use Elastic IPs this way, and it does not scale.",
          "ko": "작업은 이런 식으로 탄력적 IP를 쓸 수 없고 확장도 안 됩니다."
        },
        "C": {
          "en": "Stale for up to a day.",
          "ko": "최대 하루 동안 낡은 정보입니다."
        }
      }
    },
    {
      "id": "real10-37",
      "number": 37,
      "domain": "performance",
      "tags": [
        "Amazon S3",
        "Multi-Region Access Points",
        "Global Applications"
      ],
      "question": {
        "en": "A global application stores user files in S3 buckets in three Regions with replication between them. The team wants a single global endpoint that automatically routes each request to the bucket with the lowest latency for the client.\nWhich solution meets this requirement?",
        "ko": "글로벌 애플리케이션이 세 리전의 S3 버킷에 사용자 파일을 저장하고 서로 복제합니다. 팀은 요청마다 클라이언트에게 지연 시간이 가장 짧은 버킷으로 자동 라우팅하는 글로벌 엔드포인트 하나를 원합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "An S3 Multi-Region Access Point in front of the three buckets",
          "ko": "세 버킷 앞의 S3 다중 리전 액세스 포인트"
        },
        {
          "k": "B",
          "en": "Route 53 latency records pointing to bucket website endpoints",
          "ko": "버킷 웹 사이트 엔드포인트를 가리키는 Route 53 지연 시간 레코드"
        },
        {
          "k": "C",
          "en": "S3 Express One Zone",
          "ko": "S3 Express One Zone"
        },
        {
          "k": "D",
          "en": "S3 Transfer Acceleration on each bucket",
          "ko": "각 버킷의 S3 Transfer Acceleration"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Multi-Region Access Points** provide one global endpoint that uses the AWS global network to route S3 requests to the closest bucket, and can be combined with replication and failover controls.",
        "ko": "**다중 리전 액세스 포인트**는 AWS 글로벌 네트워크로 S3 요청을 가장 가까운 버킷에 보내는 글로벌 엔드포인트 하나를 제공하며, 복제와 장애 조치 제어와 함께 쓸 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Website endpoints do not support the S3 API or HTTPS directly.",
          "ko": "웹 사이트 엔드포인트는 S3 API나 HTTPS를 직접 지원하지 않습니다."
        },
        "C": {
          "en": "A single-AZ storage class.",
          "ko": "단일 AZ 스토리지 클래스입니다."
        },
        "D": {
          "en": "Speeds transfers to one bucket; no routing across buckets.",
          "ko": "버킷 하나로의 전송만 빨라질 뿐 버킷 간 라우팅이 없습니다."
        }
      }
    },
    {
      "id": "real10-38",
      "number": 38,
      "domain": "secure",
      "tags": [
        "Amazon EC2",
        "IMDSv2 Hop Limit",
        "Container Isolation"
      ],
      "question": {
        "en": "Containers running on EC2 container instances should use their own task roles, but a test shows that a container can read the EC2 instance role's credentials from the instance metadata service.\nWhich change blocks containers from reaching the instance metadata credentials?",
        "ko": "EC2 컨테이너 인스턴스에서 실행되는 컨테이너는 자기 작업 역할을 써야 하는데, 테스트해 보니 컨테이너가 인스턴스 메타데이터 서비스에서 EC2 인스턴스 역할 자격 증명을 읽을 수 있습니다.\n컨테이너가 인스턴스 메타데이터 자격 증명에 닿지 못하게 하는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Remove the instance role entirely",
          "ko": "인스턴스 역할을 완전히 제거한다"
        },
        {
          "k": "B",
          "en": "Require IMDSv2 and set the metadata response hop limit to 1 (for bridge-networked containers)",
          "ko": "IMDSv2를 필수로 하고 메타데이터 응답 홉 제한을 1로 설정한다(브리지 네트워크 컨테이너의 경우)"
        },
        {
          "k": "C",
          "en": "Use IMDSv1 only",
          "ko": "IMDSv1만 쓴다"
        },
        {
          "k": "D",
          "en": "Add a security group rule blocking 169.254.169.254",
          "ko": "169.254.169.254를 막는 보안 그룹 규칙을 추가한다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "With **IMDSv2** and a **hop limit of 1**, the token response cannot cross the extra network hop from a container's network namespace, so containers cannot obtain instance credentials.",
        "ko": "**IMDSv2**와 **홉 제한 1**을 쓰면 토큰 응답이 컨테이너 네트워크 네임스페이스의 추가 홉을 넘지 못해, 컨테이너가 인스턴스 자격 증명을 얻을 수 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "The ECS agent needs the instance role to work.",
          "ko": "ECS 에이전트가 동작하려면 인스턴스 역할이 필요합니다."
        },
        "C": {
          "en": "Less secure.",
          "ko": "덜 안전합니다."
        },
        "D": {
          "en": "Security groups do not filter metadata service traffic.",
          "ko": "보안 그룹은 메타데이터 서비스 트래픽을 거르지 않습니다."
        }
      }
    },
    {
      "id": "real10-39",
      "number": 39,
      "domain": "cost",
      "tags": [
        "Choose two",
        "AWS KMS",
        "Request Costs",
        "S3 Bucket Keys"
      ],
      "question": {
        "en": "An application uploads and reads billions of small objects in an S3 bucket encrypted with SSE-KMS, and also encrypts records locally with KMS data keys generated per record. KMS request charges are now larger than S3 storage costs.\nWhich actions will reduce KMS costs? (Choose two.)",
        "ko": "애플리케이션이 SSE-KMS로 암호화한 S3 버킷에 작은 객체 수십억 개를 올리고 읽으며, 레코드마다 KMS 데이터 키를 만들어 로컬에서 암호화도 합니다. 이제 KMS 요청 요금이 S3 스토리지 비용보다 큽니다.\nKMS 비용을 줄이는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable automatic key rotation",
          "ko": "자동 키 교체를 켠다"
        },
        {
          "k": "B",
          "en": "Use data key caching (for example with the AWS Encryption SDK) so data keys are reused within limits",
          "ko": "데이터 키 캐싱(예: AWS Encryption SDK)을 써서 정해진 한도 안에서 데이터 키를 재사용한다"
        },
        {
          "k": "C",
          "en": "Create a separate KMS key for every object",
          "ko": "객체마다 별도 KMS 키를 만든다"
        },
        {
          "k": "D",
          "en": "Enable S3 Bucket Keys on the bucket",
          "ko": "버킷에 S3 Bucket Key를 켠다"
        },
        {
          "k": "E",
          "en": "Use a multi-Region key",
          "ko": "다중 리전 키를 쓴다"
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": {
        "en": "**S3 Bucket Keys** let S3 use a bucket-level key to generate object data keys, cutting KMS calls by up to 99%. **Data key caching** reuses data keys for many records instead of calling KMS each time.",
        "ko": "**S3 Bucket Key**는 S3가 버킷 수준 키로 객체 데이터 키를 만들게 해 KMS 호출을 최대 99%까지 줄입니다. **데이터 키 캐싱**은 매번 KMS를 부르지 않고 여러 레코드에 데이터 키를 재사용합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not reduce requests.",
          "ko": "요청이 줄지 않습니다."
        },
        "C": {
          "en": "Adds key and request costs.",
          "ko": "키와 요청 비용이 늘어납니다."
        },
        "E": {
          "en": "Adds cost; unrelated.",
          "ko": "비용이 늘고 무관합니다."
        }
      }
    },
    {
      "id": "real10-40",
      "number": 40,
      "domain": "performance",
      "tags": [
        "EC2 Auto Scaling",
        "Warm Pools",
        "Slow Boot"
      ],
      "question": {
        "en": "Instances in an Auto Scaling group take 12 minutes to boot because the application loads a large dataset into memory at startup. During sudden spikes, scale-out is too slow.\nWhich feature reduces the time for new capacity to become ready?",
        "ko": "Auto Scaling 그룹의 인스턴스는 애플리케이션이 시작할 때 큰 데이터셋을 메모리에 올리느라 부팅에 12분이 걸립니다. 갑작스러운 급증 때 확장이 너무 느립니다.\n새 용량이 준비되는 시간을 줄이는 기능은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Simple scaling instead of target tracking",
          "ko": "대상 추적 대신 단순 조정"
        },
        {
          "k": "B",
          "en": "A larger cooldown period",
          "ko": "더 긴 휴지 기간"
        },
        {
          "k": "C",
          "en": "A warm pool of pre-initialized instances in a Stopped or Hibernated state",
          "ko": "중지 또는 최대 절전 상태로 미리 초기화한 인스턴스의 웜 풀"
        },
        {
          "k": "D",
          "en": "A longer health check grace period",
          "ko": "더 긴 상태 확인 유예 기간"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **warm pool** keeps instances that have already run their initialization. Bringing them into service skips the slow boot, and **hibernation** can even keep in-memory data.",
        "ko": "**웜 풀**은 초기화를 이미 마친 인스턴스를 보관합니다. 이들을 투입하면 느린 부팅을 건너뛰고, **최대 절전**이면 메모리 데이터까지 유지할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not shorten boot time.",
          "ko": "부팅 시간을 줄이지 못합니다."
        },
        "B": {
          "en": "Slows scaling further.",
          "ko": "확장이 더 느려집니다."
        },
        "D": {
          "en": "Only delays health checks.",
          "ko": "상태 확인만 늦춥니다."
        }
      }
    },
    {
      "id": "real10-41",
      "number": 41,
      "domain": "resilient",
      "tags": [
        "Application Load Balancer",
        "Weighted Target Groups",
        "Blue/Green Release"
      ],
      "question": {
        "en": "A team wants to release a new version behind an existing ALB by sending 10% of traffic to a new target group, then increasing gradually, and returning all traffic to the old version within seconds if errors rise. DNS changes must be avoided.\nWhich solution meets these requirements?",
        "ko": "팀은 기존 ALB 뒤에서 새 대상 그룹으로 트래픽 10%를 보내 새 버전을 출시하고, 점차 늘리며, 오류가 늘면 몇 초 안에 모든 트래픽을 옛 버전으로 돌리고 싶습니다. DNS 변경은 피해야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "An ALB listener rule that forwards to two weighted target groups (for example 90/10), adjusted as the release progresses",
          "ko": "가중치를 둔 대상 그룹 두 개(예: 90/10)로 전달하는 ALB 리스너 규칙을 두고, 출시 진행에 따라 조정한다"
        },
        {
          "k": "B",
          "en": "Sticky sessions on the old target group",
          "ko": "옛 대상 그룹의 고정 세션"
        },
        {
          "k": "C",
          "en": "Route 53 weighted records",
          "ko": "Route 53 가중치 레코드"
        },
        {
          "k": "D",
          "en": "A second ALB with a new DNS name",
          "ko": "새 DNS 이름의 두 번째 ALB"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Weighted target groups** let a single ALB listener rule split traffic by percentage; changing weights takes effect immediately without DNS caching delays.",
        "ko": "**가중치 대상 그룹**을 쓰면 ALB 리스너 규칙 하나로 트래픽을 비율대로 나눌 수 있고, 가중치 변경은 DNS 캐시 지연 없이 바로 적용됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Does not shift traffic.",
          "ko": "트래픽을 옮기지 않습니다."
        },
        "C": {
          "en": "DNS changes are cached by clients.",
          "ko": "DNS 변경은 클라이언트에 캐시됩니다."
        },
        "D": {
          "en": "Requires DNS changes.",
          "ko": "DNS 변경이 필요합니다."
        }
      }
    },
    {
      "id": "real10-42",
      "number": 42,
      "domain": "secure",
      "tags": [
        "Amazon GuardDuty",
        "Runtime Monitoring",
        "Container Threats"
      ],
      "question": {
        "en": "A company runs workloads on Amazon EKS and ECS on Fargate. It wants managed detection of runtime threats inside containers, such as crypto-mining processes and reverse shells, without building its own agents and rules.\nWhich solution meets these requirements?",
        "ko": "회사는 Amazon EKS와 Fargate 기반 ECS에서 워크로드를 운영합니다. 자체 에이전트와 규칙을 만들지 않고, 암호화폐 채굴 프로세스나 리버스 셸 같은 컨테이너 내부 런타임 위협을 관리형으로 탐지하고 싶습니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Config",
          "ko": "AWS Config"
        },
        {
          "k": "B",
          "en": "Amazon Inspector container image scanning only",
          "ko": "Amazon Inspector 컨테이너 이미지 스캔만"
        },
        {
          "k": "C",
          "en": "VPC Flow Logs with custom metric filters",
          "ko": "사용자 지정 지표 필터를 둔 VPC 흐름 로그"
        },
        {
          "k": "D",
          "en": "Amazon GuardDuty Runtime Monitoring for EKS and ECS (Fargate)",
          "ko": "EKS와 ECS(Fargate)용 Amazon GuardDuty Runtime Monitoring"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**GuardDuty Runtime Monitoring** uses a managed security agent to observe OS-level events (processes, file access, network connections) in containers and generates threat findings.",
        "ko": "**GuardDuty Runtime Monitoring**은 관리형 보안 에이전트로 컨테이너 안의 OS 수준 이벤트(프로세스, 파일 접근, 네트워크 연결)를 관찰해 위협 탐지 결과를 만듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Configuration compliance only.",
          "ko": "구성 규정 준수만 다룹니다."
        },
        "B": {
          "en": "Finds known vulnerabilities in images, not runtime behavior.",
          "ko": "이미지의 알려진 취약점을 찾을 뿐 런타임 동작은 아닙니다."
        },
        "C": {
          "en": "Cannot see processes inside containers.",
          "ko": "컨테이너 안 프로세스를 볼 수 없습니다."
        }
      }
    },
    {
      "id": "real10-43",
      "number": 43,
      "domain": "cost",
      "tags": [
        "AWS Lambda",
        "Power Tuning",
        "Memory Configuration"
      ],
      "question": {
        "en": "A company runs hundreds of Lambda functions, all with the default 128 MB memory. Some are CPU-bound and slow. The team wants a data-driven way to find, for each function, the memory size that gives the best cost or speed.\nWhich approach should be used?",
        "ko": "회사가 모두 기본 128MB 메모리인 Lambda 함수 수백 개를 운영합니다. 일부는 CPU 위주라 느립니다. 팀은 함수마다 비용이나 속도가 가장 좋은 메모리 크기를 데이터로 찾고 싶습니다.\n어떤 방식을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run AWS Lambda Power Tuning (and review AWS Compute Optimizer recommendations) to test memory sizes against cost and duration",
          "ko": "AWS Lambda Power Tuning을 실행해(그리고 AWS Compute Optimizer 권장 사항을 검토해) 메모리 크기별 비용과 실행 시간을 시험한다"
        },
        {
          "k": "B",
          "en": "Use provisioned concurrency",
          "ko": "프로비저닝된 동시성을 쓴다"
        },
        {
          "k": "C",
          "en": "Set every function to 10 GB",
          "ko": "모든 함수를 10GB로 설정한다"
        },
        {
          "k": "D",
          "en": "Keep 128 MB because it is the cheapest per millisecond",
          "ko": "밀리초당 가장 싸니 128MB를 유지한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Because CPU scales with memory, more memory can shorten duration enough to **lower total cost**. **Lambda Power Tuning** runs the function at several memory sizes and charts cost versus speed.",
        "ko": "CPU가 메모리에 비례하므로, 메모리를 늘리면 실행 시간이 줄어 **총비용이 낮아질** 수 있습니다. **Lambda Power Tuning**은 여러 메모리 크기로 함수를 돌려 비용과 속도를 비교해 줍니다."
      },
      "why_wrong": {
        "B": {
          "en": "Adds cost and does not tune memory.",
          "ko": "비용이 늘고 메모리를 조정하지 않습니다."
        },
        "C": {
          "en": "Wastes money for most functions.",
          "ko": "대부분 함수에서 돈을 낭비합니다."
        },
        "D": {
          "en": "Longer runtimes can make it more expensive overall.",
          "ko": "실행 시간이 길어져 오히려 더 비쌀 수 있습니다."
        }
      }
    },
    {
      "id": "real10-44",
      "number": 44,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Kinesis Client Library",
        "Checkpointing",
        "Consumer Fleet"
      ],
      "question": {
        "en": "A Kinesis consumer application runs on a single EC2 instance. When it crashes, processing stops, and after a restart it reprocesses data from the start of the retention window.\nWhich actions will make consumption resilient? (Choose two.)",
        "ko": "Kinesis 소비자 애플리케이션이 EC2 인스턴스 하나에서 실행됩니다. 죽으면 처리가 멈추고, 재시작하면 보존 기간 처음부터 데이터를 다시 처리합니다.\n소비를 복원력 있게 만드는 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Run multiple consumer workers in an Auto Scaling group across AZs so leases are rebalanced if a worker fails",
          "ko": "워커가 죽으면 임대가 재분배되도록 여러 AZ의 Auto Scaling 그룹에서 소비자 워커를 여러 대 실행한다"
        },
        {
          "k": "B",
          "en": "Reduce the stream's retention to 1 hour",
          "ko": "스트림 보존 기간을 1시간으로 줄인다"
        },
        {
          "k": "C",
          "en": "Read from TRIM_HORIZON on every restart",
          "ko": "재시작마다 TRIM_HORIZON부터 읽는다"
        },
        {
          "k": "D",
          "en": "Use a larger single instance",
          "ko": "더 큰 인스턴스 하나를 쓴다"
        },
        {
          "k": "E",
          "en": "Use the Kinesis Client Library (KCL), which checkpoints progress per shard in a DynamoDB lease table",
          "ko": "샤드별 진행 상황을 DynamoDB 임대 테이블에 체크포인트하는 Kinesis Client Library(KCL)를 쓴다"
        }
      ],
      "answer": [
        "A",
        "E"
      ],
      "explanation": {
        "en": "**KCL checkpoints** let a restarted worker resume from where it stopped, and **multiple workers** across AZs take over leases of a failed worker automatically.",
        "ko": "**KCL 체크포인트**로 재시작한 워커가 멈춘 지점부터 이어 가고, 여러 AZ의 **여러 워커**가 죽은 워커의 임대를 자동으로 넘겨받습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Increases data loss risk.",
          "ko": "데이터 유실 위험이 커집니다."
        },
        "C": {
          "en": "That is the current reprocessing problem.",
          "ko": "그게 바로 지금의 재처리 문제입니다."
        },
        "D": {
          "en": "Still a single point of failure.",
          "ko": "여전히 단일 장애 지점입니다."
        }
      }
    },
    {
      "id": "real10-45",
      "number": 45,
      "domain": "secure",
      "tags": [
        "Elastic Load Balancing",
        "ALB Access Logs",
        "Request Auditing"
      ],
      "question": {
        "en": "After a suspected attack on a public web application behind an Application Load Balancer, the security team needs details of every request: client IP, request path, response code and latency for the past week.\nWhat should have been enabled?",
        "ko": "ALB 뒤 공개 웹 애플리케이션에 공격이 의심된 뒤, 보안팀은 지난 1주일간 모든 요청의 클라이언트 IP, 요청 경로, 응답 코드, 지연 시간 같은 세부 정보가 필요합니다.\n무엇이 켜져 있어야 했습니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "CloudTrail management events",
          "ko": "CloudTrail 관리 이벤트"
        },
        {
          "k": "B",
          "en": "ALB access logs delivered to S3",
          "ko": "S3로 전달되는 ALB 액세스 로그"
        },
        {
          "k": "C",
          "en": "Amazon Inspector",
          "ko": "Amazon Inspector"
        },
        {
          "k": "D",
          "en": "AWS Config",
          "ko": "AWS Config"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**ALB access logs** capture detailed information about each request (client IP, path, status codes, latencies, TLS details) and are delivered to S3 for analysis with Athena.",
        "ko": "**ALB 액세스 로그**는 요청마다 클라이언트 IP, 경로, 상태 코드, 지연 시간, TLS 정보 같은 세부 정보를 기록해 S3로 보내며, Athena로 분석할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Records API calls to AWS, not web requests.",
          "ko": "AWS API 호출 기록이지 웹 요청이 아닙니다."
        },
        "C": {
          "en": "Vulnerability scanning.",
          "ko": "취약점 스캔입니다."
        },
        "D": {
          "en": "Tracks configuration changes.",
          "ko": "구성 변경을 추적합니다."
        }
      }
    },
    {
      "id": "real10-46",
      "number": 46,
      "domain": "performance",
      "tags": [
        "Amazon Redshift",
        "RA3 Managed Storage",
        "Compute and Storage Scaling"
      ],
      "question": {
        "en": "A Redshift cluster of DC2 nodes stores 90 TB and keeps adding nodes only to gain storage, even though CPU utilization is low.\nWhich change lets the team scale compute and storage independently?",
        "ko": "DC2 노드로 된 Redshift 클러스터가 90TB를 저장하며, CPU 사용률은 낮은데도 저장 공간 때문에 계속 노드를 추가합니다.\n컴퓨팅과 스토리지를 따로 확장하게 하는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use concurrency scaling",
          "ko": "동시성 확장을 쓴다"
        },
        {
          "k": "B",
          "en": "Migrate to RA3 nodes with Redshift Managed Storage",
          "ko": "Redshift 관리형 스토리지를 쓰는 RA3 노드로 옮긴다"
        },
        {
          "k": "C",
          "en": "Add more DC2 nodes",
          "ko": "DC2 노드를 더 추가한다"
        },
        {
          "k": "D",
          "en": "Enable short query acceleration",
          "ko": "짧은 쿼리 가속을 켠다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**RA3 nodes** use **Redshift Managed Storage**, which scales storage separately (backed by S3 with local SSD caching), so you size nodes for compute only.",
        "ko": "**RA3 노드**는 S3 기반에 로컬 SSD 캐시를 둔 **Redshift 관리형 스토리지**로 스토리지를 따로 확장하므로, 노드는 컴퓨팅 기준으로만 정하면 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds query capacity, not storage.",
          "ko": "쿼리 용량을 늘릴 뿐 스토리지가 아닙니다."
        },
        "C": {
          "en": "Same coupled scaling.",
          "ko": "같은 결합 확장입니다."
        },
        "D": {
          "en": "Prioritizes short queries only.",
          "ko": "짧은 쿼리만 우선합니다."
        }
      }
    },
    {
      "id": "real10-47",
      "number": 47,
      "domain": "cost",
      "tags": [
        "AWS Cost Optimization Hub",
        "Consolidated Recommendations",
        "Organizations"
      ],
      "question": {
        "en": "A FinOps team wants one place that gathers and deduplicates cost-saving recommendations (rightsizing, idle resources, Savings Plans, Graviton migration) across all accounts and Regions in the organization, and estimates the savings of each.\nWhich service meets this requirement?",
        "ko": "FinOps 팀은 조직의 모든 계정과 리전에서 비용 절감 권장 사항(크기 조정, 유휴 리소스, Savings Plans, Graviton 전환)을 모으고 중복을 없애며, 각각의 절감액을 추정해 주는 한곳을 원합니다.\n이를 충족하는 서비스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Pricing Calculator",
          "ko": "AWS 요금 계산기"
        },
        {
          "k": "B",
          "en": "AWS Budgets",
          "ko": "AWS Budgets"
        },
        {
          "k": "C",
          "en": "AWS Config",
          "ko": "AWS Config"
        },
        {
          "k": "D",
          "en": "AWS Cost Optimization Hub",
          "ko": "AWS Cost Optimization Hub"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Cost Optimization Hub** consolidates and deduplicates recommendations from services such as Compute Optimizer and Savings Plans across accounts and Regions, with estimated savings.",
        "ko": "**Cost Optimization Hub**는 Compute Optimizer와 Savings Plans 등에서 나온 권장 사항을 계정과 리전 전체에서 모으고 중복을 없애며, 예상 절감액을 보여 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Estimates planned architectures.",
          "ko": "계획한 아키텍처의 비용을 추정합니다."
        },
        "B": {
          "en": "Tracks spend against budgets.",
          "ko": "예산 대비 지출을 추적합니다."
        },
        "C": {
          "en": "Configuration compliance.",
          "ko": "구성 규정 준수입니다."
        }
      }
    },
    {
      "id": "real10-48",
      "number": 48,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Key Policy",
        "IAM Policy Delegation"
      ],
      "question": {
        "en": "An administrator created a customer managed KMS key with a key policy that lists only one specific IAM role. Later, an IAM policy granting kms:Decrypt on the key was attached to another role, but that role still gets AccessDenied.\nWhy?",
        "ko": "관리자가 특정 IAM 역할 하나만 나열한 키 정책으로 고객 관리형 KMS 키를 만들었습니다. 나중에 그 키에 kms:Decrypt를 허용하는 IAM 정책을 다른 역할에 붙였지만 여전히 AccessDenied가 납니다.\n왜 그렇습니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "KMS keys cannot be used by roles",
          "ko": "KMS 키는 역할이 쓸 수 없다"
        },
        {
          "k": "B",
          "en": "IAM policies are evaluated only after 24 hours",
          "ko": "IAM 정책은 24시간 뒤에야 평가된다"
        },
        {
          "k": "C",
          "en": "IAM policies grant KMS access only if the key policy allows the account (for example the default statement that enables IAM policies for the account root)",
          "ko": "키 정책이 계정을 허용할 때만(예: 계정 루트에 IAM 정책을 활성화하는 기본 문) IAM 정책이 KMS 접근을 줄 수 있다"
        },
        {
          "k": "D",
          "en": "The key must be rotated first",
          "ko": "먼저 키를 교체해야 한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "For KMS, the **key policy is the primary authority**. IAM policies are effective only when the key policy delegates to the account, typically through the default statement granting `arn:aws:iam::<account>:root` access.",
        "ko": "KMS에서는 **키 정책이 1차 권한**입니다. IAM 정책은 키 정책이 계정에 위임할 때만 효력이 있으며, 보통 `arn:aws:iam::<계정>:root`에 접근을 주는 기본 문을 통해서입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Roles commonly use KMS keys.",
          "ko": "역할은 KMS 키를 흔히 씁니다."
        },
        "B": {
          "en": "Policies take effect quickly.",
          "ko": "정책은 빠르게 적용됩니다."
        },
        "D": {
          "en": "Rotation is unrelated.",
          "ko": "교체와 무관합니다."
        }
      }
    },
    {
      "id": "real10-49",
      "number": 49,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Amazon CloudFront",
        "Origin Access Control",
        "SSE-KMS"
      ],
      "question": {
        "en": "A private S3 bucket encrypted with SSE-KMS using a customer managed key is the origin of a CloudFront distribution with origin access control (OAC). Viewers receive 403 errors for every object.\nWhich actions are required? (Choose two.)",
        "ko": "고객 관리형 키로 SSE-KMS 암호화된 비공개 S3 버킷이 원본 액세스 제어(OAC)를 쓰는 CloudFront 배포의 원본입니다. 뷰어가 모든 객체에서 403 오류를 받습니다.\n어떤 작업이 필요합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Switch to an origin access identity (OAI)",
          "ko": "원본 액세스 ID(OAI)로 바꾼다"
        },
        {
          "k": "B",
          "en": "Allow the cloudfront.amazonaws.com service principal s3:GetObject in the bucket policy, with an AWS:SourceArn condition for the distribution",
          "ko": "버킷 정책에서 배포에 대한 AWS:SourceArn 조건과 함께 cloudfront.amazonaws.com 서비스 보안 주체에 s3:GetObject를 허용한다"
        },
        {
          "k": "C",
          "en": "Disable bucket encryption",
          "ko": "버킷 암호화를 끈다"
        },
        {
          "k": "D",
          "en": "Make the bucket public",
          "ko": "버킷을 공개한다"
        },
        {
          "k": "E",
          "en": "Allow the cloudfront.amazonaws.com service principal kms:Decrypt in the KMS key policy, with the same AWS:SourceArn condition",
          "ko": "KMS 키 정책에서 같은 AWS:SourceArn 조건과 함께 cloudfront.amazonaws.com 서비스 보안 주체에 kms:Decrypt를 허용한다"
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "With **OAC**, CloudFront signs requests as its service principal. It needs **s3:GetObject** in the bucket policy and, for SSE-KMS objects, **kms:Decrypt** in the key policy, both scoped to the distribution ARN.",
        "ko": "**OAC**에서 CloudFront는 서비스 보안 주체로 요청에 서명합니다. 버킷 정책의 **s3:GetObject**와, SSE-KMS 객체라면 키 정책의 **kms:Decrypt**가 필요하며, 둘 다 배포 ARN으로 범위를 정합니다."
      },
      "why_wrong": {
        "A": {
          "en": "OAI is legacy and does not support SSE-KMS.",
          "ko": "OAI는 구형이며 SSE-KMS를 지원하지 않습니다."
        },
        "C": {
          "en": "Violates encryption requirements.",
          "ko": "암호화 요구 사항을 어깁니다."
        },
        "D": {
          "en": "Defeats the purpose of a private origin.",
          "ko": "비공개 원본의 목적이 사라집니다."
        }
      }
    },
    {
      "id": "real10-50",
      "number": 50,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Amazon S3",
        "Versioning",
        "Cross-Region Replication"
      ],
      "question": {
        "en": "A company stores irreplaceable design files in a single S3 bucket. It must be able to recover from both accidental overwrites or deletions by users and a Region-wide outage.\nWhich actions should be taken? (Choose two.)",
        "ko": "회사는 대체할 수 없는 설계 파일을 S3 버킷 하나에 저장합니다. 사용자의 실수 덮어쓰기·삭제와 리전 전체 장애 둘 다에서 복구할 수 있어야 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Configure S3 Cross-Region Replication to a bucket in another Region",
          "ko": "다른 리전 버킷으로 S3 리전 간 복제를 구성한다"
        },
        {
          "k": "B",
          "en": "Enable S3 Transfer Acceleration",
          "ko": "S3 Transfer Acceleration을 켠다"
        },
        {
          "k": "C",
          "en": "Move the files to S3 One Zone-IA",
          "ko": "파일을 S3 One Zone-IA로 옮긴다"
        },
        {
          "k": "D",
          "en": "Enable server access logging",
          "ko": "서버 액세스 로깅을 켠다"
        },
        {
          "k": "E",
          "en": "Enable S3 Versioning on the bucket",
          "ko": "버킷에 S3 버전 관리를 켠다"
        }
      ],
      "answer": [
        "A",
        "E"
      ],
      "explanation": {
        "en": "**Versioning** keeps previous versions after overwrites and deletes, and **Cross-Region Replication** (which requires versioning) keeps a copy in another Region.",
        "ko": "**버전 관리**는 덮어쓰기와 삭제 후에도 이전 버전을 남기고, **리전 간 복제**(버전 관리 필요)는 다른 리전에 사본을 둡니다."
      },
      "why_wrong": {
        "B": {
          "en": "Speeds uploads only.",
          "ko": "업로드만 빨라집니다."
        },
        "C": {
          "en": "Reduces resilience.",
          "ko": "복원력이 낮아집니다."
        },
        "D": {
          "en": "Records requests; does not protect data.",
          "ko": "요청을 기록할 뿐 데이터를 보호하지 않습니다."
        }
      }
    },
    {
      "id": "real10-51",
      "number": 51,
      "domain": "performance",
      "tags": [
        "Amazon Kinesis Data Streams",
        "Multiple Consumers",
        "Ordered Replay"
      ],
      "question": {
        "en": "Clickstream events must be processed by three independent applications (real-time dashboard, fraud detection, and archiving), each reading the same events in order per user, and the archiving job sometimes needs to reread the last 24 hours.\nWhich service fits BEST?",
        "ko": "클릭스트림 이벤트를 독립 애플리케이션 세 개(실시간 대시보드, 사기 탐지, 보관)가 처리해야 합니다. 각자 같은 이벤트를 사용자별 순서대로 읽어야 하고, 보관 작업은 가끔 최근 24시간을 다시 읽어야 합니다.\n가장 알맞은 서비스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon SQS FIFO queue with one consumer",
          "ko": "소비자 하나를 둔 Amazon SQS FIFO 대기열"
        },
        {
          "k": "B",
          "en": "Amazon SNS",
          "ko": "Amazon SNS"
        },
        {
          "k": "C",
          "en": "Amazon SQS standard queue",
          "ko": "Amazon SQS 표준 대기열"
        },
        {
          "k": "D",
          "en": "Amazon Kinesis Data Streams",
          "ko": "Amazon Kinesis Data Streams"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Kinesis Data Streams** lets many consumers read the **same records independently**, keeps **per-partition-key order**, and retains data so consumers can **replay**.",
        "ko": "**Kinesis Data Streams**는 여러 소비자가 **같은 레코드를 독립적으로** 읽게 하고, **파티션 키별 순서**를 지키며, 데이터를 보존해 소비자가 **다시 읽을** 수 있게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Messages are deleted after processing; no independent consumers.",
          "ko": "처리 후 메시지가 삭제되고 독립 소비자가 없습니다."
        },
        "B": {
          "en": "No retention or replay.",
          "ko": "보존이나 재생이 없습니다."
        },
        "C": {
          "en": "A message is consumed by one consumer and deleted; no ordering.",
          "ko": "메시지는 소비자 하나가 받고 삭제되며 순서가 없습니다."
        }
      }
    },
    {
      "id": "real10-52",
      "number": 52,
      "domain": "resilient",
      "tags": [
        "Route 53 Resolver DNS Firewall",
        "Fail-Open Configuration",
        "Availability Trade-off"
      ],
      "question": {
        "en": "A company uses Route 53 Resolver DNS Firewall to block malicious domains. Leadership decides that if DNS Firewall itself becomes impaired, availability of DNS resolution is more important than filtering.\nWhich setting supports this decision?",
        "ko": "회사는 Route 53 Resolver DNS Firewall로 악성 도메인을 차단합니다. 경영진은 DNS Firewall 자체가 손상되면 필터링보다 DNS 확인의 가용성이 더 중요하다고 결정했습니다.\n이 결정을 뒷받침하는 설정은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Remove all rule groups",
          "ko": "모든 규칙 그룹을 제거한다"
        },
        {
          "k": "B",
          "en": "Use fail closed",
          "ko": "실패 시 닫힘(fail closed)을 쓴다"
        },
        {
          "k": "C",
          "en": "Enable fail open on the VPC's DNS Firewall configuration",
          "ko": "VPC의 DNS Firewall 구성에서 실패 시 열림(fail open)을 켠다"
        },
        {
          "k": "D",
          "en": "Disable DNS resolution in the VPC",
          "ko": "VPC에서 DNS 확인을 끈다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "With **fail open**, queries are allowed through if DNS Firewall cannot evaluate them, favoring availability; **fail closed** blocks queries, favoring security.",
        "ko": "**실패 시 열림**이면 DNS Firewall이 쿼리를 평가하지 못할 때 통과시켜 가용성을 우선하고, **실패 시 닫힘**이면 쿼리를 막아 보안을 우선합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Removes protection entirely.",
          "ko": "보호가 완전히 사라집니다."
        },
        "B": {
          "en": "Prioritizes security over availability.",
          "ko": "가용성보다 보안을 우선합니다."
        },
        "D": {
          "en": "Breaks all name resolution.",
          "ko": "모든 이름 확인이 깨집니다."
        }
      }
    },
    {
      "id": "real10-53",
      "number": 53,
      "domain": "performance",
      "tags": [
        "Amazon DynamoDB",
        "Parallel Scan",
        "Full Table Processing"
      ],
      "question": {
        "en": "A nightly job must read every item in a 2 TB DynamoDB table with plenty of provisioned read capacity, but a single sequential Scan takes too long to finish within the window.\nWhich approach speeds up the job?",
        "ko": "야간 작업이 읽기 용량이 넉넉한 2TB DynamoDB 테이블의 모든 항목을 읽어야 하지만, 순차 Scan 하나로는 시간 안에 끝나지 않습니다.\n작업을 빠르게 하는 방식은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use strongly consistent reads",
          "ko": "강력한 일관성 읽기를 쓴다"
        },
        {
          "k": "B",
          "en": "Add a GSI",
          "ko": "GSI를 추가한다"
        },
        {
          "k": "C",
          "en": "Use a parallel scan with multiple workers, each scanning a different Segment out of TotalSegments",
          "ko": "여러 워커가 TotalSegments 중 서로 다른 Segment를 스캔하는 병렬 스캔을 쓴다"
        },
        {
          "k": "D",
          "en": "Lower the page size",
          "ko": "페이지 크기를 줄인다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **parallel scan** splits the table into logical **segments** that workers read concurrently, using the available throughput to finish much faster.",
        "ko": "**병렬 스캔**은 테이블을 논리 **세그먼트**로 나눠 워커들이 동시에 읽게 하므로, 가용 처리량을 써서 훨씬 빨리 끝냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Costs more and is not faster.",
          "ko": "비용이 더 들고 빠르지도 않습니다."
        },
        "B": {
          "en": "Does not speed up reading all items.",
          "ko": "모든 항목 읽기를 빠르게 하지 않습니다."
        },
        "D": {
          "en": "More round trips; slower.",
          "ko": "왕복이 늘어 더 느립니다."
        }
      }
    },
    {
      "id": "real10-54",
      "number": 54,
      "domain": "cost",
      "tags": [
        "Amazon SageMaker",
        "SageMaker Savings Plans",
        "ML Inference"
      ],
      "question": {
        "en": "A company runs SageMaker real-time inference endpoints and training jobs continuously, and expects to keep at least $20 per hour of SageMaker usage for the next 3 years, though instance types and Regions may change.\nWhich purchasing option reduces cost the MOST?",
        "ko": "회사는 SageMaker 실시간 추론 엔드포인트와 학습 작업을 계속 운영하며, 앞으로 3년간 시간당 최소 20달러의 SageMaker 사용량을 유지할 것으로 예상합니다. 다만 인스턴스 유형과 리전은 바뀔 수 있습니다.\n비용을 가장 많이 줄이는 구매 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "EC2 Instance Savings Plans",
          "ko": "EC2 Instance Savings Plans"
        },
        {
          "k": "B",
          "en": "Compute Savings Plans",
          "ko": "Compute Savings Plans"
        },
        {
          "k": "C",
          "en": "SageMaker Savings Plans with a 3-year term",
          "ko": "3년 약정 SageMaker Savings Plans"
        },
        {
          "k": "D",
          "en": "EC2 Reserved Instances",
          "ko": "EC2 예약 인스턴스"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**SageMaker Savings Plans** apply to eligible SageMaker ML instance usage across instance families, sizes and Regions. Compute Savings Plans and EC2 RIs do not cover SageMaker instances.",
        "ko": "**SageMaker Savings Plans**는 인스턴스 패밀리, 크기, 리전과 관계없이 적격 SageMaker ML 인스턴스 사용량에 적용됩니다. Compute Savings Plans와 EC2 RI는 SageMaker 인스턴스를 다루지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not apply to SageMaker.",
          "ko": "SageMaker에 적용되지 않습니다."
        },
        "B": {
          "en": "Covers EC2, Fargate and Lambda, not SageMaker.",
          "ko": "EC2, Fargate, Lambda용이지 SageMaker용이 아닙니다."
        },
        "D": {
          "en": "Does not apply to SageMaker.",
          "ko": "SageMaker에 적용되지 않습니다."
        }
      }
    },
    {
      "id": "real10-55",
      "number": 55,
      "domain": "secure",
      "tags": [
        "AWS Organizations",
        "Centralized Root Access",
        "Member Account Root Credentials"
      ],
      "question": {
        "en": "A company with 300 member accounts wants to remove long-term root user credentials (passwords, access keys, MFA devices) from member accounts and perform the few tasks that need root centrally from the management or delegated administrator account.\nWhich feature meets this requirement?",
        "ko": "멤버 계정이 300개인 회사가 멤버 계정의 장기 루트 사용자 자격 증명(암호, 액세스 키, MFA 장치)을 없애고, 루트가 필요한 몇 가지 작업은 관리 계정이나 위임 관리자 계정에서 중앙으로 처리하려 합니다.\n이를 충족하는 기능은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "IAM Identity Center permission sets",
          "ko": "IAM Identity Center 권한 세트"
        },
        {
          "k": "B",
          "en": "Centralized root access management in IAM for AWS Organizations, using privileged root sessions",
          "ko": "권한 있는 루트 세션을 쓰는 AWS Organizations용 IAM 중앙 루트 접근 관리"
        },
        {
          "k": "C",
          "en": "Rotate each root password every 90 days",
          "ko": "루트 암호를 90일마다 교체한다"
        },
        {
          "k": "D",
          "en": "An SCP that denies all root actions",
          "ko": "모든 루트 작업을 거부하는 SCP"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Centralized root access** lets security teams delete member accounts' root credentials and run specific root-only tasks through short-lived **privileged root sessions** from a central account.",
        "ko": "**중앙 루트 접근 관리**를 쓰면 보안팀이 멤버 계정의 루트 자격 증명을 지우고, 중앙 계정에서 짧은 **권한 있는 루트 세션**으로 루트 전용 작업을 실행할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Do not provide root-level tasks or remove root credentials.",
          "ko": "루트 수준 작업을 제공하거나 루트 자격 증명을 없애지 못합니다."
        },
        "C": {
          "en": "Credentials still exist in every account.",
          "ko": "자격 증명이 여전히 모든 계정에 있습니다."
        },
        "D": {
          "en": "Blocks root use but leaves credentials in place and prevents needed root tasks.",
          "ko": "루트 사용은 막지만 자격 증명은 남고, 필요한 루트 작업도 막힙니다."
        }
      }
    },
    {
      "id": "real10-56",
      "number": 56,
      "domain": "resilient",
      "tags": [
        "Amazon EC2",
        "System Status Checks",
        "Host Failure"
      ],
      "question": {
        "en": "An EBS-backed EC2 instance fails its system status check because of a problem with the underlying host. The instance is not in an Auto Scaling group.\nWhat is the fastest way to recover it manually?",
        "ko": "EBS 기반 EC2 인스턴스가 기반 호스트 문제로 시스템 상태 확인에 실패합니다. 인스턴스는 Auto Scaling 그룹에 속해 있지 않습니다.\n수동으로 가장 빠르게 복구하는 방법은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Detach the root volume",
          "ko": "루트 볼륨을 분리한다"
        },
        {
          "k": "B",
          "en": "Change the instance's security group",
          "ko": "인스턴스 보안 그룹을 바꾼다"
        },
        {
          "k": "C",
          "en": "Stop and then start the instance so it moves to healthy hardware",
          "ko": "인스턴스를 중지했다 시작해 정상 하드웨어로 옮긴다"
        },
        {
          "k": "D",
          "en": "Reboot the instance",
          "ko": "인스턴스를 재부팅한다"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "System status check failures mean host problems. **Stop and start** places an EBS-backed instance on new hardware (a reboot stays on the same host). A CloudWatch recover action can automate this.",
        "ko": "시스템 상태 확인 실패는 호스트 문제를 뜻합니다. **중지 후 시작**하면 EBS 기반 인스턴스가 새 하드웨어에 올라갑니다(재부팅은 같은 호스트에 머묾). CloudWatch 복구 작업으로 자동화할 수도 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not address the host issue.",
          "ko": "호스트 문제를 해결하지 못합니다."
        },
        "B": {
          "en": "Unrelated.",
          "ko": "무관합니다."
        },
        "D": {
          "en": "Stays on the faulty host.",
          "ko": "고장 난 호스트에 그대로 남습니다."
        }
      }
    },
    {
      "id": "real10-57",
      "number": 57,
      "domain": "secure",
      "tags": [
        "AWS Systems Manager",
        "Session Manager Logging",
        "Audit"
      ],
      "question": {
        "en": "Administrators use Session Manager to access production instances. Auditors require a record of every command typed and its output for each session, kept for one year.\nWhich configuration meets this requirement?",
        "ko": "관리자는 Session Manager로 운영 인스턴스에 접근합니다. 감사인은 세션마다 입력한 모든 명령과 그 출력 기록을 1년간 보관하기를 요구합니다.\n이를 충족하는 구성은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Rely on CloudTrail StartSession events only",
          "ko": "CloudTrail StartSession 이벤트에만 의존한다"
        },
        {
          "k": "B",
          "en": "Enable VPC Flow Logs",
          "ko": "VPC 흐름 로그를 켠다"
        },
        {
          "k": "C",
          "en": "Install a keylogger on each instance",
          "ko": "인스턴스마다 키로거를 설치한다"
        },
        {
          "k": "D",
          "en": "Enable Session Manager session logging to an S3 bucket (and/or CloudWatch Logs) with a one-year retention policy",
          "ko": "1년 보존 정책을 둔 S3 버킷(그리고/또는 CloudWatch Logs)으로 Session Manager 세션 로깅을 켠다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Session Manager** can stream or upload **session logs** (commands and output) to **S3** or **CloudWatch Logs**, where retention can be set; CloudTrail records only that a session started.",
        "ko": "**Session Manager**는 **세션 로그**(명령과 출력)를 **S3**나 **CloudWatch Logs**로 스트리밍하거나 올릴 수 있고, 거기서 보존 기간을 정합니다. CloudTrail은 세션이 시작되었다는 사실만 기록합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not capture commands or output.",
          "ko": "명령과 출력을 기록하지 않습니다."
        },
        "B": {
          "en": "Network metadata, not commands.",
          "ko": "네트워크 메타데이터이지 명령 기록이 아닙니다."
        },
        "C": {
          "en": "Unmanaged and inappropriate.",
          "ko": "관리되지 않고 부적절합니다."
        }
      }
    },
    {
      "id": "real10-58",
      "number": 58,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon OpenSearch Service",
        "DynamoDB Zero-ETL",
        "Search"
      ],
      "question": {
        "en": "A product catalog is stored in DynamoDB. Users need full-text search with relevance ranking and fuzzy matching, and search results must reflect catalog changes within seconds, without the team writing or operating custom sync code.\nWhich actions should be taken? (Choose two.)",
        "ko": "상품 카탈로그가 DynamoDB에 있습니다. 사용자는 관련도 순위와 퍼지 매칭이 있는 전문 검색이 필요하고, 검색 결과는 팀이 직접 동기화 코드를 작성·운영하지 않고도 몇 초 안에 카탈로그 변경을 반영해야 합니다.\n어떤 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Use the DynamoDB zero-ETL integration with OpenSearch Service (OpenSearch Ingestion) to sync changes",
          "ko": "DynamoDB와 OpenSearch Service 간 제로 ETL 통합(OpenSearch Ingestion)으로 변경을 동기화한다"
        },
        {
          "k": "B",
          "en": "Enable DAX",
          "ko": "DAX를 켠다"
        },
        {
          "k": "C",
          "en": "Add a GSI on every attribute and use Scan with filters",
          "ko": "모든 속성에 GSI를 두고 필터를 건 Scan을 쓴다"
        },
        {
          "k": "D",
          "en": "Create an Amazon OpenSearch Service domain for search queries",
          "ko": "검색 쿼리용 Amazon OpenSearch Service 도메인을 만든다"
        },
        {
          "k": "E",
          "en": "Export the table to S3 weekly and query with Athena",
          "ko": "매주 테이블을 S3로 내보내 Athena로 쿼리한다"
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "**OpenSearch Service** provides relevance-ranked, fuzzy full-text search, and the **zero-ETL integration** keeps the index in sync with DynamoDB in near real time without custom code.",
        "ko": "**OpenSearch Service**는 관련도 순위와 퍼지 매칭이 있는 전문 검색을 제공하고, **제로 ETL 통합**은 직접 코드 없이 거의 실시간으로 인덱스를 DynamoDB와 맞춥니다."
      },
      "why_wrong": {
        "B": {
          "en": "Caches key lookups; no text search.",
          "ko": "키 조회를 캐시할 뿐 텍스트 검색이 없습니다."
        },
        "C": {
          "en": "Slow, expensive and no relevance ranking.",
          "ko": "느리고 비싸며 관련도 순위가 없습니다."
        },
        "E": {
          "en": "Stale results and not full-text search.",
          "ko": "결과가 낡고 전문 검색이 아닙니다."
        }
      }
    },
    {
      "id": "real10-59",
      "number": 59,
      "domain": "cost",
      "tags": [
        "AWS Lambda",
        "Log Level Filtering",
        "CloudWatch Logs Ingestion"
      ],
      "question": {
        "en": "Lambda functions in production write verbose DEBUG logs, and CloudWatch Logs ingestion has become one of the largest charges. The team wants to keep only INFO and higher in production without changing code.\nWhich solution meets this requirement?",
        "ko": "운영 Lambda 함수들이 자세한 DEBUG 로그를 쓰고, CloudWatch Logs 수집이 가장 큰 요금 중 하나가 되었습니다. 팀은 코드를 바꾸지 않고 운영에서는 INFO 이상만 남기려 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Lambda advanced logging controls with JSON log format and set the application log level to INFO",
          "ko": "JSON 로그 형식으로 Lambda 고급 로깅 제어를 쓰고 애플리케이션 로그 수준을 INFO로 설정한다"
        },
        {
          "k": "B",
          "en": "Reduce the function memory",
          "ko": "함수 메모리를 줄인다"
        },
        {
          "k": "C",
          "en": "Delete the log groups every day",
          "ko": "매일 로그 그룹을 삭제한다"
        },
        {
          "k": "D",
          "en": "Set log retention to 1 day",
          "ko": "로그 보존 기간을 1일로 설정한다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Lambda **advanced logging controls** can filter logs by **level** (for JSON-format logs) before they are sent to CloudWatch Logs, cutting ingestion without code changes.",
        "ko": "Lambda **고급 로깅 제어**는 (JSON 형식 로그에 대해) CloudWatch Logs로 보내기 전에 **수준**별로 로그를 걸러, 코드 변경 없이 수집량을 줄입니다."
      },
      "why_wrong": {
        "B": {
          "en": "Unrelated to logging.",
          "ko": "로깅과 무관합니다."
        },
        "C": {
          "en": "Ingestion is already charged; loses data.",
          "ko": "수집 요금은 이미 나갔고 데이터만 잃습니다."
        },
        "D": {
          "en": "Reduces storage, not ingestion, which is the larger charge.",
          "ko": "더 큰 요금인 수집이 아니라 스토리지만 줄입니다."
        }
      }
    },
    {
      "id": "real10-60",
      "number": 60,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Final Snapshot",
        "Retained Automated Backups"
      ],
      "question": {
        "en": "An engineer deleted an RDS instance and chose not to create a final snapshot, assuming the automated backups would remain. The team then discovered they could not restore the database.\nWhich practice would have prevented this?",
        "ko": "엔지니어가 자동 백업이 남을 거라 생각하고 최종 스냅샷 없이 RDS 인스턴스를 삭제했습니다. 팀은 그 뒤 DB를 복원할 수 없다는 사실을 알았습니다.\n어떤 관행이 이를 막았겠습니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Using a larger backup window",
          "ko": "더 긴 백업 기간 쓰기"
        },
        {
          "k": "B",
          "en": "Always creating a final snapshot on deletion (or retaining automated backups), together with deletion protection and AWS Backup copies",
          "ko": "삭제할 때 항상 최종 스냅샷을 만들거나 자동 백업을 보존하고, 삭제 방지와 AWS Backup 사본도 함께 쓰기"
        },
        {
          "k": "C",
          "en": "Enabling Performance Insights",
          "ko": "Performance Insights 켜기"
        },
        {
          "k": "D",
          "en": "Enabling Multi-AZ",
          "ko": "다중 AZ 켜기"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Automated backups are deleted with the instance unless you choose to **retain automated backups**. A **final snapshot**, **deletion protection** and independent **AWS Backup** copies keep data recoverable.",
        "ko": "자동 백업은 **자동 백업 보존**을 고르지 않으면 인스턴스와 함께 삭제됩니다. **최종 스냅샷**, **삭제 방지**, 독립적인 **AWS Backup** 사본이 있으면 데이터를 복구할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not keep backups after deletion.",
          "ko": "삭제 후 백업을 남기지 않습니다."
        },
        "C": {
          "en": "Monitoring only.",
          "ko": "모니터링일 뿐입니다."
        },
        "D": {
          "en": "The standby is deleted along with the instance.",
          "ko": "대기 인스턴스도 함께 삭제됩니다."
        }
      }
    },
    {
      "id": "real10-61",
      "number": 61,
      "domain": "secure",
      "tags": [
        "IAM Conditions",
        "aws:SourceIp",
        "aws:ViaAWSService"
      ],
      "question": {
        "en": "A policy denies all actions when aws:SourceIp is not the corporate range. Users in the office can call APIs directly, but some actions fail, such as CloudFormation creating resources and Athena reading S3 on their behalf.\nWhich change fixes this while keeping the IP restriction for direct calls?",
        "ko": "aws:SourceIp가 회사 대역이 아니면 모든 작업을 거부하는 정책이 있습니다. 사무실 사용자는 API를 직접 호출할 수 있지만, CloudFormation이 리소스를 만들거나 Athena가 사용자를 대신해 S3를 읽는 등 일부 작업이 실패합니다.\n직접 호출에 대한 IP 제한은 유지하면서 이를 고치는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add the AWS service IP ranges to the allowed list",
          "ko": "AWS 서비스 IP 범위를 허용 목록에 추가한다"
        },
        {
          "k": "B",
          "en": "Add a condition so the Deny does not apply when aws:ViaAWSService is true",
          "ko": "aws:ViaAWSService가 true면 Deny가 적용되지 않도록 조건을 추가한다"
        },
        {
          "k": "C",
          "en": "Remove the IP condition",
          "ko": "IP 조건을 제거한다"
        },
        {
          "k": "D",
          "en": "Use aws:SourceVpc instead",
          "ko": "대신 aws:SourceVpc를 쓴다"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "When a service calls another service on the user's behalf, the source IP is the service's. Adding **`aws:ViaAWSService` = false** to the Deny exempts these forwarded calls.",
        "ko": "서비스가 사용자를 대신해 다른 서비스를 호출하면 소스 IP는 그 서비스의 IP가 됩니다. Deny에 **`aws:ViaAWSService` = false** 조건을 넣으면 이런 전달 호출은 제외됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Huge, changing ranges and still too broad.",
          "ko": "범위가 방대하고 계속 바뀌며 너무 넓습니다."
        },
        "C": {
          "en": "Removes the required restriction.",
          "ko": "필요한 제한이 사라집니다."
        },
        "D": {
          "en": "Office users are not in a VPC.",
          "ko": "사무실 사용자는 VPC 안에 있지 않습니다."
        }
      }
    },
    {
      "id": "real10-62",
      "number": 62,
      "domain": "resilient",
      "tags": [
        "AWS CloudFormation",
        "Rollback Triggers",
        "Safe Deployments"
      ],
      "question": {
        "en": "Infrastructure updates are deployed with CloudFormation. Sometimes an update completes successfully but causes a spike in 5xx errors a few minutes later, and engineers must roll back manually.\nWhich feature automates this?",
        "ko": "인프라 업데이트를 CloudFormation으로 배포합니다. 가끔 업데이트는 성공했는데 몇 분 뒤 5xx 오류가 급증해 엔지니어가 수동으로 롤백해야 합니다.\n이를 자동화하는 기능은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Drift detection",
          "ko": "드리프트 감지"
        },
        {
          "k": "B",
          "en": "Stack termination protection",
          "ko": "스택 종료 보호"
        },
        {
          "k": "C",
          "en": "Rollback triggers that monitor CloudWatch alarms during and after the update for a specified period",
          "ko": "업데이트 중과 이후 지정한 기간 동안 CloudWatch 경보를 감시하는 롤백 트리거"
        },
        {
          "k": "D",
          "en": "Stack policies",
          "ko": "스택 정책"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Rollback triggers** let CloudFormation monitor specified **CloudWatch alarms** during a stack operation and a monitoring period afterward, rolling back automatically if an alarm fires.",
        "ko": "**롤백 트리거**를 쓰면 CloudFormation이 스택 작업 중과 그 뒤 감시 기간 동안 지정한 **CloudWatch 경보**를 보고, 경보가 울리면 자동으로 롤백합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Detects manual changes.",
          "ko": "수동 변경을 감지합니다."
        },
        "B": {
          "en": "Prevents deletion only.",
          "ko": "삭제만 막습니다."
        },
        "D": {
          "en": "Prevents updates to specific resources.",
          "ko": "특정 리소스 업데이트를 막습니다."
        }
      }
    },
    {
      "id": "real10-63",
      "number": 63,
      "domain": "secure",
      "tags": [
        "Systems Manager Parameter Store",
        "Parameter Hierarchies",
        "Path-Based Access"
      ],
      "question": {
        "en": "Configuration values for many applications are stored in Parameter Store under paths such as /prod/payments/ and /prod/orders/. Each application's role must read only its own parameters.\nWhich solution meets this requirement with the LEAST effort?",
        "ko": "여러 애플리케이션의 구성 값이 /prod/payments/, /prod/orders/ 같은 경로로 Parameter Store에 저장됩니다. 애플리케이션 역할마다 자기 파라미터만 읽을 수 있어야 합니다.\n가장 적은 노력으로 이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Grant each role ssm:GetParameter* only on the ARN path for its hierarchy, such as parameter/prod/payments/*",
          "ko": "역할마다 parameter/prod/payments/* 같은 자기 계층 ARN 경로에만 ssm:GetParameter*를 허용한다"
        },
        {
          "k": "B",
          "en": "Encrypt each parameter with a different KMS key and share keys manually",
          "ko": "파라미터마다 다른 KMS 키로 암호화하고 키를 수동으로 공유한다"
        },
        {
          "k": "C",
          "en": "Create a separate AWS account per application",
          "ko": "애플리케이션마다 별도 AWS 계정을 만든다"
        },
        {
          "k": "D",
          "en": "Use one shared parameter containing all values",
          "ko": "모든 값을 담은 공유 파라미터 하나를 쓴다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Parameter **hierarchies** map to ARNs, so IAM policies can grant access by **path**, giving each application access to only its subtree.",
        "ko": "파라미터 **계층**은 ARN에 대응하므로, IAM 정책으로 **경로** 단위 접근을 주어 애플리케이션마다 자기 하위 트리만 읽게 할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Complex and still needs IAM scoping.",
          "ko": "복잡하고 여전히 IAM 범위 지정이 필요합니다."
        },
        "C": {
          "en": "Excessive overhead.",
          "ko": "부담이 지나칩니다."
        },
        "D": {
          "en": "Every application sees everything.",
          "ko": "모든 애플리케이션이 모든 값을 봅니다."
        }
      }
    },
    {
      "id": "real10-64",
      "number": 64,
      "domain": "cost",
      "tags": [
        "EC2 Reserved Instances",
        "Regional Scope",
        "Instance Size Flexibility"
      ],
      "question": {
        "en": "A company bought Regional Linux Reserved Instances for m6i.2xlarge. It later replaced those instances with twice as many m6i.xlarge instances in the same Region. The team wonders if the RI discount is lost.\nWhat is correct?",
        "ko": "회사가 m6i.2xlarge용 리전 범위 Linux 예약 인스턴스를 샀습니다. 나중에 같은 리전에서 그 인스턴스들을 두 배 수의 m6i.xlarge로 바꿨습니다. 팀은 RI 할인이 사라졌는지 궁금해합니다.\n올바른 설명은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "The discount applies automatically because Regional Linux RIs have instance size flexibility within the same family",
          "ko": "리전 범위 Linux RI는 같은 패밀리 안에서 인스턴스 크기 유연성이 있어 할인이 자동으로 적용된다"
        },
        {
          "k": "B",
          "en": "The RIs must be exchanged manually",
          "ko": "RI를 수동으로 교환해야 한다"
        },
        {
          "k": "C",
          "en": "RIs apply only to Windows instances",
          "ko": "RI는 Windows 인스턴스에만 적용된다"
        },
        {
          "k": "D",
          "en": "The discount is lost because the size changed",
          "ko": "크기가 바뀌어 할인이 사라졌다"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Regional** Linux/Unix RIs with default tenancy have **instance size flexibility**: the discount applies across sizes in the same family based on normalization factors (one 2xlarge = two xlarge).",
        "ko": "기본 테넌시의 **리전 범위** Linux/Unix RI는 **인스턴스 크기 유연성**이 있어, 정규화 계수에 따라 같은 패밀리의 여러 크기에 할인이 적용됩니다(2xlarge 1대 = xlarge 2대)."
      },
      "why_wrong": {
        "B": {
          "en": "No exchange is needed.",
          "ko": "교환할 필요가 없습니다."
        },
        "C": {
          "en": "Size flexibility applies to Linux, not Windows.",
          "ko": "크기 유연성은 Windows가 아니라 Linux에 적용됩니다."
        },
        "D": {
          "en": "Size flexibility covers this.",
          "ko": "크기 유연성이 이를 다룹니다."
        }
      }
    },
    {
      "id": "real10-65",
      "number": 65,
      "domain": "performance",
      "tags": [
        "Amazon Aurora",
        "Replica Auto Scaling",
        "Read Spikes"
      ],
      "question": {
        "en": "An Aurora MySQL cluster with two Aurora Replicas handles a read workload that triples for a few hours during sales events. Readers' CPU reaches 90% and queries slow down. The workload must adjust automatically.\nWhich solution meets this requirement?",
        "ko": "Aurora Replica 두 개를 둔 Aurora MySQL 클러스터가 판매 행사 때 몇 시간 동안 세 배로 느는 읽기 부하를 처리합니다. 리더 CPU가 90%에 이르고 쿼리가 느려집니다. 부하에 자동으로 맞춰야 합니다.\n이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add an RDS Proxy only",
          "ko": "RDS Proxy만 추가한다"
        },
        {
          "k": "B",
          "en": "Enable Multi-AZ on the cluster",
          "ko": "클러스터에 다중 AZ를 켠다"
        },
        {
          "k": "C",
          "en": "Scale the writer instance up",
          "ko": "라이터 인스턴스를 키운다"
        },
        {
          "k": "D",
          "en": "Configure Aurora Auto Scaling for replicas with a target tracking policy on average reader CPU utilization",
          "ko": "리더 평균 CPU 사용률을 대상 추적하는 Aurora 복제본 Auto Scaling을 구성한다"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Aurora Auto Scaling** adds and removes **Aurora Replicas** based on target metrics such as CPU or connections; the reader endpoint balances across them.",
        "ko": "**Aurora Auto Scaling**은 CPU나 연결 수 같은 목표 지표에 따라 **Aurora Replica**를 늘리고 줄이며, 리더 엔드포인트가 이들에 부하를 나눕니다."
      },
      "why_wrong": {
        "A": {
          "en": "Pools connections but does not add read capacity.",
          "ko": "연결을 풀링할 뿐 읽기 용량을 늘리지 않습니다."
        },
        "B": {
          "en": "Aurora replicas already provide failover; adds no read scaling.",
          "ko": "Aurora 복제본이 이미 장애 조치를 제공하며 읽기 확장은 없습니다."
        },
        "C": {
          "en": "Reads go to replicas; the writer is not the bottleneck.",
          "ko": "읽기는 복제본으로 가므로 라이터가 병목이 아닙니다."
        }
      }
    }
  ]
});

/* 같은 문제를 실전 시험 세트 목록에도 노출한다 (mock-exams.js 다음에 로드되어야 함). */
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "real10",
  title: "실전 모의고사 21",
  note: "실전 난이도 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
