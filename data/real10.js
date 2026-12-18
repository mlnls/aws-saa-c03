/* 실전 모의고사 21
 * 실제 SAA-C03 출제 범위·난이도 분포를 따라 새로 만든 실전형 세트 (오답 통계와 무관하게 전 범위를 고르게 출제).
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 * 2026-12 개편: 덤프처럼 상황·제약을 주고 고르게 하며, 오답도 실제로 쓰이는 그럴듯한 해법(조건 하나를 못 맞춤)으로 구성.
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
      "id": "real10-v2-1",
      "number": 1,
      "domain": "resilient",
      "tags": [
        "Aurora Global Database",
        "Managed Switchover",
        "Planned Region Rotation"
      ],
      "question": {
        "en": "A company runs an Aurora Global Database with the primary cluster in us-east-1 and a secondary cluster in eu-west-1. For a planned compliance exercise, it must move the primary Region to eu-west-1 with no data loss and then later move it back.\nWhich solution will meet these requirements with the LEAST operational effort?",
        "ko": "회사는 기본 클러스터가 us-east-1, 보조 클러스터가 eu-west-1에 있는 Aurora Global Database를 운영합니다. 계획된 규정 준수 훈련을 위해 데이터 손실 없이 기본 리전을 eu-west-1로 옮겼다가 나중에 다시 되돌려야 합니다.\n가장 적은 운영 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Detach the secondary cluster, promote it, and rebuild the global database afterward.",
          "ko": "보조 클러스터를 분리해 승격하고, 나중에 글로벌 데이터베이스를 다시 만든다."
        },
        {
          "k": "B",
          "en": "Use a global database switchover to move the primary to eu-west-1.",
          "ko": "글로벌 데이터베이스 전환(switchover)으로 기본 리전을 eu-west-1로 옮긴다."
        },
        {
          "k": "C",
          "en": "Take a snapshot in us-east-1, copy it, and restore it in eu-west-1.",
          "ko": "us-east-1에서 스냅샷을 만들어 복사한 뒤 eu-west-1에서 복원한다."
        },
        {
          "k": "D",
          "en": "Use a global database failover with the allow-data-loss option.",
          "ko": "allow-data-loss 옵션으로 글로벌 데이터베이스 장애 조치를 한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **managed switchover** (planned failover) synchronizes the secondary before promoting it, so there is **no data loss**, and it keeps the global database topology so that the Region can be switched back the same way.",
        "ko": "**관리형 전환**(계획된 장애 조치)은 승격 전에 보조 클러스터를 동기화하므로 **데이터 손실이 없고**, 글로벌 데이터베이스 구성을 유지해 같은 방법으로 다시 되돌릴 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Detaching breaks replication, and rebuilding the global database is heavy work.",
          "ko": "분리하면 복제가 끊기고, 글로벌 데이터베이스를 다시 만드는 것은 큰 작업입니다."
        },
        "C": {
          "en": "Snapshot restore causes downtime and loses writes made after the snapshot.",
          "ko": "스냅샷 복원은 중단을 일으키고 스냅샷 이후 쓰기를 잃습니다."
        },
        "D": {
          "en": "The allow-data-loss failover is for unplanned outages and can lose recent writes.",
          "ko": "allow-data-loss 장애 조치는 계획되지 않은 장애용이며 최근 쓰기를 잃을 수 있습니다."
        }
      }
    },
    {
      "id": "real10-v2-2",
      "number": 2,
      "domain": "secure",
      "tags": [
        "AWS Organizations",
        "Resource Control Policies",
        "Data Perimeter"
      ],
      "question": {
        "en": "Account administrators sometimes write loose S3 bucket policies and KMS key policies. The security team must make sure that, across all member accounts, S3 buckets and KMS keys can never be accessed by principals outside the organization, whatever those resource policies say.\nWhich solution will meet these requirements?",
        "ko": "계정 관리자가 가끔 느슨한 S3 버킷 정책과 KMS 키 정책을 씁니다. 보안팀은 리소스 정책이 무엇이라 하든, 모든 멤버 계정의 S3 버킷과 KMS 키에 조직 밖 주체가 절대 접근할 수 없게 해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Attach an SCP that denies s3:* and kms:* to principals outside the organization.",
          "ko": "조직 밖 주체에 대해 s3:*와 kms:*를 거부하는 SCP를 연결한다."
        },
        {
          "k": "B",
          "en": "Enable IAM Access Analyzer in every account, and review its findings weekly.",
          "ko": "모든 계정에서 IAM Access Analyzer를 켜고, 결과를 매주 검토한다."
        },
        {
          "k": "C",
          "en": "Attach an RCP that requires aws:PrincipalOrgID.",
          "ko": "aws:PrincipalOrgID를 요구하는 RCP를 연결한다."
        },
        {
          "k": "D",
          "en": "Use an AWS Config rule that deletes any non-compliant bucket policy.",
          "ko": "규정을 지키지 않는 버킷 정책을 삭제하는 AWS Config 규칙을 쓴다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Resource control policies (RCPs)** set the maximum permissions on resources in member accounts, so a deny on access from outside the organization applies even if a bucket or key policy is too open.",
        "ko": "**리소스 제어 정책(RCP)**은 멤버 계정 리소스의 최대 권한을 정하므로, 버킷이나 키 정책이 너무 열려 있어도 조직 밖 접근에 대한 거부가 적용됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "SCPs apply only to principals inside the organization, not to external callers.",
          "ko": "SCP는 조직 안의 주체에만 적용될 뿐 외부 호출자에게는 적용되지 않습니다."
        },
        "B": {
          "en": "Access Analyzer detects exposure after the fact; it does not prevent access.",
          "ko": "Access Analyzer는 노출을 사후에 탐지할 뿐 접근을 막지 않습니다."
        },
        "D": {
          "en": "Remediation is reactive and leaves a window in which access is possible.",
          "ko": "교정은 사후 대응이라 접근이 가능한 시간이 남습니다."
        }
      }
    },
    {
      "id": "real10-v2-3",
      "number": 3,
      "domain": "cost",
      "tags": [
        "NAT Gateway",
        "Centralized Egress",
        "Transit Gateway"
      ],
      "question": {
        "en": "A company has 40 VPCs, each with NAT gateways in three AZs, but most VPCs send very little internet traffic. All VPCs are already attached to a transit gateway.\nWhich solution will reduce costs the MOST?",
        "ko": "회사의 VPC 40개에는 각각 3개 AZ에 NAT 게이트웨이가 있지만, 대부분 VPC의 인터넷 방향 트래픽은 아주 적습니다. 모든 VPC는 이미 전송 게이트웨이에 연결되어 있습니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Keep one NAT gateway per VPC in a single AZ.",
          "ko": "VPC마다 단일 AZ에 NAT 게이트웨이 하나만 둔다."
        },
        {
          "k": "B",
          "en": "Replace each NAT gateway with a NAT instance on a t4g.nano instance.",
          "ko": "NAT 게이트웨이마다 t4g.nano NAT 인스턴스로 바꾼다."
        },
        {
          "k": "C",
          "en": "Add gateway VPC endpoints for S3 and DynamoDB in every VPC.",
          "ko": "모든 VPC에 S3와 DynamoDB용 게이트웨이 VPC 엔드포인트를 추가한다."
        },
        {
          "k": "D",
          "en": "Centralize internet egress in one egress VPC through the transit gateway.",
          "ko": "전송 게이트웨이를 통해 하나의 송신 VPC로 인터넷 송신을 중앙화한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **centralized egress VPC** replaces 120 NAT gateways with a few, and the other VPCs reach the internet through the **transit gateway** that already exists. With little traffic, the hourly NAT charges are the main saving.",
        "ko": "**중앙 송신 VPC**는 NAT 게이트웨이 120개를 몇 개로 줄이고, 다른 VPC는 이미 있는 **전송 게이트웨이**로 인터넷에 나갑니다. 트래픽이 적으므로 NAT 시간당 요금이 주된 절감입니다."
      },
      "why_wrong": {
        "A": {
          "en": "This still keeps 40 NAT gateways and removes AZ resilience.",
          "ko": "여전히 NAT 게이트웨이 40개가 남고, AZ 복원력도 잃습니다."
        },
        "B": {
          "en": "NAT instances add patching and failover work, and 120 instances are still needed.",
          "ko": "NAT 인스턴스는 패치와 장애 조치 작업을 더하고, 여전히 120대가 필요합니다."
        },
        "C": {
          "en": "Endpoints help only for S3 and DynamoDB traffic, and the NAT gateways remain.",
          "ko": "엔드포인트는 S3·DynamoDB 트래픽에만 도움이 되고, NAT 게이트웨이는 남습니다."
        }
      }
    },
    {
      "id": "real10-v2-4",
      "number": 4,
      "domain": "performance",
      "tags": [
        "EC2 Placement Groups",
        "Partition Strategy",
        "Distributed Data Stores"
      ],
      "question": {
        "en": "A company runs a large Cassandra cluster on EC2. It wants a hardware failure to affect only part of the cluster, and it wants Cassandra to know which nodes share the same racks so that it can place replicas on different racks.\nWhich solution will meet these requirements?",
        "ko": "회사는 EC2에서 대형 Cassandra 클러스터를 운영합니다. 하드웨어 장애가 클러스터 일부에만 영향을 주기를 원하고, 같은 랙을 공유하는 노드를 Cassandra가 알아서 복제본을 다른 랙에 두기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a partition placement group mapped to racks.",
          "ko": "랙에 매핑한 파티션 배치 그룹을 쓴다."
        },
        {
          "k": "B",
          "en": "Use a cluster placement group for all nodes.",
          "ko": "모든 노드에 클러스터 배치 그룹을 쓴다."
        },
        {
          "k": "C",
          "en": "Use a spread placement group for all nodes in one AZ.",
          "ko": "한 AZ의 모든 노드에 분산 배치 그룹을 쓴다."
        },
        {
          "k": "D",
          "en": "Launch all nodes on one Dedicated Host.",
          "ko": "모든 노드를 전용 호스트 하나에서 시작한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **partition placement group** places groups of instances on separate racks and exposes the **partition number** to the instance, so Cassandra can use it as rack information for replica placement.",
        "ko": "**파티션 배치 그룹**은 인스턴스 그룹을 서로 다른 랙에 두고 인스턴스에 **파티션 번호**를 알려 주므로, Cassandra가 이를 복제본 배치용 랙 정보로 쓸 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "A cluster group packs nodes close together, so one failure can affect many nodes.",
          "ko": "클러스터 그룹은 노드를 가까이 모아 장애 하나가 많은 노드에 영향을 줄 수 있습니다."
        },
        "C": {
          "en": "Spread groups allow only 7 instances per AZ, too few for a large cluster.",
          "ko": "분산 그룹은 AZ당 7대만 허용해 대형 클러스터에는 부족합니다."
        },
        "D": {
          "en": "One host is a single point of failure.",
          "ko": "호스트 하나는 단일 장애 지점입니다."
        }
      }
    },
    {
      "id": "real10-v2-5",
      "number": 5,
      "domain": "performance",
      "tags": [
        "AWS Storage Gateway",
        "S3 File Gateway",
        "Local Cache"
      ],
      "question": {
        "en": "Branch office users open design files stored in Amazon S3 through an SMB share. Recently written files must open with LAN-level latency, and all files must still be stored in S3 for other AWS workloads.\nWhich solution will meet these requirements?",
        "ko": "지사 사용자는 Amazon S3에 저장된 설계 파일을 SMB 공유로 엽니다. 최근 쓴 파일은 LAN 수준 지연으로 열려야 하고, 모든 파일은 다른 AWS 워크로드를 위해 여전히 S3에 저장되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Mount the S3 bucket with Mountpoint for Amazon S3 on each desktop.",
          "ko": "각 데스크톱에서 Mountpoint for Amazon S3로 S3 버킷을 마운트한다."
        },
        {
          "k": "B",
          "en": "Deploy FSx for Windows File Server in AWS, and map it over the VPN.",
          "ko": "AWS에 FSx for Windows File Server를 배포하고, VPN으로 매핑한다."
        },
        {
          "k": "C",
          "en": "Copy the bucket to a local NAS every night with AWS DataSync.",
          "ko": "매일 밤 AWS DataSync로 버킷을 로컬 NAS로 복사한다."
        },
        {
          "k": "D",
          "en": "Deploy an S3 File Gateway in the branch with an SMB file share.",
          "ko": "지사에 SMB 파일 공유가 있는 S3 File Gateway를 배포한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "An **S3 File Gateway** presents S3 as an **SMB** share and keeps recently used data in a **local cache**, so users get low latency while the files are stored as objects in S3.",
        "ko": "**S3 File Gateway**는 S3를 **SMB** 공유로 보여 주고 최근 사용한 데이터를 **로컬 캐시**에 두므로, 파일은 S3 객체로 저장되면서 사용자는 낮은 지연을 얻습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Mountpoint is a Linux client, not an SMB share, and has no local cache for the branch.",
          "ko": "Mountpoint는 Linux 클라이언트일 뿐 SMB 공유가 아니고, 지사용 로컬 캐시도 없습니다."
        },
        "B": {
          "en": "Files would be stored in FSx, not S3, and every access crosses the VPN.",
          "ko": "파일이 S3가 아니라 FSx에 저장되고, 모든 접근이 VPN을 거칩니다."
        },
        "C": {
          "en": "A nightly copy is stale during the day, and changes are not written back to S3.",
          "ko": "야간 복사는 낮 동안 오래된 데이터이고, 변경이 S3에 다시 쓰이지 않습니다."
        }
      }
    },
    {
      "id": "real10-v2-6",
      "number": 6,
      "domain": "secure",
      "tags": [
        "AWS CloudTrail",
        "Event History",
        "Investigation"
      ],
      "question": {
        "en": "Yesterday, an S3 bucket disappeared from a development account. The team never configured a trail and needs to find out who deleted it and from which IP address.\nWhich solution will meet these requirements?",
        "ko": "어제 개발 계정에서 S3 버킷 하나가 사라졌습니다. 추적(trail)을 한 번도 구성하지 않은 팀이 누가 어떤 IP 주소에서 삭제했는지 알아내야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a trail now, and wait for it to backfill the last 24 hours.",
          "ko": "지금 추적을 만들고, 지난 24시간이 채워지기를 기다린다."
        },
        {
          "k": "B",
          "en": "Search CloudTrail Event history for the DeleteBucket event.",
          "ko": "CloudTrail 이벤트 기록에서 DeleteBucket 이벤트를 검색한다."
        },
        {
          "k": "C",
          "en": "Check the S3 server access logs of the deleted bucket.",
          "ko": "삭제된 버킷의 S3 서버 액세스 로그를 확인한다."
        },
        {
          "k": "D",
          "en": "Query VPC Flow Logs for traffic to the S3 endpoint.",
          "ko": "S3 엔드포인트로 가는 트래픽을 VPC 흐름 로그에서 쿼리한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**CloudTrail Event history** keeps the last **90 days** of management events in each Region at no charge, even without a trail. DeleteBucket is a management event that includes the user identity and source IP.",
        "ko": "**CloudTrail 이벤트 기록**은 추적이 없어도 리전마다 최근 **90일**의 관리 이벤트를 무료로 보관합니다. DeleteBucket은 사용자 신원과 원본 IP가 담긴 관리 이벤트입니다."
      },
      "why_wrong": {
        "A": {
          "en": "New trails record only events from the time they are created.",
          "ko": "새 추적은 만든 시점부터의 이벤트만 기록합니다."
        },
        "C": {
          "en": "Server access logging was not configured, and the logs would not show the deletion API call reliably.",
          "ko": "서버 액세스 로깅은 구성되지 않았고, 삭제 API 호출을 확실히 보여 주지도 않습니다."
        },
        "D": {
          "en": "Flow logs show IP traffic, not which user called which API.",
          "ko": "흐름 로그는 IP 트래픽을 보여 줄 뿐 어떤 사용자가 어떤 API를 호출했는지는 아닙니다."
        }
      }
    },
    {
      "id": "real10-v2-7",
      "number": 7,
      "domain": "resilient",
      "tags": [
        "Static Stability",
        "Pre-Provisioned Capacity",
        "AZ Failure"
      ],
      "question": {
        "en": "A critical service needs 12 instances to handle its peak load and runs in three AZs. The team wants the service to keep handling peak load during an AZ failure without depending on launching new instances at that time.\nWhich configuration will meet these requirements?",
        "ko": "중요한 서비스가 피크 부하를 처리하려면 인스턴스 12대가 필요하며, 3개 AZ에서 실행됩니다. 팀은 AZ 장애 중에도 그때 새 인스턴스를 띄우는 것에 기대지 않고 피크 부하를 계속 처리하기를 원합니다.\n어떤 구성이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "4 instances per AZ, with Auto Scaling that replaces lost capacity",
          "ko": "AZ당 4대, 잃은 용량을 Auto Scaling이 교체"
        },
        {
          "k": "B",
          "en": "12 instances in one AZ, with an AMI ready in the other two AZs",
          "ko": "한 AZ에 12대, 다른 두 AZ에는 AMI 준비"
        },
        {
          "k": "C",
          "en": "6 instances per AZ, for 18 instances in total",
          "ko": "AZ당 6대, 총 18대"
        },
        {
          "k": "D",
          "en": "4 instances per AZ, with a warm pool in each AZ",
          "ko": "AZ당 4대, AZ마다 웜 풀"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "For **static stability**, the remaining two AZs must already hold 12 instances, so each AZ needs **6 instances** (18 in total). No scaling action is needed when an AZ fails.",
        "ko": "**정적 안정성**을 위해서는 남은 두 AZ에 이미 12대가 있어야 하므로, AZ마다 **6대**(총 18대)가 필요합니다. AZ 장애 시 확장 작업이 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Losing an AZ leaves 8 instances until replacements launch, which depends on new launches.",
          "ko": "AZ를 잃으면 교체가 뜰 때까지 8대만 남아, 새 시작에 기대게 됩니다."
        },
        "B": {
          "en": "One AZ is a single point of failure, and recovery needs new launches.",
          "ko": "AZ 하나는 단일 장애 지점이고, 복구에 새 시작이 필요합니다."
        },
        "D": {
          "en": "Warm pool instances must still be started and added during the failure.",
          "ko": "웜 풀 인스턴스도 장애 중에 시작하고 추가해야 합니다."
        }
      }
    },
    {
      "id": "real10-v2-8",
      "number": 8,
      "domain": "secure",
      "tags": [
        "Amazon CloudWatch Logs",
        "Log Retention Compliance",
        "Encryption and Access"
      ],
      "question": {
        "en": "An application writes audit logs to CloudWatch Logs. Regulations require the logs to be encrypted with a key that the company controls and to be kept for exactly 7 years, after which they must be removed.\nWhich solution will meet these requirements with the LEAST operational effort?",
        "ko": "애플리케이션이 CloudWatch Logs에 감사 로그를 씁니다. 규정상 로그는 회사가 통제하는 키로 암호화되어야 하고, 정확히 7년간 보관한 뒤 제거해야 합니다.\n가장 적은 운영 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Associate a customer managed KMS key with the log group, and set 7-year retention.",
          "ko": "로그 그룹에 고객 관리형 KMS 키를 연결하고, 7년 보존을 설정한다."
        },
        {
          "k": "B",
          "en": "Export the logs to S3 every day, and delete them with a Lambda function after 7 years.",
          "ko": "매일 로그를 S3로 내보내고, 7년 후 Lambda 함수로 삭제한다."
        },
        {
          "k": "C",
          "en": "Rely on the default encryption, and set the retention to Never expire.",
          "ko": "기본 암호화에 의존하고, 보존 기간을 만료 안 함으로 둔다."
        },
        {
          "k": "D",
          "en": "Encrypt each log line in the application with a KMS data key.",
          "ko": "애플리케이션에서 로그 줄마다 KMS 데이터 키로 암호화한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A log group can be encrypted with a **customer managed KMS key**, and its **retention setting** deletes events automatically after the chosen period, which can be up to 10 years.",
        "ko": "로그 그룹은 **고객 관리형 KMS 키**로 암호화할 수 있고, **보존 설정**은 선택한 기간(최대 10년)이 지나면 이벤트를 자동으로 삭제합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Daily exports and custom deletion code add work that is not needed.",
          "ko": "매일 내보내기와 직접 삭제 코드는 불필요한 작업을 더합니다."
        },
        "C": {
          "en": "The default key is not controlled by the company, and logs would never be removed.",
          "ko": "기본 키는 회사가 통제하지 않고, 로그가 제거되지 않습니다."
        },
        "D": {
          "en": "Encrypting each line makes the logs unreadable in CloudWatch and adds a lot of work.",
          "ko": "줄마다 암호화하면 CloudWatch에서 읽을 수 없고, 작업이 크게 늡니다."
        }
      }
    },
    {
      "id": "real10-v2-9",
      "number": 9,
      "domain": "resilient",
      "tags": [
        "Amazon CloudWatch",
        "Heartbeat Monitoring",
        "Missing Data"
      ],
      "question": {
        "en": "A nightly batch job publishes the custom metric JobSucceeded=1 when it completes. Last week the job silently failed to start, no metric was published, and the existing alarm on JobSucceeded < 1 never fired.\nWhich change will make sure the team is alerted when the job does not run?",
        "ko": "야간 배치 작업이 완료되면 사용자 지정 지표 JobSucceeded=1을 게시합니다. 지난주 작업이 조용히 시작에 실패해 지표가 게시되지 않았고, JobSucceeded < 1에 대한 기존 경보는 울리지 않았습니다.\n작업이 실행되지 않을 때 팀이 알림을 받게 하는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Lower the alarm threshold to JobSucceeded < 0.5.",
          "ko": "경보 임계값을 JobSucceeded < 0.5로 낮춘다."
        },
        {
          "k": "B",
          "en": "Configure the alarm to treat missing data as breaching.",
          "ko": "경보가 누락 데이터를 위반으로 처리하도록 구성한다."
        },
        {
          "k": "C",
          "en": "Shorten the metric's period from 1 day to 1 minute.",
          "ko": "지표 기간을 1일에서 1분으로 줄인다."
        },
        {
          "k": "D",
          "en": "Publish the metric with high resolution.",
          "ko": "지표를 고해상도로 게시한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "With no data points, the alarm stays in INSUFFICIENT_DATA. Setting **treat missing data as breaching** makes the alarm go to ALARM when the job does not publish its heartbeat.",
        "ko": "데이터 포인트가 없으면 경보는 INSUFFICIENT_DATA 상태에 머뭅니다. **누락 데이터를 위반으로 처리**하도록 설정하면 작업이 하트비트를 게시하지 않을 때 경보가 ALARM이 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Any threshold is ignored when no data is published.",
          "ko": "데이터가 게시되지 않으면 어떤 임계값도 무시됩니다."
        },
        "C": {
          "en": "A shorter period still has no data points to evaluate.",
          "ko": "기간을 줄여도 여전히 평가할 데이터 포인트가 없습니다."
        },
        "D": {
          "en": "Resolution does not matter when nothing is published.",
          "ko": "아무것도 게시되지 않으면 해상도는 상관없습니다."
        }
      }
    },
    {
      "id": "real10-v2-10",
      "number": 10,
      "domain": "cost",
      "tags": [
        "Amazon OpenSearch Service",
        "Reserved Instances",
        "Steady Clusters"
      ],
      "question": {
        "en": "An OpenSearch Service domain for application logs has run 12 data nodes of the same instance type 24/7 for two years, and no change is planned for the next 3 years.\nWhich solution will reduce costs the MOST?",
        "ko": "애플리케이션 로그용 OpenSearch Service 도메인이 같은 인스턴스 유형의 데이터 노드 12개를 2년간 24시간 실행해 왔고, 앞으로 3년간 변경 계획이 없습니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Purchase a 3-year Compute Savings Plan.",
          "ko": "3년 Compute Savings Plan을 구매한다."
        },
        {
          "k": "B",
          "en": "Move the domain to OpenSearch Serverless.",
          "ko": "도메인을 OpenSearch Serverless로 옮긴다."
        },
        {
          "k": "C",
          "en": "Buy 3-year OpenSearch Reserved Instances.",
          "ko": "3년 OpenSearch 예약 인스턴스를 산다."
        },
        {
          "k": "D",
          "en": "Use Spot Instances for the data nodes.",
          "ko": "데이터 노드에 스팟 인스턴스를 쓴다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "OpenSearch Service has its own **Reserved Instances**. A **3-year** term gives the largest discount for a cluster that runs steadily.",
        "ko": "OpenSearch Service에는 자체 **예약 인스턴스**가 있습니다. 꾸준히 실행되는 클러스터에는 **3년** 약정이 가장 큰 할인을 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Compute Savings Plans do not apply to OpenSearch Service.",
          "ko": "Compute Savings Plans는 OpenSearch Service에 적용되지 않습니다."
        },
        "B": {
          "en": "Serverless suits variable workloads; a steady cluster is cheaper reserved.",
          "ko": "Serverless는 변동 워크로드에 맞고, 꾸준한 클러스터는 예약이 더 쌉니다."
        },
        "D": {
          "en": "OpenSearch Service does not offer Spot Instances for data nodes.",
          "ko": "OpenSearch Service는 데이터 노드에 스팟 인스턴스를 제공하지 않습니다."
        }
      }
    },
    {
      "id": "real10-v2-11",
      "number": 11,
      "domain": "performance",
      "tags": [
        "Amazon EBS",
        "Multi-Attach",
        "Clustered Applications"
      ],
      "question": {
        "en": "A clustered Linux application that manages concurrent writes itself must share one block volume among several EC2 instances in the same AZ, with very low latency.\nWhich solution will meet these requirements?",
        "ko": "동시 쓰기를 스스로 관리하는 클러스터형 Linux 애플리케이션이, 같은 AZ의 EC2 인스턴스 여러 대에서 블록 볼륨 하나를 아주 낮은 지연으로 공유해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "An Amazon EFS file system mounted on all instances",
          "ko": "모든 인스턴스에 마운트한 Amazon EFS 파일 시스템"
        },
        {
          "k": "B",
          "en": "A gp3 volume attached to one instance and shared over NFS",
          "ko": "한 인스턴스에 연결해 NFS로 공유한 gp3 볼륨"
        },
        {
          "k": "C",
          "en": "An S3 bucket mounted with Mountpoint for Amazon S3",
          "ko": "Mountpoint for Amazon S3로 마운트한 S3 버킷"
        },
        {
          "k": "D",
          "en": "An io2 volume with Multi-Attach enabled",
          "ko": "Multi-Attach를 켠 io2 볼륨"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**EBS Multi-Attach** lets one **io1 or io2** volume attach to up to 16 Nitro instances in the same AZ. The application must handle write coordination, which this one does.",
        "ko": "**EBS Multi-Attach**는 **io1·io2** 볼륨 하나를 같은 AZ의 Nitro 인스턴스 최대 16대에 연결합니다. 애플리케이션이 쓰기 조정을 해야 하는데, 이 애플리케이션은 그렇게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "EFS is a shared file system, not a block volume, and has higher latency.",
          "ko": "EFS는 블록 볼륨이 아니라 공유 파일 시스템이고 지연이 더 큽니다."
        },
        "B": {
          "en": "NFS from one instance adds a single point of failure and is not a block device.",
          "ko": "한 인스턴스의 NFS는 단일 장애 지점을 더하고, 블록 장치가 아닙니다."
        },
        "C": {
          "en": "Mountpoint provides file access to objects, not a shared block volume.",
          "ko": "Mountpoint는 객체에 대한 파일 접근일 뿐 공유 블록 볼륨이 아닙니다."
        }
      }
    },
    {
      "id": "real10-v2-12",
      "number": 12,
      "domain": "secure",
      "tags": [
        "Amazon ElastiCache",
        "In-Transit Encryption",
        "Access Control"
      ],
      "question": {
        "en": "Session tokens are stored in an ElastiCache for Redis OSS cache. Regulations require that traffic between the application and the cache is encrypted and that each application authenticates with its own user and permissions.\nWhich solution will meet these requirements?",
        "ko": "ElastiCache for Redis OSS 캐시에 세션 토큰이 저장됩니다. 규정상 애플리케이션과 캐시 간 트래픽이 암호화되어야 하고, 애플리케이션마다 자기 사용자와 권한으로 인증해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable encryption at rest, and restrict the security group to the app subnets.",
          "ko": "저장 시 암호화를 켜고, 보안 그룹을 앱 서브넷으로 제한한다."
        },
        {
          "k": "B",
          "en": "Enable in-transit encryption (TLS), and use RBAC with a user per application.",
          "ko": "전송 중 암호화(TLS)를 켜고, 애플리케이션마다 사용자를 둔 RBAC를 쓴다."
        },
        {
          "k": "C",
          "en": "Enable in-transit encryption, and share a single AUTH token among all applications.",
          "ko": "전송 중 암호화를 켜고, 모든 애플리케이션이 AUTH 토큰 하나를 공유한다."
        },
        {
          "k": "D",
          "en": "Put the cache behind a Network Load Balancer with a TLS listener.",
          "ko": "TLS 리스너가 있는 Network Load Balancer 뒤에 캐시를 둔다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**In-transit encryption** turns on TLS between clients and the cache. **Role-based access control (RBAC)** creates separate users with their own access strings, so each application has its own permissions.",
        "ko": "**전송 중 암호화**는 클라이언트와 캐시 사이에 TLS를 켭니다. **역할 기반 접근 제어(RBAC)**는 고유한 접근 문자열을 가진 사용자를 따로 만들어, 애플리케이션마다 자기 권한을 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Encryption at rest does not protect traffic, and a security group is not authentication.",
          "ko": "저장 시 암호화는 트래픽을 보호하지 않고, 보안 그룹은 인증이 아닙니다."
        },
        "C": {
          "en": "A shared token does not give each application its own identity and permissions.",
          "ko": "공유 토큰은 애플리케이션마다 고유한 신원과 권한을 주지 않습니다."
        },
        "D": {
          "en": "An NLB does not add authentication and is not a supported way to front the cache.",
          "ko": "NLB는 인증을 더하지 않고, 캐시 앞에 두는 지원 방식도 아닙니다."
        }
      }
    },
    {
      "id": "real10-v2-13",
      "number": 13,
      "domain": "cost",
      "tags": [
        "Amazon CloudWatch",
        "Metric Streams",
        "Third-Party Monitoring"
      ],
      "question": {
        "en": "A third-party monitoring tool polls thousands of metrics from several accounts every minute by calling GetMetricData, and the API request charges are high. The tool can receive data through an HTTP endpoint.\nWhich solution will reduce costs?",
        "ko": "서드파티 모니터링 도구가 여러 계정의 지표 수천 개를 GetMetricData로 1분마다 폴링해, API 요청 요금이 큽니다. 이 도구는 HTTP 엔드포인트로 데이터를 받을 수 있습니다.\n비용을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use CloudWatch Metric Streams to push the metrics through Data Firehose.",
          "ko": "CloudWatch Metric Streams로 Data Firehose를 통해 지표를 보낸다."
        },
        {
          "k": "B",
          "en": "Increase the polling interval of the tool to every 10 seconds.",
          "ko": "도구의 폴링 간격을 10초로 바꾼다."
        },
        {
          "k": "C",
          "en": "Export the metrics to S3 once a day with a scheduled Lambda function.",
          "ko": "예약된 Lambda 함수로 하루 한 번 지표를 S3로 내보낸다."
        },
        {
          "k": "D",
          "en": "Turn on detailed monitoring for all instances.",
          "ko": "모든 인스턴스에 세부 모니터링을 켠다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**CloudWatch Metric Streams** continuously push metrics through **Amazon Data Firehose** to an HTTP endpoint, which is usually cheaper and faster than high-volume API polling.",
        "ko": "**CloudWatch Metric Streams**는 **Amazon Data Firehose**를 통해 HTTP 엔드포인트로 지표를 계속 보내며, 대량 API 폴링보다 보통 싸고 빠릅니다."
      },
      "why_wrong": {
        "B": {
          "en": "Polling more often increases API charges.",
          "ko": "더 자주 폴링하면 API 요금이 늘어납니다."
        },
        "C": {
          "en": "Daily exports do not meet the tool's near-real-time monitoring needs.",
          "ko": "하루 한 번 내보내기는 도구의 준실시간 모니터링에 맞지 않습니다."
        },
        "D": {
          "en": "Detailed monitoring adds cost and more metric data to poll.",
          "ko": "세부 모니터링은 비용과 폴링할 데이터를 늘립니다."
        }
      }
    },
    {
      "id": "real10-v2-14",
      "number": 14,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Multi-AZ Maintenance",
        "Patching Downtime"
      ],
      "question": {
        "en": "A Single-AZ RDS for MySQL instance goes offline for several minutes each time OS patches or instance class changes are applied during the maintenance window. The business wants to minimize this downtime.\nWhich solution will meet these requirements?",
        "ko": "단일 AZ RDS for MySQL 인스턴스는 유지 관리 기간에 OS 패치나 인스턴스 클래스 변경을 적용할 때마다 몇 분씩 오프라인이 됩니다. 비즈니스는 이 중단을 최소화하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Turn off automatic minor version upgrades.",
          "ko": "자동 마이너 버전 업그레이드를 끈다."
        },
        {
          "k": "B",
          "en": "Move the maintenance window to the night.",
          "ko": "유지 관리 기간을 밤으로 옮긴다."
        },
        {
          "k": "C",
          "en": "Convert the instance to a Multi-AZ deployment.",
          "ko": "인스턴스를 다중 AZ 배포로 바꾼다."
        },
        {
          "k": "D",
          "en": "Add a read replica in another AZ.",
          "ko": "다른 AZ에 읽기 전용 복제본을 추가한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "With **Multi-AZ**, RDS applies maintenance to the **standby first**, fails over, and then patches the old primary, so downtime is limited to the failover time.",
        "ko": "**다중 AZ**에서는 RDS가 **대기 인스턴스에 먼저** 유지 관리를 적용하고 장애 조치한 뒤 이전 기본 인스턴스를 패치하므로, 중단이 장애 조치 시간으로 줄어듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "OS patches and class changes still cause downtime, and skipping updates adds risk.",
          "ko": "OS 패치와 클래스 변경은 여전히 중단을 일으키고, 업데이트를 건너뛰면 위험이 늡니다."
        },
        "B": {
          "en": "Moving the window changes when the downtime happens, not how long it is.",
          "ko": "기간을 옮기면 중단 시점만 바뀔 뿐 길이는 그대로입니다."
        },
        "D": {
          "en": "A read replica does not take over automatically during maintenance.",
          "ko": "읽기 전용 복제본은 유지 관리 중 자동으로 넘겨받지 않습니다."
        }
      }
    },
    {
      "id": "real10-v2-15",
      "number": 15,
      "domain": "secure",
      "tags": [
        "Network Access Analyzer",
        "Network Paths",
        "Compliance Verification"
      ],
      "question": {
        "en": "Auditors want evidence that no database subnet in any VPC has a network path to or from the internet, now and after future changes. The team wants an AWS-native analysis of the network configuration, without sending test traffic.\nWhich solution will meet these requirements?",
        "ko": "감사인은 어느 VPC의 DB 서브넷도 지금과 앞으로의 변경 후에도 인터넷과 오가는 네트워크 경로가 없다는 증거를 원합니다. 팀은 테스트 트래픽을 보내지 않고 네트워크 구성을 분석하는 AWS 기본 방식을 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run Amazon Inspector network reachability scans on the database instances.",
          "ko": "데이터베이스 인스턴스에 Amazon Inspector 네트워크 도달성 검사를 실행한다."
        },
        {
          "k": "B",
          "en": "Review VPC Flow Logs for traffic between the internet and the subnets.",
          "ko": "인터넷과 서브넷 사이의 트래픽을 VPC 흐름 로그에서 검토한다."
        },
        {
          "k": "C",
          "en": "Use Reachability Analyzer between each database and an internet gateway.",
          "ko": "데이터베이스마다 인터넷 게이트웨이까지 Reachability Analyzer를 쓴다."
        },
        {
          "k": "D",
          "en": "Run Network Access Analyzer with a scope for internet paths.",
          "ko": "인터넷 경로 범위로 Network Access Analyzer를 실행한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Network Access Analyzer** checks network configuration against **access scopes** (for example, no internet path to database subnets) and reports every finding, which can be rerun after changes as evidence.",
        "ko": "**Network Access Analyzer**는 **접근 범위**(예: DB 서브넷으로 인터넷 경로 없음)에 비추어 네트워크 구성을 점검하고 모든 결과를 보고하며, 변경 후 다시 실행해 증거로 쓸 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Inspector reports exposure of instances, not a scope-based check of all subnet paths.",
          "ko": "Inspector는 인스턴스 노출을 보고할 뿐 서브넷 경로 전체를 범위 기반으로 점검하지 않습니다."
        },
        "B": {
          "en": "Flow logs show traffic that happened, not paths that could exist.",
          "ko": "흐름 로그는 발생한 트래픽만 보여 줄 뿐 존재할 수 있는 경로는 아닙니다."
        },
        "C": {
          "en": "Reachability Analyzer checks one source and destination pair at a time.",
          "ko": "Reachability Analyzer는 출발지·목적지 한 쌍씩만 점검합니다."
        }
      }
    },
    {
      "id": "real10-v2-16",
      "number": 16,
      "domain": "performance",
      "tags": [
        "Amazon Route 53",
        "Latency-Based Routing",
        "Multi-Region"
      ],
      "question": {
        "en": "An API is deployed behind ALBs in us-east-1, eu-west-1, and ap-northeast-1. Users around the world must be sent to the Region that gives them the fastest response, and an unhealthy Region must be skipped.\nWhich solution will meet these requirements?",
        "ko": "API가 us-east-1, eu-west-1, ap-northeast-1의 ALB 뒤에 배포되어 있습니다. 전 세계 사용자는 가장 빠른 응답을 주는 리전으로 보내져야 하고, 비정상 리전은 건너뛰어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Route 53 geolocation routing by continent",
          "ko": "대륙별 Route 53 지리적 위치 라우팅"
        },
        {
          "k": "B",
          "en": "Route 53 latency-based routing with health checks",
          "ko": "상태 확인을 쓰는 Route 53 지연 시간 기반 라우팅"
        },
        {
          "k": "C",
          "en": "Route 53 weighted routing with equal weights",
          "ko": "같은 가중치의 Route 53 가중치 기반 라우팅"
        },
        {
          "k": "D",
          "en": "Route 53 multivalue answer routing",
          "ko": "Route 53 다중 응답 라우팅"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Latency-based routing** answers with the Region that has the lowest measured latency for the user, and **health checks** remove unhealthy Regions from the answers.",
        "ko": "**지연 시간 기반 라우팅**은 사용자에게 측정 지연이 가장 낮은 리전으로 응답하고, **상태 확인**이 비정상 리전을 응답에서 뺍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Geography is not the same as the lowest latency.",
          "ko": "지리적 위치가 곧 가장 낮은 지연은 아닙니다."
        },
        "C": {
          "en": "Weighted routing spreads traffic evenly, not by speed.",
          "ko": "가중치 라우팅은 트래픽을 고르게 나눌 뿐 속도로 나누지 않습니다."
        },
        "D": {
          "en": "Multivalue returns several random healthy records, not the fastest one.",
          "ko": "다중 응답은 정상 레코드 여러 개를 무작위로 줄 뿐 가장 빠른 것을 주지 않습니다."
        }
      }
    },
    {
      "id": "real10-v2-17",
      "number": 17,
      "domain": "secure",
      "tags": [
        "IAM Access Analyzer",
        "Policy Validation",
        "CI/CD Guardrails"
      ],
      "question": {
        "en": "Developers write IAM policies in infrastructure-as-code templates. Before deployment, the security team wants the pipeline to fail automatically if a policy grants new public access or more access than an approved reference policy.\nWhich solution will meet these requirements?",
        "ko": "개발자는 IaC 템플릿에 IAM 정책을 씁니다. 보안팀은 배포 전에 정책이 새 공개 접근을 주거나 승인된 기준 정책보다 많은 접근을 주면 파이프라인이 자동으로 실패하기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run IAM Access Analyzer custom policy checks in the pipeline.",
          "ko": "파이프라인에서 IAM Access Analyzer 사용자 지정 정책 검사를 실행한다."
        },
        {
          "k": "B",
          "en": "Enable AWS Config rules that flag over-permissive policies after deployment.",
          "ko": "배포 후 과도한 정책을 표시하는 AWS Config 규칙을 켠다."
        },
        {
          "k": "C",
          "en": "Ask a security engineer to review every policy in the pull request.",
          "ko": "보안 엔지니어가 풀 요청마다 모든 정책을 검토하게 한다."
        },
        {
          "k": "D",
          "en": "Attach permissions boundaries to every role after deployment.",
          "ko": "배포 후 모든 역할에 권한 경계를 연결한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**IAM Access Analyzer custom policy checks** (such as CheckNoPublicAccess and CheckNoNewAccess) compare policies against rules or a reference policy, and they can fail a CI/CD step **before deployment**.",
        "ko": "**IAM Access Analyzer 사용자 지정 정책 검사**(CheckNoPublicAccess, CheckNoNewAccess 등)는 정책을 규칙이나 기준 정책과 비교하며, **배포 전에** CI/CD 단계를 실패시킬 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Config finds problems only after the policy is deployed.",
          "ko": "Config는 정책이 배포된 뒤에만 문제를 찾습니다."
        },
        "C": {
          "en": "Manual review is slow and inconsistent at scale.",
          "ko": "수동 검토는 규모가 커지면 느리고 일관성이 없습니다."
        },
        "D": {
          "en": "Boundaries limit roles after deployment but do not fail the pipeline.",
          "ko": "경계는 배포 후 역할을 제한할 뿐 파이프라인을 실패시키지 않습니다."
        }
      }
    },
    {
      "id": "real10-v2-18",
      "number": 18,
      "domain": "cost",
      "tags": [
        "Amazon Athena",
        "Query Result Reuse",
        "Repeated Dashboards"
      ],
      "question": {
        "en": "Dozens of analysts open the same dashboard, which runs the same Athena queries over a large dataset several times an hour. The data is updated only once a day, and Athena scan charges are high.\nWhich solution will reduce costs with the LEAST effort?",
        "ko": "분석가 수십 명이 같은 대시보드를 열고, 대시보드는 큰 데이터셋에 같은 Athena 쿼리를 한 시간에 여러 번 실행합니다. 데이터는 하루에 한 번만 갱신되고, Athena 스캔 요금이 큽니다.\n가장 적은 노력으로 비용을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Load the dataset into a provisioned Redshift cluster.",
          "ko": "데이터셋을 프로비저닝된 Redshift 클러스터에 적재한다."
        },
        {
          "k": "B",
          "en": "Create a separate Athena workgroup for each analyst.",
          "ko": "분석가마다 별도의 Athena 작업 그룹을 만든다."
        },
        {
          "k": "C",
          "en": "Copy the dataset to S3 Standard-IA to lower the scan price.",
          "ko": "스캔 가격을 낮추도록 데이터셋을 S3 Standard-IA로 복사한다."
        },
        {
          "k": "D",
          "en": "Enable Athena query result reuse.",
          "ko": "Athena 쿼리 결과 재사용을 켠다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Query result reuse** returns the stored result of an identical earlier query within the maximum age, so repeated dashboard queries do not scan the data again.",
        "ko": "**쿼리 결과 재사용**은 최대 수명 안에서 같은 이전 쿼리의 저장된 결과를 돌려주므로, 대시보드의 반복 쿼리가 데이터를 다시 스캔하지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A Redshift cluster is a large change and adds a fixed cost.",
          "ko": "Redshift 클러스터는 큰 변경이고 고정 비용을 더합니다."
        },
        "B": {
          "en": "Workgroups separate settings and costs; they do not reduce scanning.",
          "ko": "작업 그룹은 설정과 비용을 나눌 뿐 스캔을 줄이지 않습니다."
        },
        "C": {
          "en": "Athena charges by data scanned, not by storage class, and IA adds retrieval charges.",
          "ko": "Athena는 스토리지 클래스가 아니라 스캔한 데이터로 과금하고, IA는 검색 요금을 더합니다."
        }
      }
    },
    {
      "id": "real10-v2-19",
      "number": 19,
      "domain": "resilient",
      "tags": [
        "DynamoDB Streams",
        "24-Hour Retention",
        "Kinesis Data Streams for DynamoDB"
      ],
      "question": {
        "en": "A downstream consumer of a DynamoDB table's change stream may be offline for up to 3 days during a migration. The team must not lose any change records during that time.\nWhich solution will meet these requirements?",
        "ko": "DynamoDB 테이블 변경 스트림의 하위 소비자가 마이그레이션 중 최대 3일간 오프라인일 수 있습니다. 팀은 그동안 변경 레코드를 하나도 잃으면 안 됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Kinesis Data Streams for DynamoDB with 7-day retention.",
          "ko": "7일 보존의 Kinesis Data Streams for DynamoDB를 쓴다."
        },
        {
          "k": "B",
          "en": "Increase the DynamoDB Streams retention period to 7 days.",
          "ko": "DynamoDB Streams 보존 기간을 7일로 늘린다."
        },
        {
          "k": "C",
          "en": "Enable point-in-time recovery, and replay changes from it.",
          "ko": "특정 시점 복구를 켜고, 거기서 변경을 다시 재생한다."
        },
        {
          "k": "D",
          "en": "Add a second Lambda consumer to DynamoDB Streams.",
          "ko": "DynamoDB Streams에 두 번째 Lambda 소비자를 추가한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "DynamoDB Streams keeps records for only **24 hours**, and that cannot be changed. **Kinesis Data Streams for DynamoDB** captures the same changes, and its retention can be extended up to **365 days**.",
        "ko": "DynamoDB Streams는 레코드를 **24시간**만 보관하며 바꿀 수 없습니다. **Kinesis Data Streams for DynamoDB**는 같은 변경을 캡처하고, 보존 기간을 최대 **365일**까지 늘릴 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "DynamoDB Streams retention is fixed at 24 hours.",
          "ko": "DynamoDB Streams 보존 기간은 24시간으로 고정입니다."
        },
        "C": {
          "en": "PITR restores a table to a point in time; it is not a change stream.",
          "ko": "PITR은 테이블을 한 시점으로 복원할 뿐 변경 스트림이 아닙니다."
        },
        "D": {
          "en": "Another consumer does not extend how long records are kept.",
          "ko": "소비자를 더해도 레코드 보관 기간은 늘지 않습니다."
        }
      }
    },
    {
      "id": "real10-v2-20",
      "number": 20,
      "domain": "resilient",
      "tags": [
        "Application Load Balancer",
        "LCU Reservations",
        "Anticipated Spikes"
      ],
      "question": {
        "en": "A ticketing company expects traffic to jump from almost zero to millions of requests within seconds when a major concert sale opens at a known time. The ALB must handle the spike from the first second.\nWhich solution will meet these requirements?",
        "ko": "티켓 회사는 정해진 시간에 대형 공연 판매가 열리면 트래픽이 몇 초 만에 거의 0에서 수백만 요청으로 뛸 것으로 예상합니다. ALB는 첫 1초부터 급증을 처리해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable cross-zone load balancing on the ALB.",
          "ko": "ALB에서 교차 영역 로드 밸런싱을 켠다."
        },
        {
          "k": "B",
          "en": "Replace the ALB with a Network Load Balancer.",
          "ko": "ALB를 Network Load Balancer로 바꾼다."
        },
        {
          "k": "C",
          "en": "Reserve ALB capacity (LCU reservation) ahead of the sale.",
          "ko": "판매 전에 ALB 용량(LCU 예약)을 예약한다."
        },
        {
          "k": "D",
          "en": "Add more targets to the target group one hour before the sale.",
          "ko": "판매 한 시간 전에 대상 그룹에 대상을 더 추가한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **LCU reservation** (load balancer capacity unit reservation) pre-provisions ALB capacity for a known event, so the load balancer does not need to scale up during the spike.",
        "ko": "**LCU 예약**(로드 밸런서 용량 단위 예약)은 알려진 이벤트에 대비해 ALB 용량을 미리 확보하므로, 급증 중에 로드 밸런서가 확장할 필요가 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Cross-zone balancing spreads traffic across targets; it does not add ALB capacity.",
          "ko": "교차 영역은 대상 간에 트래픽을 나눌 뿐 ALB 용량을 늘리지 않습니다."
        },
        "B": {
          "en": "An NLB lacks the Layer 7 routing the application uses and is a larger change.",
          "ko": "NLB에는 애플리케이션이 쓰는 7계층 라우팅이 없고, 더 큰 변경입니다."
        },
        "D": {
          "en": "More targets help the backend, but the ALB itself may still need to scale.",
          "ko": "대상을 늘리면 백엔드에 도움이 되지만, ALB 자체는 여전히 확장해야 할 수 있습니다."
        }
      }
    },
    {
      "id": "real10-v2-21",
      "number": 21,
      "domain": "performance",
      "tags": [
        "Amazon FSx for Windows File Server",
        "SMB",
        "Active Directory"
      ],
      "question": {
        "en": "A company is moving Windows file shares that use NTFS permissions, Active Directory integration, and DFS namespaces to AWS. It wants a fully managed service, and users must keep their existing permissions.\nWhich solution will meet these requirements?",
        "ko": "회사가 NTFS 권한, Active Directory 통합, DFS 네임스페이스를 쓰는 Windows 파일 공유를 AWS로 옮깁니다. 완전 관리형 서비스를 원하고, 사용자는 기존 권한을 유지해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon EFS with access points for each department",
          "ko": "부서마다 액세스 포인트를 둔 Amazon EFS"
        },
        {
          "k": "B",
          "en": "Amazon FSx for Windows File Server",
          "ko": "Amazon FSx for Windows File Server"
        },
        {
          "k": "C",
          "en": "Amazon FSx for Lustre linked to an S3 bucket",
          "ko": "S3 버킷과 연결된 Amazon FSx for Lustre"
        },
        {
          "k": "D",
          "en": "Windows Server on EC2 with EBS volumes",
          "ko": "EBS 볼륨을 쓰는 EC2의 Windows Server"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**FSx for Windows File Server** provides fully managed **SMB** shares with **NTFS ACLs**, **Active Directory** integration, and support for **DFS namespaces**.",
        "ko": "**FSx for Windows File Server**는 **NTFS ACL**, **Active Directory** 통합, **DFS 네임스페이스** 지원과 함께 완전 관리형 **SMB** 공유를 제공합니다."
      },
      "why_wrong": {
        "A": {
          "en": "EFS uses NFS and POSIX permissions, not SMB with NTFS ACLs.",
          "ko": "EFS는 NFS와 POSIX 권한을 쓸 뿐 NTFS ACL이 있는 SMB가 아닙니다."
        },
        "C": {
          "en": "Lustre is for high-performance Linux workloads, not Windows shares.",
          "ko": "Lustre는 고성능 Linux 워크로드용이지 Windows 공유용이 아닙니다."
        },
        "D": {
          "en": "Self-managed Windows servers are not fully managed.",
          "ko": "직접 관리하는 Windows 서버는 완전 관리형이 아닙니다."
        }
      }
    },
    {
      "id": "real10-v2-22",
      "number": 22,
      "domain": "secure",
      "tags": [
        "S3 Object Lock",
        "Governance Mode",
        "Privileged Override"
      ],
      "question": {
        "en": "A company must protect backup objects from deletion for 90 days. However, in exceptional cases such as data stored by mistake, a small group of administrators must be able to remove the protection.\nWhich solution will meet these requirements?",
        "ko": "회사는 백업 객체를 90일간 삭제되지 않게 보호해야 하지만, 실수로 저장한 데이터 같은 예외 상황에서는 소수의 관리자가 보호를 해제할 수 있어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Object Lock in compliance mode with a 90-day retention period.",
          "ko": "90일 보존 기간의 규정 준수 모드 Object Lock을 쓴다."
        },
        {
          "k": "B",
          "en": "Enable MFA Delete on the bucket for all users.",
          "ko": "모든 사용자에 대해 버킷에 MFA Delete를 켠다."
        },
        {
          "k": "C",
          "en": "Use a bucket policy that denies s3:DeleteObject for 90 days.",
          "ko": "90일간 s3:DeleteObject를 거부하는 버킷 정책을 쓴다."
        },
        {
          "k": "D",
          "en": "Use governance mode with a bypass permission for admins.",
          "ko": "거버넌스 모드와 관리자용 우회 권한을 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Governance mode** protects objects from most users, but principals with **s3:BypassGovernanceRetention** can override the retention when needed.",
        "ko": "**거버넌스 모드**는 대부분의 사용자로부터 객체를 보호하지만, **s3:BypassGovernanceRetention** 권한이 있는 주체는 필요할 때 보존을 무시할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Compliance mode cannot be overridden by anyone, including the root user.",
          "ko": "규정 준수 모드는 루트 사용자를 포함해 누구도 무시할 수 없습니다."
        },
        "B": {
          "en": "MFA Delete protects versions but has no retention period, and only the root user can configure it.",
          "ko": "MFA Delete는 버전을 보호하지만 보존 기간이 없고, 루트 사용자만 설정할 수 있습니다."
        },
        "C": {
          "en": "A bucket policy has no per-object 90-day timer and can be changed by any admin.",
          "ko": "버킷 정책에는 객체별 90일 타이머가 없고, 어떤 관리자든 바꿀 수 있습니다."
        }
      }
    },
    {
      "id": "real10-v2-23",
      "number": 23,
      "domain": "performance",
      "tags": [
        "Amazon ElastiCache",
        "Session Store",
        "Stateless Web Tier"
      ],
      "question": {
        "en": "A web application stores user sessions in instance memory and uses sticky sessions. When the group scales in, users are logged out, and load is uneven across instances.\nWhich solution will meet these requirements?",
        "ko": "웹 애플리케이션이 사용자 세션을 인스턴스 메모리에 저장하고 고정 세션을 씁니다. 그룹이 축소되면 사용자가 로그아웃되고, 인스턴스 간 부하가 고르지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the stickiness duration to 7 days.",
          "ko": "고정 기간을 7일로 늘린다."
        },
        {
          "k": "B",
          "en": "Turn on connection draining with a 1-hour timeout.",
          "ko": "1시간 제한의 연결 드레이닝을 켠다."
        },
        {
          "k": "C",
          "en": "Store sessions in ElastiCache.",
          "ko": "세션을 ElastiCache에 저장한다."
        },
        {
          "k": "D",
          "en": "Disable scale-in for the Auto Scaling group.",
          "ko": "Auto Scaling 그룹의 축소를 끈다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Storing sessions in a shared store such as **ElastiCache** makes the web tier **stateless**, so any instance can serve any user, and scale-in no longer logs users out.",
        "ko": "세션을 **ElastiCache** 같은 공유 저장소에 두면 웹 계층이 **상태 비저장**이 되어, 어떤 인스턴스든 어떤 사용자에게나 응답하고 축소해도 로그아웃되지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Longer stickiness makes load more uneven and still loses sessions on scale-in.",
          "ko": "고정을 늘리면 부하가 더 고르지 않고, 축소 시 여전히 세션을 잃습니다."
        },
        "B": {
          "en": "Draining finishes in-flight requests; sessions are still lost when the instance ends.",
          "ko": "드레이닝은 진행 중인 요청을 끝낼 뿐, 인스턴스가 끝나면 세션은 여전히 사라집니다."
        },
        "D": {
          "en": "Never scaling in wastes money and does not fix the uneven load.",
          "ko": "축소하지 않으면 돈이 낭비되고 고르지 않은 부하도 해결되지 않습니다."
        }
      }
    },
    {
      "id": "real10-v2-24",
      "number": 24,
      "domain": "cost",
      "tags": [
        "Amazon DynamoDB",
        "GSI Projections",
        "Write and Storage Cost"
      ],
      "question": {
        "en": "Items in a DynamoDB table are about 30 KB, and a GSI projects all attributes (ALL). Queries on the GSI only ever need three small attributes. Write and storage costs for the GSI are high.\nWhich solution will reduce costs the MOST?",
        "ko": "DynamoDB 테이블 항목은 약 30KB이고, 모든 속성을 프로젝션하는(ALL) GSI가 있습니다. GSI 쿼리는 항상 작은 속성 세 개만 필요합니다. GSI의 쓰기와 스토리지 비용이 큽니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change the table to the Standard-IA table class.",
          "ko": "테이블을 Standard-IA 테이블 클래스로 바꾼다."
        },
        {
          "k": "B",
          "en": "Recreate the GSI with an INCLUDE projection of only the three attributes.",
          "ko": "속성 세 개만 INCLUDE 프로젝션하는 GSI로 다시 만든다."
        },
        {
          "k": "C",
          "en": "Switch the table to on-demand capacity mode.",
          "ko": "테이블을 온디맨드 용량 모드로 바꾼다."
        },
        {
          "k": "D",
          "en": "Replace the GSI with a local secondary index that projects all attributes.",
          "ko": "GSI를 모든 속성을 프로젝션하는 로컬 보조 인덱스로 바꾼다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Each GSI write copies the projected attributes. Projecting **only the needed attributes** (KEYS_ONLY or **INCLUDE**) makes index items small, which lowers the GSI write and storage cost.",
        "ko": "GSI 쓰기마다 프로젝션된 속성이 복사됩니다. **필요한 속성만** 프로젝션하면(KEYS_ONLY나 **INCLUDE**) 인덱스 항목이 작아져 GSI 쓰기와 스토리지 비용이 줄어듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Standard-IA lowers storage price but raises write cost, and the index items stay large.",
          "ko": "Standard-IA는 저장 가격을 낮추지만 쓰기 비용을 올리고, 인덱스 항목은 여전히 큽니다."
        },
        "C": {
          "en": "The capacity mode does not change the size of each index write.",
          "ko": "용량 모드는 인덱스 쓰기 크기를 바꾸지 않습니다."
        },
        "D": {
          "en": "LSIs must be created with the table, use the same partition key, and still copy all attributes.",
          "ko": "LSI는 테이블과 함께 만들어야 하고 같은 파티션 키를 쓰며, 여전히 모든 속성을 복사합니다."
        }
      }
    },
    {
      "id": "real10-v2-25",
      "number": 25,
      "domain": "resilient",
      "tags": [
        "Amazon EventBridge",
        "Global Endpoints",
        "Regional Failover"
      ],
      "question": {
        "en": "Producers send business events to a custom EventBridge event bus in us-east-1. The company wants events to be routed to a secondary Region automatically if the primary Region has problems, without changing producer code during the event.\nWhich solution will meet these requirements?",
        "ko": "생산자가 us-east-1의 EventBridge 사용자 지정 이벤트 버스로 업무 이벤트를 보냅니다. 회사는 기본 리전에 문제가 생기면 이벤트가 자동으로 보조 리전으로 라우팅되기를 원하며, 그때 생산자 코드를 바꾸지 않으려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a rule that forwards every event to a bus in the secondary Region.",
          "ko": "모든 이벤트를 보조 리전의 버스로 전달하는 규칙을 추가한다."
        },
        {
          "k": "B",
          "en": "Use EventBridge Pipes to copy events to an SQS queue in another Region.",
          "ko": "EventBridge Pipes로 이벤트를 다른 리전의 SQS 대기열로 복사한다."
        },
        {
          "k": "C",
          "en": "Turn on EventBridge archive and replay in us-east-1.",
          "ko": "us-east-1에서 EventBridge 아카이브와 재생을 켠다."
        },
        {
          "k": "D",
          "en": "Create an EventBridge global endpoint with a Route 53 health check.",
          "ko": "Route 53 상태 확인이 있는 EventBridge 글로벌 엔드포인트를 만든다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "An **EventBridge global endpoint** sends events to the primary bus and, when a **Route 53 health check** fails, automatically sends them to the secondary bus, with the same endpoint for producers.",
        "ko": "**EventBridge 글로벌 엔드포인트**는 기본 버스로 이벤트를 보내다가, **Route 53 상태 확인**이 실패하면 생산자에게는 같은 엔드포인트로 자동으로 보조 버스에 보냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Forwarding depends on the primary bus, which is the part that fails.",
          "ko": "전달은 장애가 나는 기본 버스에 의존합니다."
        },
        "B": {
          "en": "Pipes run in the primary Region and do not fail over the producers' target.",
          "ko": "Pipes는 기본 리전에서 실행되고, 생산자의 대상을 장애 조치하지 않습니다."
        },
        "C": {
          "en": "Archives are in the same Region and do not help when that Region is impaired.",
          "ko": "아카이브는 같은 리전에 있어 그 리전이 장애일 때 도움이 되지 않습니다."
        }
      }
    },
    {
      "id": "real10-v2-26",
      "number": 26,
      "domain": "secure",
      "tags": [
        "Choose two",
        "EBS Encryption",
        "Preventive Controls",
        "SCP"
      ],
      "question": {
        "en": "A company requires every EBS volume in every account to be encrypted. New volumes created by any method, including the API, must be encrypted, and no one in a member account may turn this setting off.\nWhich combination of steps will meet these requirements? (Choose two.)",
        "ko": "회사는 모든 계정의 모든 EBS 볼륨이 암호화되기를 요구합니다. API를 포함해 어떤 방법으로 만든 새 볼륨도 암호화되어야 하고, 멤버 계정의 누구도 이 설정을 끌 수 없어야 합니다.\n이 요구 사항을 충족하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable EBS encryption by default in every account and Region.",
          "ko": "모든 계정과 리전에서 EBS 기본 암호화를 켠다."
        },
        {
          "k": "B",
          "en": "Use an AWS Config rule that reports unencrypted volumes.",
          "ko": "암호화되지 않은 볼륨을 보고하는 AWS Config 규칙을 쓴다."
        },
        {
          "k": "C",
          "en": "Attach an SCP that denies ec2:DisableEbsEncryptionByDefault.",
          "ko": "ec2:DisableEbsEncryptionByDefault를 거부하는 SCP를 연결한다."
        },
        {
          "k": "D",
          "en": "Encrypt the AMIs that teams use most often.",
          "ko": "팀이 가장 자주 쓰는 AMI를 암호화한다."
        },
        {
          "k": "E",
          "en": "Ask teams to tick the encryption box when they create volumes.",
          "ko": "볼륨을 만들 때 팀이 암호화 상자를 체크하게 한다."
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "**EBS encryption by default** encrypts every new volume in an account and Region, whatever method creates it. An **SCP** that denies **DisableEbsEncryptionByDefault** stops member accounts from turning it off.",
        "ko": "**EBS 기본 암호화**는 어떤 방법으로 만들든 계정·리전의 모든 새 볼륨을 암호화합니다. **DisableEbsEncryptionByDefault**를 거부하는 **SCP**는 멤버 계정이 이를 끄지 못하게 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Config detects problems after the volume exists; it does not prevent them.",
          "ko": "Config는 볼륨이 생긴 뒤 문제를 탐지할 뿐 막지 않습니다."
        },
        "D": {
          "en": "Encrypted AMIs do not cover volumes created in other ways.",
          "ko": "암호화된 AMI는 다른 방법으로 만든 볼륨을 다루지 않습니다."
        },
        "E": {
          "en": "Manual steps cannot guarantee that every volume is encrypted.",
          "ko": "수동 단계로는 모든 볼륨의 암호화를 보장할 수 없습니다."
        }
      }
    },
    {
      "id": "real10-v2-27",
      "number": 27,
      "domain": "cost",
      "tags": [
        "Amazon S3",
        "Requester Pays",
        "Shared Datasets"
      ],
      "question": {
        "en": "A research institute shares a 500 TB dataset in S3 with partner institutions that each have their own AWS account. The partners download large parts of the data often, and the institute pays high request and data transfer charges.\nWhich solution will reduce the institute's costs?",
        "ko": "연구소가 각자 AWS 계정이 있는 협력 기관들과 S3의 500TB 데이터셋을 공유합니다. 협력 기관은 데이터의 큰 부분을 자주 내려받고, 연구소가 높은 요청·데이터 전송 요금을 냅니다.\n연구소의 비용을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Requester Pays on the bucket.",
          "ko": "버킷에 요청자 지불을 켠다."
        },
        {
          "k": "B",
          "en": "Move the dataset to S3 Glacier Instant Retrieval.",
          "ko": "데이터셋을 S3 Glacier Instant Retrieval로 옮긴다."
        },
        {
          "k": "C",
          "en": "Put a CloudFront distribution in front of the bucket.",
          "ko": "버킷 앞에 CloudFront 배포를 둔다."
        },
        {
          "k": "D",
          "en": "Enable S3 Transfer Acceleration on the bucket.",
          "ko": "버킷에 S3 Transfer Acceleration을 켠다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "With **Requester Pays**, the requester's AWS account pays the request and data transfer charges, and the bucket owner pays only for storage.",
        "ko": "**요청자 지불**을 켜면 요청자의 AWS 계정이 요청·데이터 전송 요금을 내고, 버킷 소유자는 스토리지 요금만 냅니다."
      },
      "why_wrong": {
        "B": {
          "en": "Frequent access to Glacier Instant Retrieval adds high retrieval charges.",
          "ko": "Glacier Instant Retrieval에 자주 접근하면 검색 요금이 크게 늡니다."
        },
        "C": {
          "en": "The institute would still pay for CloudFront data transfer.",
          "ko": "연구소가 여전히 CloudFront 데이터 전송 요금을 냅니다."
        },
        "D": {
          "en": "Transfer Acceleration adds charges for the bucket owner.",
          "ko": "Transfer Acceleration은 버킷 소유자의 요금을 늘립니다."
        }
      }
    },
    {
      "id": "real10-v2-28",
      "number": 28,
      "domain": "secure",
      "tags": [
        "Amazon Cognito",
        "User Pool Groups",
        "Role-Based Access"
      ],
      "question": {
        "en": "A mobile app's Cognito user pool has regular users and premium users. Through an identity pool that issues temporary AWS credentials, premium users must be able to read premium S3 content, while regular users must not.\nWhich solution will meet these requirements?",
        "ko": "모바일 앱의 Cognito 사용자 풀에 일반 사용자와 프리미엄 사용자가 있습니다. 임시 AWS 자격 증명을 발급하는 자격 증명 풀을 통해 프리미엄 사용자는 프리미엄 S3 콘텐츠를 읽을 수 있어야 하고, 일반 사용자는 그러면 안 됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Give all users one IAM role, and hide premium links in the app.",
          "ko": "모든 사용자에게 IAM 역할 하나를 주고, 앱에서 프리미엄 링크를 숨긴다."
        },
        {
          "k": "B",
          "en": "Create an IAM user for each premium user.",
          "ko": "프리미엄 사용자마다 IAM 사용자를 만든다."
        },
        {
          "k": "C",
          "en": "Put premium users in a user pool group with a premium IAM role, and use role-based access.",
          "ko": "프리미엄 사용자를 프리미엄 IAM 역할이 있는 사용자 풀 그룹에 넣고, 역할 기반 접근을 쓴다."
        },
        {
          "k": "D",
          "en": "Make the premium content public, and share signed links only with premium users.",
          "ko": "프리미엄 콘텐츠를 공개하고, 프리미엄 사용자에게만 서명된 링크를 공유한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **user pool group** can have an **IAM role**. When the identity pool uses **role-based access** from the token, premium users receive credentials for the premium role.",
        "ko": "**사용자 풀 그룹**에 **IAM 역할**을 둘 수 있습니다. 자격 증명 풀이 토큰의 **역할 기반 접근**을 쓰면, 프리미엄 사용자는 프리미엄 역할의 자격 증명을 받습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Hiding links in the app is not access control; anyone could call S3 directly.",
          "ko": "앱에서 링크를 숨기는 것은 접근 통제가 아니며, 누구나 S3를 직접 호출할 수 있습니다."
        },
        "B": {
          "en": "IAM users for app users are long-term credentials and do not scale.",
          "ko": "앱 사용자용 IAM 사용자는 장기 자격 증명이고 확장되지 않습니다."
        },
        "D": {
          "en": "Public content can be read by anyone.",
          "ko": "공개 콘텐츠는 누구나 읽을 수 있습니다."
        }
      }
    },
    {
      "id": "real10-v2-29",
      "number": 29,
      "domain": "performance",
      "tags": [
        "AWS DataSync",
        "Online Data Transfer",
        "NFS Migration"
      ],
      "question": {
        "en": "A company must copy 60 TB from an on-premises NFS server to Amazon EFS within one week over a 10 Gbps Direct Connect link. The transfer must verify data integrity and preserve file metadata, with little custom work.\nWhich solution will meet these requirements?",
        "ko": "회사는 온프레미스 NFS 서버의 60TB를 10Gbps Direct Connect로 1주일 안에 Amazon EFS로 복사해야 합니다. 전송은 데이터 무결성을 검증하고 파일 메타데이터를 보존해야 하며, 직접 작업은 적어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Order AWS Snowball Edge devices, and import the data into EFS.",
          "ko": "AWS Snowball Edge 장치를 주문하고, 데이터를 EFS로 가져온다."
        },
        {
          "k": "B",
          "en": "Use AWS DataSync with an agent on premises and EFS as the destination.",
          "ko": "온프레미스 에이전트와 EFS 대상을 둔 AWS DataSync를 쓴다."
        },
        {
          "k": "C",
          "en": "Run rsync from an EC2 instance that mounts both file systems.",
          "ko": "두 파일 시스템을 마운트한 EC2 인스턴스에서 rsync를 실행한다."
        },
        {
          "k": "D",
          "en": "Use S3 File Gateway, and copy the files from S3 to EFS afterward.",
          "ko": "S3 File Gateway를 쓰고, 나중에 S3에서 EFS로 파일을 복사한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**AWS DataSync** transfers data from NFS to **EFS** over the network with parallel transfers, **integrity checks**, and **metadata preservation**. At 10 Gbps, 60 TB takes well under a week.",
        "ko": "**AWS DataSync**는 병렬 전송, **무결성 검사**, **메타데이터 보존**과 함께 네트워크로 NFS에서 **EFS**로 데이터를 옮깁니다. 10Gbps에서 60TB는 1주일보다 훨씬 짧게 걸립니다."
      },
      "why_wrong": {
        "A": {
          "en": "Snowball takes days to ship, and the network is fast enough.",
          "ko": "Snowball은 배송에 며칠이 걸리고, 네트워크가 충분히 빠릅니다."
        },
        "C": {
          "en": "rsync is single-threaded and needs custom scripts for verification and retries.",
          "ko": "rsync는 단일 스레드이고 검증과 재시도에 직접 스크립트가 필요합니다."
        },
        "D": {
          "en": "Copying through S3 adds a second step and can lose POSIX metadata.",
          "ko": "S3를 거치면 단계가 하나 더 생기고 POSIX 메타데이터를 잃을 수 있습니다."
        }
      }
    },
    {
      "id": "real10-v2-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "Amazon SQS",
        "ChangeMessageVisibility",
        "Variable Processing Time"
      ],
      "question": {
        "en": "Workers process SQS messages that take anywhere from 10 seconds to 40 minutes. With a fixed 45-minute visibility timeout, messages from crashed workers wait 45 minutes before another worker can retry them.\nWhich solution will meet these requirements?",
        "ko": "워커가 처리 시간이 10초에서 40분까지 다양한 SQS 메시지를 처리합니다. 45분 고정 가시성 제한 시간 때문에, 워커가 죽으면 그 메시지는 45분을 기다려야 다른 워커가 재시도할 수 있습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Set the visibility timeout to 10 seconds for all messages.",
          "ko": "모든 메시지의 가시성 제한 시간을 10초로 설정한다."
        },
        {
          "k": "B",
          "en": "Switch the queue to a FIFO queue.",
          "ko": "대기열을 FIFO 대기열로 바꾼다."
        },
        {
          "k": "C",
          "en": "Increase the receive wait time to 20 seconds.",
          "ko": "수신 대기 시간을 20초로 늘린다."
        },
        {
          "k": "D",
          "en": "Extend a short timeout with ChangeMessageVisibility.",
          "ko": "짧은 제한 시간을 ChangeMessageVisibility로 연장한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **short visibility timeout** with a **heartbeat** that calls **ChangeMessageVisibility** keeps long jobs hidden while a worker is alive, and a crashed worker's message becomes visible again quickly.",
        "ko": "**짧은 가시성 제한 시간**과 **ChangeMessageVisibility**를 호출하는 **하트비트**를 쓰면, 워커가 살아 있는 동안 긴 작업은 숨겨지고 죽은 워커의 메시지는 빨리 다시 보입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Long jobs would become visible again and be processed twice.",
          "ko": "긴 작업이 다시 보이게 되어 두 번 처리됩니다."
        },
        "B": {
          "en": "FIFO queues have the same visibility timeout behavior.",
          "ko": "FIFO 대기열도 가시성 제한 시간 동작이 같습니다."
        },
        "C": {
          "en": "Long polling affects empty receives, not retry timing.",
          "ko": "긴 폴링은 빈 수신에 영향을 줄 뿐 재시도 시점과는 무관합니다."
        }
      }
    },
    {
      "id": "real10-v2-31",
      "number": 31,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon SQS",
        "Auto Scaling",
        "Backlog per Instance"
      ],
      "question": {
        "en": "A video processing service receives jobs through an API, and EC2 workers spend about 2 minutes on each job. During spikes, the API times out because it calls the workers directly. Jobs must not be lost, and the worker fleet must match the amount of waiting work.\nWhich combination of changes will meet these requirements? (Choose two.)",
        "ko": "영상 처리 서비스가 API로 작업을 받고, EC2 워커가 작업마다 약 2분씩 처리합니다. 급증 때 API가 워커를 직접 호출해 시간 초과가 납니다. 작업을 잃으면 안 되고, 워커 수는 대기 중인 작업량에 맞아야 합니다.\n이 요구 사항을 충족하는 변경 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Scale the workers on average CPU utilization of 50%.",
          "ko": "평균 CPU 사용률 50%로 워커를 확장한다."
        },
        {
          "k": "B",
          "en": "Queue the jobs in SQS for the workers.",
          "ko": "작업을 워커용 SQS에 넣는다."
        },
        {
          "k": "C",
          "en": "Scale the workers on a backlog-per-instance metric from the queue depth.",
          "ko": "대기열 깊이로 계산한 인스턴스당 백로그 지표로 워커를 확장한다."
        },
        {
          "k": "D",
          "en": "Increase the API timeout to 10 minutes.",
          "ko": "API 제한 시간을 10분으로 늘린다."
        },
        {
          "k": "E",
          "en": "Put the workers behind an ALB with sticky sessions.",
          "ko": "고정 세션이 있는 ALB 뒤에 워커를 둔다."
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": {
        "en": "An **SQS queue** decouples the API from the workers so that jobs are stored durably. Scaling on **backlog per instance** (ApproximateNumberOfMessagesVisible divided by running instances) matches the fleet to the waiting work.",
        "ko": "**SQS 대기열**은 API와 워커를 분리해 작업을 내구성 있게 저장합니다. **인스턴스당 백로그**(ApproximateNumberOfMessagesVisible ÷ 실행 중 인스턴스)로 확장하면 워커 수가 대기 작업량에 맞춰집니다."
      },
      "why_wrong": {
        "A": {
          "en": "CPU does not show how many jobs are waiting.",
          "ko": "CPU는 대기 중인 작업 수를 보여 주지 않습니다."
        },
        "D": {
          "en": "Longer timeouts keep clients waiting and do not prevent lost jobs.",
          "ko": "제한 시간을 늘리면 클라이언트가 기다릴 뿐 작업 유실을 막지 않습니다."
        },
        "E": {
          "en": "An ALB still couples the API to the workers, and stickiness makes load uneven.",
          "ko": "ALB는 여전히 API와 워커를 묶고, 고정은 부하를 고르지 않게 합니다."
        }
      }
    },
    {
      "id": "real10-v2-32",
      "number": 32,
      "domain": "secure",
      "tags": [
        "Managed Prefix Lists",
        "Security Groups",
        "Centralized IP Management"
      ],
      "question": {
        "en": "The company's office IP ranges change a few times a year and are referenced in about 300 security groups across many accounts. Updating every security group by hand causes mistakes.\nWhich solution will meet these requirements with the LEAST operational effort?",
        "ko": "회사 사무실 IP 범위가 1년에 몇 번 바뀌고, 여러 계정의 보안 그룹 약 300개에서 참조됩니다. 보안 그룹을 모두 손으로 고치다 보니 실수가 납니다.\n가장 적은 운영 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Write a Lambda function that updates every security group when the ranges change.",
          "ko": "범위가 바뀌면 모든 보안 그룹을 갱신하는 Lambda 함수를 작성한다."
        },
        {
          "k": "B",
          "en": "Use a managed prefix list shared through AWS RAM, and reference it in the groups.",
          "ko": "AWS RAM으로 공유한 관리형 접두사 목록을 쓰고, 보안 그룹에서 참조한다."
        },
        {
          "k": "C",
          "en": "Allow 0.0.0.0/0, and rely on the office firewall.",
          "ko": "0.0.0.0/0을 허용하고, 사무실 방화벽에 의존한다."
        },
        {
          "k": "D",
          "en": "Use network ACLs instead of security groups for the office ranges.",
          "ko": "사무실 범위에는 보안 그룹 대신 네트워크 ACL을 쓴다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **customer-managed prefix list** holds the CIDR ranges in one place. Shared with **AWS RAM**, it can be referenced by security groups in other accounts, so one update changes every rule.",
        "ko": "**고객 관리형 접두사 목록**은 CIDR 범위를 한곳에 둡니다. **AWS RAM**으로 공유하면 다른 계정의 보안 그룹이 참조할 수 있어, 한 번만 고치면 모든 규칙이 바뀝니다."
      },
      "why_wrong": {
        "A": {
          "en": "Custom code across many accounts is extra work and can fail partway.",
          "ko": "여러 계정에 걸친 직접 코드는 작업이 더 들고 중간에 실패할 수 있습니다."
        },
        "C": {
          "en": "This opens the instances to the entire internet.",
          "ko": "인스턴스가 인터넷 전체에 열립니다."
        },
        "D": {
          "en": "NACLs still need updates in every VPC, and they are stateless.",
          "ko": "NACL도 여전히 VPC마다 고쳐야 하고, 상태 비저장입니다."
        }
      }
    },
    {
      "id": "real10-v2-33",
      "number": 33,
      "domain": "cost",
      "tags": [
        "AWS Step Functions",
        "Express Workflows",
        "High-Volume Short Workflows"
      ],
      "question": {
        "en": "A Step Functions Standard workflow with 8 state transitions runs 50 million times a month. Each run finishes in under 2 seconds, and the steps are idempotent, so at-least-once execution is acceptable.\nWhich solution will reduce costs the MOST?",
        "ko": "상태 전환이 8개인 Step Functions 표준 워크플로가 한 달에 5천만 번 실행됩니다. 실행마다 2초 안에 끝나고, 단계가 멱등이라 최소 한 번 실행도 괜찮습니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Reduce the number of states by merging them into larger Lambda functions.",
          "ko": "상태를 큰 Lambda 함수로 합쳐 상태 수를 줄인다."
        },
        {
          "k": "B",
          "en": "Buy a Compute Savings Plan for the workflow.",
          "ko": "워크플로용 Compute Savings Plan을 구매한다."
        },
        {
          "k": "C",
          "en": "Run the workflow from an SQS queue in batches.",
          "ko": "SQS 대기열에서 배치로 워크플로를 실행한다."
        },
        {
          "k": "D",
          "en": "Change the workflow type to Express.",
          "ko": "워크플로 유형을 Express로 바꾼다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Express Workflows** are billed by number of executions, duration, and memory instead of per state transition, which is much cheaper for **high-volume, short** workflows that accept **at-least-once** execution.",
        "ko": "**Express 워크플로**는 상태 전환당이 아니라 실행 횟수, 시간, 메모리로 과금되어, **최소 한 번** 실행을 받아들이는 **대량·짧은** 워크플로에 훨씬 쌉니다."
      },
      "why_wrong": {
        "A": {
          "en": "Merging states adds Lambda cost and loses the workflow's visibility.",
          "ko": "상태를 합치면 Lambda 비용이 늘고 워크플로 가시성을 잃습니다."
        },
        "B": {
          "en": "Savings Plans do not apply to Step Functions.",
          "ko": "Savings Plans는 Step Functions에 적용되지 않습니다."
        },
        "C": {
          "en": "Each execution is still billed per state transition.",
          "ko": "실행마다 여전히 상태 전환당 과금됩니다."
        }
      }
    },
    {
      "id": "real10-v2-34",
      "number": 34,
      "domain": "secure",
      "tags": [
        "AWS Organizations",
        "SCP Scope",
        "Management Account"
      ],
      "question": {
        "en": "A company attached an SCP to the organization root that denies use outside approved Regions. Testing shows that users in the management account can still launch resources in any Region.\nWhat is the reason, and what should the company do?",
        "ko": "회사가 승인된 리전 밖 사용을 거부하는 SCP를 조직 루트에 붙였습니다. 테스트해 보니 관리 계정의 사용자는 여전히 아무 리전에서나 리소스를 띄울 수 있습니다.\n그 이유는 무엇이며, 회사는 무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "SCPs do not affect the management account; run workloads only in member accounts.",
          "ko": "SCP는 관리 계정에 영향을 주지 않으므로, 워크로드는 멤버 계정에서만 실행한다."
        },
        {
          "k": "B",
          "en": "The SCP must also be attached to each OU before it takes effect.",
          "ko": "SCP가 적용되려면 OU마다에도 연결해야 한다."
        },
        {
          "k": "C",
          "en": "SCPs take 24 hours to propagate, so test again tomorrow.",
          "ko": "SCP 전파에 24시간이 걸리므로, 내일 다시 테스트한다."
        },
        {
          "k": "D",
          "en": "The users have AdministratorAccess, which overrides SCPs.",
          "ko": "사용자에게 AdministratorAccess가 있어 SCP보다 우선한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**SCPs never apply to the management account.** Best practice is to keep the management account free of workloads and run them in **member accounts**, where SCPs apply.",
        "ko": "**SCP는 관리 계정에 절대 적용되지 않습니다.** 관리 계정에는 워크로드를 두지 않고, SCP가 적용되는 **멤버 계정**에서 실행하는 것이 모범 사례입니다."
      },
      "why_wrong": {
        "B": {
          "en": "A policy attached to the root is inherited by every OU and account below it.",
          "ko": "루트에 연결한 정책은 아래 모든 OU와 계정이 상속합니다."
        },
        "C": {
          "en": "SCPs take effect quickly; timing is not the issue.",
          "ko": "SCP는 빨리 적용되므로 시간이 문제가 아닙니다."
        },
        "D": {
          "en": "In member accounts, SCPs limit even administrators.",
          "ko": "멤버 계정에서는 SCP가 관리자까지 제한합니다."
        }
      }
    },
    {
      "id": "real10-v2-35",
      "number": 35,
      "domain": "resilient",
      "tags": [
        "AWS Backup",
        "Organizations Backup Policies",
        "Centralized Backup"
      ],
      "question": {
        "en": "A company has 120 accounts, and some teams forget to configure backups. Every resource tagged backup=daily must be backed up every day with 35-day retention, including in accounts created later.\nWhich solution will meet these requirements with the LEAST operational effort?",
        "ko": "회사에는 계정이 120개 있고, 일부 팀은 백업 구성을 잊습니다. backup=daily 태그가 붙은 모든 리소스는 나중에 만든 계정을 포함해 매일 35일 보존으로 백업되어야 합니다.\n가장 적은 운영 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Ask each team to create a backup plan, and audit it every quarter.",
          "ko": "팀마다 백업 계획을 만들게 하고, 분기마다 감사한다."
        },
        {
          "k": "B",
          "en": "Run a nightly script that creates snapshots of tagged resources in every account.",
          "ko": "매일 밤 모든 계정에서 태그된 리소스의 스냅샷을 만드는 스크립트를 실행한다."
        },
        {
          "k": "C",
          "en": "Attach an AWS Backup policy in Organizations that selects resources by tag.",
          "ko": "태그로 리소스를 선택하는 AWS Backup 정책을 Organizations에 연결한다."
        },
        {
          "k": "D",
          "en": "Enable Amazon Data Lifecycle Manager in the management account only.",
          "ko": "관리 계정에서만 Amazon Data Lifecycle Manager를 켠다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Backup policies** in AWS Organizations deploy **AWS Backup plans** to all accounts in an OU, including new ones, and select resources **by tag**, so no team needs to configure anything.",
        "ko": "AWS Organizations의 **백업 정책**은 새 계정을 포함해 OU의 모든 계정에 **AWS Backup 계획**을 배포하고 **태그로** 리소스를 선택하므로, 어느 팀도 설정할 필요가 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "This depends on teams that already forget to configure backups.",
          "ko": "이미 백업 구성을 잊는 팀에 의존합니다."
        },
        "B": {
          "en": "Custom scripts across 120 accounts are fragile and need ongoing work.",
          "ko": "계정 120개에 걸친 직접 스크립트는 불안정하고 지속적인 작업이 필요합니다."
        },
        "D": {
          "en": "DLM in one account does not manage resources in other accounts.",
          "ko": "한 계정의 DLM은 다른 계정의 리소스를 관리하지 않습니다."
        }
      }
    },
    {
      "id": "real10-v2-36",
      "number": 36,
      "domain": "resilient",
      "tags": [
        "AWS Cloud Map",
        "Service Discovery",
        "Health Checking"
      ],
      "question": {
        "en": "Dozens of internal microservices on ECS call each other by IP addresses hard-coded in configuration files. When tasks are replaced, the IPs change and calls fail until someone updates the files.\nWhich solution will meet these requirements?",
        "ko": "ECS의 내부 마이크로서비스 수십 개가 구성 파일에 하드코딩한 IP 주소로 서로를 호출합니다. 작업이 교체되면 IP가 바뀌어, 누군가 파일을 고칠 때까지 호출이 실패합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Assign an Elastic IP address to each task.",
          "ko": "작업마다 탄력적 IP 주소를 할당한다."
        },
        {
          "k": "B",
          "en": "Use ECS service discovery with AWS Cloud Map, and call services by name.",
          "ko": "AWS Cloud Map과 ECS 서비스 검색을 쓰고, 이름으로 서비스를 호출한다."
        },
        {
          "k": "C",
          "en": "Store the IP addresses in Parameter Store, and reload them every hour.",
          "ko": "IP 주소를 Parameter Store에 저장하고, 매시간 다시 읽는다."
        },
        {
          "k": "D",
          "en": "Put every service behind its own internet-facing ALB.",
          "ko": "서비스마다 자기 인터넷 연결 ALB 뒤에 둔다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**ECS service discovery** registers tasks in **AWS Cloud Map** automatically and removes unhealthy ones, so services reach each other by **DNS name** as tasks change.",
        "ko": "**ECS 서비스 검색**은 작업을 **AWS Cloud Map**에 자동 등록하고 비정상 작업을 제거하므로, 작업이 바뀌어도 서비스끼리 **DNS 이름**으로 닿습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Elastic IPs are public addresses and cannot be attached to awsvpc tasks this way.",
          "ko": "탄력적 IP는 공인 주소이고, awsvpc 작업에 이런 식으로 붙일 수 없습니다."
        },
        "C": {
          "en": "Hourly reloads leave up to an hour of failed calls.",
          "ko": "매시간 다시 읽으면 최대 한 시간의 호출 실패가 남습니다."
        },
        "D": {
          "en": "Internet-facing ALBs expose internal services and add cost.",
          "ko": "인터넷 연결 ALB는 내부 서비스를 노출하고 비용을 더합니다."
        }
      }
    },
    {
      "id": "real10-v2-37",
      "number": 37,
      "domain": "performance",
      "tags": [
        "Amazon S3",
        "Multi-Region Access Points",
        "Global Applications"
      ],
      "question": {
        "en": "A global application stores user files in S3 buckets in three Regions that replicate to each other. The team wants clients to use one endpoint that sends each request to the nearest bucket over the AWS network, without client-side Region logic.\nWhich solution will meet these requirements?",
        "ko": "글로벌 애플리케이션이 서로 복제되는 세 리전의 S3 버킷에 사용자 파일을 저장합니다. 팀은 클라이언트가 하나의 엔드포인트를 쓰고, 클라이언트 측 리전 로직 없이 요청마다 AWS 네트워크로 가장 가까운 버킷에 가기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Route 53 latency-based routing to the three bucket endpoints.",
          "ko": "세 버킷 엔드포인트로 Route 53 지연 시간 기반 라우팅을 쓴다."
        },
        {
          "k": "B",
          "en": "Enable S3 Transfer Acceleration on each bucket.",
          "ko": "버킷마다 S3 Transfer Acceleration을 켠다."
        },
        {
          "k": "C",
          "en": "Put a CloudFront distribution in front of one of the buckets.",
          "ko": "버킷 하나 앞에 CloudFront 배포를 둔다."
        },
        {
          "k": "D",
          "en": "Create an S3 Multi-Region Access Point for the three buckets.",
          "ko": "세 버킷에 대한 S3 다중 리전 액세스 포인트를 만든다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "An **S3 Multi-Region Access Point** gives one global endpoint that routes each request over the AWS network to the **closest bucket**, and it supports failover between Regions.",
        "ko": "**S3 다중 리전 액세스 포인트**는 요청마다 AWS 네트워크로 **가장 가까운 버킷**에 라우팅하는 하나의 글로벌 엔드포인트를 주며, 리전 간 장애 조치도 지원합니다."
      },
      "why_wrong": {
        "A": {
          "en": "S3 bucket hostnames do not accept requests for a different bucket name, so this does not work.",
          "ko": "S3 버킷 호스트 이름은 다른 버킷 이름의 요청을 받지 않아 동작하지 않습니다."
        },
        "B": {
          "en": "Acceleration speeds up access to one bucket; clients still choose the Region.",
          "ko": "가속은 버킷 하나로의 접근을 빠르게 할 뿐, 클라이언트가 여전히 리전을 고릅니다."
        },
        "C": {
          "en": "One origin bucket does not route writes to the nearest Region.",
          "ko": "원본 버킷 하나로는 쓰기를 가장 가까운 리전으로 보내지 않습니다."
        }
      }
    },
    {
      "id": "real10-v2-38",
      "number": 38,
      "domain": "secure",
      "tags": [
        "Amazon EC2",
        "IMDSv2 Hop Limit",
        "Container Isolation"
      ],
      "question": {
        "en": "Containers on EC2 container instances must use their own task roles. Testing shows that a container can still call the instance metadata service and get the instance role's credentials, which have more permissions.\nWhich solution will meet these requirements?",
        "ko": "EC2 컨테이너 인스턴스에서 실행되는 컨테이너는 자기 작업 역할을 써야 하는데, 테스트해 보니 컨테이너가 여전히 인스턴스 메타데이터 서비스를 호출해 권한이 더 많은 인스턴스 역할 자격 증명을 얻을 수 있습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Require IMDSv2 with a hop limit of 1.",
          "ko": "홉 제한 1로 IMDSv2를 요구한다."
        },
        {
          "k": "B",
          "en": "Remove the instance role from the container instances.",
          "ko": "컨테이너 인스턴스에서 인스턴스 역할을 제거한다."
        },
        {
          "k": "C",
          "en": "Run the containers in privileged mode.",
          "ko": "컨테이너를 권한 모드로 실행한다."
        },
        {
          "k": "D",
          "en": "Add a security group rule that blocks 169.254.169.254.",
          "ko": "169.254.169.254를 막는 보안 그룹 규칙을 추가한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "With **IMDSv2** and a **hop limit of 1**, the metadata token response cannot travel the extra network hop into a bridged container, so containers cannot get the instance role's credentials.",
        "ko": "**IMDSv2**와 **홉 제한 1**을 쓰면 메타데이터 토큰 응답이 브리지된 컨테이너까지 추가 네트워크 홉을 넘지 못해, 컨테이너가 인스턴스 역할 자격 증명을 얻을 수 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "The ECS agent needs the instance role to register and pull images.",
          "ko": "ECS 에이전트는 등록과 이미지 가져오기에 인스턴스 역할이 필요합니다."
        },
        "C": {
          "en": "Privileged mode gives containers more access, not less.",
          "ko": "권한 모드는 컨테이너에 접근을 더 줄 뿐 줄이지 않습니다."
        },
        "D": {
          "en": "Security groups do not filter traffic to the link-local metadata address.",
          "ko": "보안 그룹은 링크 로컬 메타데이터 주소로 가는 트래픽을 걸러내지 않습니다."
        }
      }
    },
    {
      "id": "real10-v2-39",
      "number": 39,
      "domain": "cost",
      "tags": [
        "Choose two",
        "AWS KMS",
        "Request Costs",
        "S3 Bucket Keys"
      ],
      "question": {
        "en": "An application uploads and reads billions of small objects in an S3 bucket encrypted with SSE-KMS, and also calls KMS directly to encrypt each record before writing it to DynamoDB. KMS request charges are now larger than storage charges.\nWhich combination of changes will reduce KMS costs? (Choose two.)",
        "ko": "애플리케이션이 SSE-KMS로 암호화한 S3 버킷에 작은 객체 수십억 개를 올리고 읽으며, DynamoDB에 쓰기 전 레코드마다 KMS를 직접 호출해 암호화합니다. 이제 KMS 요청 요금이 스토리지 요금보다 큽니다.\nKMS 비용을 줄이는 변경 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Rotate the KMS key every month.",
          "ko": "KMS 키를 매달 교체한다."
        },
        {
          "k": "B",
          "en": "Enable S3 Bucket Keys on the bucket.",
          "ko": "버킷에 S3 버킷 키를 켠다."
        },
        {
          "k": "C",
          "en": "Use an AWS managed key instead of the customer managed key.",
          "ko": "고객 관리형 키 대신 AWS 관리형 키를 쓴다."
        },
        {
          "k": "D",
          "en": "Use the AWS Encryption SDK with data key caching for the records.",
          "ko": "레코드에는 데이터 키 캐싱이 있는 AWS Encryption SDK를 쓴다."
        },
        {
          "k": "E",
          "en": "Move the records to S3 with SSE-KMS instead of DynamoDB.",
          "ko": "레코드를 DynamoDB 대신 SSE-KMS의 S3로 옮긴다."
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": {
        "en": "**S3 Bucket Keys** use a bucket-level key to create data keys, cutting S3-to-KMS requests by up to 99%. **Data key caching** in the Encryption SDK reuses data keys instead of calling KMS for every record.",
        "ko": "**S3 버킷 키**는 버킷 수준 키로 데이터 키를 만들어 S3→KMS 요청을 최대 99% 줄입니다. Encryption SDK의 **데이터 키 캐싱**은 레코드마다 KMS를 부르지 않고 데이터 키를 재사용합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Rotation does not change the number of requests.",
          "ko": "교체는 요청 수를 바꾸지 않습니다."
        },
        "C": {
          "en": "AWS managed keys are charged for requests in the same way.",
          "ko": "AWS 관리형 키도 요청에 같은 방식으로 과금됩니다."
        },
        "E": {
          "en": "Moving the data still makes a KMS request per object without Bucket Keys.",
          "ko": "데이터를 옮겨도 버킷 키 없이는 여전히 객체마다 KMS 요청이 생깁니다."
        }
      }
    },
    {
      "id": "real10-v2-40",
      "number": 40,
      "domain": "performance",
      "tags": [
        "EC2 Auto Scaling",
        "Warm Pools",
        "Slow Boot"
      ],
      "question": {
        "en": "Instances in an Auto Scaling group take 12 minutes to boot because the application loads a large dataset into memory at startup. Scale-out is too slow during sudden spikes, and the company does not want to pay for idle running instances all day.\nWhich solution will meet these requirements?",
        "ko": "Auto Scaling 그룹의 인스턴스는 애플리케이션이 시작할 때 큰 데이터셋을 메모리에 올리느라 부팅에 12분이 걸립니다. 갑작스러운 급증 때 확장이 너무 느리고, 회사는 하루 종일 유휴 실행 인스턴스 비용을 내고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Raise the minimum capacity to the expected peak.",
          "ko": "최소 용량을 예상 피크로 올린다."
        },
        {
          "k": "B",
          "en": "Use a larger instance type so that boot is faster.",
          "ko": "부팅이 빨라지도록 더 큰 인스턴스 유형을 쓴다."
        },
        {
          "k": "C",
          "en": "Add a warm pool of stopped, pre-initialized instances.",
          "ko": "미리 초기화해 중지해 둔 인스턴스의 웜 풀을 추가한다."
        },
        {
          "k": "D",
          "en": "Use scheduled scaling at 9:00 every day.",
          "ko": "매일 9시에 예약된 조정을 쓴다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **warm pool** keeps instances that have already run their initialization in a **stopped** state. They start much faster when needed, and stopped instances pay only for storage.",
        "ko": "**웜 풀**은 초기화를 이미 마친 인스턴스를 **중지** 상태로 둡니다. 필요할 때 훨씬 빨리 시작하고, 중지된 인스턴스는 스토리지 비용만 냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "This pays for peak capacity all day.",
          "ko": "하루 종일 피크 용량 비용을 냅니다."
        },
        "B": {
          "en": "The loading time depends on the dataset, and larger instances cost more.",
          "ko": "적재 시간은 데이터셋에 달려 있고, 큰 인스턴스는 더 비쌉니다."
        },
        "D": {
          "en": "Sudden spikes do not follow a schedule.",
          "ko": "갑작스러운 급증은 일정을 따르지 않습니다."
        }
      }
    },
    {
      "id": "real10-v2-41",
      "number": 41,
      "domain": "resilient",
      "tags": [
        "Application Load Balancer",
        "Weighted Target Groups",
        "Blue/Green Release"
      ],
      "question": {
        "en": "Behind an existing ALB, a team wants to release a new version by sending 10% of traffic to a new target group, gradually increasing it, and quickly moving all traffic back if errors rise.\nWhich solution will meet these requirements?",
        "ko": "팀은 기존 ALB 뒤에서 새 대상 그룹으로 트래픽 10%를 보내 새 버전을 출시하고, 점차 늘리며, 오류가 늘면 모든 트래픽을 빠르게 되돌리려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a listener rule that forwards to both target groups with weights.",
          "ko": "가중치와 함께 두 대상 그룹으로 전달하는 리스너 규칙을 쓴다."
        },
        {
          "k": "B",
          "en": "Create a second ALB, and use Route 53 weighted records.",
          "ko": "두 번째 ALB를 만들고, Route 53 가중치 레코드를 쓴다."
        },
        {
          "k": "C",
          "en": "Register 10% new instances in the existing target group.",
          "ko": "기존 대상 그룹에 새 인스턴스를 10% 등록한다."
        },
        {
          "k": "D",
          "en": "Use a path-based rule that sends /new to the new target group.",
          "ko": "/new를 새 대상 그룹으로 보내는 경로 기반 규칙을 쓴다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "An ALB listener rule can **forward to multiple target groups with weights**. Changing the weights shifts traffic gradually, and setting the new group to 0 rolls back immediately, with no DNS caching.",
        "ko": "ALB 리스너 규칙은 **가중치와 함께 여러 대상 그룹으로 전달**할 수 있습니다. 가중치를 바꾸면 트래픽이 점차 옮겨지고, 새 그룹을 0으로 두면 DNS 캐싱 없이 즉시 롤백됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "DNS caching makes shifts and rollbacks slow, and a second ALB adds cost.",
          "ko": "DNS 캐싱 때문에 전환과 롤백이 느리고, 두 번째 ALB는 비용을 더합니다."
        },
        "C": {
          "en": "Mixing versions in one target group makes rollback a redeployment.",
          "ko": "한 대상 그룹에 버전을 섞으면 롤백이 재배포가 됩니다."
        },
        "D": {
          "en": "Users do not request /new, so the new version gets no real traffic.",
          "ko": "사용자는 /new를 요청하지 않으므로 새 버전에 실제 트래픽이 가지 않습니다."
        }
      }
    },
    {
      "id": "real10-v2-42",
      "number": 42,
      "domain": "secure",
      "tags": [
        "Amazon GuardDuty",
        "Runtime Monitoring",
        "Container Threats"
      ],
      "question": {
        "en": "A company runs workloads on Amazon EKS and on Amazon ECS with Fargate. Without building its own agents and rules, it wants to detect runtime threats such as crypto mining processes and reverse shells inside containers.\nWhich solution will meet these requirements?",
        "ko": "회사는 Amazon EKS와 Fargate 기반 Amazon ECS에서 워크로드를 운영합니다. 자체 에이전트와 규칙을 만들지 않고, 컨테이너 안의 암호화폐 채굴 프로세스나 리버스 셸 같은 런타임 위협을 탐지하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Scan container images with Amazon Inspector.",
          "ko": "Amazon Inspector로 컨테이너 이미지를 스캔한다."
        },
        {
          "k": "B",
          "en": "Analyze VPC Flow Logs with Amazon Detective.",
          "ko": "Amazon Detective로 VPC 흐름 로그를 분석한다."
        },
        {
          "k": "C",
          "en": "Enable AWS Security Hub with the foundational best practices standard.",
          "ko": "기본 모범 사례 표준과 함께 AWS Security Hub를 켠다."
        },
        {
          "k": "D",
          "en": "Enable GuardDuty Runtime Monitoring for EKS and ECS on Fargate.",
          "ko": "EKS와 Fargate의 ECS에 GuardDuty 런타임 모니터링을 켠다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**GuardDuty Runtime Monitoring** uses a managed security agent to watch process, file, and network activity in **EKS**, **ECS on Fargate**, and EC2, and reports threats such as crypto mining and reverse shells.",
        "ko": "**GuardDuty 런타임 모니터링**은 관리형 보안 에이전트로 **EKS**, **Fargate의 ECS**, EC2의 프로세스·파일·네트워크 활동을 보고, 암호화폐 채굴과 리버스 셸 같은 위협을 보고합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Inspector finds vulnerabilities in images, not threats while containers run.",
          "ko": "Inspector는 이미지의 취약점을 찾을 뿐 컨테이너 실행 중 위협은 아닙니다."
        },
        "B": {
          "en": "Detective helps investigate findings; it does not detect runtime threats itself.",
          "ko": "Detective는 결과 조사를 도울 뿐 런타임 위협을 직접 탐지하지 않습니다."
        },
        "C": {
          "en": "Security Hub checks configuration and gathers findings; it does not watch processes.",
          "ko": "Security Hub는 구성을 점검하고 결과를 모을 뿐 프로세스를 지켜보지 않습니다."
        }
      }
    },
    {
      "id": "real10-v2-43",
      "number": 43,
      "domain": "cost",
      "tags": [
        "AWS Lambda",
        "Power Tuning",
        "Memory Configuration"
      ],
      "question": {
        "en": "A company runs hundreds of Lambda functions, all with the default 128 MB of memory. Some are CPU-bound and slow. The company wants to find the memory setting with the lowest cost for each function.\nWhich solution will meet these requirements?",
        "ko": "회사가 모두 기본 128MB 메모리인 Lambda 함수 수백 개를 운영합니다. 일부는 CPU 위주라 느립니다. 회사는 함수마다 비용이 가장 낮은 메모리 설정을 찾으려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Keep 128 MB for all functions, because it has the lowest price per millisecond.",
          "ko": "ms당 가격이 가장 낮으므로 모든 함수를 128MB로 둔다."
        },
        {
          "k": "B",
          "en": "Right-size memory with Compute Optimizer or Power Tuning.",
          "ko": "Compute Optimizer나 Power Tuning으로 메모리를 맞춘다."
        },
        {
          "k": "C",
          "en": "Set all functions to 10,240 MB so that they finish faster.",
          "ko": "더 빨리 끝나도록 모든 함수를 10,240MB로 설정한다."
        },
        {
          "k": "D",
          "en": "Switch all functions to x86 to get more CPU per MB.",
          "ko": "MB당 CPU를 더 얻도록 모든 함수를 x86으로 바꾼다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "More memory also gives **more CPU**, so a CPU-bound function may finish so much faster that it costs less. **Compute Optimizer** and **Lambda Power Tuning** find the best memory size from real measurements.",
        "ko": "메모리를 늘리면 **CPU도 늘어**, CPU 위주 함수는 훨씬 빨리 끝나 비용이 더 낮을 수 있습니다. **Compute Optimizer**와 **Lambda Power Tuning**은 실제 측정으로 최적 메모리 크기를 찾습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A lower price per millisecond can still cost more if the function runs much longer.",
          "ko": "ms당 가격이 낮아도 함수가 훨씬 오래 실행되면 비용이 더 들 수 있습니다."
        },
        "C": {
          "en": "Maximum memory usually costs more for functions that do not need it.",
          "ko": "필요 없는 함수에 최대 메모리를 주면 보통 비용이 더 듭니다."
        },
        "D": {
          "en": "x86 does not give more CPU per MB, and Graviton is usually cheaper.",
          "ko": "x86이 MB당 CPU를 더 주지는 않고, 보통 Graviton이 더 쌉니다."
        }
      }
    },
    {
      "id": "real10-v2-44",
      "number": 44,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Kinesis Client Library",
        "Checkpointing",
        "Consumer Fleet"
      ],
      "question": {
        "en": "A Kinesis consumer application runs on one EC2 instance. If the instance dies, processing stops, and after a restart the application starts again from the beginning of the stream and reprocesses records.\nWhich combination of changes will improve resilience? (Choose two.)",
        "ko": "Kinesis 소비자 애플리케이션이 EC2 인스턴스 하나에서 실행됩니다. 죽으면 처리가 멈추고, 재시작하면 스트림 처음부터 다시 시작해 레코드를 재처리합니다.\n복원력을 개선하는 변경 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Use the KCL, which checkpoints to DynamoDB.",
          "ko": "DynamoDB에 체크포인트하는 KCL을 쓴다."
        },
        {
          "k": "B",
          "en": "Increase the stream's retention period to 7 days.",
          "ko": "스트림 보존 기간을 7일로 늘린다."
        },
        {
          "k": "C",
          "en": "Double the number of shards in the stream.",
          "ko": "스트림의 샤드 수를 두 배로 늘린다."
        },
        {
          "k": "D",
          "en": "Take an AMI of the consumer instance every hour.",
          "ko": "소비자 인스턴스의 AMI를 매시간 만든다."
        },
        {
          "k": "E",
          "en": "Run the consumers in an Auto Scaling group across multiple AZs.",
          "ko": "여러 AZ에 걸친 Auto Scaling 그룹에서 소비자를 실행한다."
        }
      ],
      "answer": [
        "A",
        "E"
      ],
      "explanation": {
        "en": "The **KCL** stores **checkpoints** and shard leases in DynamoDB, so a restarted or replacement worker resumes from the last checkpoint. An **Auto Scaling group across AZs** replaces failed workers, and the KCL rebalances shards among them.",
        "ko": "**KCL**은 **체크포인트**와 샤드 임대를 DynamoDB에 저장하므로, 재시작하거나 교체된 워커가 마지막 체크포인트부터 이어갑니다. **여러 AZ의 Auto Scaling 그룹**은 실패한 워커를 교체하고, KCL이 그들 사이에 샤드를 재분배합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Longer retention keeps more data but does not stop reprocessing from the start.",
          "ko": "보존 기간을 늘리면 데이터가 더 남을 뿐 처음부터의 재처리를 막지 않습니다."
        },
        "C": {
          "en": "More shards add throughput, not consumer resilience.",
          "ko": "샤드를 늘리면 처리량이 늘 뿐 소비자 복원력은 아닙니다."
        },
        "D": {
          "en": "AMIs do not save the processing position.",
          "ko": "AMI는 처리 위치를 저장하지 않습니다."
        }
      }
    },
    {
      "id": "real10-v2-45",
      "number": 45,
      "domain": "secure",
      "tags": [
        "Elastic Load Balancing",
        "ALB Access Logs",
        "Request Auditing"
      ],
      "question": {
        "en": "After a suspected attack on a public web application behind an ALB, the security team needs the client IP, request path, response code, and target for every request over the past week. It also wants this for future incidents.\nWhich solution will meet future requirements?",
        "ko": "ALB 뒤 공개 웹 애플리케이션에 공격이 의심된 뒤, 보안팀은 지난 1주일간 모든 요청의 클라이언트 IP, 요청 경로, 응답 코드, 대상이 필요합니다. 앞으로의 사고에도 이 정보를 원합니다.\n앞으로의 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable CloudTrail data events for the ALB.",
          "ko": "ALB에 대한 CloudTrail 데이터 이벤트를 켠다."
        },
        {
          "k": "B",
          "en": "Enable VPC Flow Logs on the ALB's subnets.",
          "ko": "ALB 서브넷에 VPC 흐름 로그를 켠다."
        },
        {
          "k": "C",
          "en": "Enable ALB access logs to S3, and query them with Athena.",
          "ko": "S3로 ALB 액세스 로그를 켜고, Athena로 쿼리한다."
        },
        {
          "k": "D",
          "en": "Use the ALB's CloudWatch metrics, such as RequestCount.",
          "ko": "RequestCount 같은 ALB의 CloudWatch 지표를 쓴다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**ALB access logs** record each request with the client IP, path, status codes, target, and latency in S3, where **Athena** can query them. They must be turned on before an incident.",
        "ko": "**ALB 액세스 로그**는 요청마다 클라이언트 IP, 경로, 상태 코드, 대상, 지연을 S3에 기록하고, **Athena**로 쿼리할 수 있습니다. 사고 전에 켜 두어야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "CloudTrail records API calls to manage the ALB, not HTTP requests.",
          "ko": "CloudTrail은 ALB 관리 API 호출을 기록할 뿐 HTTP 요청은 아닙니다."
        },
        "B": {
          "en": "Flow logs show IP packets, not request paths or HTTP status codes.",
          "ko": "흐름 로그는 IP 패킷을 보여 줄 뿐 요청 경로나 HTTP 상태 코드는 아닙니다."
        },
        "D": {
          "en": "Metrics are totals, not per-request details.",
          "ko": "지표는 합계일 뿐 요청별 세부 정보가 아닙니다."
        }
      }
    },
    {
      "id": "real10-v2-46",
      "number": 46,
      "domain": "performance",
      "tags": [
        "Amazon Redshift",
        "RA3 Managed Storage",
        "Compute and Storage Scaling"
      ],
      "question": {
        "en": "A Redshift cluster of DC2 nodes stores 90 TB. CPU utilization is low, but the company keeps adding nodes only for storage space. Only a small, recent part of the data is queried often.\nWhich solution will meet these requirements in the MOST cost-effective way?",
        "ko": "DC2 노드로 된 Redshift 클러스터가 90TB를 저장하며, CPU 사용률은 낮은데도 저장 공간 때문에 노드를 계속 추가합니다. 자주 쿼리되는 것은 최근의 작은 데이터뿐입니다.\n가장 비용 효율적으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add more DC2 nodes, and buy reserved nodes for them.",
          "ko": "DC2 노드를 더 추가하고, 예약 노드를 구매한다."
        },
        {
          "k": "B",
          "en": "Unload all data to S3, and delete the cluster.",
          "ko": "모든 데이터를 S3로 언로드하고, 클러스터를 삭제한다."
        },
        {
          "k": "C",
          "en": "Enable concurrency scaling on the cluster.",
          "ko": "클러스터에 동시성 확장을 켠다."
        },
        {
          "k": "D",
          "en": "Migrate to RA3 nodes with Redshift managed storage.",
          "ko": "Redshift 관리형 스토리지가 있는 RA3 노드로 마이그레이션한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**RA3 nodes** with **managed storage** scale compute and storage independently. Hot data stays on local SSD caches, and the rest is kept in cheaper S3-backed storage, so nodes are not added only for space.",
        "ko": "**관리형 스토리지**가 있는 **RA3 노드**는 컴퓨팅과 스토리지를 따로 확장합니다. 자주 쓰는 데이터는 로컬 SSD 캐시에 두고 나머지는 더 싼 S3 기반 스토리지에 두므로, 공간만을 위해 노드를 늘리지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "This keeps paying for compute that is not needed.",
          "ko": "필요 없는 컴퓨팅 비용을 계속 냅니다."
        },
        "B": {
          "en": "The company still needs to query the data in Redshift.",
          "ko": "회사는 여전히 Redshift에서 데이터를 쿼리해야 합니다."
        },
        "C": {
          "en": "Concurrency scaling adds compute for busy periods, not storage.",
          "ko": "동시성 확장은 바쁜 시간에 컴퓨팅을 더할 뿐 스토리지가 아닙니다."
        }
      }
    },
    {
      "id": "real10-v2-47",
      "number": 47,
      "domain": "cost",
      "tags": [
        "AWS Cost Optimization Hub",
        "Consolidated Recommendations",
        "Organizations"
      ],
      "question": {
        "en": "A FinOps team wants one view of cost-saving recommendations (rightsizing, idle resources, Savings Plans, and more) across all accounts and Regions in the organization, with estimated savings that are not double-counted.\nWhich solution will meet these requirements with the LEAST effort?",
        "ko": "FinOps 팀은 조직의 모든 계정과 리전에서 비용 절감 권장 사항(크기 조정, 유휴 리소스, Savings Plans 등)을 중복 계산 없는 예상 절감액과 함께 한 화면으로 보려 합니다.\n가장 적은 노력으로 이 요구 사항을 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable AWS Cost Optimization Hub for the organization.",
          "ko": "조직에 AWS Cost Optimization Hub를 켠다."
        },
        {
          "k": "B",
          "en": "Open AWS Trusted Advisor in each account, and combine the results.",
          "ko": "계정마다 AWS Trusted Advisor를 열고, 결과를 합친다."
        },
        {
          "k": "C",
          "en": "Build a QuickSight dashboard on the Cost and Usage Report.",
          "ko": "비용 및 사용 보고서로 QuickSight 대시보드를 만든다."
        },
        {
          "k": "D",
          "en": "Set AWS Budgets alerts for every account.",
          "ko": "모든 계정에 AWS Budgets 알림을 설정한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Cost Optimization Hub** consolidates recommendations from Compute Optimizer, Savings Plans, and more across the **organization**, and it estimates savings **without double counting** overlapping actions.",
        "ko": "**Cost Optimization Hub**는 Compute Optimizer, Savings Plans 등의 권장 사항을 **조직** 전체에서 모으고, 겹치는 조치를 **중복 계산하지 않고** 절감액을 추정합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Combining results from many accounts by hand is a lot of work.",
          "ko": "많은 계정의 결과를 손으로 합치는 것은 작업이 많습니다."
        },
        "C": {
          "en": "A custom dashboard shows spending but does not produce recommendations.",
          "ko": "직접 만든 대시보드는 지출을 보여 줄 뿐 권장 사항을 만들지 않습니다."
        },
        "D": {
          "en": "Budgets alert on spending; they do not recommend savings.",
          "ko": "Budgets는 지출을 알릴 뿐 절감을 권장하지 않습니다."
        }
      }
    },
    {
      "id": "real10-v2-48",
      "number": 48,
      "domain": "secure",
      "tags": [
        "AWS KMS",
        "Key Policy",
        "IAM Policy Delegation"
      ],
      "question": {
        "en": "An administrator created a customer managed KMS key with a key policy that lists only one specific IAM role. Later, an IAM policy granting kms:Decrypt on the key was attached to another role, but that role still gets AccessDenied.\nWhich change will allow IAM policies to control access to the key?",
        "ko": "관리자가 특정 IAM 역할 하나만 나열한 키 정책으로 고객 관리형 KMS 키를 만들었습니다. 나중에 그 키에 kms:Decrypt를 주는 IAM 정책을 다른 역할에 붙였는데, 그 역할은 여전히 AccessDenied를 받습니다.\n어떤 변경이 IAM 정책으로 키 접근을 통제할 수 있게 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Attach the AWSKeyManagementServicePowerUser policy to the role.",
          "ko": "역할에 AWSKeyManagementServicePowerUser 정책을 연결한다."
        },
        {
          "k": "B",
          "en": "Create a grant for every role that needs the key, once a month.",
          "ko": "키가 필요한 역할마다 한 달에 한 번 권한 부여를 만든다."
        },
        {
          "k": "C",
          "en": "Allow the account root principal in the key policy.",
          "ko": "키 정책에서 계정 루트 주체를 허용한다."
        },
        {
          "k": "D",
          "en": "Change the key to an AWS managed key.",
          "ko": "키를 AWS 관리형 키로 바꾼다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "IAM policies work for a KMS key only if the **key policy allows the account** (arn:aws:iam::ACCOUNT:root). That statement **delegates** access control to IAM policies in the account.",
        "ko": "IAM 정책은 **키 정책이 계정을 허용할 때만**(arn:aws:iam::ACCOUNT:root) KMS 키에 작동합니다. 이 문은 접근 통제를 계정의 IAM 정책에 **위임**합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Any IAM policy is ignored until the key policy allows IAM.",
          "ko": "키 정책이 IAM을 허용하기 전까지 어떤 IAM 정책도 무시됩니다."
        },
        "B": {
          "en": "Monthly grants are manual work and are not IAM-based control.",
          "ko": "매달 권한 부여는 수작업이고 IAM 기반 통제가 아닙니다."
        },
        "D": {
          "en": "AWS managed key policies cannot be changed, and existing data uses the current key.",
          "ko": "AWS 관리형 키 정책은 바꿀 수 없고, 기존 데이터는 현재 키를 씁니다."
        }
      }
    },
    {
      "id": "real10-v2-49",
      "number": 49,
      "domain": "secure",
      "tags": [
        "Choose two",
        "Amazon CloudFront",
        "Origin Access Control",
        "SSE-KMS"
      ],
      "question": {
        "en": "A private S3 bucket encrypted with SSE-KMS (customer managed key) is the origin of a CloudFront distribution that uses origin access control (OAC). Users get 403 errors for every object, even though public access remains blocked as required.\nWhich combination of changes will fix the errors? (Choose two.)",
        "ko": "고객 관리형 키로 SSE-KMS 암호화된 비공개 S3 버킷이 원본 액세스 제어(OAC)를 쓰는 CloudFront 배포의 원본입니다. 요구대로 퍼블릭 액세스는 막혀 있지만, 사용자는 모든 객체에서 403 오류를 받습니다.\n오류를 해결하는 변경 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Turn off S3 Block Public Access on the bucket.",
          "ko": "버킷의 S3 퍼블릭 액세스 차단을 끈다."
        },
        {
          "k": "B",
          "en": "Allow the CloudFront service principal to use kms:Decrypt in the key policy.",
          "ko": "키 정책에서 CloudFront 서비스 주체가 kms:Decrypt를 쓰도록 허용한다."
        },
        {
          "k": "C",
          "en": "Switch from OAC to a legacy origin access identity (OAI).",
          "ko": "OAC에서 레거시 원본 액세스 ID(OAI)로 바꾼다."
        },
        {
          "k": "D",
          "en": "Change the bucket to use SSE-S3, and re-upload all objects.",
          "ko": "버킷이 SSE-S3를 쓰도록 바꾸고, 모든 객체를 다시 올린다."
        },
        {
          "k": "E",
          "en": "Allow CloudFront's principal s3:GetObject with SourceArn.",
          "ko": "SourceArn과 함께 CloudFront 주체에 s3:GetObject를 허용한다."
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "With OAC, the **bucket policy** must allow **cloudfront.amazonaws.com** with an **aws:SourceArn** condition for the distribution, and the **KMS key policy** must allow that principal to **decrypt** the objects.",
        "ko": "OAC에서는 **버킷 정책**이 배포에 대한 **aws:SourceArn** 조건과 함께 **cloudfront.amazonaws.com**을 허용해야 하고, **KMS 키 정책**도 그 주체가 객체를 **복호화**하도록 허용해야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Public access must stay blocked; OAC works with a private bucket.",
          "ko": "퍼블릭 액세스는 막혀 있어야 하며, OAC는 비공개 버킷으로 동작합니다."
        },
        "C": {
          "en": "OAI does not support SSE-KMS objects.",
          "ko": "OAI는 SSE-KMS 객체를 지원하지 않습니다."
        },
        "D": {
          "en": "Changing encryption and re-uploading is unnecessary work and may break the requirement.",
          "ko": "암호화를 바꾸고 다시 올리는 것은 불필요한 작업이고 요구 사항을 깰 수 있습니다."
        }
      }
    },
    {
      "id": "real10-v2-50",
      "number": 50,
      "domain": "resilient",
      "tags": [
        "Choose two",
        "Amazon S3",
        "Versioning",
        "Cross-Region Replication"
      ],
      "question": {
        "en": "A company stores irreplaceable design files in a single S3 bucket. It must be able to recover from accidental overwrites or deletes by users and from a full Region outage.\nWhich combination of steps will meet these requirements? (Choose two.)",
        "ko": "회사는 대체할 수 없는 설계 파일을 S3 버킷 하나에 저장합니다. 사용자의 실수 덮어쓰기·삭제와 리전 전체 장애 모두에서 복구할 수 있어야 합니다.\n이 요구 사항을 충족하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable versioning on the bucket.",
          "ko": "버킷에 버전 관리를 켠다."
        },
        {
          "k": "B",
          "en": "Move the objects to S3 One Zone-IA.",
          "ko": "객체를 S3 One Zone-IA로 옮긴다."
        },
        {
          "k": "C",
          "en": "Enable S3 Transfer Acceleration.",
          "ko": "S3 Transfer Acceleration을 켠다."
        },
        {
          "k": "D",
          "en": "Turn on S3 server access logging for the bucket.",
          "ko": "버킷에 S3 서버 액세스 로깅을 켠다."
        },
        {
          "k": "E",
          "en": "Configure Cross-Region Replication to a bucket in another Region.",
          "ko": "다른 리전 버킷으로 리전 간 복제를 구성한다."
        }
      ],
      "answer": [
        "A",
        "E"
      ],
      "explanation": {
        "en": "**Versioning** keeps previous versions, so overwritten or deleted objects can be restored. **Cross-Region Replication** keeps a copy in another Region for a Regional outage (it also requires versioning).",
        "ko": "**버전 관리**는 이전 버전을 남겨 덮어쓰거나 삭제한 객체를 복원할 수 있게 합니다. **리전 간 복제**는 리전 장애에 대비해 다른 리전에 사본을 둡니다(버전 관리가 필요합니다)."
      },
      "why_wrong": {
        "B": {
          "en": "One Zone-IA stores data in a single AZ, which lowers resilience.",
          "ko": "One Zone-IA는 단일 AZ에 데이터를 저장해 복원력이 낮아집니다."
        },
        "C": {
          "en": "Acceleration speeds up transfers; it does not protect data.",
          "ko": "가속은 전송을 빠르게 할 뿐 데이터를 보호하지 않습니다."
        },
        "D": {
          "en": "Access logs show who did what but cannot restore data.",
          "ko": "액세스 로그는 누가 무엇을 했는지 보여 줄 뿐 데이터를 복원하지 못합니다."
        }
      }
    },
    {
      "id": "real10-v2-51",
      "number": 51,
      "domain": "performance",
      "tags": [
        "Amazon Kinesis Data Streams",
        "Multiple Consumers",
        "Ordered Replay"
      ],
      "question": {
        "en": "Clickstream events must be processed by three independent applications (a real-time dashboard, fraud detection, and archiving). Each needs the events in order per user, and each must be able to replay the last 24 hours on its own.\nWhich solution will meet these requirements?",
        "ko": "클릭스트림 이벤트를 독립 애플리케이션 세 개(실시간 대시보드, 사기 탐지, 보관)가 처리해야 합니다. 각자 사용자별 순서대로 이벤트가 필요하고, 각자 최근 24시간을 따로 재생할 수 있어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Publish to an SNS topic with three SQS standard queues subscribed.",
          "ko": "SQS 표준 대기열 세 개를 구독한 SNS 주제에 게시한다."
        },
        {
          "k": "B",
          "en": "Use Kinesis Data Streams with the user ID as the partition key.",
          "ko": "사용자 ID를 파티션 키로 둔 Kinesis Data Streams를 쓴다."
        },
        {
          "k": "C",
          "en": "Send the events to one SQS FIFO queue that all three applications read.",
          "ko": "세 애플리케이션이 모두 읽는 SQS FIFO 대기열 하나로 이벤트를 보낸다."
        },
        {
          "k": "D",
          "en": "Write the events to S3, and have each application list new objects.",
          "ko": "이벤트를 S3에 쓰고, 애플리케이션마다 새 객체를 나열하게 한다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Kinesis Data Streams** keeps records **ordered per partition key**, lets **many consumers** read the same data independently, and supports **replay** within the retention period.",
        "ko": "**Kinesis Data Streams**는 **파티션 키별로 레코드 순서를** 지키고, **여러 소비자**가 같은 데이터를 따로 읽게 하며, 보존 기간 안에서 **재생**을 지원합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Standard queues do not keep order, and messages are deleted once processed.",
          "ko": "표준 대기열은 순서를 지키지 않고, 처리되면 메시지가 삭제됩니다."
        },
        "C": {
          "en": "Consumers of one queue compete for messages, so each application sees only some events.",
          "ko": "한 대기열의 소비자는 메시지를 경쟁하므로, 애플리케이션마다 일부 이벤트만 봅니다."
        },
        "D": {
          "en": "Polling S3 adds delay and does not keep per-user order.",
          "ko": "S3 폴링은 지연을 더하고 사용자별 순서를 지키지 않습니다."
        }
      }
    },
    {
      "id": "real10-v2-52",
      "number": 52,
      "domain": "resilient",
      "tags": [
        "Route 53 Resolver DNS Firewall",
        "Fail-Open Configuration",
        "Availability Trade-off"
      ],
      "question": {
        "en": "A company blocks malicious domains with Route 53 Resolver DNS Firewall. Management decided that if the firewall itself becomes impaired, DNS resolution for the applications must keep working, even without filtering.\nWhich setting will meet these requirements?",
        "ko": "회사는 Route 53 Resolver DNS Firewall로 악성 도메인을 차단합니다. 경영진은 방화벽 자체가 장애를 겪으면 필터링이 없더라도 애플리케이션의 DNS 확인은 계속 동작해야 한다고 결정했습니다.\n어떤 설정이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change the rule action from BLOCK to ALERT.",
          "ko": "규칙 작업을 BLOCK에서 ALERT로 바꾼다."
        },
        {
          "k": "B",
          "en": "Add a second rule group with a lower priority.",
          "ko": "우선순위가 더 낮은 두 번째 규칙 그룹을 추가한다."
        },
        {
          "k": "C",
          "en": "Disassociate the firewall from the VPC during business hours.",
          "ko": "업무 시간에는 VPC에서 방화벽 연결을 해제한다."
        },
        {
          "k": "D",
          "en": "Turn on the firewall's fail-open setting for the VPC.",
          "ko": "VPC에 대해 방화벽의 fail-open 설정을 켠다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "The DNS Firewall **fail-open** setting lets queries through if the firewall cannot evaluate them, favoring **availability**. The default is fail-closed, which blocks queries in that case.",
        "ko": "DNS Firewall의 **fail-open** 설정은 방화벽이 쿼리를 평가하지 못하면 통과시켜 **가용성**을 우선합니다. 기본값은 fail-closed로, 그런 경우 쿼리를 막습니다."
      },
      "why_wrong": {
        "A": {
          "en": "ALERT stops blocking malicious domains all the time, not only during an impairment.",
          "ko": "ALERT는 장애 때만이 아니라 항상 악성 도메인 차단을 멈춥니다."
        },
        "B": {
          "en": "Another rule group does not change what happens when the firewall is impaired.",
          "ko": "규칙 그룹을 더해도 방화벽 장애 시 동작은 바뀌지 않습니다."
        },
        "C": {
          "en": "This removes protection during the day and is not tied to an impairment.",
          "ko": "낮 동안 보호가 사라지고, 장애와도 무관합니다."
        }
      }
    },
    {
      "id": "real10-v2-53",
      "number": 53,
      "domain": "performance",
      "tags": [
        "Amazon DynamoDB",
        "Parallel Scan",
        "Full Table Processing"
      ],
      "question": {
        "en": "A nightly job must read every item in a 2 TB DynamoDB table that has plenty of read capacity, but a sequential Scan takes too long to finish in the batch window.\nWhich solution will meet these requirements?",
        "ko": "야간 작업이 읽기 용량이 넉넉한 2TB DynamoDB 테이블의 모든 항목을 읽어야 하지만, 순차 Scan은 배치 시간 안에 끝나지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a parallel Scan across segments.",
          "ko": "세그먼트에 걸친 병렬 Scan을 쓴다."
        },
        {
          "k": "B",
          "en": "Add a GSI on all attributes, and query it.",
          "ko": "모든 속성에 GSI를 추가하고, 그것을 쿼리한다."
        },
        {
          "k": "C",
          "en": "Use strongly consistent reads for the Scan.",
          "ko": "Scan에 강력한 일관성 읽기를 쓴다."
        },
        {
          "k": "D",
          "en": "Add a DAX cluster, and run the Scan through it.",
          "ko": "DAX 클러스터를 추가하고, 그것을 통해 Scan한다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "A **parallel Scan** splits the table into **segments** (TotalSegments and Segment parameters), so several workers read different parts at the same time and use the available read capacity.",
        "ko": "**병렬 Scan**은 테이블을 **세그먼트**로 나누므로(TotalSegments·Segment 파라미터), 작업자 여러 개가 동시에 다른 부분을 읽어 가용 읽기 용량을 씁니다."
      },
      "why_wrong": {
        "B": {
          "en": "A GSI still has to be scanned completely and doubles write costs.",
          "ko": "GSI도 결국 전부 스캔해야 하고 쓰기 비용이 두 배가 됩니다."
        },
        "C": {
          "en": "Strong consistency doubles the read cost and does not speed up the Scan.",
          "ko": "강력한 일관성은 읽기 비용을 두 배로 할 뿐 Scan을 빠르게 하지 않습니다."
        },
        "D": {
          "en": "DAX does not help a one-time read of every item.",
          "ko": "DAX는 모든 항목을 한 번 읽는 데 도움이 되지 않습니다."
        }
      }
    },
    {
      "id": "real10-v2-54",
      "number": 54,
      "domain": "cost",
      "tags": [
        "Amazon SageMaker",
        "SageMaker Savings Plans",
        "ML Inference"
      ],
      "question": {
        "en": "A company continuously runs SageMaker real-time inference endpoints and training jobs, and it expects to spend at least $20 per hour on SageMaker for the next 3 years. Instance types will change as models evolve.\nWhich solution will reduce costs the MOST?",
        "ko": "회사는 SageMaker 실시간 추론 엔드포인트와 학습 작업을 계속 운영하며, 앞으로 3년간 시간당 최소 20달러를 SageMaker에 쓸 것으로 예상합니다. 인스턴스 유형은 모델이 바뀌면서 달라질 것입니다.\n비용을 가장 많이 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Buy a 3-year Compute Savings Plan.",
          "ko": "3년 Compute Savings Plan을 구매한다."
        },
        {
          "k": "B",
          "en": "Buy a 3-year SageMaker Savings Plan for $20 per hour.",
          "ko": "시간당 20달러의 3년 SageMaker Savings Plan을 구매한다."
        },
        {
          "k": "C",
          "en": "Buy EC2 Reserved Instances for the instance types in use now.",
          "ko": "지금 쓰는 인스턴스 유형에 EC2 예약 인스턴스를 구매한다."
        },
        {
          "k": "D",
          "en": "Use Spot Instances for the real-time inference endpoints.",
          "ko": "실시간 추론 엔드포인트에 스팟 인스턴스를 쓴다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **SageMaker Savings Plan** discounts SageMaker usage (including endpoints and training) in exchange for an hourly commitment, and it applies **whatever instance family, size, or Region** is used.",
        "ko": "**SageMaker Savings Plan**은 시간당 약정을 대가로 SageMaker 사용량(엔드포인트와 학습 포함)을 할인하며, **어떤 인스턴스 패밀리·크기·리전**을 쓰든 적용됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Compute Savings Plans do not cover SageMaker.",
          "ko": "Compute Savings Plans는 SageMaker를 감당하지 않습니다."
        },
        "C": {
          "en": "EC2 RIs do not apply to SageMaker instances.",
          "ko": "EC2 RI는 SageMaker 인스턴스에 적용되지 않습니다."
        },
        "D": {
          "en": "Real-time endpoints cannot use Spot, and interruptions would break serving.",
          "ko": "실시간 엔드포인트는 스팟을 쓸 수 없고, 중단되면 서비스가 깨집니다."
        }
      }
    },
    {
      "id": "real10-v2-55",
      "number": 55,
      "domain": "secure",
      "tags": [
        "AWS Organizations",
        "Centralized Root Access",
        "Member Account Root Credentials"
      ],
      "question": {
        "en": "A company with 300 member accounts wants to remove the long-term root user credentials (password, access keys, and MFA devices) of member accounts and still be able to perform root-only tasks centrally when needed.\nWhich solution will meet these requirements?",
        "ko": "멤버 계정이 300개인 회사가 멤버 계정의 장기 루트 사용자 자격 증명(암호, 액세스 키, MFA 장치)을 없애면서도, 필요할 때 루트 전용 작업을 중앙에서 수행하려 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Store each root password in Secrets Manager with automatic rotation.",
          "ko": "루트 암호를 각각 Secrets Manager에 저장하고 자동 교체를 쓴다."
        },
        {
          "k": "B",
          "en": "Attach an SCP that denies all actions by the root user.",
          "ko": "루트 사용자의 모든 작업을 거부하는 SCP를 연결한다."
        },
        {
          "k": "C",
          "en": "Use centralized root access with privileged root sessions.",
          "ko": "권한 있는 루트 세션과 함께 중앙 루트 접근을 쓴다."
        },
        {
          "k": "D",
          "en": "Put hardware MFA devices on every root user in a safe.",
          "ko": "모든 루트 사용자에 하드웨어 MFA 장치를 붙여 금고에 둔다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Centralized root access** lets the management account (or a delegated admin) **remove root credentials** from member accounts and start short-lived **privileged root sessions** for root-only tasks.",
        "ko": "**중앙 루트 접근**을 쓰면 관리 계정(또는 위임 관리자)이 멤버 계정의 **루트 자격 증명을 제거**하고, 루트 전용 작업에는 수명이 짧은 **권한 있는 루트 세션**을 시작할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Root credentials still exist and are not supported for automatic rotation.",
          "ko": "루트 자격 증명은 여전히 있고, 자동 교체도 지원되지 않습니다."
        },
        "B": {
          "en": "An SCP blocks root actions but leaves the credentials and the root-only tasks unsolved.",
          "ko": "SCP는 루트 작업을 막지만, 자격 증명과 루트 전용 작업 문제는 그대로입니다."
        },
        "D": {
          "en": "Managing 300 hardware MFA devices is heavy, and the credentials still exist.",
          "ko": "하드웨어 MFA 장치 300개 관리는 부담이 크고, 자격 증명은 여전히 남습니다."
        }
      }
    },
    {
      "id": "real10-v2-56",
      "number": 56,
      "domain": "resilient",
      "tags": [
        "Amazon EC2",
        "System Status Checks",
        "Host Failure"
      ],
      "question": {
        "en": "An EBS-backed EC2 instance fails its system status check because of a problem with the underlying host. The instance is not in an Auto Scaling group, and it must recover automatically with the same instance ID, private IP address, and EBS volumes.\nWhich solution will meet these requirements?",
        "ko": "EBS 기반 EC2 인스턴스가 기반 호스트 문제로 시스템 상태 확인에 실패합니다. 인스턴스는 Auto Scaling 그룹에 없고, 같은 인스턴스 ID, 프라이빗 IP 주소, EBS 볼륨으로 자동 복구되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use EC2 automatic recovery, or a CloudWatch alarm with the recover action.",
          "ko": "EC2 자동 복구, 또는 복구 작업이 있는 CloudWatch 경보를 쓴다."
        },
        {
          "k": "B",
          "en": "Create a CloudWatch alarm on the instance status check that reboots the instance.",
          "ko": "인스턴스 상태 확인에 재부팅하는 CloudWatch 경보를 만든다."
        },
        {
          "k": "C",
          "en": "Put the instance in an Auto Scaling group of size 1.",
          "ko": "인스턴스를 크기 1인 Auto Scaling 그룹에 넣는다."
        },
        {
          "k": "D",
          "en": "Take hourly AMIs, and launch a new instance from the latest one.",
          "ko": "매시간 AMI를 만들고, 최신 AMI로 새 인스턴스를 띄운다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Automatic recovery** (or a CloudWatch alarm's **recover** action on StatusCheckFailed_System) moves the instance to healthy hardware and keeps its **instance ID, private IP, and EBS volumes**.",
        "ko": "**자동 복구**(또는 StatusCheckFailed_System에 대한 CloudWatch 경보의 **복구** 작업)는 인스턴스를 정상 하드웨어로 옮기며, **인스턴스 ID, 프라이빗 IP, EBS 볼륨**을 유지합니다."
      },
      "why_wrong": {
        "B": {
          "en": "A reboot stays on the same failed host; instance status checks are for OS problems.",
          "ko": "재부팅은 같은 장애 호스트에 머물고, 인스턴스 상태 확인은 OS 문제용입니다."
        },
        "C": {
          "en": "Auto Scaling replaces the instance with a new ID and IP address.",
          "ko": "Auto Scaling은 새 ID와 IP 주소의 인스턴스로 교체합니다."
        },
        "D": {
          "en": "A new instance has a new ID and IP, and recent data may be lost.",
          "ko": "새 인스턴스는 ID와 IP가 새로 생기고, 최근 데이터를 잃을 수 있습니다."
        }
      }
    },
    {
      "id": "real10-v2-57",
      "number": 57,
      "domain": "secure",
      "tags": [
        "AWS Systems Manager",
        "Session Manager Logging",
        "Audit"
      ],
      "question": {
        "en": "Administrators access production instances through Session Manager. Auditors require a record of every command typed and its output for each session, stored so that it cannot be modified.\nWhich solution will meet these requirements?",
        "ko": "관리자는 Session Manager로 운영 인스턴스에 접근합니다. 감사인은 세션마다 입력한 모든 명령과 그 출력의 기록을, 수정할 수 없게 저장할 것을 요구합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable CloudTrail management events for Systems Manager.",
          "ko": "Systems Manager에 대한 CloudTrail 관리 이벤트를 켠다."
        },
        {
          "k": "B",
          "en": "Enable VPC Flow Logs for the instances' subnets.",
          "ko": "인스턴스 서브넷에 VPC 흐름 로그를 켠다."
        },
        {
          "k": "C",
          "en": "Install a shell history agent on every instance.",
          "ko": "모든 인스턴스에 셸 기록 에이전트를 설치한다."
        },
        {
          "k": "D",
          "en": "Enable Session Manager logging to an S3 bucket with Object Lock.",
          "ko": "Object Lock이 있는 S3 버킷으로 Session Manager 로깅을 켠다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Session Manager logging** records full session input and output to **S3** or CloudWatch Logs. **S3 Object Lock** keeps the logs from being changed or deleted.",
        "ko": "**Session Manager 로깅**은 세션의 전체 입력과 출력을 **S3**나 CloudWatch Logs에 기록합니다. **S3 Object Lock**은 로그가 바뀌거나 삭제되지 않게 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "CloudTrail records that a session started, not the commands typed inside it.",
          "ko": "CloudTrail은 세션이 시작되었다는 사실만 기록할 뿐 그 안에서 입력한 명령은 아닙니다."
        },
        "B": {
          "en": "Flow logs show network traffic, not commands or output.",
          "ko": "흐름 로그는 네트워크 트래픽을 보여 줄 뿐 명령이나 출력은 아닙니다."
        },
        "C": {
          "en": "Administrators on the instance could change or clear local shell history.",
          "ko": "인스턴스의 관리자가 로컬 셸 기록을 바꾸거나 지울 수 있습니다."
        }
      }
    },
    {
      "id": "real10-v2-58",
      "number": 58,
      "domain": "performance",
      "tags": [
        "Choose two",
        "Amazon OpenSearch Service",
        "DynamoDB Zero-ETL",
        "Search"
      ],
      "question": {
        "en": "A product catalog is stored in DynamoDB. Users need full-text search with relevance ranking and fuzzy matching, and the search results must reflect catalog changes within seconds. The team does not want to write or maintain sync code.\nWhich combination of steps will meet these requirements? (Choose two.)",
        "ko": "상품 카탈로그가 DynamoDB에 있습니다. 사용자는 관련도 순위와 퍼지 매칭이 있는 전문 검색이 필요하고, 검색 결과는 카탈로그 변경을 몇 초 안에 반영해야 합니다. 팀은 동기화 코드를 작성하거나 유지 관리하고 싶지 않습니다.\n이 요구 사항을 충족하는 단계 조합은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an Amazon OpenSearch Service domain for search queries.",
          "ko": "검색 쿼리용 Amazon OpenSearch Service 도메인을 만든다."
        },
        {
          "k": "B",
          "en": "Add a GSI on the product name, and use begins_with queries.",
          "ko": "상품 이름에 GSI를 추가하고, begins_with 쿼리를 쓴다."
        },
        {
          "k": "C",
          "en": "Use a Scan with a contains filter on the description.",
          "ko": "설명에 contains 필터를 건 Scan을 쓴다."
        },
        {
          "k": "D",
          "en": "Use the DynamoDB zero-ETL integration with OpenSearch Service.",
          "ko": "OpenSearch Service와 DynamoDB 제로 ETL 통합을 쓴다."
        },
        {
          "k": "E",
          "en": "Export the table to S3 every night, and load it into OpenSearch.",
          "ko": "매일 밤 테이블을 S3로 내보내고, OpenSearch로 적재한다."
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "**OpenSearch Service** provides full-text search with relevance and fuzzy matching. The **zero-ETL integration** (through OpenSearch Ingestion) keeps the index in sync with DynamoDB in near real time with no custom code.",
        "ko": "**OpenSearch Service**는 관련도와 퍼지 매칭이 있는 전문 검색을 제공합니다. **제로 ETL 통합**(OpenSearch Ingestion 사용)은 직접 코드 없이 준실시간으로 인덱스를 DynamoDB와 동기화합니다."
      },
      "why_wrong": {
        "B": {
          "en": "begins_with is prefix matching, not full-text search with relevance.",
          "ko": "begins_with는 접두사 일치일 뿐 관련도가 있는 전문 검색이 아닙니다."
        },
        "C": {
          "en": "Scans are slow and costly and have no relevance ranking.",
          "ko": "Scan은 느리고 비싸며 관련도 순위가 없습니다."
        },
        "E": {
          "en": "A nightly load does not reflect changes within seconds.",
          "ko": "야간 적재는 변경을 몇 초 안에 반영하지 못합니다."
        }
      }
    },
    {
      "id": "real10-v2-59",
      "number": 59,
      "domain": "cost",
      "tags": [
        "AWS Lambda",
        "Log Level Filtering",
        "CloudWatch Logs Ingestion"
      ],
      "question": {
        "en": "Production Lambda functions write detailed DEBUG logs, and CloudWatch Logs ingestion is the largest charge. Developers still need DEBUG logs occasionally when troubleshooting, without redeploying code.\nWhich solution will reduce costs with the LEAST effort?",
        "ko": "운영 Lambda 함수들이 자세한 DEBUG 로그를 쓰고, CloudWatch Logs 수집이 가장 큰 요금입니다. 개발자는 문제 해결 시 코드를 다시 배포하지 않고 가끔 DEBUG 로그가 필요합니다.\n가장 적은 노력으로 비용을 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Shorten the log group retention to 1 day.",
          "ko": "로그 그룹 보존 기간을 1일로 줄인다."
        },
        {
          "k": "B",
          "en": "Remove all logging statements from the code.",
          "ko": "코드에서 모든 로깅 문을 제거한다."
        },
        {
          "k": "C",
          "en": "Set the Lambda application log level to INFO.",
          "ko": "Lambda 애플리케이션 로그 수준을 INFO로 설정한다."
        },
        {
          "k": "D",
          "en": "Send the logs to S3 through a subscription filter.",
          "ko": "구독 필터로 로그를 S3에 보낸다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Lambda **advanced logging controls** filter logs by **log level** before they reach CloudWatch Logs, so DEBUG lines are not ingested. The level can be changed in the function configuration when needed.",
        "ko": "Lambda **고급 로깅 제어**는 CloudWatch Logs에 닿기 전에 **로그 수준**으로 로그를 걸러, DEBUG 줄이 수집되지 않습니다. 필요하면 함수 구성에서 수준을 바꿀 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Ingestion, not storage, is the main cost.",
          "ko": "주된 비용은 저장이 아니라 수집입니다."
        },
        "B": {
          "en": "Removing logs means redeploying code to troubleshoot.",
          "ko": "로그를 없애면 문제 해결 때 코드를 다시 배포해야 합니다."
        },
        "D": {
          "en": "Logs are still ingested into CloudWatch Logs before the subscription filter.",
          "ko": "구독 필터 전에 로그는 여전히 CloudWatch Logs로 수집됩니다."
        }
      }
    },
    {
      "id": "real10-v2-60",
      "number": 60,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Final Snapshot",
        "Retained Automated Backups"
      ],
      "question": {
        "en": "An engineer deleted an RDS instance without a final snapshot, assuming the automated backups would remain. The team later needs to restore the database. Going forward, the company wants to make sure that backups survive deletion.\nWhich setting should the company use?",
        "ko": "엔지니어가 자동 백업이 남을 거라 생각하고 최종 스냅샷 없이 RDS 인스턴스를 삭제했습니다. 팀은 그 뒤 DB를 복원해야 합니다. 앞으로 회사는 삭제 후에도 백업이 남게 하려 합니다.\n회사는 어떤 설정을 써야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the backup retention period to 35 days.",
          "ko": "백업 보존 기간을 35일로 늘린다."
        },
        {
          "k": "B",
          "en": "Use deletion protection and retained backups.",
          "ko": "삭제 방지와 백업 보존을 쓴다."
        },
        {
          "k": "C",
          "en": "Enable Multi-AZ on every instance.",
          "ko": "모든 인스턴스에 다중 AZ를 켠다."
        },
        {
          "k": "D",
          "en": "Create a read replica for every instance.",
          "ko": "모든 인스턴스에 읽기 전용 복제본을 만든다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Deletion protection** blocks accidental deletion, and choosing to **retain automated backups** keeps them for their retention period after the instance is deleted. AWS Backup can also keep independent copies.",
        "ko": "**삭제 방지**는 실수 삭제를 막고, **자동 백업 보존**을 선택하면 인스턴스 삭제 후에도 보존 기간 동안 백업이 남습니다. AWS Backup으로 독립 사본을 둘 수도 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Automated backups are still deleted with the instance unless they are retained.",
          "ko": "보존을 선택하지 않으면 자동 백업은 인스턴스와 함께 삭제됩니다."
        },
        "C": {
          "en": "The standby is deleted along with the instance.",
          "ko": "대기 인스턴스도 인스턴스와 함께 삭제됩니다."
        },
        "D": {
          "en": "Replicas are not backups and do not protect against deletion of data.",
          "ko": "복제본은 백업이 아니고 데이터 삭제를 막지 않습니다."
        }
      }
    },
    {
      "id": "real10-v2-61",
      "number": 61,
      "domain": "secure",
      "tags": [
        "IAM Conditions",
        "aws:SourceIp",
        "aws:ViaAWSService"
      ],
      "question": {
        "en": "A policy denies all actions when aws:SourceIp is not the company's range. Office users can call APIs, but when they start a CloudFormation stack, the resources fail to create because CloudFormation calls other services on their behalf from AWS IP addresses.\nWhich change will fix this while keeping the IP restriction for direct calls?",
        "ko": "aws:SourceIp가 회사 대역이 아니면 모든 작업을 거부하는 정책이 있습니다. 사무실 사용자는 API를 호출할 수 있지만, CloudFormation 스택을 시작하면 CloudFormation이 AWS IP 주소에서 대신 다른 서비스를 호출해 리소스 생성이 실패합니다.\n직접 호출에 대한 IP 제한은 유지하면서 이를 해결하는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add the AWS IP ranges for CloudFormation to the allowed list.",
          "ko": "CloudFormation의 AWS IP 범위를 허용 목록에 추가한다."
        },
        {
          "k": "B",
          "en": "Remove the IP condition from the policy.",
          "ko": "정책에서 IP 조건을 제거한다."
        },
        {
          "k": "C",
          "en": "Change aws:SourceIp to aws:VpcSourceIp.",
          "ko": "aws:SourceIp를 aws:VpcSourceIp로 바꾼다."
        },
        {
          "k": "D",
          "en": "Add the condition aws:ViaAWSService = false to the deny statement.",
          "ko": "거부 문에 aws:ViaAWSService = false 조건을 추가한다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**aws:ViaAWSService** is true when an AWS service makes a call using the principal's credentials. Adding **aws:ViaAWSService = false** applies the IP deny only to direct calls from users.",
        "ko": "**aws:ViaAWSService**는 AWS 서비스가 주체의 자격 증명으로 호출할 때 true입니다. **aws:ViaAWSService = false**를 더하면 IP 거부가 사용자의 직접 호출에만 적용됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "AWS IP ranges are huge and shared, which defeats the restriction.",
          "ko": "AWS IP 범위는 매우 넓고 공유되어 제한이 무의미해집니다."
        },
        "B": {
          "en": "This removes the required IP restriction.",
          "ko": "필요한 IP 제한이 사라집니다."
        },
        "C": {
          "en": "aws:VpcSourceIp applies only to calls through VPC endpoints.",
          "ko": "aws:VpcSourceIp는 VPC 엔드포인트를 거친 호출에만 적용됩니다."
        }
      }
    },
    {
      "id": "real10-v2-62",
      "number": 62,
      "domain": "resilient",
      "tags": [
        "AWS CloudFormation",
        "Rollback Triggers",
        "Safe Deployments"
      ],
      "question": {
        "en": "Infrastructure updates are deployed with CloudFormation. Sometimes an update succeeds, but a few minutes later the 5xx error rate rises, and someone has to roll back by hand.\nWhich solution will roll back automatically in this case?",
        "ko": "인프라 업데이트를 CloudFormation으로 배포합니다. 가끔 업데이트는 성공했는데 몇 분 뒤 5xx 오류율이 올라, 누군가 손으로 롤백해야 합니다.\n이런 경우 자동으로 롤백하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a rollback trigger on a 5xx alarm.",
          "ko": "5xx 경보에 롤백 트리거를 추가한다."
        },
        {
          "k": "B",
          "en": "Enable termination protection on the stack.",
          "ko": "스택에 종료 방지를 켠다."
        },
        {
          "k": "C",
          "en": "Use a stack policy that denies updates to production resources.",
          "ko": "운영 리소스 업데이트를 거부하는 스택 정책을 쓴다."
        },
        {
          "k": "D",
          "en": "Use drift detection after every deployment.",
          "ko": "배포마다 드리프트 탐지를 쓴다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "CloudFormation **rollback triggers** watch the given **CloudWatch alarms** during the update and for a **monitoring time** afterward. If an alarm fires, the stack rolls back automatically.",
        "ko": "CloudFormation **롤백 트리거**는 업데이트 중과 그 뒤 **모니터링 시간** 동안 지정한 **CloudWatch 경보**를 지켜봅니다. 경보가 울리면 스택이 자동으로 롤백됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Termination protection prevents deleting the stack, not bad updates.",
          "ko": "종료 방지는 스택 삭제를 막을 뿐 잘못된 업데이트는 아닙니다."
        },
        "C": {
          "en": "Blocking updates also blocks good changes and does not roll back.",
          "ko": "업데이트를 막으면 좋은 변경까지 막히고, 롤백하지도 않습니다."
        },
        "D": {
          "en": "Drift detection finds manual changes, not errors after deployment.",
          "ko": "드리프트 탐지는 수동 변경을 찾을 뿐 배포 후 오류는 아닙니다."
        }
      }
    },
    {
      "id": "real10-v2-63",
      "number": 63,
      "domain": "secure",
      "tags": [
        "Systems Manager Parameter Store",
        "Parameter Hierarchies",
        "Path-Based Access"
      ],
      "question": {
        "en": "Configuration values for several applications are stored in Parameter Store under paths such as /prod/payments/ and /prod/orders/. Each application's role must read only its own parameters, including new ones added later.\nWhich solution will meet these requirements?",
        "ko": "여러 애플리케이션의 구성 값이 /prod/payments/, /prod/orders/ 같은 경로로 Parameter Store에 저장됩니다. 애플리케이션 역할마다 나중에 추가되는 것을 포함해 자기 파라미터만 읽어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "List every parameter ARN in each role's policy.",
          "ko": "역할 정책마다 모든 파라미터 ARN을 나열한다."
        },
        {
          "k": "B",
          "en": "Store each application's parameters in a separate AWS account.",
          "ko": "애플리케이션마다 파라미터를 별도 AWS 계정에 저장한다."
        },
        {
          "k": "C",
          "en": "Grant access by path, such as /prod/payments/*.",
          "ko": "/prod/payments/* 같은 경로로 접근을 준다."
        },
        {
          "k": "D",
          "en": "Encrypt each application's parameters with a different KMS key.",
          "ko": "애플리케이션마다 다른 KMS 키로 파라미터를 암호화한다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Parameter Store **hierarchies** let IAM policies grant access by **path** with a wildcard, so each role can read only parameters under its own path, including new ones.",
        "ko": "Parameter Store **계층**을 쓰면 IAM 정책이 와일드카드와 함께 **경로**로 접근을 줄 수 있어, 역할마다 새 것을 포함해 자기 경로 아래 파라미터만 읽습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Listing every ARN must be updated each time a parameter is added.",
          "ko": "ARN을 모두 나열하면 파라미터를 추가할 때마다 고쳐야 합니다."
        },
        "B": {
          "en": "Separate accounts add a lot of overhead for configuration values.",
          "ko": "계정을 나누면 구성 값에 비해 오버헤드가 큽니다."
        },
        "D": {
          "en": "KMS keys apply only to SecureString parameters and add key management work.",
          "ko": "KMS 키는 SecureString 파라미터에만 적용되고 키 관리 작업을 더합니다."
        }
      }
    },
    {
      "id": "real10-v2-64",
      "number": 64,
      "domain": "cost",
      "tags": [
        "EC2 Reserved Instances",
        "Regional Scope",
        "Instance Size Flexibility"
      ],
      "question": {
        "en": "A company bought Regional Linux Reserved Instances for m6i.2xlarge. Later, in the same Region, it replaced those instances with twice as many m6i.xlarge instances, and the finance team asks whether the reservations still apply.\nWhat happens?",
        "ko": "회사가 m6i.2xlarge용 리전 범위 Linux 예약 인스턴스를 샀습니다. 나중에 같은 리전에서 그 인스턴스를 두 배 수의 m6i.xlarge 인스턴스로 바꿨고, 재무팀은 예약이 여전히 적용되는지 묻습니다.\n어떻게 됩니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "The reservations no longer apply, because the size changed.",
          "ko": "크기가 바뀌었으므로 예약이 더 이상 적용되지 않는다."
        },
        {
          "k": "B",
          "en": "They still apply, through size flexibility.",
          "ko": "크기 유연성으로 여전히 적용된다."
        },
        {
          "k": "C",
          "en": "The reservations apply only if they are exchanged for m6i.xlarge first.",
          "ko": "먼저 m6i.xlarge로 교환해야만 예약이 적용된다."
        },
        {
          "k": "D",
          "en": "The reservations apply only to instances in the original AZ.",
          "ko": "예약은 원래 AZ의 인스턴스에만 적용된다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Regional** Linux RIs with default tenancy have **instance size flexibility**: the discount applies across sizes in the same family based on normalized units. One 2xlarge equals two xlarge.",
        "ko": "기본 테넌시의 **리전 범위** Linux RI에는 **인스턴스 크기 유연성**이 있어, 정규화 단위에 따라 같은 패밀리의 크기 전반에 할인이 적용됩니다. 2xlarge 하나는 xlarge 두 개와 같습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Size flexibility covers different sizes in the same family.",
          "ko": "크기 유연성은 같은 패밀리의 다른 크기를 감당합니다."
        },
        "C": {
          "en": "No exchange is needed within the same family.",
          "ko": "같은 패밀리 안에서는 교환이 필요 없습니다."
        },
        "D": {
          "en": "Regional RIs apply to any AZ in the Region.",
          "ko": "리전 범위 RI는 리전의 어느 AZ에나 적용됩니다."
        }
      }
    },
    {
      "id": "real10-v2-65",
      "number": 65,
      "domain": "performance",
      "tags": [
        "Amazon Aurora",
        "Replica Auto Scaling",
        "Read Spikes"
      ],
      "question": {
        "en": "An Aurora MySQL cluster with two Aurora Replicas sees reads triple for several hours during sales events, which happen at unpredictable times. Read latency rises, and the company does not want to pay for extra replicas between events.\nWhich solution will meet these requirements?",
        "ko": "Aurora Replica 두 개를 둔 Aurora MySQL 클러스터가 예측할 수 없는 시점의 판매 행사 때 몇 시간 동안 읽기가 세 배가 됩니다. 읽기 지연이 오르고, 회사는 행사 사이에 추가 복제본 비용을 내고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add four more replicas permanently.",
          "ko": "복제본 네 개를 영구적으로 더 추가한다."
        },
        {
          "k": "B",
          "en": "Scale the writer instance up during each event.",
          "ko": "행사마다 쓰기 인스턴스를 확장한다."
        },
        {
          "k": "C",
          "en": "Schedule two extra replicas every weekend.",
          "ko": "주말마다 추가 복제본 두 개를 예약한다."
        },
        {
          "k": "D",
          "en": "Use Aurora Replica auto scaling.",
          "ko": "Aurora Replica 자동 확장을 쓴다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Aurora Auto Scaling** adds and removes **Aurora Replicas** based on a target metric such as average reader CPU or connections, so capacity follows unpredictable spikes and shrinks afterward.",
        "ko": "**Aurora Auto Scaling**은 평균 리더 CPU나 연결 수 같은 목표 지표에 따라 **Aurora Replica**를 추가·제거하므로, 용량이 예측할 수 없는 급증을 따라가고 그 뒤 줄어듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Permanent replicas cost money between events.",
          "ko": "영구 복제본은 행사 사이에도 비용이 듭니다."
        },
        "B": {
          "en": "Reads go to the reader endpoint, and scaling the writer causes a failover.",
          "ko": "읽기는 리더 엔드포인트로 가고, 쓰기 인스턴스를 확장하면 장애 조치가 일어납니다."
        },
        "C": {
          "en": "The events happen at unpredictable times, not on weekends.",
          "ko": "행사는 주말이 아니라 예측할 수 없는 시점에 일어납니다."
        }
      }
    }
  ]
});

// 실전 시험 세트로도 등록 (문항 순서 그대로)
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "real10",
  title: "실전 모의고사 21",
  note: "실전 난이도 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
