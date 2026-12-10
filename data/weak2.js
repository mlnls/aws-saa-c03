/* 약점 보완 2
 * 실전 모의고사 1~10회 응시 기록(2026-12-09 기준) 오답률이 높았던 주제를 중심으로 새로 만든 실전형 세트.
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 8
 *
 * 파일 이름이 exam*.js 가 아니므로 scripts/build-mock-exams.js 의 원본 풀에 섞이지 않는다
 * (기존 실전 모의고사 배치와 응시 기록이 그대로 유지됨). index.html 에서 mock-exams.js 다음에 로드한다.
 */
window.SAA_EXAMS = window.SAA_EXAMS || [];
window.SAA_EXAMS.push({
  "id": "weak2",
  "title": "약점 보완 2",
  "note": "오답률 높은 주제 · 65문항",
  "questions": [
    {
      "id": "weak2-1",
      "number": 1,
      "domain": "resilient",
      "tags": [
        "Amazon Kinesis Data Streams",
        "Replay",
        "Multiple Consumers",
        "Streaming"
      ],
      "question": {
        "en": "Clickstream events must be processed by three applications independently and in order per user. If one application has a bug, it must be able to reprocess the last 3 days of events after the fix.\nWhich service fits these requirements BEST?",
        "ko": "클릭스트림 이벤트를 세 애플리케이션이 독립적으로, 사용자별 순서대로 처리해야 합니다. 한 애플리케이션에 버그가 있으면 수정 후 최근 3일간의 이벤트를 다시 처리할 수 있어야 합니다.\n이 요구 사항에 가장 적합한 서비스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon MQ with a single queue",
          "ko": "단일 대기열의 Amazon MQ"
        },
        {
          "k": "B",
          "en": "Amazon Kinesis Data Streams with a retention period of at least 3 days, partitioned by user ID",
          "ko": "보존 기간을 3일 이상으로 하고 사용자 ID로 파티션한 Amazon Kinesis Data Streams"
        },
        {
          "k": "C",
          "en": "Amazon SQS standard queue",
          "ko": "Amazon SQS 표준 대기열"
        },
        {
          "k": "D",
          "en": "Amazon SNS standard topic",
          "ko": "Amazon SNS 표준 주제"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Kinesis Data Streams** lets multiple consumers read the same data independently, keeps **per-partition-key ordering**, and supports **replay** from any position within the retention period.",
        "ko": "**Kinesis Data Streams**는 여러 소비자가 같은 데이터를 독립적으로 읽을 수 있고, **파티션 키별 순서**를 보장하며, 보존 기간 내 어느 위치에서든 **재처리**할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "A single queue cannot serve three independent consumers with replay.",
          "ko": "단일 대기열로는 재처리 가능한 독립 소비자 3개를 지원할 수 없습니다."
        },
        "C": {
          "en": "Messages are deleted after consumption and not ordered.",
          "ko": "소비 후 삭제되며 순서가 보장되지 않습니다."
        },
        "D": {
          "en": "No storage or replay.",
          "ko": "저장이나 재처리가 없습니다."
        }
      }
    },
    {
      "id": "weak2-2",
      "number": 2,
      "domain": "secure",
      "tags": [
        "KMS",
        "Multi-Region Keys",
        "Encryption",
        "Disaster Recovery"
      ],
      "question": {
        "en": "A company encrypts data in us-east-1 on the client side with an AWS KMS key and replicates the ciphertext to eu-west-1. During a Regional outage, applications in eu-west-1 must decrypt the data without calling us-east-1 and without re-encrypting it.\nWhich solution meets this requirement?",
        "ko": "회사는 us-east-1에서 AWS KMS 키로 클라이언트 측 암호화한 데이터를 eu-west-1로 복제합니다. 리전 장애 시 eu-west-1의 애플리케이션은 us-east-1을 호출하지 않고 재암호화 없이 데이터를 복호화할 수 있어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Export the key material from KMS and import it into eu-west-1.",
          "ko": "KMS에서 키 구성 요소를 내보내 eu-west-1로 가져옵니다."
        },
        {
          "k": "B",
          "en": "Use a KMS multi-Region primary key in us-east-1 and a replica key in eu-west-1.",
          "ko": "us-east-1의 KMS 다중 리전 기본 키와 eu-west-1의 복제본 키를 사용합니다."
        },
        {
          "k": "C",
          "en": "Create a separate KMS key in eu-west-1 and re-encrypt all data nightly.",
          "ko": "eu-west-1에 별도의 KMS 키를 만들고 매일 밤 모든 데이터를 재암호화합니다."
        },
        {
          "k": "D",
          "en": "Use the AWS managed key aws/s3 in both Regions.",
          "ko": "두 리전에서 AWS 관리형 키 aws/s3를 사용합니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Multi-Region keys** share the same key ID and key material across Regions, so ciphertext from one Region can be decrypted in another Region locally.",
        "ko": "**다중 리전 키**는 여러 리전에서 같은 키 ID와 키 구성 요소를 공유하므로, 한 리전의 암호문을 다른 리전에서 바로 복호화할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "KMS-generated key material cannot be exported.",
          "ko": "KMS가 생성한 키 구성 요소는 내보낼 수 없습니다."
        },
        "C": {
          "en": "Requires re-encryption and leaves a gap.",
          "ko": "재암호화가 필요하고 공백이 생깁니다."
        },
        "D": {
          "en": "Different key material per Region; cannot cross-decrypt.",
          "ko": "리전마다 키 구성 요소가 달라 교차 복호화가 안 됩니다."
        }
      }
    },
    {
      "id": "weak2-3",
      "number": 3,
      "domain": "cost",
      "tags": [
        "Amazon SQS",
        "Long Polling",
        "Cost Optimization"
      ],
      "question": {
        "en": "Consumers poll an SQS queue in a tight loop. Most ReceiveMessage calls return no messages, and SQS request charges are high.\nWhich change reduces cost with the LEAST effort?",
        "ko": "소비자가 짧은 간격으로 SQS 대기열을 폴링합니다. 대부분의 ReceiveMessage 호출이 메시지 없이 반환되고, SQS 요청 요금이 높습니다.\n최소한의 노력으로 비용을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Switch to a FIFO queue.",
          "ko": "FIFO 대기열로 전환합니다."
        },
        {
          "k": "B",
          "en": "Add more consumers.",
          "ko": "소비자를 더 추가합니다."
        },
        {
          "k": "C",
          "en": "Reduce the visibility timeout.",
          "ko": "가시성 제한 시간을 줄입니다."
        },
        {
          "k": "D",
          "en": "Enable long polling by setting ReceiveMessageWaitTimeSeconds to up to 20 seconds.",
          "ko": "ReceiveMessageWaitTimeSeconds를 최대 20초로 설정해 긴 폴링을 켭니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Long polling** waits for messages to arrive before responding, eliminating most empty responses and the requests they cost.",
        "ko": "**긴 폴링**은 메시지가 도착할 때까지 기다렸다가 응답하므로 빈 응답과 그에 따른 요청 비용 대부분을 없앱니다."
      },
      "why_wrong": {
        "A": {
          "en": "FIFO costs more per request.",
          "ko": "FIFO는 요청당 비용이 더 높습니다."
        },
        "B": {
          "en": "More empty polls.",
          "ko": "빈 폴링이 더 늘어납니다."
        },
        "C": {
          "en": "Causes duplicates; no savings.",
          "ko": "중복이 생기고 절감도 없습니다."
        }
      }
    },
    {
      "id": "weak2-4",
      "number": 4,
      "domain": "performance",
      "tags": [
        "Amazon Aurora",
        "Custom Endpoint",
        "Analytics",
        "Workload Isolation"
      ],
      "question": {
        "en": "An Aurora MySQL cluster has four replicas. Two large replicas should serve only heavy analytics queries, and two smaller replicas should serve the web application's reads. The application must not need to know individual instance endpoints.\nWhat should a solutions architect configure?",
        "ko": "Aurora MySQL 클러스터에 복제본 4개가 있습니다. 큰 복제본 2개는 무거운 분석 쿼리만, 작은 복제본 2개는 웹 애플리케이션 읽기만 처리해야 합니다. 애플리케이션이 개별 인스턴스 엔드포인트를 알 필요가 없어야 합니다.\n무엇을 구성해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Route 53 weighted records for the instance endpoints.",
          "ko": "인스턴스 엔드포인트에 Route 53 가중치 레코드를 사용합니다."
        },
        {
          "k": "B",
          "en": "Create an RDS Proxy for each replica.",
          "ko": "복제본마다 RDS Proxy를 만듭니다."
        },
        {
          "k": "C",
          "en": "Use the cluster reader endpoint for both workloads.",
          "ko": "두 워크로드 모두 클러스터 리더 엔드포인트를 사용합니다."
        },
        {
          "k": "D",
          "en": "Create two Aurora custom endpoints, one for each group of replicas.",
          "ko": "복제본 그룹마다 하나씩 Aurora 사용자 지정 엔드포인트 2개를 만듭니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Custom endpoints** load-balance across a chosen subset of instances, isolating analytics from web reads without hard-coding instance endpoints.",
        "ko": "**사용자 지정 엔드포인트**는 선택한 인스턴스 하위 집합에만 부하를 분산하므로, 인스턴스 엔드포인트를 하드코딩하지 않고 분석 쿼리를 웹 읽기와 분리할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Manual and unaware of failovers.",
          "ko": "수동이며 장애 조치를 인식하지 못합니다."
        },
        "B": {
          "en": "Pools connections but does not group replicas by workload.",
          "ko": "연결 풀링이며 워크로드별 그룹화가 아닙니다."
        },
        "C": {
          "en": "Mixes the workloads across all replicas.",
          "ko": "두 워크로드가 모든 복제본에 섞입니다."
        }
      }
    },
    {
      "id": "weak2-5",
      "number": 5,
      "domain": "performance",
      "tags": [
        "Amazon Kinesis Data Streams",
        "On-Demand Capacity",
        "Throughput",
        "ProvisionedThroughputExceeded"
      ],
      "question": {
        "en": "An IoT platform writes to a provisioned Kinesis data stream with 4 shards. Traffic is unpredictable and sometimes spikes 10x for short periods, causing ProvisionedThroughputExceededException errors. The team does not want to manage shard counts.\nWhich solution meets these requirements?",
        "ko": "IoT 플랫폼이 샤드 4개짜리 프로비저닝 Kinesis 데이터 스트림에 씁니다. 트래픽을 예측할 수 없고 가끔 짧게 10배로 급증하여 ProvisionedThroughputExceededException 오류가 발생합니다. 팀은 샤드 수를 관리하고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use a single partition key for all records.",
          "ko": "모든 레코드에 단일 파티션 키를 사용합니다."
        },
        {
          "k": "B",
          "en": "Increase the retention period.",
          "ko": "보존 기간을 늘립니다."
        },
        {
          "k": "C",
          "en": "Switch the stream to on-demand capacity mode.",
          "ko": "스트림을 온디맨드 용량 모드로 전환합니다."
        },
        {
          "k": "D",
          "en": "Enable enhanced fan-out.",
          "ko": "향상된 팬아웃을 켭니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**On-demand mode** automatically scales write and read capacity with traffic, so no shard management is needed and spikes are absorbed.",
        "ko": "**온디맨드 모드**는 트래픽에 따라 쓰기·읽기 용량을 자동으로 조정하므로 샤드 관리가 필요 없고 급증도 흡수합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Creates a hot shard and makes things worse.",
          "ko": "핫 샤드가 생겨 더 나빠집니다."
        },
        "B": {
          "en": "Unrelated to write throughput.",
          "ko": "쓰기 처리량과 무관합니다."
        },
        "D": {
          "en": "Improves read throughput per consumer, not writes.",
          "ko": "소비자별 읽기 처리량을 늘릴 뿐 쓰기와 무관합니다."
        }
      }
    },
    {
      "id": "weak2-6",
      "number": 6,
      "domain": "secure",
      "tags": [
        "AWS Firewall Manager",
        "AWS WAF",
        "Multi-Account",
        "Governance"
      ],
      "question": {
        "en": "A company has 80 accounts in AWS Organizations. The security team must ensure that a standard set of AWS WAF rules is applied to every existing and future ALB and CloudFront distribution in all accounts.\nWhich solution meets this requirement?",
        "ko": "회사는 AWS Organizations에 80개 계정이 있습니다. 보안팀은 모든 계정의 기존 및 향후 ALB와 CloudFront 배포에 표준 AWS WAF 규칙 집합이 적용되도록 해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Ask each account owner to create a web ACL.",
          "ko": "각 계정 소유자에게 웹 ACL을 만들도록 요청합니다."
        },
        {
          "k": "B",
          "en": "Use AWS Shield Standard.",
          "ko": "AWS Shield Standard를 사용합니다."
        },
        {
          "k": "C",
          "en": "Create an SCP that requires WAF.",
          "ko": "WAF를 필수로 하는 SCP를 만듭니다."
        },
        {
          "k": "D",
          "en": "Use AWS Firewall Manager WAF policies scoped to the organization.",
          "ko": "조직 범위로 지정한 AWS Firewall Manager WAF 정책을 사용합니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Firewall Manager** centrally applies WAF (and Shield, security group, Network Firewall) policies across Organizations accounts, including **new resources automatically**.",
        "ko": "**Firewall Manager**는 Organizations의 모든 계정에 WAF(및 Shield, 보안 그룹, Network Firewall) 정책을 중앙에서 적용하며, **새 리소스에도 자동으로** 적용합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Manual and inconsistent.",
          "ko": "수동이며 일관성이 없습니다."
        },
        "B": {
          "en": "DDoS protection, not WAF rules.",
          "ko": "DDoS 보호이며 WAF 규칙이 아닙니다."
        },
        "C": {
          "en": "SCPs restrict API calls; they cannot attach web ACLs.",
          "ko": "SCP는 API 호출을 제한할 뿐 웹 ACL을 연결할 수 없습니다."
        }
      }
    },
    {
      "id": "weak2-7",
      "number": 7,
      "domain": "resilient",
      "tags": [
        "AWS Storage Gateway",
        "S3 File Gateway",
        "NFS",
        "Hybrid Storage"
      ],
      "question": {
        "en": "An on-premises application writes files to an NFS share. The company wants those files stored durably in Amazon S3 for analytics in AWS, while on-premises users continue to use NFS with low-latency access to recently used files.\nWhich solution meets these requirements?",
        "ko": "온프레미스 애플리케이션이 NFS 공유에 파일을 씁니다. 회사는 AWS에서 분석할 수 있도록 이 파일을 Amazon S3에 내구성 있게 저장하고, 온프레미스 사용자는 계속 NFS를 쓰면서 최근 사용 파일에 낮은 지연으로 접근하기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon EFS mounted over the internet",
          "ko": "인터넷으로 탑재한 Amazon EFS"
        },
        {
          "k": "B",
          "en": "AWS Storage Gateway Volume Gateway (stored mode)",
          "ko": "AWS Storage Gateway 볼륨 게이트웨이(저장 모드)"
        },
        {
          "k": "C",
          "en": "AWS Snowball Edge",
          "ko": "AWS Snowball Edge"
        },
        {
          "k": "D",
          "en": "Amazon S3 File Gateway",
          "ko": "Amazon S3 File Gateway"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**S3 File Gateway** presents NFS/SMB shares on premises, caches recent data locally, and stores each file as an **S3 object** that AWS analytics can use directly.",
        "ko": "**S3 File Gateway**는 온프레미스에 NFS/SMB 공유를 제공하고, 최근 데이터를 로컬에 캐시하며, 각 파일을 AWS 분석 서비스가 바로 쓸 수 있는 **S3 객체**로 저장합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Not supported over the internet without VPN/DX; no S3 objects.",
          "ko": "VPN/DX 없이 인터넷으로 쓸 수 없고 S3 객체도 아닙니다."
        },
        "B": {
          "en": "Block storage (iSCSI); data is in EBS snapshots, not S3 objects.",
          "ko": "블록 스토리지(iSCSI)라 데이터가 S3 객체가 아닌 EBS 스냅샷으로 저장됩니다."
        },
        "C": {
          "en": "One-time offline transfer, not ongoing NFS access.",
          "ko": "일회성 오프라인 전송이며 지속적인 NFS 접근이 아닙니다."
        }
      }
    },
    {
      "id": "weak2-8",
      "number": 8,
      "domain": "cost",
      "tags": [
        "Amazon CloudFront",
        "Price Class",
        "Cost Optimization"
      ],
      "question": {
        "en": "A company's CloudFront distribution serves users who are almost all in North America and Europe. The company wants to lower CloudFront costs while keeping good performance for those users.\nWhat should a solutions architect do?",
        "ko": "회사의 CloudFront 배포를 쓰는 사용자는 거의 모두 북미와 유럽에 있습니다. 회사는 이 사용자들의 성능은 유지하면서 CloudFront 비용을 낮추고 싶어 합니다.\n무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable field-level encryption.",
          "ko": "필드 수준 암호화를 켭니다."
        },
        {
          "k": "B",
          "en": "Disable caching.",
          "ko": "캐싱을 끕니다."
        },
        {
          "k": "C",
          "en": "Select Price Class 100 for the distribution.",
          "ko": "배포에 Price Class 100을 선택합니다."
        },
        {
          "k": "D",
          "en": "Use Lambda@Edge for all requests.",
          "ko": "모든 요청에 Lambda@Edge를 사용합니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Price Class 100** limits delivery to the lowest-cost edge locations (North America and Europe), reducing price while serving those users well.",
        "ko": "**Price Class 100**은 가장 저렴한 엣지 로케이션(북미·유럽)으로 전송을 제한하여 해당 사용자에게는 좋은 성능을 유지하면서 비용을 낮춥니다."
      },
      "why_wrong": {
        "A": {
          "en": "Security feature; adds cost.",
          "ko": "보안 기능이며 비용이 늘어납니다."
        },
        "B": {
          "en": "More origin traffic and cost.",
          "ko": "원본 트래픽과 비용이 늘어납니다."
        },
        "D": {
          "en": "Adds compute cost.",
          "ko": "컴퓨팅 비용이 추가됩니다."
        }
      }
    },
    {
      "id": "weak2-9",
      "number": 9,
      "domain": "secure",
      "tags": [
        "Network ACL",
        "Ephemeral Ports",
        "VPC",
        "Stateless"
      ],
      "question": {
        "en": "A public subnet's network ACL allows inbound TCP 443 from 0.0.0.0/0 and outbound TCP 443 to 0.0.0.0/0. The web servers behind it have correct security groups, but clients' HTTPS connections time out.\nWhat is the MOST likely cause?",
        "ko": "퍼블릭 서브넷의 네트워크 ACL이 0.0.0.0/0에서의 인바운드 TCP 443과 0.0.0.0/0으로의 아웃바운드 TCP 443을 허용합니다. 그 뒤의 웹 서버 보안 그룹은 올바르지만 클라이언트의 HTTPS 연결이 시간 초과됩니다.\n가장 가능성 높은 원인은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "The network ACL needs an outbound rule allowing TCP ephemeral ports (1024–65535) to clients.",
          "ko": "네트워크 ACL에 클라이언트로 향하는 TCP 임시 포트(1024–65535) 아웃바운드 허용 규칙이 필요합니다."
        },
        {
          "k": "B",
          "en": "HTTPS requires a NAT gateway.",
          "ko": "HTTPS에는 NAT 게이트웨이가 필요합니다."
        },
        {
          "k": "C",
          "en": "The internet gateway is blocking port 443.",
          "ko": "인터넷 게이트웨이가 포트 443을 차단하고 있습니다."
        },
        {
          "k": "D",
          "en": "The security group must also allow outbound 443.",
          "ko": "보안 그룹도 아웃바운드 443을 허용해야 합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "NACLs are **stateless**: return traffic goes from port 443 to the client's **ephemeral port**, so the outbound rule must allow 1024–65535. Security groups are stateful and need no such rule.",
        "ko": "NACL은 **상태 비저장**이라 응답 트래픽이 443에서 클라이언트의 **임시 포트**로 나갑니다. 따라서 아웃바운드에 1024–65535를 허용해야 합니다. 보안 그룹은 상태 저장이라 이런 규칙이 필요 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Inbound public traffic does not use NAT.",
          "ko": "인바운드 공개 트래픽은 NAT를 쓰지 않습니다."
        },
        "C": {
          "en": "Internet gateways do not filter ports.",
          "ko": "인터넷 게이트웨이는 포트를 필터링하지 않습니다."
        },
        "D": {
          "en": "Security groups are stateful; responses are allowed automatically.",
          "ko": "보안 그룹은 상태 저장이라 응답이 자동 허용됩니다."
        }
      }
    },
    {
      "id": "weak2-10",
      "number": 10,
      "domain": "resilient",
      "tags": [
        "AWS Step Functions",
        "Retry",
        "Error Handling",
        "Orchestration",
        "Choose two"
      ],
      "question": {
        "en": "A Step Functions workflow calls a third-party payment API through a Lambda function. The API occasionally returns transient errors, and when it is down for longer, the workflow must record the order for manual review instead of failing.\nWhich TWO Step Functions features should be used? (Choose two.)",
        "ko": "Step Functions 워크플로가 Lambda 함수를 통해 타사 결제 API를 호출합니다. API는 가끔 일시적 오류를 반환하며, 더 오래 중단되면 워크플로는 실패하는 대신 주문을 수동 검토용으로 기록해야 합니다.\n어떤 Step Functions 기능 두 가지를 사용해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "A Retry field with exponential backoff (IntervalSeconds, BackoffRate, MaxAttempts)",
          "ko": "지수 백오프(IntervalSeconds, BackoffRate, MaxAttempts)를 가진 Retry 필드"
        },
        {
          "k": "B",
          "en": "A Wait state of 24 hours before every call",
          "ko": "호출 전마다 24시간 대기(Wait) 상태"
        },
        {
          "k": "C",
          "en": "A Catch field that transitions to a state that writes the order to a review queue",
          "ko": "주문을 검토 대기열에 기록하는 상태로 전환하는 Catch 필드"
        },
        {
          "k": "D",
          "en": "A Parallel state that calls the API 10 times at once",
          "ko": "API를 동시에 10번 호출하는 Parallel 상태"
        },
        {
          "k": "E",
          "en": "Running the workflow as an Express workflow",
          "ko": "워크플로를 Express 워크플로로 실행"
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "**Retry** handles transient errors with backoff; when retries are exhausted, **Catch** routes to a fallback state (e.g., send to SQS for manual review).",
        "ko": "**Retry**는 백오프로 일시적 오류를 처리하고, 재시도가 모두 실패하면 **Catch**가 대체 상태(예: 수동 검토용 SQS 전송)로 보냅니다."
      },
      "why_wrong": {
        "B": {
          "en": "Delays every order needlessly.",
          "ko": "모든 주문을 불필요하게 지연시킵니다."
        },
        "D": {
          "en": "Could charge customers multiple times.",
          "ko": "고객에게 여러 번 결제될 수 있습니다."
        },
        "E": {
          "en": "Changes execution type, not error handling.",
          "ko": "실행 유형일 뿐 오류 처리가 아닙니다."
        }
      }
    },
    {
      "id": "weak2-11",
      "number": 11,
      "domain": "cost",
      "tags": [
        "Amazon EBS",
        "EBS Snapshots Archive",
        "Retention",
        "Cost Optimization"
      ],
      "question": {
        "en": "A company keeps monthly full EBS snapshots for 7 years for compliance. These snapshots are almost never restored, and a restore can take up to 72 hours.\nWhich solution reduces snapshot storage cost the MOST?",
        "ko": "회사는 규정 준수를 위해 월간 전체 EBS 스냅샷을 7년간 보관합니다. 이 스냅샷은 거의 복원되지 않으며, 복원에는 최대 72시간이 걸려도 됩니다.\n스냅샷 스토리지 비용을 가장 크게 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move the snapshots to the EBS Snapshots Archive tier.",
          "ko": "스냅샷을 EBS Snapshots Archive 계층으로 옮깁니다."
        },
        {
          "k": "B",
          "en": "Copy the snapshots to another Region.",
          "ko": "스냅샷을 다른 리전으로 복사합니다."
        },
        {
          "k": "C",
          "en": "Create AMIs from the snapshots.",
          "ko": "스냅샷으로 AMI를 만듭니다."
        },
        {
          "k": "D",
          "en": "Keep them in the standard tier and enable Recycle Bin.",
          "ko": "표준 계층에 두고 휴지통을 켭니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**EBS Snapshots Archive** stores full snapshots at up to 75% lower cost for rarely accessed snapshots kept 90+ days; restores take up to 72 hours.",
        "ko": "**EBS Snapshots Archive**는 90일 이상 보관하며 거의 접근하지 않는 전체 스냅샷을 최대 75% 저렴하게 저장합니다. 복원에는 최대 72시간이 걸립니다."
      },
      "why_wrong": {
        "B": {
          "en": "Doubles storage cost.",
          "ko": "스토리지 비용이 두 배가 됩니다."
        },
        "C": {
          "en": "Same storage cost.",
          "ko": "스토리지 비용은 같습니다."
        },
        "D": {
          "en": "Recycle Bin protects deletes; no savings.",
          "ko": "휴지통은 삭제 보호일 뿐 비용 절감이 없습니다."
        }
      }
    },
    {
      "id": "weak2-12",
      "number": 12,
      "domain": "performance",
      "tags": [
        "Amazon MSK",
        "Apache Kafka",
        "Migration",
        "Streaming"
      ],
      "question": {
        "en": "A company runs a self-managed Apache Kafka cluster on premises with many producers and consumers that use Kafka client libraries. It wants to move to AWS with no application code changes and stop managing brokers and ZooKeeper.\nWhich service should be used?",
        "ko": "회사는 Kafka 클라이언트 라이브러리를 쓰는 생산자와 소비자가 많은 자체 관리형 Apache Kafka 클러스터를 온프레미스에서 운영합니다. 애플리케이션 코드 변경 없이 AWS로 옮기고 브로커와 ZooKeeper 관리를 그만두고 싶어 합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Kinesis Data Streams",
          "ko": "Amazon Kinesis Data Streams"
        },
        {
          "k": "B",
          "en": "Amazon SQS",
          "ko": "Amazon SQS"
        },
        {
          "k": "C",
          "en": "Amazon Managed Streaming for Apache Kafka (Amazon MSK)",
          "ko": "Amazon Managed Streaming for Apache Kafka(Amazon MSK)"
        },
        {
          "k": "D",
          "en": "Amazon MQ",
          "ko": "Amazon MQ"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Amazon MSK** runs Apache Kafka as a managed service and is compatible with existing Kafka clients — no code changes.",
        "ko": "**Amazon MSK**는 Apache Kafka를 관리형으로 운영하며 기존 Kafka 클라이언트와 호환되므로 코드 변경이 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Different API; clients must be rewritten.",
          "ko": "API가 달라 클라이언트를 다시 작성해야 합니다."
        },
        "B": {
          "en": "Different API and semantics.",
          "ko": "API와 동작 방식이 다릅니다."
        },
        "D": {
          "en": "For ActiveMQ/RabbitMQ, not Kafka.",
          "ko": "ActiveMQ/RabbitMQ용이며 Kafka가 아닙니다."
        }
      }
    },
    {
      "id": "weak2-13",
      "number": 13,
      "domain": "resilient",
      "tags": [
        "AWS Transit Gateway",
        "VPC",
        "Hybrid",
        "Networking"
      ],
      "question": {
        "en": "A company has 50 VPCs in one Region and a Direct Connect link to its data center. Every VPC must reach the data center and many VPCs must reach each other. Managing the current full mesh of VPC peering connections has become unmanageable.\nWhich solution simplifies the network?",
        "ko": "회사는 한 리전에 VPC 50개와 데이터 센터로 가는 Direct Connect 연결을 갖고 있습니다. 모든 VPC가 데이터 센터에 도달해야 하고 많은 VPC가 서로 통신해야 합니다. 현재의 전체 메시 VPC 피어링 관리는 감당할 수 없게 되었습니다.\n네트워크를 단순화하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a VPN from every VPC to the data center.",
          "ko": "모든 VPC에서 데이터 센터로 VPN을 만듭니다."
        },
        {
          "k": "B",
          "en": "Merge all VPCs into one VPC.",
          "ko": "모든 VPC를 하나로 합칩니다."
        },
        {
          "k": "C",
          "en": "Add more VPC peering connections.",
          "ko": "VPC 피어링 연결을 더 추가합니다."
        },
        {
          "k": "D",
          "en": "Use AWS Transit Gateway as a hub, attach all VPCs and the Direct Connect gateway, and control routing with Transit Gateway route tables.",
          "ko": "AWS Transit Gateway를 허브로 사용해 모든 VPC와 Direct Connect 게이트웨이를 연결하고, Transit Gateway 라우팅 테이블로 라우팅을 제어합니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Transit Gateway** is a regional hub with transitive routing for thousands of VPCs and on-prem connections; route tables can segment traffic.",
        "ko": "**Transit Gateway**는 수천 개의 VPC와 온프레미스 연결에 전이적 라우팅을 제공하는 리전 허브이며, 라우팅 테이블로 트래픽을 분리할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "50 VPNs to manage; not inter-VPC.",
          "ko": "VPN 50개를 관리해야 하고 VPC 간 통신도 안 됩니다."
        },
        "B": {
          "en": "Disruptive and removes isolation.",
          "ko": "중단이 크고 격리가 사라집니다."
        },
        "C": {
          "en": "Peering is non-transitive; n(n-1)/2 connections.",
          "ko": "피어링은 전이되지 않아 n(n-1)/2개의 연결이 필요합니다."
        }
      }
    },
    {
      "id": "weak2-14",
      "number": 14,
      "domain": "secure",
      "tags": [
        "AWS WAF",
        "Geo Match",
        "Application Load Balancer",
        "Security"
      ],
      "question": {
        "en": "A regional retailer's application runs behind an Application Load Balancer with no CloudFront distribution. For legal reasons, it must block all requests that originate from three specific countries.\nWhich solution meets this requirement with the LEAST operational overhead?",
        "ko": "지역 소매업체의 애플리케이션이 CloudFront 없이 Application Load Balancer 뒤에서 실행됩니다. 법적 이유로 특정 세 국가에서 오는 모든 요청을 차단해야 합니다.\n운영 오버헤드가 가장 적은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Maintain a list of the countries' IP ranges in the network ACLs.",
          "ko": "해당 국가의 IP 범위 목록을 네트워크 ACL에 관리합니다."
        },
        {
          "k": "B",
          "en": "Associate an AWS WAF web ACL with a geo match rule that blocks the three countries with the ALB.",
          "ko": "세 국가를 차단하는 지리적 일치(geo match) 규칙이 있는 AWS WAF 웹 ACL을 ALB에 연결합니다."
        },
        {
          "k": "C",
          "en": "Use Route 53 geolocation routing to send those countries to a nonexistent endpoint.",
          "ko": "Route 53 지리적 위치 라우팅으로 해당 국가를 존재하지 않는 엔드포인트로 보냅니다."
        },
        {
          "k": "D",
          "en": "Add security group rules that deny the countries.",
          "ko": "해당 국가를 거부하는 보안 그룹 규칙을 추가합니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **WAF geo match rule** blocks by country using AWS-maintained IP geolocation data and attaches directly to the ALB.",
        "ko": "**WAF 지리적 일치 규칙**은 AWS가 관리하는 IP 위치 데이터로 국가별 차단을 하며 ALB에 바로 연결할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Huge, changing IP lists exceed NACL limits.",
          "ko": "방대하고 바뀌는 IP 목록은 NACL 한도를 넘습니다."
        },
        "C": {
          "en": "DNS is easily bypassed by calling the ALB directly or using other resolvers.",
          "ko": "ALB를 직접 호출하거나 다른 리졸버를 쓰면 쉽게 우회됩니다."
        },
        "D": {
          "en": "Security groups cannot deny.",
          "ko": "보안 그룹은 거부 규칙이 없습니다."
        }
      }
    },
    {
      "id": "weak2-15",
      "number": 15,
      "domain": "performance",
      "tags": [
        "Amazon CloudFront",
        "CloudFront Functions",
        "Edge Computing",
        "Latency"
      ],
      "question": {
        "en": "A website served through CloudFront must rewrite incoming URLs (for example, /product/123 to /product.html?id=123) and add security headers to every response. The logic is simple, must run at every edge location with sub-millisecond execution, and must handle millions of requests per second at the lowest cost.\nWhich solution should be used?",
        "ko": "CloudFront로 제공되는 웹사이트는 들어오는 URL을 다시 쓰고(예: /product/123 → /product.html?id=123) 모든 응답에 보안 헤더를 추가해야 합니다. 로직은 단순하며, 모든 엣지 로케이션에서 1밀리초 미만으로 실행되고, 초당 수백만 건을 최저 비용으로 처리해야 합니다.\n어떤 솔루션을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "CloudFront Functions on viewer request and viewer response",
          "ko": "뷰어 요청과 뷰어 응답 시 실행되는 CloudFront Functions"
        },
        {
          "k": "B",
          "en": "An API Gateway HTTP API",
          "ko": "API Gateway HTTP API"
        },
        {
          "k": "C",
          "en": "Lambda@Edge functions on origin request",
          "ko": "원본 요청 시 실행되는 Lambda@Edge 함수"
        },
        {
          "k": "D",
          "en": "An ALB with rewrite rules in front of the origin",
          "ko": "원본 앞에 재작성 규칙을 둔 ALB"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**CloudFront Functions** run lightweight JavaScript at all edge locations with sub-millisecond startup, scale to millions of requests per second, and cost far less than Lambda@Edge — ideal for URL rewrites and header manipulation.",
        "ko": "**CloudFront Functions**는 모든 엣지 로케이션에서 경량 JavaScript를 1밀리초 미만으로 실행하고, 초당 수백만 건으로 확장되며, Lambda@Edge보다 훨씬 저렴합니다. URL 재작성과 헤더 조작에 적합합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Unrelated to CloudFront edge processing.",
          "ko": "CloudFront 엣지 처리와 무관합니다."
        },
        "C": {
          "en": "Works but costs more and runs at regional edge caches with higher latency.",
          "ko": "동작하지만 비용이 더 들고 지역 엣지 캐시에서 실행되어 지연이 더 큽니다."
        },
        "D": {
          "en": "ALB is regional and cannot add headers to cached responses at the edge.",
          "ko": "ALB는 리전 리소스라 엣지에서 캐시된 응답에 헤더를 추가할 수 없습니다."
        }
      }
    },
    {
      "id": "weak2-16",
      "number": 16,
      "domain": "secure",
      "tags": [
        "AWS CloudHSM",
        "FIPS 140-3",
        "Key Management",
        "Compliance"
      ],
      "question": {
        "en": "A payment company must use dedicated, single-tenant hardware security modules (HSMs) that it exclusively controls, validated at FIPS 140 Level 3, and AWS must have no access to the keys.\nWhich service meets these requirements?",
        "ko": "결제 회사는 FIPS 140 레벨 3 인증을 받은, 회사가 독점적으로 제어하는 전용 단일 테넌트 하드웨어 보안 모듈(HSM)을 사용해야 하며, AWS는 키에 접근할 수 없어야 합니다.\n어떤 서비스가 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Certificate Manager",
          "ko": "AWS Certificate Manager"
        },
        {
          "k": "B",
          "en": "AWS Secrets Manager",
          "ko": "AWS Secrets Manager"
        },
        {
          "k": "C",
          "en": "AWS KMS with AWS managed keys",
          "ko": "AWS 관리형 키를 사용하는 AWS KMS"
        },
        {
          "k": "D",
          "en": "AWS CloudHSM",
          "ko": "AWS CloudHSM"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**CloudHSM** provides dedicated single-tenant HSMs in your VPC; you manage users and keys and AWS cannot access the key material.",
        "ko": "**CloudHSM**은 VPC 안에 전용 단일 테넌트 HSM을 제공합니다. 사용자와 키를 고객이 직접 관리하며 AWS는 키 구성 요소에 접근할 수 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Manages TLS certificates.",
          "ko": "TLS 인증서를 관리합니다."
        },
        "B": {
          "en": "Stores secrets; it is not an HSM.",
          "ko": "보안 암호 저장소이며 HSM이 아닙니다."
        },
        "C": {
          "en": "Multi-tenant service; AWS manages the keys.",
          "ko": "멀티 테넌트 서비스이며 AWS가 키를 관리합니다."
        }
      }
    },
    {
      "id": "weak2-17",
      "number": 17,
      "domain": "secure",
      "tags": [
        "Amazon Inspector",
        "Amazon ECR",
        "Vulnerability Scanning",
        "Containers"
      ],
      "question": {
        "en": "A company builds container images and pushes them to Amazon ECR. It wants images to be continuously scanned for OS and programming-language package vulnerabilities, including rescanning when new CVEs are published.\nWhich solution meets this requirement?",
        "ko": "회사는 컨테이너 이미지를 빌드하여 Amazon ECR에 푸시합니다. 이미지가 OS 및 프로그래밍 언어 패키지 취약점에 대해 지속적으로 스캔되고, 새 CVE가 게시되면 다시 스캔되기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Amazon ECR enhanced scanning with Amazon Inspector.",
          "ko": "Amazon Inspector를 이용한 Amazon ECR 향상된 스캔을 활성화합니다."
        },
        {
          "k": "B",
          "en": "Use AWS Config to track image tags.",
          "ko": "AWS Config로 이미지 태그를 추적합니다."
        },
        {
          "k": "C",
          "en": "Enable Amazon GuardDuty EKS Protection.",
          "ko": "Amazon GuardDuty EKS Protection을 활성화합니다."
        },
        {
          "k": "D",
          "en": "Enable Amazon Macie on the ECR repository.",
          "ko": "ECR 리포지토리에 Amazon Macie를 활성화합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**ECR enhanced scanning (powered by Inspector)** continuously scans OS and language packages and automatically rescans images when new vulnerabilities are published.",
        "ko": "**ECR 향상된 스캔(Inspector 기반)**은 OS와 언어 패키지를 지속적으로 스캔하고, 새 취약점이 게시되면 이미지를 자동으로 다시 스캔합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Tracks configuration, not vulnerabilities.",
          "ko": "구성 추적이며 취약점 스캔이 아닙니다."
        },
        "C": {
          "en": "Detects runtime threats, not image vulnerabilities.",
          "ko": "런타임 위협 탐지이며 이미지 취약점 스캔이 아닙니다."
        },
        "D": {
          "en": "Macie scans S3 for sensitive data only.",
          "ko": "Macie는 S3의 민감 데이터만 스캔합니다."
        }
      }
    },
    {
      "id": "weak2-18",
      "number": 18,
      "domain": "cost",
      "tags": [
        "S3 Glacier Deep Archive",
        "Archive",
        "Compliance",
        "Cost Optimization"
      ],
      "question": {
        "en": "A hospital must retain patient records for 10 years after they are 1 year old. Records older than 1 year are almost never accessed; when needed, retrieval within 48 hours is acceptable.\nWhich storage class should hold records older than 1 year?",
        "ko": "병원은 생성된 지 1년이 지난 환자 기록을 10년간 보관해야 합니다. 1년이 지난 기록은 거의 조회되지 않으며, 필요할 때 48시간 이내 조회면 충분합니다.\n1년 지난 기록은 어떤 스토리지 클래스에 둬야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Intelligent-Tiering Frequent Access tier",
          "ko": "S3 Intelligent-Tiering 자주 접근 계층"
        },
        {
          "k": "B",
          "en": "S3 Glacier Instant Retrieval",
          "ko": "S3 Glacier Instant Retrieval"
        },
        {
          "k": "C",
          "en": "S3 Glacier Deep Archive",
          "ko": "S3 Glacier Deep Archive"
        },
        {
          "k": "D",
          "en": "S3 Standard-IA",
          "ko": "S3 Standard-IA"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Deep Archive** is the lowest-cost S3 storage class, with standard retrieval within 12 hours and bulk within 48 hours — ideal for long-term compliance archives.",
        "ko": "**Deep Archive**는 가장 저렴한 S3 스토리지 클래스로, 표준 조회 12시간 이내, 대량 조회 48시간 이내입니다. 장기 규정 준수 보관에 적합합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Most expensive tier.",
          "ko": "가장 비싼 계층입니다."
        },
        "B": {
          "en": "Pays for millisecond access that is not needed.",
          "ko": "필요 없는 밀리초 접근에 비용을 냅니다."
        },
        "D": {
          "en": "Far more expensive storage for data almost never read.",
          "ko": "거의 읽지 않는 데이터에 훨씬 비싼 스토리지입니다."
        }
      }
    },
    {
      "id": "weak2-19",
      "number": 19,
      "domain": "resilient",
      "tags": [
        "Amazon SQS",
        "Visibility Timeout",
        "Duplicate Processing"
      ],
      "question": {
        "en": "Consumers read messages from an SQS standard queue. Each message takes about 90 seconds to process. The team sees many messages processed twice. The queue uses the default visibility timeout.\nWhat is the MOST likely fix?",
        "ko": "소비자가 SQS 표준 대기열에서 메시지를 읽습니다. 각 메시지 처리에는 약 90초가 걸립니다. 팀은 많은 메시지가 두 번 처리되는 것을 발견했습니다. 대기열은 기본 가시성 제한 시간을 사용합니다.\n가장 가능성 높은 해결책은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable long polling.",
          "ko": "긴 폴링을 켭니다."
        },
        {
          "k": "B",
          "en": "Decrease the message retention period.",
          "ko": "메시지 보존 기간을 줄입니다."
        },
        {
          "k": "C",
          "en": "Add a delay queue of 90 seconds.",
          "ko": "90초 지연 대기열을 추가합니다."
        },
        {
          "k": "D",
          "en": "Increase the visibility timeout to longer than the processing time (for example, 3 minutes).",
          "ko": "가시성 제한 시간을 처리 시간보다 길게(예: 3분) 늘립니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "The default **visibility timeout is 30 seconds**. If processing takes 90 seconds, the message becomes visible again and another consumer picks it up. Set the timeout above the processing time (and make consumers idempotent).",
        "ko": "기본 **가시성 제한 시간은 30초**입니다. 처리가 90초 걸리면 메시지가 다시 보이게 되어 다른 소비자가 가져갑니다. 제한 시간을 처리 시간보다 길게 설정하고, 소비자를 멱등적으로 만드세요."
      },
      "why_wrong": {
        "A": {
          "en": "Reduces empty receives; not duplicates.",
          "ko": "빈 응답을 줄일 뿐 중복과는 무관합니다."
        },
        "B": {
          "en": "Unrelated to duplicates.",
          "ko": "중복과 무관합니다."
        },
        "C": {
          "en": "Delays first delivery only.",
          "ko": "첫 전달만 지연시킵니다."
        }
      }
    },
    {
      "id": "weak2-20",
      "number": 20,
      "domain": "performance",
      "tags": [
        "Amazon Redshift",
        "Data Warehouse",
        "OLAP",
        "Analytics"
      ],
      "question": {
        "en": "A company runs complex analytical queries that join billions of rows across fact and dimension tables in an Amazon RDS for PostgreSQL database. The queries take hours and slow down the OLTP workload.\nWhich solution is MOST appropriate?",
        "ko": "회사는 Amazon RDS for PostgreSQL 데이터베이스에서 팩트 테이블과 차원 테이블 수십억 행을 조인하는 복잡한 분석 쿼리를 실행합니다. 쿼리는 몇 시간이 걸리고 OLTP 작업을 느리게 합니다.\n가장 적절한 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use Amazon ElastiCache for the queries.",
          "ko": "쿼리에 Amazon ElastiCache를 사용합니다."
        },
        {
          "k": "B",
          "en": "Load the data into Amazon Redshift and run the analytics there.",
          "ko": "데이터를 Amazon Redshift로 로드하고 분석을 그곳에서 실행합니다."
        },
        {
          "k": "C",
          "en": "Move the database to Amazon DynamoDB.",
          "ko": "데이터베이스를 Amazon DynamoDB로 옮깁니다."
        },
        {
          "k": "D",
          "en": "Add more RDS read replicas.",
          "ko": "RDS 읽기 전용 복제본을 더 추가합니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Redshift** is a columnar, massively parallel (MPP) data warehouse built for complex OLAP joins on billions of rows, and moves the analytics load off the OLTP database.",
        "ko": "**Redshift**는 수십억 행의 복잡한 OLAP 조인을 위한 열 기반 대규모 병렬 처리(MPP) 데이터 웨어하우스이며, 분석 부하를 OLTP 데이터베이스에서 분리합니다."
      },
      "why_wrong": {
        "A": {
          "en": "A cache does not execute analytical joins.",
          "ko": "캐시는 분석용 조인을 실행하지 않습니다."
        },
        "C": {
          "en": "Key-value store; no complex joins.",
          "ko": "키-값 저장소라 복잡한 조인을 못 합니다."
        },
        "D": {
          "en": "Row-based OLTP engines remain slow for this analytics.",
          "ko": "행 기반 OLTP 엔진은 이런 분석에 여전히 느립니다."
        }
      }
    },
    {
      "id": "weak2-21",
      "number": 21,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "Bucket Policy",
        "TLS",
        "aws:SecureTransport"
      ],
      "question": {
        "en": "An auditor found that some clients access a sensitive S3 bucket over plain HTTP. The company must reject any request to the bucket that is not encrypted in transit.\nWhat should a solutions architect do?",
        "ko": "감사인은 일부 클라이언트가 민감한 S3 버킷에 일반 HTTP로 접근한다는 것을 발견했습니다. 회사는 전송 중 암호화되지 않은 모든 요청을 거부해야 합니다.\n무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable MFA Delete.",
          "ko": "MFA Delete를 켭니다."
        },
        {
          "k": "B",
          "en": "Add a bucket policy that denies all s3:* actions when aws:SecureTransport is false.",
          "ko": "aws:SecureTransport가 false이면 모든 s3:* 작업을 거부하는 버킷 정책을 추가합니다."
        },
        {
          "k": "C",
          "en": "Enable S3 Object Lock.",
          "ko": "S3 Object Lock을 켭니다."
        },
        {
          "k": "D",
          "en": "Enable default encryption with SSE-S3.",
          "ko": "SSE-S3 기본 암호화를 켭니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "The **aws:SecureTransport** condition key is false for HTTP requests; an explicit **Deny** in the bucket policy forces HTTPS for everyone.",
        "ko": "**aws:SecureTransport** 조건 키는 HTTP 요청이면 false입니다. 버킷 정책에 명시적 **거부**를 넣으면 모든 사람에게 HTTPS를 강제할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Protects versions from deletion, not transport.",
          "ko": "버전 삭제 보호 기능입니다."
        },
        "C": {
          "en": "Protects against deletion, not HTTP.",
          "ko": "삭제 방지 기능입니다."
        },
        "D": {
          "en": "Encryption at rest, not in transit.",
          "ko": "저장 시 암호화이며 전송 중 암호화가 아닙니다."
        }
      }
    },
    {
      "id": "weak2-22",
      "number": 22,
      "domain": "resilient",
      "tags": [
        "AWS CloudFormation",
        "StackSets",
        "Multi-Account",
        "Multi-Region"
      ],
      "question": {
        "en": "A company must deploy the same baseline (IAM roles, Config rules, and an SNS topic) to every account in its organization in three Regions, including accounts created in the future.\nWhich solution meets this requirement with the LEAST effort?",
        "ko": "회사는 조직의 모든 계정(향후 생성되는 계정 포함)의 세 리전에 같은 기준 구성(IAM 역할, Config 규칙, SNS 주제)을 배포해야 합니다.\n최소한의 노력으로 이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use AWS Elastic Beanstalk environments.",
          "ko": "AWS Elastic Beanstalk 환경을 사용합니다."
        },
        {
          "k": "B",
          "en": "Use CloudFormation StackSets with service-managed permissions and automatic deployment to the organization's OUs.",
          "ko": "서비스 관리형 권한과 조직 OU에 대한 자동 배포를 사용하는 CloudFormation StackSets를 사용합니다."
        },
        {
          "k": "C",
          "en": "Run a CloudFormation stack manually in each account and Region.",
          "ko": "각 계정과 리전에서 CloudFormation 스택을 수동으로 실행합니다."
        },
        {
          "k": "D",
          "en": "Copy AMIs to every Region.",
          "ko": "모든 리전에 AMI를 복사합니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**StackSets with service-managed permissions** deploy stacks across accounts and Regions in Organizations and **automatically deploy to new accounts** added to target OUs.",
        "ko": "**서비스 관리형 권한의 StackSets**는 Organizations의 여러 계정과 리전에 스택을 배포하며, 대상 OU에 추가되는 **새 계정에도 자동 배포**합니다."
      },
      "why_wrong": {
        "A": {
          "en": "For deploying web apps.",
          "ko": "웹 앱 배포용입니다."
        },
        "C": {
          "en": "Manual and misses new accounts.",
          "ko": "수동이며 새 계정을 놓칩니다."
        },
        "D": {
          "en": "Unrelated to baseline resources.",
          "ko": "기준 구성 리소스와 무관합니다."
        }
      }
    },
    {
      "id": "weak2-23",
      "number": 23,
      "domain": "cost",
      "tags": [
        "AWS Graviton",
        "AWS Lambda",
        "Amazon EC2",
        "Cost Optimization",
        "Choose two"
      ],
      "question": {
        "en": "A company runs Python Lambda functions on x86_64 and a Java service on m6i EC2 instances. Both are compatible with ARM. The company wants to cut compute cost by roughly 20% or more without redesigning the applications.\nWhich TWO actions should be taken? (Choose two.)",
        "ko": "회사는 x86_64 기반 Python Lambda 함수와 m6i EC2 인스턴스의 Java 서비스를 운영합니다. 둘 다 ARM과 호환됩니다. 회사는 애플리케이션을 다시 설계하지 않고 컴퓨팅 비용을 약 20% 이상 줄이고 싶어 합니다.\n어떤 두 가지 작업을 해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable provisioned concurrency on all functions.",
          "ko": "모든 함수에 프로비저닝된 동시성을 켭니다."
        },
        {
          "k": "B",
          "en": "Move the EC2 service to Dedicated Hosts.",
          "ko": "EC2 서비스를 전용 호스트로 옮깁니다."
        },
        {
          "k": "C",
          "en": "Move the EC2 service to Graviton-based instances such as m7g.",
          "ko": "EC2 서비스를 m7g 같은 Graviton 기반 인스턴스로 옮깁니다."
        },
        {
          "k": "D",
          "en": "Double the Lambda memory.",
          "ko": "Lambda 메모리를 두 배로 늘립니다."
        },
        {
          "k": "E",
          "en": "Change the Lambda functions' architecture to arm64.",
          "ko": "Lambda 함수의 아키텍처를 arm64로 변경합니다."
        }
      ],
      "answer": [
        "C",
        "E"
      ],
      "explanation": {
        "en": "**Graviton (ARM)** delivers better price-performance: Lambda on **arm64** is about 20% cheaper per GB-second, and **Graviton EC2** instances cost less with similar or better performance.",
        "ko": "**Graviton(ARM)**은 가격 대비 성능이 더 좋습니다. **arm64** Lambda는 GB-초당 약 20% 저렴하고, **Graviton EC2** 인스턴스도 비슷하거나 더 나은 성능에 비용이 낮습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds cost.",
          "ko": "비용이 늘어납니다."
        },
        "B": {
          "en": "Most expensive tenancy.",
          "ko": "가장 비싼 테넌시입니다."
        },
        "D": {
          "en": "Usually increases cost unless CPU-bound.",
          "ko": "CPU 집약적이지 않으면 대개 비용이 늘어납니다."
        }
      }
    },
    {
      "id": "weak2-24",
      "number": 24,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "Presigned URL",
        "Direct Upload",
        "Security"
      ],
      "question": {
        "en": "A web application lets users upload documents of up to 1 GB. The company wants uploads to go directly from the browser to a private S3 bucket without passing through the application servers and without giving users AWS credentials.\nWhich solution meets these requirements?",
        "ko": "웹 애플리케이션은 사용자가 최대 1GB의 문서를 업로드할 수 있게 합니다. 회사는 업로드가 애플리케이션 서버를 거치지 않고 브라우저에서 비공개 S3 버킷으로 바로 가기를 원하며, 사용자에게 AWS 자격 증명을 주고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Make the bucket public-writable.",
          "ko": "버킷을 공개 쓰기 가능으로 만듭니다."
        },
        {
          "k": "B",
          "en": "Upload through an API Gateway REST API with a Lambda proxy.",
          "ko": "Lambda 프록시를 사용하는 API Gateway REST API로 업로드합니다."
        },
        {
          "k": "C",
          "en": "Embed an IAM user's access keys in the JavaScript.",
          "ko": "JavaScript에 IAM 사용자 액세스 키를 넣습니다."
        },
        {
          "k": "D",
          "en": "Have the backend generate a short-lived S3 presigned URL for PutObject and return it to the browser.",
          "ko": "백엔드가 PutObject용 단기 S3 미리 서명된 URL을 생성해 브라우저에 반환합니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **presigned URL** grants time-limited permission for one specific operation; the browser uploads directly to S3 while the bucket stays private.",
        "ko": "**미리 서명된 URL**은 특정 작업 하나에 대해 시간 제한 권한을 줍니다. 버킷은 비공개로 두고 브라우저가 S3에 직접 업로드합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Anyone could write to the bucket.",
          "ko": "누구나 버킷에 쓸 수 있습니다."
        },
        "B": {
          "en": "API Gateway payloads are limited to 10 MB and pass through the backend.",
          "ko": "API Gateway 페이로드는 10MB로 제한되고 백엔드를 거칩니다."
        },
        "C": {
          "en": "Exposes long-term credentials publicly.",
          "ko": "장기 자격 증명이 공개됩니다."
        }
      }
    },
    {
      "id": "weak2-25",
      "number": 25,
      "domain": "performance",
      "tags": [
        "Instance Store",
        "Temporary Storage",
        "IOPS",
        "Amazon EC2"
      ],
      "question": {
        "en": "A video transcoding fleet needs very high random I/O for temporary scratch files that are regenerated if lost. Final output is written to S3.\nWhich storage gives the HIGHEST performance for the scratch files at the lowest cost?",
        "ko": "동영상 트랜스코딩 플릿은 잃어버리면 다시 생성하는 임시 작업 파일을 위해 매우 높은 랜덤 I/O가 필요합니다. 최종 결과물은 S3에 기록됩니다.\n임시 파일에 가장 높은 성능을 최저 비용으로 제공하는 스토리지는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon S3",
          "ko": "Amazon S3"
        },
        {
          "k": "B",
          "en": "EC2 instance store NVMe volumes",
          "ko": "EC2 인스턴스 스토어 NVMe 볼륨"
        },
        {
          "k": "C",
          "en": "Amazon EFS",
          "ko": "Amazon EFS"
        },
        {
          "k": "D",
          "en": "EBS io2 volumes",
          "ko": "EBS io2 볼륨"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Instance store** NVMe SSDs are physically attached, deliver millions of IOPS, and are included in the instance price — ideal for **temporary, reproducible** data.",
        "ko": "**인스턴스 스토어** NVMe SSD는 물리적으로 연결되어 수백만 IOPS를 제공하고 인스턴스 요금에 포함됩니다. **임시이며 재생성 가능한** 데이터에 적합합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Object storage; not suited to random scratch I/O.",
          "ko": "객체 스토리지라 랜덤 작업 I/O에 맞지 않습니다."
        },
        "C": {
          "en": "Higher latency network file system.",
          "ko": "지연이 더 큰 네트워크 파일 시스템입니다."
        },
        "D": {
          "en": "High performance but paid separately and network-attached.",
          "ko": "성능은 높지만 별도 과금되며 네트워크 연결입니다."
        }
      }
    },
    {
      "id": "weak2-26",
      "number": 26,
      "domain": "cost",
      "tags": [
        "S3 One Zone-IA",
        "Reproducible Data",
        "Cost Optimization"
      ],
      "question": {
        "en": "A media company generates thumbnail images from original photos stored in S3 Standard. Thumbnails are accessed a few times per month and can be regenerated from the originals if lost.\nWhich storage class is MOST cost-effective for the thumbnails?",
        "ko": "미디어 회사는 S3 Standard에 저장된 원본 사진으로 썸네일 이미지를 생성합니다. 썸네일은 한 달에 몇 번 조회되며, 잃어버려도 원본으로 다시 생성할 수 있습니다.\n썸네일에 가장 비용 효율적인 스토리지 클래스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 One Zone-Infrequent Access",
          "ko": "S3 One Zone-Infrequent Access"
        },
        {
          "k": "B",
          "en": "S3 Standard-IA",
          "ko": "S3 Standard-IA"
        },
        {
          "k": "C",
          "en": "S3 Standard",
          "ko": "S3 Standard"
        },
        {
          "k": "D",
          "en": "S3 Glacier Deep Archive",
          "ko": "S3 Glacier Deep Archive"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**One Zone-IA** is about 20% cheaper than Standard-IA and fits **infrequently accessed, reproducible** data that can tolerate the loss of one AZ.",
        "ko": "**One Zone-IA**는 Standard-IA보다 약 20% 저렴하며, AZ 하나를 잃어도 괜찮은 **자주 접근하지 않고 재생성 가능한** 데이터에 적합합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Multi-AZ resilience is unnecessary for reproducible data.",
          "ko": "재생성 가능한 데이터에 다중 AZ 복원력은 불필요합니다."
        },
        "C": {
          "en": "Pays for frequent-access pricing.",
          "ko": "자주 접근용 요금을 냅니다."
        },
        "D": {
          "en": "Retrieval takes up to 12–48 hours.",
          "ko": "조회에 12~48시간이 걸립니다."
        }
      }
    },
    {
      "id": "weak2-27",
      "number": 27,
      "domain": "resilient",
      "tags": [
        "AWS Storage Gateway",
        "Tape Gateway",
        "Backup",
        "Archive"
      ],
      "question": {
        "en": "A company backs up to physical tapes with existing backup software and ships tapes offsite. It wants to stop handling physical tapes without changing its backup software or workflow, and archive old tapes at the lowest cost.\nWhich solution meets these requirements?",
        "ko": "회사는 기존 백업 소프트웨어로 물리 테이프에 백업하고 테이프를 외부로 보냅니다. 백업 소프트웨어나 작업 흐름을 바꾸지 않고 물리 테이프 취급을 중단하며, 오래된 테이프는 최저 비용으로 보관하고 싶어 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 File Gateway with S3 Standard",
          "ko": "S3 Standard를 사용하는 S3 File Gateway"
        },
        {
          "k": "B",
          "en": "Tape Gateway with virtual tapes archived to S3 Glacier Deep Archive",
          "ko": "가상 테이프를 S3 Glacier Deep Archive에 보관하는 테이프 게이트웨이"
        },
        {
          "k": "C",
          "en": "AWS DataSync to Amazon EFS",
          "ko": "Amazon EFS로의 AWS DataSync"
        },
        {
          "k": "D",
          "en": "AWS Backup with EC2 snapshots",
          "ko": "EC2 스냅샷을 사용하는 AWS Backup"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Tape Gateway** presents an iSCSI virtual tape library to existing backup software; ejected tapes move to **Glacier/Deep Archive** for low-cost archiving.",
        "ko": "**테이프 게이트웨이**는 기존 백업 소프트웨어에 iSCSI 가상 테이프 라이브러리를 제공하며, 꺼낸 테이프는 저비용 보관을 위해 **Glacier/Deep Archive**로 이동합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Backup software expects a tape library.",
          "ko": "백업 소프트웨어는 테이프 라이브러리를 기대합니다."
        },
        "C": {
          "en": "Not a tape replacement and costly storage.",
          "ko": "테이프 대체가 아니며 스토리지가 비쌉니다."
        },
        "D": {
          "en": "Requires changing the backup workflow.",
          "ko": "백업 작업 흐름을 바꿔야 합니다."
        }
      }
    },
    {
      "id": "weak2-28",
      "number": 28,
      "domain": "performance",
      "tags": [
        "AWS Lambda",
        "Memory",
        "CPU",
        "Performance"
      ],
      "question": {
        "en": "A CPU-bound Lambda function that resizes images is configured with 512 MB of memory and takes 8 seconds per image. Memory usage is only 200 MB. The team wants it to run faster.\nWhat should a solutions architect do?",
        "ko": "이미지 크기를 조정하는 CPU 집약적 Lambda 함수가 512MB 메모리로 구성되어 있고 이미지당 8초가 걸립니다. 메모리 사용량은 200MB에 불과합니다. 팀은 더 빨리 실행되기를 원합니다.\n무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable provisioned concurrency.",
          "ko": "프로비저닝된 동시성을 켭니다."
        },
        {
          "k": "B",
          "en": "Increase the function timeout.",
          "ko": "함수 제한 시간을 늘립니다."
        },
        {
          "k": "C",
          "en": "Decrease the memory to 256 MB because only 200 MB is used.",
          "ko": "200MB만 쓰므로 메모리를 256MB로 줄입니다."
        },
        {
          "k": "D",
          "en": "Increase the function's memory setting, which also allocates proportionally more CPU.",
          "ko": "함수의 메모리 설정을 늘립니다. 그러면 CPU도 비례해서 더 할당됩니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Lambda allocates **CPU in proportion to memory**. A CPU-bound function runs faster with more memory even if it does not use the RAM, and often costs about the same because duration drops.",
        "ko": "Lambda는 **메모리에 비례해 CPU를 할당**합니다. CPU 집약적 함수는 메모리를 다 쓰지 않더라도 메모리를 늘리면 빨라지며, 실행 시간이 줄어 비용은 비슷한 경우가 많습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Removes cold starts, not compute time.",
          "ko": "콜드 스타트만 없애고 연산 시간은 그대로입니다."
        },
        "B": {
          "en": "Allows longer runs; does not speed them up.",
          "ko": "더 오래 실행할 수 있을 뿐 빨라지지 않습니다."
        },
        "C": {
          "en": "Reduces CPU and makes it slower.",
          "ko": "CPU가 줄어 더 느려집니다."
        }
      }
    },
    {
      "id": "weak2-29",
      "number": 29,
      "domain": "secure",
      "tags": [
        "Amazon CloudFront",
        "Signed Cookies",
        "Premium Content"
      ],
      "question": {
        "en": "A training website delivers hundreds of video segment files per course through Amazon CloudFront. Only paying subscribers may access a course, and the company does not want to change the URLs of the existing files.\nWhich solution meets these requirements?",
        "ko": "교육 웹사이트는 강좌마다 수백 개의 동영상 세그먼트 파일을 Amazon CloudFront로 제공합니다. 유료 구독자만 강좌에 접근할 수 있어야 하며, 회사는 기존 파일의 URL을 바꾸고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS WAF IP set of subscribers",
          "ko": "구독자 IP의 AWS WAF IP 세트"
        },
        {
          "k": "B",
          "en": "CloudFront signed URLs for each file",
          "ko": "파일마다 CloudFront 서명된 URL"
        },
        {
          "k": "C",
          "en": "S3 presigned URLs",
          "ko": "S3 미리 서명된 URL"
        },
        {
          "k": "D",
          "en": "CloudFront signed cookies",
          "ko": "CloudFront 서명된 쿠키"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Signed cookies** grant access to **many files** (for example, a path pattern) without changing URLs — ideal for HLS/DASH segments.",
        "ko": "**서명된 쿠키**는 URL을 바꾸지 않고 **여러 파일**(예: 경로 패턴)에 대한 접근 권한을 줍니다. HLS/DASH 세그먼트에 적합합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Subscriber IPs change and are not identity.",
          "ko": "구독자 IP는 바뀌며 신원 확인 수단이 아닙니다."
        },
        "B": {
          "en": "Changes every URL and needs one signature per file.",
          "ko": "모든 URL이 바뀌고 파일마다 서명이 필요합니다."
        },
        "C": {
          "en": "Bypasses CloudFront and also changes URLs.",
          "ko": "CloudFront를 우회하고 URL도 바뀝니다."
        }
      }
    },
    {
      "id": "weak2-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Cross-Region Read Replica",
        "Disaster Recovery",
        "RPO"
      ],
      "question": {
        "en": "A company runs Amazon RDS for MySQL in eu-west-1. For disaster recovery, it needs a copy of the database in eu-central-1 with an RPO of a few minutes and the ability to make it writable within about 30 minutes. Cost must be lower than running a second full active stack.\nWhich solution meets these requirements?",
        "ko": "회사는 eu-west-1에서 Amazon RDS for MySQL을 운영합니다. 재해 복구를 위해 RPO가 몇 분 수준인 데이터베이스 사본을 eu-central-1에 두고, 약 30분 안에 쓰기 가능하게 만들 수 있어야 합니다. 두 번째 활성 스택 전체를 운영하는 것보다 비용이 낮아야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Take daily snapshots and copy them to eu-central-1.",
          "ko": "매일 스냅샷을 만들어 eu-central-1로 복사합니다."
        },
        {
          "k": "B",
          "en": "Export the database to S3 weekly with Cross-Region Replication.",
          "ko": "교차 리전 복제와 함께 매주 데이터베이스를 S3로 내보냅니다."
        },
        {
          "k": "C",
          "en": "Create a cross-Region read replica in eu-central-1 and promote it during a disaster.",
          "ko": "eu-central-1에 교차 리전 읽기 전용 복제본을 만들고 재해 시 승격합니다."
        },
        {
          "k": "D",
          "en": "Enable Multi-AZ in eu-west-1.",
          "ko": "eu-west-1에서 다중 AZ를 켭니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **cross-Region read replica** replicates asynchronously (RPO of seconds to minutes) and can be **promoted** to a standalone writable instance in minutes.",
        "ko": "**교차 리전 읽기 전용 복제본**은 비동기 복제(RPO 수 초~수 분)이며, 몇 분 안에 독립된 쓰기 가능 인스턴스로 **승격**할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "RPO up to 24 hours.",
          "ko": "RPO가 최대 24시간입니다."
        },
        "B": {
          "en": "RPO of a week and a slow restore.",
          "ko": "RPO가 1주일이고 복원이 느립니다."
        },
        "D": {
          "en": "Same Region only; no regional DR.",
          "ko": "같은 리전 안이라 리전 DR이 아닙니다."
        }
      }
    },
    {
      "id": "weak2-31",
      "number": 31,
      "domain": "secure",
      "tags": [
        "AWS Config",
        "Auto Remediation",
        "Security Groups",
        "Compliance"
      ],
      "question": {
        "en": "A company wants any security group rule that allows SSH (port 22) from 0.0.0.0/0 to be detected and removed automatically within minutes, across all accounts.\nWhich solution meets this requirement with the LEAST custom code?",
        "ko": "회사는 모든 계정에서 0.0.0.0/0에서의 SSH(포트 22)를 허용하는 보안 그룹 규칙을 몇 분 안에 자동으로 탐지하고 제거하기를 원합니다.\n사용자 지정 코드를 가장 적게 쓰는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Write a cron script on an EC2 instance that calls DescribeSecurityGroups.",
          "ko": "DescribeSecurityGroups를 호출하는 cron 스크립트를 EC2 인스턴스에 작성합니다."
        },
        {
          "k": "B",
          "en": "Use the AWS Config managed rule restricted-ssh with an automatic remediation action using an AWS Systems Manager Automation runbook, deployed through a conformance pack.",
          "ko": "AWS Config 관리형 규칙 restricted-ssh와 AWS Systems Manager Automation 런북을 이용한 자동 수정 작업을 적합성 팩으로 배포합니다."
        },
        {
          "k": "C",
          "en": "Run Amazon Inspector network reachability scans weekly.",
          "ko": "매주 Amazon Inspector 네트워크 도달성 검사를 실행합니다."
        },
        {
          "k": "D",
          "en": "Enable VPC Flow Logs and review them daily.",
          "ko": "VPC 흐름 로그를 켜고 매일 검토합니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "The **managed Config rule restricted-ssh** detects the violation, and an **SSM Automation remediation** (e.g., AWS-DisablePublicAccessForSecurityGroup) fixes it automatically; conformance packs deploy it org-wide.",
        "ko": "**관리형 Config 규칙 restricted-ssh**가 위반을 탐지하고, **SSM Automation 자동 수정**(예: AWS-DisablePublicAccessForSecurityGroup)이 이를 바로잡습니다. 적합성 팩으로 조직 전체에 배포할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Custom code and a server to maintain.",
          "ko": "사용자 지정 코드와 관리할 서버가 필요합니다."
        },
        "C": {
          "en": "Weekly scans are not 'within minutes' and do not remediate.",
          "ko": "주간 검사는 몇 분 이내가 아니고 수정도 하지 않습니다."
        },
        "D": {
          "en": "Manual and slow; does not remove rules.",
          "ko": "수동이며 느리고 규칙을 제거하지 않습니다."
        }
      }
    },
    {
      "id": "weak2-32",
      "number": 32,
      "domain": "resilient",
      "tags": [
        "AWS Storage Gateway",
        "Volume Gateway",
        "Cached Volumes",
        "iSCSI"
      ],
      "question": {
        "en": "An on-premises server uses iSCSI block storage. The company is running out of local capacity and wants the primary copy of the data in AWS, keeping only frequently accessed data cached locally.\nWhich solution meets these requirements?",
        "ko": "온프레미스 서버가 iSCSI 블록 스토리지를 사용합니다. 회사는 로컬 용량이 부족해 데이터의 기본 사본을 AWS에 두고, 자주 접근하는 데이터만 로컬에 캐시하기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon FSx File Gateway",
          "ko": "Amazon FSx File Gateway"
        },
        {
          "k": "B",
          "en": "Tape Gateway",
          "ko": "테이프 게이트웨이"
        },
        {
          "k": "C",
          "en": "Volume Gateway in stored mode",
          "ko": "저장 모드의 볼륨 게이트웨이"
        },
        {
          "k": "D",
          "en": "Volume Gateway in cached mode",
          "ko": "캐시 모드의 볼륨 게이트웨이"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Cached volumes** keep the full dataset in AWS and cache hot data locally, solving the capacity shortage. **Stored volumes** keep the full dataset on premises.",
        "ko": "**캐시 볼륨**은 전체 데이터를 AWS에 두고 자주 쓰는 데이터만 로컬에 캐시해 용량 부족을 해결합니다. **저장 볼륨**은 전체 데이터를 온프레미스에 둡니다."
      },
      "why_wrong": {
        "A": {
          "en": "SMB file access to FSx, not iSCSI blocks.",
          "ko": "FSx에 대한 SMB 파일 접근이며 iSCSI 블록이 아닙니다."
        },
        "B": {
          "en": "Virtual tapes for backup software, not live block storage.",
          "ko": "백업 소프트웨어용 가상 테이프입니다."
        },
        "C": {
          "en": "Requires full local capacity.",
          "ko": "로컬에 전체 용량이 필요합니다."
        }
      }
    },
    {
      "id": "weak2-33",
      "number": 33,
      "domain": "performance",
      "tags": [
        "Amazon DynamoDB",
        "Global Secondary Index",
        "Query"
      ],
      "question": {
        "en": "A DynamoDB table stores orders with partition key OrderId. A new feature must list all orders for a given CustomerId sorted by OrderDate, and currently the application uses Scan, which is slow and expensive.\nWhat should a solutions architect do?",
        "ko": "DynamoDB 테이블이 파티션 키 OrderId로 주문을 저장합니다. 새 기능은 특정 CustomerId의 모든 주문을 OrderDate 순으로 나열해야 하는데, 현재 애플리케이션은 느리고 비싼 Scan을 사용합니다.\n무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Increase the table's read capacity.",
          "ko": "테이블의 읽기 용량을 늘립니다."
        },
        {
          "k": "B",
          "en": "Enable DAX.",
          "ko": "DAX를 켭니다."
        },
        {
          "k": "C",
          "en": "Create a global secondary index with partition key CustomerId and sort key OrderDate, and use Query.",
          "ko": "파티션 키 CustomerId, 정렬 키 OrderDate인 글로벌 보조 인덱스를 만들고 Query를 사용합니다."
        },
        {
          "k": "D",
          "en": "Add a local secondary index with partition key CustomerId.",
          "ko": "파티션 키 CustomerId인 로컬 보조 인덱스를 추가합니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **GSI** can use a different partition and sort key than the base table, turning the access pattern into an efficient **Query**.",
        "ko": "**GSI**는 기본 테이블과 다른 파티션 키와 정렬 키를 쓸 수 있어, 이 접근 패턴을 효율적인 **Query**로 바꿉니다."
      },
      "why_wrong": {
        "A": {
          "en": "Scan stays slow and gets more expensive.",
          "ko": "Scan은 여전히 느리고 더 비싸집니다."
        },
        "B": {
          "en": "Caching a Scan doesn't fix the access pattern.",
          "ko": "Scan을 캐시해도 접근 패턴 문제는 그대로입니다."
        },
        "D": {
          "en": "An LSI must share the table's partition key and can only be created with the table.",
          "ko": "LSI는 테이블과 같은 파티션 키를 써야 하고 테이블 생성 시에만 만들 수 있습니다."
        }
      }
    },
    {
      "id": "weak2-34",
      "number": 34,
      "domain": "cost",
      "tags": [
        "Amazon S3",
        "S3 Versioning",
        "S3 Lifecycle",
        "Cost Optimization",
        "Choose two"
      ],
      "question": {
        "en": "A versioned S3 bucket's storage cost keeps growing even though the number of current objects is stable. Investigation shows many old noncurrent versions and many incomplete multipart uploads. Noncurrent versions are needed for only 30 days.\nWhich TWO lifecycle actions reduce cost? (Choose two.)",
        "ko": "버전 관리가 켜진 S3 버킷의 현재 객체 수는 안정적인데 스토리지 비용은 계속 늘고 있습니다. 조사해 보니 오래된 이전 버전과 완료되지 않은 멀티파트 업로드가 많습니다. 이전 버전은 30일만 필요합니다.\n비용을 줄이는 수명 주기 작업 두 가지는 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Suspend versioning and delete the bucket.",
          "ko": "버전 관리를 일시 중지하고 버킷을 삭제합니다."
        },
        {
          "k": "B",
          "en": "Expire noncurrent object versions 30 days after they become noncurrent.",
          "ko": "이전 버전이 된 지 30일 후 해당 객체 버전을 만료합니다."
        },
        {
          "k": "C",
          "en": "Abort incomplete multipart uploads after 7 days.",
          "ko": "완료되지 않은 멀티파트 업로드를 7일 후 중단합니다."
        },
        {
          "k": "D",
          "en": "Enable S3 Transfer Acceleration.",
          "ko": "S3 Transfer Acceleration을 켭니다."
        },
        {
          "k": "E",
          "en": "Transition current versions to S3 Glacier Deep Archive after 1 day.",
          "ko": "현재 버전을 1일 후 S3 Glacier Deep Archive로 전환합니다."
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": {
        "en": "**NoncurrentVersionExpiration** removes old versions after the needed window, and **AbortIncompleteMultipartUpload** cleans up invisible parts that are still billed.",
        "ko": "**NoncurrentVersionExpiration**은 필요한 기간 이후 이전 버전을 삭제하고, **AbortIncompleteMultipartUpload**는 보이지 않지만 과금되는 업로드 조각을 정리합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Destroys needed data.",
          "ko": "필요한 데이터가 사라집니다."
        },
        "D": {
          "en": "Adds cost.",
          "ko": "비용이 늘어납니다."
        },
        "E": {
          "en": "Current objects are in use; retrieval delays and fees.",
          "ko": "현재 객체는 사용 중이라 조회 지연과 비용이 생깁니다."
        }
      }
    },
    {
      "id": "weak2-35",
      "number": 35,
      "domain": "secure",
      "tags": [
        "SSE-KMS",
        "S3 Bucket Keys",
        "KMS",
        "Cost Optimization"
      ],
      "question": {
        "en": "An application writes millions of small objects per hour to an S3 bucket that uses SSE-KMS with a customer managed key. The company is receiving KMS throttling errors and high KMS request charges.\nWhich solution resolves both issues while keeping the customer managed key?",
        "ko": "애플리케이션이 고객 관리형 키의 SSE-KMS를 쓰는 S3 버킷에 시간당 수백만 개의 작은 객체를 씁니다. 회사는 KMS 스로틀링 오류와 높은 KMS 요청 요금을 겪고 있습니다.\n고객 관리형 키를 유지하면서 두 문제를 모두 해결하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use client-side encryption with the AWS Encryption SDK.",
          "ko": "AWS Encryption SDK로 클라이언트 측 암호화를 사용합니다."
        },
        {
          "k": "B",
          "en": "Switch the bucket to SSE-S3.",
          "ko": "버킷을 SSE-S3로 전환합니다."
        },
        {
          "k": "C",
          "en": "Enable S3 Bucket Keys for SSE-KMS on the bucket.",
          "ko": "버킷에서 SSE-KMS용 S3 버킷 키를 활성화합니다."
        },
        {
          "k": "D",
          "en": "Create a new KMS key for each object prefix.",
          "ko": "객체 접두사마다 새 KMS 키를 만듭니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**S3 Bucket Keys** generate a short-lived bucket-level data key from KMS, reducing KMS requests by up to 99% — lowering cost and avoiding throttling.",
        "ko": "**S3 버킷 키**는 KMS에서 받은 버킷 수준 데이터 키를 잠시 재사용하여 KMS 요청을 최대 99% 줄입니다. 비용이 낮아지고 스로틀링도 피할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Requires app changes and still calls KMS per object.",
          "ko": "앱을 변경해야 하고 객체마다 여전히 KMS를 호출합니다."
        },
        "B": {
          "en": "Violates the customer managed key requirement.",
          "ko": "고객 관리형 키 요구 사항을 위반합니다."
        },
        "D": {
          "en": "More keys, same number of requests.",
          "ko": "키만 늘고 요청 수는 그대로입니다."
        }
      }
    },
    {
      "id": "weak2-36",
      "number": 36,
      "domain": "performance",
      "tags": [
        "Amazon Redshift Spectrum",
        "Data Lake",
        "Amazon S3",
        "Analytics"
      ],
      "question": {
        "en": "A company keeps the last 12 months of sales in Amazon Redshift and 10 years of historical sales as Parquet files in Amazon S3. Analysts occasionally need SQL queries that join current Redshift tables with the historical S3 data, without loading the history into Redshift.\nWhich solution meets this requirement?",
        "ko": "회사는 최근 12개월 판매 데이터를 Amazon Redshift에, 10년치 과거 판매 데이터를 Amazon S3에 Parquet 파일로 보관합니다. 분석가는 가끔 과거 데이터를 Redshift에 로드하지 않고, 현재 Redshift 테이블과 S3 과거 데이터를 조인하는 SQL 쿼리가 필요합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use S3 Select on each file.",
          "ko": "각 파일에 S3 Select를 사용합니다."
        },
        {
          "k": "B",
          "en": "Export Redshift tables to DynamoDB.",
          "ko": "Redshift 테이블을 DynamoDB로 내보냅니다."
        },
        {
          "k": "C",
          "en": "Use Amazon Redshift Spectrum with external tables in the AWS Glue Data Catalog.",
          "ko": "AWS Glue 데이터 카탈로그의 외부 테이블과 Amazon Redshift Spectrum을 사용합니다."
        },
        {
          "k": "D",
          "en": "Run COPY to load all history into Redshift.",
          "ko": "COPY로 모든 과거 데이터를 Redshift에 로드합니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Redshift Spectrum** queries data in S3 through external tables and can **join it with local Redshift tables** in a single SQL statement.",
        "ko": "**Redshift Spectrum**은 외부 테이블로 S3 데이터를 조회하며, 하나의 SQL 문에서 **로컬 Redshift 테이블과 조인**할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Filters single objects; no joins.",
          "ko": "단일 객체 필터링이며 조인이 안 됩니다."
        },
        "B": {
          "en": "Not an analytics engine.",
          "ko": "분석 엔진이 아닙니다."
        },
        "D": {
          "en": "Requires loading, which is explicitly unwanted.",
          "ko": "로드가 필요해 요구 사항에 어긋납니다."
        }
      }
    },
    {
      "id": "weak2-37",
      "number": 37,
      "domain": "resilient",
      "tags": [
        "Amazon ElastiCache for Redis",
        "Multi-AZ",
        "Automatic Failover",
        "High Availability"
      ],
      "question": {
        "en": "An application stores shopping carts in Amazon ElastiCache (Redis OSS) on a single node. When that node failed, all carts were lost and the application was down until a new node was created.\nWhich change improves resilience the MOST?",
        "ko": "애플리케이션이 단일 노드의 Amazon ElastiCache(Redis OSS)에 장바구니를 저장합니다. 그 노드가 장애를 겪었을 때 모든 장바구니가 사라졌고, 새 노드가 만들어질 때까지 애플리케이션이 중단되었습니다.\n복원력을 가장 크게 높이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Switch to ElastiCache for Memcached with more nodes.",
          "ko": "노드가 더 많은 ElastiCache for Memcached로 전환합니다."
        },
        {
          "k": "B",
          "en": "Take a manual backup every week.",
          "ko": "매주 수동 백업을 만듭니다."
        },
        {
          "k": "C",
          "en": "Use a larger node type.",
          "ko": "더 큰 노드 유형을 사용합니다."
        },
        {
          "k": "D",
          "en": "Use a replication group with replicas in other AZs and Multi-AZ automatic failover enabled.",
          "ko": "다른 AZ에 복제본을 둔 복제 그룹을 사용하고 다중 AZ 자동 장애 조치를 켭니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **Redis replication group with Multi-AZ** keeps replicas in other AZs and **promotes a replica automatically** if the primary fails, preserving data and availability.",
        "ko": "**다중 AZ 복제 그룹**은 다른 AZ에 복제본을 두고, 기본 노드가 장애 나면 **복제본을 자동 승격**하여 데이터와 가용성을 유지합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Memcached has no replication or persistence.",
          "ko": "Memcached에는 복제와 지속성이 없습니다."
        },
        "B": {
          "en": "Loses up to a week of data and recovery is manual.",
          "ko": "최대 1주일의 데이터를 잃고 복구도 수동입니다."
        },
        "C": {
          "en": "A bigger single node still fails.",
          "ko": "큰 단일 노드도 장애가 납니다."
        }
      }
    },
    {
      "id": "weak2-38",
      "number": 38,
      "domain": "resilient",
      "tags": [
        "AWS Direct Connect",
        "Site-to-Site VPN",
        "High Availability",
        "Hybrid"
      ],
      "question": {
        "en": "A company connects its data center to AWS with a single 1 Gbps AWS Direct Connect connection. It needs a backup path if Direct Connect fails, at the LOWEST cost, and can accept lower bandwidth during the outage.\nWhich solution meets these requirements?",
        "ko": "회사는 단일 1Gbps AWS Direct Connect 연결로 데이터 센터를 AWS에 연결합니다. Direct Connect가 장애 나면 쓸 백업 경로가 필요하며, 비용은 최저여야 하고 장애 중에는 낮은 대역폭도 허용됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use AWS Global Accelerator.",
          "ko": "AWS Global Accelerator를 사용합니다."
        },
        {
          "k": "B",
          "en": "Order a second Direct Connect connection at a different location.",
          "ko": "다른 위치에 두 번째 Direct Connect 연결을 주문합니다."
        },
        {
          "k": "C",
          "en": "Use VPC peering.",
          "ko": "VPC 피어링을 사용합니다."
        },
        {
          "k": "D",
          "en": "Configure an AWS Site-to-Site VPN over the internet as a backup, with BGP preferring Direct Connect.",
          "ko": "인터넷을 통한 AWS Site-to-Site VPN을 백업으로 구성하고, BGP가 Direct Connect를 우선하도록 합니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "A **Site-to-Site VPN backup** is inexpensive; BGP prefers the DX path normally and fails over to the VPN when DX goes down.",
        "ko": "**Site-to-Site VPN 백업**은 저렴합니다. 평소에는 BGP가 DX 경로를 우선하고, DX가 끊기면 VPN으로 장애 조치합니다."
      },
      "why_wrong": {
        "A": {
          "en": "For internet users to AWS endpoints, not private hybrid links.",
          "ko": "인터넷 사용자용이며 사설 하이브리드 연결이 아닙니다."
        },
        "B": {
          "en": "Most resilient but much more expensive.",
          "ko": "가장 복원력이 높지만 훨씬 비쌉니다."
        },
        "C": {
          "en": "Connects VPCs, not on-premises networks.",
          "ko": "VPC끼리 연결하며 온프레미스용이 아닙니다."
        }
      }
    },
    {
      "id": "weak2-39",
      "number": 39,
      "domain": "cost",
      "tags": [
        "AWS Compute Optimizer",
        "Rightsizing",
        "Amazon EC2",
        "Cost Optimization"
      ],
      "question": {
        "en": "A company runs 300 EC2 instances of various types. Many appear to be overprovisioned, but the team does not know which instances or what sizes to choose. It wants data-driven recommendations based on actual utilization with minimal effort.\nWhich service should be used?",
        "ko": "회사는 다양한 유형의 EC2 인스턴스 300대를 운영합니다. 많은 인스턴스가 과다 프로비저닝된 것 같지만, 어떤 인스턴스를 어떤 크기로 바꿔야 할지 모릅니다. 최소한의 노력으로 실제 사용률에 기반한 권장 사항을 원합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Compute Optimizer",
          "ko": "AWS Compute Optimizer"
        },
        {
          "k": "B",
          "en": "AWS Config",
          "ko": "AWS Config"
        },
        {
          "k": "C",
          "en": "AWS CloudTrail",
          "ko": "AWS CloudTrail"
        },
        {
          "k": "D",
          "en": "Amazon Inspector",
          "ko": "Amazon Inspector"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Compute Optimizer** analyzes CloudWatch utilization history with machine learning and recommends optimal instance types and sizes (also for EBS, Lambda, ECS on Fargate, and Auto Scaling groups).",
        "ko": "**Compute Optimizer**는 CloudWatch 사용률 기록을 머신 러닝으로 분석해 최적의 인스턴스 유형과 크기를 권장합니다(EBS, Lambda, Fargate 기반 ECS, Auto Scaling 그룹도 지원)."
      },
      "why_wrong": {
        "B": {
          "en": "Tracks configuration, not utilization-based sizing.",
          "ko": "구성 추적이며 사용률 기반 크기 권장이 아닙니다."
        },
        "C": {
          "en": "Logs API calls.",
          "ko": "API 호출 기록입니다."
        },
        "D": {
          "en": "Vulnerability scanning.",
          "ko": "취약점 스캔입니다."
        }
      }
    },
    {
      "id": "weak2-40",
      "number": 40,
      "domain": "secure",
      "tags": [
        "AWS Network Firewall",
        "Transit Gateway",
        "Egress Filtering",
        "Choose two"
      ],
      "question": {
        "en": "A company has 30 VPCs. All outbound internet traffic must be inspected centrally and allowed only to an approved list of domain names (FQDNs). The design must scale as more VPCs are added.\nWhich TWO components should be used? (Choose two.)",
        "ko": "회사는 VPC 30개를 운영합니다. 모든 아웃바운드 인터넷 트래픽은 중앙에서 검사되어야 하며, 승인된 도메인 이름(FQDN) 목록으로만 허용되어야 합니다. VPC가 더 추가되어도 확장 가능한 설계여야 합니다.\n어떤 두 구성 요소를 사용해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Transit Gateway routing all VPC egress through a central inspection/egress VPC",
          "ko": "모든 VPC 송신 트래픽을 중앙 검사/송신 VPC로 라우팅하는 AWS Transit Gateway"
        },
        {
          "k": "B",
          "en": "Network ACLs with FQDN rules",
          "ko": "FQDN 규칙을 가진 네트워크 ACL"
        },
        {
          "k": "C",
          "en": "AWS Network Firewall in the inspection VPC with stateful domain list rules",
          "ko": "검사 VPC에 상태 저장 도메인 목록 규칙을 둔 AWS Network Firewall"
        },
        {
          "k": "D",
          "en": "Security groups with domain names as destinations",
          "ko": "도메인 이름을 대상으로 지정한 보안 그룹"
        },
        {
          "k": "E",
          "en": "VPC peering between every pair of VPCs",
          "ko": "모든 VPC 쌍 사이의 VPC 피어링"
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "**Transit Gateway** centralizes routing into one egress/inspection VPC, and **Network Firewall** stateful rules can allow traffic by **domain name** (SNI/Host header).",
        "ko": "**Transit Gateway**로 라우팅을 하나의 송신/검사 VPC로 모으고, **Network Firewall**의 상태 저장 규칙으로 **도메인 이름**(SNI/Host 헤더) 기준 허용을 할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "NACLs are IP-based only.",
          "ko": "NACL은 IP 기반만 지원합니다."
        },
        "D": {
          "en": "Security groups work with IPs/prefix lists, not FQDNs.",
          "ko": "보안 그룹은 IP·접두사 목록만 지원합니다."
        },
        "E": {
          "en": "Peering is not transitive and does not scale.",
          "ko": "피어링은 전이되지 않아 확장되지 않습니다."
        }
      }
    },
    {
      "id": "weak2-41",
      "number": 41,
      "domain": "secure",
      "tags": [
        "AWS Security Hub",
        "Multi-Account",
        "AWS Organizations",
        "Choose two"
      ],
      "question": {
        "en": "A company with 60 accounts in AWS Organizations across four Regions wants one place to view and prioritize security findings from GuardDuty, Inspector, Macie, and Config.\nWhich TWO actions meet this requirement? (Choose two.)",
        "ko": "AWS Organizations에 4개 리전에 걸쳐 60개 계정을 가진 회사는 GuardDuty, Inspector, Macie, Config의 보안 결과를 한곳에서 보고 우선순위를 정하고 싶어 합니다.\n이 요구 사항을 충족하는 두 가지 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Designate a delegated administrator account for AWS Security Hub and auto-enable it for all member accounts.",
          "ko": "AWS Security Hub의 위임된 관리자 계정을 지정하고 모든 멤버 계정에 자동 활성화합니다."
        },
        {
          "k": "B",
          "en": "Enable AWS Trusted Advisor in every account.",
          "ko": "모든 계정에서 AWS Trusted Advisor를 활성화합니다."
        },
        {
          "k": "C",
          "en": "Create an IAM user in each account for the security team.",
          "ko": "각 계정에 보안팀용 IAM 사용자를 만듭니다."
        },
        {
          "k": "D",
          "en": "Configure Security Hub cross-Region aggregation to a home Region.",
          "ko": "Security Hub 리전 간 집계를 홈 리전으로 구성합니다."
        },
        {
          "k": "E",
          "en": "Export all findings to CSV every day.",
          "ko": "매일 모든 결과를 CSV로 내보냅니다."
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "**Security Hub** aggregates findings from integrated services. A **delegated administrator** covers all org accounts, and **cross-Region aggregation** brings every Region's findings into one home Region.",
        "ko": "**Security Hub**는 연동된 서비스의 결과를 모읍니다. **위임된 관리자**로 조직의 모든 계정을 아우르고, **리전 간 집계**로 모든 리전의 결과를 홈 리전 한곳에 모읍니다."
      },
      "why_wrong": {
        "B": {
          "en": "Best-practice checks, not a findings aggregator.",
          "ko": "모범 사례 점검이며 결과 집계 도구가 아닙니다."
        },
        "C": {
          "en": "Still 60 separate consoles.",
          "ko": "여전히 60개의 개별 콘솔입니다."
        },
        "E": {
          "en": "Manual and not a single pane.",
          "ko": "수동이며 단일 화면이 아닙니다."
        }
      }
    },
    {
      "id": "weak2-42",
      "number": 42,
      "domain": "cost",
      "tags": [
        "Amazon DynamoDB",
        "Standard-IA Table Class",
        "Cost Optimization"
      ],
      "question": {
        "en": "A DynamoDB table stores 40 TB of order history. Storage is now over 70% of the table's cost, and the data is rarely read. The application must keep using the same DynamoDB APIs with the same performance.\nWhich change is MOST cost-effective?",
        "ko": "DynamoDB 테이블이 주문 기록 40TB를 저장합니다. 이제 스토리지가 테이블 비용의 70% 이상을 차지하고, 데이터는 거의 읽히지 않습니다. 애플리케이션은 같은 DynamoDB API를 같은 성능으로 계속 사용해야 합니다.\n가장 비용 효율적인 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Change the table class to DynamoDB Standard-Infrequent Access.",
          "ko": "테이블 클래스를 DynamoDB Standard-Infrequent Access로 변경합니다."
        },
        {
          "k": "B",
          "en": "Switch to on-demand capacity.",
          "ko": "온디맨드 용량으로 전환합니다."
        },
        {
          "k": "C",
          "en": "Add a DAX cluster.",
          "ko": "DAX 클러스터를 추가합니다."
        },
        {
          "k": "D",
          "en": "Enable DynamoDB Streams.",
          "ko": "DynamoDB Streams를 켭니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "The **Standard-IA table class** reduces storage cost by about 60% (with somewhat higher request cost) while keeping the same APIs and performance — best when storage dominates.",
        "ko": "**Standard-IA 테이블 클래스**는 같은 API와 성능을 유지하면서 스토리지 비용을 약 60% 줄입니다(요청 비용은 다소 높음). 스토리지가 비용의 대부분일 때 최선입니다."
      },
      "why_wrong": {
        "B": {
          "en": "Affects throughput pricing, not storage.",
          "ko": "처리량 요금에만 영향을 줍니다."
        },
        "C": {
          "en": "Adds cost; storage is the issue.",
          "ko": "비용이 늘고 문제는 스토리지입니다."
        },
        "D": {
          "en": "Adds cost.",
          "ko": "비용이 늘어납니다."
        }
      }
    },
    {
      "id": "weak2-43",
      "number": 43,
      "domain": "performance",
      "tags": [
        "Cluster Placement Group",
        "Elastic Fabric Adapter",
        "HPC",
        "Low Latency",
        "Choose two"
      ],
      "question": {
        "en": "A computational fluid dynamics application runs tightly coupled MPI jobs across 64 EC2 instances. The jobs need the lowest possible inter-node latency and the highest packets-per-second performance.\nWhich TWO actions should a solutions architect take? (Choose two.)",
        "ko": "전산 유체 역학 애플리케이션이 EC2 인스턴스 64대에 걸쳐 긴밀하게 결합된 MPI 작업을 실행합니다. 작업에는 가능한 가장 낮은 노드 간 지연과 가장 높은 초당 패킷 성능이 필요합니다.\n솔루션스 아키텍트가 해야 할 두 가지 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Launch the instances in a cluster placement group in a single Availability Zone.",
          "ko": "단일 가용 영역의 클러스터 배치 그룹에서 인스턴스를 시작합니다."
        },
        {
          "k": "B",
          "en": "Use a spread placement group.",
          "ko": "분산(spread) 배치 그룹을 사용합니다."
        },
        {
          "k": "C",
          "en": "Attach an Elastic Fabric Adapter (EFA) to each instance.",
          "ko": "각 인스턴스에 Elastic Fabric Adapter(EFA)를 연결합니다."
        },
        {
          "k": "D",
          "en": "Place an ALB between the nodes.",
          "ko": "노드 사이에 ALB를 둡니다."
        },
        {
          "k": "E",
          "en": "Spread the instances across three Regions.",
          "ko": "인스턴스를 세 리전에 분산합니다."
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "A **cluster placement group** packs instances close together for low latency, and **EFA** provides OS-bypass networking for MPI with very high PPS.",
        "ko": "**클러스터 배치 그룹**은 인스턴스를 가까이 배치해 지연을 낮추고, **EFA**는 MPI용 OS 우회 네트워킹으로 매우 높은 PPS를 제공합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Places instances on distinct hardware for resilience, not low latency.",
          "ko": "복원력을 위해 서로 다른 하드웨어에 배치하며 저지연용이 아닙니다."
        },
        "D": {
          "en": "Adds a hop; MPI nodes talk directly.",
          "ko": "경로만 늘어나며 MPI 노드는 직접 통신합니다."
        },
        "E": {
          "en": "Adds huge latency.",
          "ko": "지연이 크게 늘어납니다."
        }
      }
    },
    {
      "id": "weak2-44",
      "number": 44,
      "domain": "resilient",
      "tags": [
        "Amazon Aurora",
        "Failover",
        "Promotion Tier",
        "High Availability"
      ],
      "question": {
        "en": "An Aurora PostgreSQL cluster has a writer (db.r6g.4xlarge) and two Aurora Replicas: one db.r6g.4xlarge used for reporting and one db.r6g.large. During a failover, the team wants the large reporting replica to be promoted, never the small one.\nWhat should a solutions architect configure?",
        "ko": "Aurora PostgreSQL 클러스터에 쓰기 인스턴스(db.r6g.4xlarge)와 Aurora 복제본 2개(보고용 db.r6g.4xlarge 1개, db.r6g.large 1개)가 있습니다. 장애 조치 시 팀은 작은 복제본이 아니라 큰 보고용 복제본이 승격되기를 원합니다.\n무엇을 구성해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a custom endpoint that includes only the reporting replica.",
          "ko": "보고용 복제본만 포함하는 사용자 지정 엔드포인트를 만듭니다."
        },
        {
          "k": "B",
          "en": "Set the reporting replica to promotion tier 0 and the small replica to a higher tier such as 15.",
          "ko": "보고용 복제본을 승격 계층 0으로, 작은 복제본을 15 같은 더 높은 계층으로 설정합니다."
        },
        {
          "k": "C",
          "en": "Put both replicas in the same AZ as the writer.",
          "ko": "두 복제본을 쓰기 인스턴스와 같은 AZ에 둡니다."
        },
        {
          "k": "D",
          "en": "Enable Multi-AZ on the small replica.",
          "ko": "작은 복제본에 다중 AZ를 켭니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Aurora promotes the replica with the **lowest promotion tier number** (0 is highest priority); ties go to the larger instance.",
        "ko": "Aurora는 **승격 계층 번호가 가장 낮은** 복제본(0이 최우선)을 승격합니다. 같으면 더 큰 인스턴스를 고릅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Endpoints route connections; they do not affect failover.",
          "ko": "엔드포인트는 연결 라우팅용이며 장애 조치에 영향을 주지 않습니다."
        },
        "C": {
          "en": "Reduces availability and does not control promotion.",
          "ko": "가용성이 줄고 승격 순서도 제어하지 못합니다."
        },
        "D": {
          "en": "Not an Aurora replica setting.",
          "ko": "Aurora 복제본 설정이 아닙니다."
        }
      }
    },
    {
      "id": "weak2-45",
      "number": 45,
      "domain": "secure",
      "tags": [
        "AWS Systems Manager",
        "Session Manager",
        "Bastion Host",
        "Choose two"
      ],
      "question": {
        "en": "A company wants to remove its bastion hosts and close inbound port 22 on all Linux instances in private subnets. Administrators must still get an interactive shell, and every session must be logged.\nWhich TWO actions meet these requirements? (Choose two.)",
        "ko": "회사는 배스천 호스트를 없애고 프라이빗 서브넷의 모든 Linux 인스턴스에서 인바운드 포트 22를 닫으려 합니다. 관리자는 여전히 대화형 셸을 쓸 수 있어야 하고, 모든 세션은 기록되어야 합니다.\n이 요구 사항을 충족하는 두 가지 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Share one SSH key pair among all administrators.",
          "ko": "모든 관리자가 SSH 키 페어 하나를 공유합니다."
        },
        {
          "k": "B",
          "en": "Attach an instance profile with the AmazonSSMManagedInstanceCore policy and make sure the SSM Agent can reach Systems Manager (through VPC endpoints or NAT).",
          "ko": "AmazonSSMManagedInstanceCore 정책이 있는 인스턴스 프로파일을 연결하고 SSM Agent가 Systems Manager에 도달할 수 있게 합니다(VPC 엔드포인트 또는 NAT)."
        },
        {
          "k": "C",
          "en": "Use AWS Systems Manager Session Manager with session logging to S3 or CloudWatch Logs.",
          "ko": "S3 또는 CloudWatch Logs로 세션 로깅을 설정한 AWS Systems Manager Session Manager를 사용합니다."
        },
        {
          "k": "D",
          "en": "Open port 22 to the administrators' office IP range.",
          "ko": "관리자 사무실 IP 범위에 포트 22를 엽니다."
        },
        {
          "k": "E",
          "en": "Move the instances to public subnets.",
          "ko": "인스턴스를 퍼블릭 서브넷으로 옮깁니다."
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": {
        "en": "**Session Manager** gives shell access over the SSM Agent's outbound connection — **no inbound ports or bastions** — and can log sessions. The instance needs the **SSM IAM role** and network path to SSM.",
        "ko": "**Session Manager**는 SSM Agent의 아웃바운드 연결로 셸을 제공하므로 **인바운드 포트나 배스천이 필요 없고**, 세션도 기록할 수 있습니다. 인스턴스에는 **SSM IAM 역할**과 SSM으로 가는 네트워크 경로가 필요합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Insecure and not auditable per user.",
          "ko": "안전하지 않고 사용자별 감사가 안 됩니다."
        },
        "D": {
          "en": "Keeps port 22 open.",
          "ko": "포트 22가 열린 채입니다."
        },
        "E": {
          "en": "Increases exposure.",
          "ko": "노출이 늘어납니다."
        }
      }
    },
    {
      "id": "weak2-46",
      "number": 46,
      "domain": "performance",
      "tags": [
        "Amazon OpenSearch Service",
        "Full-Text Search",
        "Search"
      ],
      "question": {
        "en": "An e-commerce site needs full-text product search with relevance ranking, fuzzy matching for typos, and faceted filters over 50 million products, with responses in milliseconds.\nWhich service is MOST appropriate?",
        "ko": "전자상거래 사이트는 5,000만 개 상품에 대해 관련성 순위, 오타를 위한 퍼지 매칭, 패싯 필터가 있는 전문(full-text) 상품 검색이 필요하며 응답은 밀리초 단위여야 합니다.\n가장 적절한 서비스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon OpenSearch Service",
          "ko": "Amazon OpenSearch Service"
        },
        {
          "k": "B",
          "en": "Amazon DynamoDB with Scan and filter expressions",
          "ko": "Scan과 필터 표현식을 쓰는 Amazon DynamoDB"
        },
        {
          "k": "C",
          "en": "Amazon Athena",
          "ko": "Amazon Athena"
        },
        {
          "k": "D",
          "en": "Amazon RDS for MySQL with LIKE queries",
          "ko": "LIKE 쿼리를 쓰는 Amazon RDS for MySQL"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**OpenSearch** is a search engine built for full-text search, relevance scoring, fuzzy queries, and aggregations (facets) at low latency.",
        "ko": "**OpenSearch**는 전문 검색, 관련성 점수, 퍼지 쿼리, 집계(패싯)를 낮은 지연으로 처리하도록 만들어진 검색 엔진입니다."
      },
      "why_wrong": {
        "B": {
          "en": "Scans are slow and there is no text relevance.",
          "ko": "Scan은 느리고 텍스트 관련성 기능이 없습니다."
        },
        "C": {
          "en": "Seconds-level ad hoc analytics, not interactive search.",
          "ko": "초 단위 임시 분석이며 대화형 검색이 아닙니다."
        },
        "D": {
          "en": "LIKE '%term%' cannot use indexes and has no relevance ranking.",
          "ko": "LIKE '%term%'는 인덱스를 못 쓰고 관련성 순위도 없습니다."
        }
      }
    },
    {
      "id": "weak2-47",
      "number": 47,
      "domain": "resilient",
      "tags": [
        "Amazon Route 53",
        "Latency Routing",
        "Health Check",
        "Multi-Region",
        "Choose two"
      ],
      "question": {
        "en": "A company runs identical stacks behind ALBs in us-east-1 and ap-northeast-2. Users must be routed to the Region that gives them the lowest latency, and traffic must automatically shift away from a Region whose ALB is unhealthy.\nWhich TWO Route 53 configurations meet these requirements? (Choose two.)",
        "ko": "회사는 us-east-1과 ap-northeast-2의 ALB 뒤에 동일한 스택을 운영합니다. 사용자는 지연 시간이 가장 짧은 리전으로 라우팅되어야 하고, ALB가 비정상인 리전에서는 트래픽이 자동으로 빠져야 합니다.\n이 요구 사항을 충족하는 Route 53 구성 두 가지는 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Create a simple routing record with both ALB DNS names.",
          "ko": "두 ALB DNS 이름을 가진 단순 라우팅 레코드를 만듭니다."
        },
        {
          "k": "B",
          "en": "Create latency-based alias records for each Region's ALB.",
          "ko": "각 리전 ALB에 대해 지연 시간 기반 별칭 레코드를 만듭니다."
        },
        {
          "k": "C",
          "en": "Use geolocation routing with a default record.",
          "ko": "기본 레코드가 있는 지리적 위치 라우팅을 사용합니다."
        },
        {
          "k": "D",
          "en": "Set a TTL of 7 days on the records.",
          "ko": "레코드 TTL을 7일로 설정합니다."
        },
        {
          "k": "E",
          "en": "Set Evaluate Target Health to Yes on the alias records.",
          "ko": "별칭 레코드에서 대상 상태 평가(Evaluate Target Health)를 Yes로 설정합니다."
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "**Latency-based routing** picks the lowest-latency Region; **Evaluate Target Health** removes a Region from answers when its ALB is unhealthy.",
        "ko": "**지연 시간 기반 라우팅**은 지연이 가장 낮은 리전을 고르고, **대상 상태 평가**는 ALB가 비정상인 리전을 응답에서 뺍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Simple routing cannot health-check and returns both values randomly.",
          "ko": "단순 라우팅은 상태 확인을 못 하고 두 값을 무작위로 반환합니다."
        },
        "C": {
          "en": "Routes by location, not measured latency.",
          "ko": "측정된 지연이 아니라 위치 기준입니다."
        },
        "D": {
          "en": "A long TTL delays failover.",
          "ko": "긴 TTL은 장애 조치를 늦춥니다."
        }
      }
    },
    {
      "id": "weak2-48",
      "number": 48,
      "domain": "cost",
      "tags": [
        "AWS Instance Scheduler",
        "Development Environment",
        "Cost Optimization"
      ],
      "question": {
        "en": "A company has 200 EC2 instances and 20 RDS DB instances in development accounts that are used only from 9 AM to 7 PM on weekdays. It wants to stop them automatically outside these hours across accounts, based on tags.\nWhich solution meets this requirement with the LEAST effort?",
        "ko": "회사는 개발 계정에 평일 오전 9시~오후 7시에만 사용하는 EC2 인스턴스 200대와 RDS DB 인스턴스 20개가 있습니다. 태그를 기준으로 여러 계정에서 업무 시간 외에는 자동으로 중지하고 싶어 합니다.\n최소한의 노력으로 이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Ask developers to stop instances manually.",
          "ko": "개발자에게 인스턴스를 수동으로 중지하도록 요청합니다."
        },
        {
          "k": "B",
          "en": "Use larger instances so fewer are needed.",
          "ko": "더 큰 인스턴스를 써서 수를 줄입니다."
        },
        {
          "k": "C",
          "en": "Deploy the Instance Scheduler on AWS solution and tag the resources with a schedule.",
          "ko": "Instance Scheduler on AWS 솔루션을 배포하고 리소스에 일정 태그를 붙입니다."
        },
        {
          "k": "D",
          "en": "Buy Reserved Instances for all development resources.",
          "ko": "모든 개발 리소스용 예약 인스턴스를 구매합니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Instance Scheduler on AWS** starts and stops tagged EC2 and RDS instances on defined schedules across accounts and Regions, cutting about 70% of runtime here.",
        "ko": "**Instance Scheduler on AWS**는 태그가 붙은 EC2와 RDS 인스턴스를 여러 계정과 리전에서 정해진 일정에 따라 시작·중지하며, 이 경우 실행 시간을 약 70% 줄입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Unreliable.",
          "ko": "신뢰할 수 없습니다."
        },
        "B": {
          "en": "Still runs 24/7.",
          "ko": "여전히 24시간 실행됩니다."
        },
        "D": {
          "en": "Pays for idle hours.",
          "ko": "유휴 시간에도 비용을 냅니다."
        }
      }
    },
    {
      "id": "weak2-49",
      "number": 49,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "VPC Endpoint",
        "Bucket Policy",
        "aws:SourceVpce"
      ],
      "question": {
        "en": "A company accesses a confidential S3 bucket from EC2 instances through an S3 gateway endpoint. Security requires that the bucket reject any request that does not come through that specific endpoint, even with valid credentials.\nWhich solution meets this requirement?",
        "ko": "회사는 S3 게이트웨이 엔드포인트를 통해 EC2 인스턴스에서 기밀 S3 버킷에 접근합니다. 보안 요구 사항상 자격 증명이 유효하더라도 해당 엔드포인트를 거치지 않은 요청은 버킷이 거부해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add an IP-based condition with the instances' private IP addresses.",
          "ko": "인스턴스 프라이빗 IP 주소로 IP 조건을 추가합니다."
        },
        {
          "k": "B",
          "en": "Add a bucket policy that denies all access unless aws:SourceVpce equals the endpoint ID.",
          "ko": "aws:SourceVpce가 엔드포인트 ID와 같지 않으면 모든 접근을 거부하는 버킷 정책을 추가합니다."
        },
        {
          "k": "C",
          "en": "Attach a security group to the bucket.",
          "ko": "버킷에 보안 그룹을 연결합니다."
        },
        {
          "k": "D",
          "en": "Enable S3 Block Public Access only.",
          "ko": "S3 퍼블릭 액세스 차단만 켭니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A bucket policy **Deny with aws:SourceVpce** restricts access to requests arriving through that VPC endpoint. (aws:SourceIp does not apply to private IPs through endpoints.)",
        "ko": "버킷 정책에서 **aws:SourceVpce 조건으로 거부**하면 해당 VPC 엔드포인트를 거친 요청만 허용됩니다. aws:SourceIp는 엔드포인트를 통한 프라이빗 IP에 적용되지 않습니다."
      },
      "why_wrong": {
        "A": {
          "en": "aws:SourceIp does not match private IPs via endpoints.",
          "ko": "엔드포인트를 통한 프라이빗 IP에는 aws:SourceIp가 일치하지 않습니다."
        },
        "C": {
          "en": "Buckets have no security groups.",
          "ko": "버킷에는 보안 그룹이 없습니다."
        },
        "D": {
          "en": "Blocks public access but still allows any authenticated principal from anywhere.",
          "ko": "공개만 막을 뿐 어디서든 인증된 주체는 허용됩니다."
        }
      }
    },
    {
      "id": "weak2-50",
      "number": 50,
      "domain": "secure",
      "tags": [
        "S3 Object Lock",
        "Compliance",
        "WORM",
        "Retention"
      ],
      "question": {
        "en": "A brokerage must store trade records in Amazon S3 in WORM format for 7 years to meet SEC Rule 17a-4. No user, including the root user, may delete or overwrite a record or shorten its retention during that period.\nWhich configuration meets this requirement?",
        "ko": "증권사는 SEC 규칙 17a-4를 충족하기 위해 거래 기록을 Amazon S3에 WORM 형식으로 7년간 보관해야 합니다. 그 기간 동안 루트 사용자를 포함해 누구도 기록을 삭제·덮어쓰거나 보존 기간을 줄일 수 없어야 합니다.\n어떤 구성이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "S3 Versioning with MFA Delete",
          "ko": "MFA Delete를 사용하는 S3 버전 관리"
        },
        {
          "k": "B",
          "en": "S3 Object Lock in compliance mode with a 7-year retention period",
          "ko": "7년 보존 기간의 규정 준수 모드 S3 Object Lock"
        },
        {
          "k": "C",
          "en": "S3 Object Lock in governance mode with a 7-year retention period",
          "ko": "7년 보존 기간의 거버넌스 모드 S3 Object Lock"
        },
        {
          "k": "D",
          "en": "An S3 Lifecycle rule that expires objects after 7 years",
          "ko": "7년 후 객체를 만료하는 S3 수명 주기 규칙"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Compliance mode** cannot be bypassed or shortened by anyone, including root, until retention expires. **Governance mode** can be bypassed by users with s3:BypassGovernanceRetention.",
        "ko": "**규정 준수 모드**는 보존 기간이 끝날 때까지 루트를 포함한 누구도 우회하거나 단축할 수 없습니다. **거버넌스 모드**는 s3:BypassGovernanceRetention 권한이 있으면 우회할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "The root user with MFA can still delete versions.",
          "ko": "MFA가 있는 루트 사용자는 여전히 버전을 삭제할 수 있습니다."
        },
        "C": {
          "en": "Privileged users can bypass governance mode.",
          "ko": "권한 있는 사용자가 거버넌스 모드를 우회할 수 있습니다."
        },
        "D": {
          "en": "Controls deletion timing but does not prevent early deletion.",
          "ko": "삭제 시점만 정할 뿐 조기 삭제를 막지 않습니다."
        }
      }
    },
    {
      "id": "weak2-51",
      "number": 51,
      "domain": "cost",
      "tags": [
        "Amazon API Gateway",
        "HTTP API",
        "Cost Optimization",
        "Serverless"
      ],
      "question": {
        "en": "A company exposes simple Lambda-backed endpoints through an API Gateway REST API. It uses only JWT authorization from its OIDC provider and does not need API keys, usage plans, request validation, or caching. API Gateway is a large part of the bill.\nWhich change reduces cost the MOST?",
        "ko": "회사는 API Gateway REST API를 통해 Lambda 기반의 단순한 엔드포인트를 공개합니다. OIDC 공급자의 JWT 인증만 쓰고, API 키·사용량 계획·요청 검증·캐싱은 필요 없습니다. API Gateway 비용이 청구서의 큰 부분을 차지합니다.\n비용을 가장 크게 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Migrate to an API Gateway HTTP API with a JWT authorizer.",
          "ko": "JWT 권한 부여자를 사용하는 API Gateway HTTP API로 마이그레이션합니다."
        },
        {
          "k": "B",
          "en": "Enable API caching.",
          "ko": "API 캐싱을 켭니다."
        },
        {
          "k": "C",
          "en": "Put CloudFront in front of the REST API.",
          "ko": "REST API 앞에 CloudFront를 둡니다."
        },
        {
          "k": "D",
          "en": "Use an edge-optimized endpoint.",
          "ko": "엣지 최적화 엔드포인트를 사용합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**HTTP APIs** cost up to about 70% less than REST APIs, have lower latency, and natively support **JWT authorizers** — enough when advanced REST features are not needed.",
        "ko": "**HTTP API**는 REST API보다 최대 약 70% 저렴하고 지연도 낮으며, **JWT 권한 부여자**를 기본 지원합니다. REST 고급 기능이 필요 없다면 충분합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Caching adds an hourly charge.",
          "ko": "캐싱은 시간당 요금이 추가됩니다."
        },
        "C": {
          "en": "Adds another service's cost.",
          "ko": "다른 서비스 비용이 추가됩니다."
        },
        "D": {
          "en": "Same REST pricing.",
          "ko": "REST 요금은 같습니다."
        }
      }
    },
    {
      "id": "weak2-52",
      "number": 52,
      "domain": "performance",
      "tags": [
        "Amazon S3",
        "Request Rate",
        "Prefix",
        "Performance"
      ],
      "question": {
        "en": "An application writes about 20,000 objects per second to an S3 bucket, all under the same prefix (logs/). It receives HTTP 503 Slow Down errors.\nWhich change improves throughput?",
        "ko": "애플리케이션이 같은 접두사(logs/) 아래에 초당 약 20,000개의 객체를 S3 버킷에 씁니다. HTTP 503 Slow Down 오류가 발생합니다.\n처리량을 높이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Distribute objects across multiple prefixes (for example, logs/shard-00/ … logs/shard-09/).",
          "ko": "객체를 여러 접두사(예: logs/shard-00/ … logs/shard-09/)로 분산합니다."
        },
        {
          "k": "B",
          "en": "Enable S3 Transfer Acceleration.",
          "ko": "S3 Transfer Acceleration을 켭니다."
        },
        {
          "k": "C",
          "en": "Enable versioning.",
          "ko": "버전 관리를 켭니다."
        },
        {
          "k": "D",
          "en": "Switch to S3 One Zone-IA.",
          "ko": "S3 One Zone-IA로 전환합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "S3 supports at least **3,500 PUT/s and 5,500 GET/s per prefix**. Spreading writes across more prefixes multiplies the available request rate.",
        "ko": "S3는 **접두사당 초당 최소 3,500 PUT, 5,500 GET**을 지원합니다. 쓰기를 여러 접두사로 분산하면 사용 가능한 요청 속도가 배로 늘어납니다."
      },
      "why_wrong": {
        "B": {
          "en": "Helps long-distance transfers, not request-rate limits.",
          "ko": "원거리 전송용이며 요청 속도 한도와 무관합니다."
        },
        "C": {
          "en": "Adds work; does not raise limits.",
          "ko": "작업만 늘고 한도는 그대로입니다."
        },
        "D": {
          "en": "Storage class does not change request limits.",
          "ko": "스토리지 클래스는 요청 한도를 바꾸지 않습니다."
        }
      }
    },
    {
      "id": "weak2-53",
      "number": 53,
      "domain": "resilient",
      "tags": [
        "Amazon EventBridge",
        "Archive and Replay",
        "Event-Driven"
      ],
      "question": {
        "en": "An event-driven system uses a custom Amazon EventBridge event bus. After a bug in a consumer was fixed, the team must reprocess all events from the past 3 days.\nWhich feature allows this with the LEAST effort?",
        "ko": "이벤트 기반 시스템이 사용자 지정 Amazon EventBridge 이벤트 버스를 사용합니다. 소비자의 버그를 고친 뒤 팀은 지난 3일간의 모든 이벤트를 다시 처리해야 합니다.\n최소한의 노력으로 이를 가능하게 하는 기능은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "EventBridge archive and replay",
          "ko": "EventBridge 아카이브 및 재생(archive and replay)"
        },
        {
          "k": "B",
          "en": "EventBridge Scheduler",
          "ko": "EventBridge Scheduler"
        },
        {
          "k": "C",
          "en": "CloudTrail Lake queries",
          "ko": "CloudTrail Lake 쿼리"
        },
        {
          "k": "D",
          "en": "Amazon SNS message filtering",
          "ko": "Amazon SNS 메시지 필터링"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "An **EventBridge archive** stores events from a bus (optionally filtered), and **replay** re-sends them for a chosen time window to the bus's rules.",
        "ko": "**EventBridge 아카이브**는 버스의 이벤트를 저장하고(필터 가능), **재생**은 선택한 시간 범위의 이벤트를 버스 규칙으로 다시 보냅니다."
      },
      "why_wrong": {
        "B": {
          "en": "Schedules invocations; does not replay past events.",
          "ko": "일정 호출 기능이며 과거 이벤트를 재생하지 않습니다."
        },
        "C": {
          "en": "Queries API activity, not application events.",
          "ko": "API 활동 조회이며 애플리케이션 이벤트가 아닙니다."
        },
        "D": {
          "en": "Filters SNS deliveries; no replay.",
          "ko": "SNS 전달 필터이며 재생 기능이 없습니다."
        }
      }
    },
    {
      "id": "weak2-54",
      "number": 54,
      "domain": "performance",
      "tags": [
        "AWS Step Functions",
        "Express Workflows",
        "High Volume",
        "Serverless"
      ],
      "question": {
        "en": "An IoT ingestion pipeline needs to orchestrate three Lambda steps for each of 100,000 events per second. Each execution finishes in under 2 seconds, and at-least-once execution is acceptable.\nWhich Step Functions workflow type is MOST suitable?",
        "ko": "IoT 수집 파이프라인이 초당 100,000개 이벤트 각각에 대해 Lambda 단계 3개를 오케스트레이션해야 합니다. 각 실행은 2초 안에 끝나며 최소 1회 실행이면 충분합니다.\n가장 적합한 Step Functions 워크플로 유형은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Activity tasks with EC2 workers",
          "ko": "EC2 작업자를 쓰는 활동(Activity) 작업"
        },
        {
          "k": "B",
          "en": "Standard workflows",
          "ko": "Standard 워크플로"
        },
        {
          "k": "C",
          "en": "Express workflows",
          "ko": "Express 워크플로"
        },
        {
          "k": "D",
          "en": "A single Lambda function that calls the others synchronously",
          "ko": "다른 함수를 동기식으로 호출하는 단일 Lambda 함수"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Express workflows** support very high event rates for short (up to 5 minutes) executions with at-least-once semantics, at a much lower cost per execution than Standard workflows.",
        "ko": "**Express 워크플로**는 최소 1회 실행 방식으로 짧은(최대 5분) 실행을 매우 높은 이벤트 속도로 처리하며, Standard 워크플로보다 실행당 비용이 훨씬 낮습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Adds servers to manage.",
          "ko": "관리할 서버가 생깁니다."
        },
        "B": {
          "en": "Built for long-running, exactly-once workflows; lower start rate and higher cost per state transition.",
          "ko": "장기 실행·정확히 1회용이라 시작 속도가 낮고 상태 전환 비용이 큽니다."
        },
        "D": {
          "en": "Pays for idle waiting and loses orchestration features.",
          "ko": "대기 시간도 비용이 들고 오케스트레이션 기능을 잃습니다."
        }
      }
    },
    {
      "id": "weak2-55",
      "number": 55,
      "domain": "resilient",
      "tags": [
        "Amazon EFS",
        "EFS Replication",
        "Disaster Recovery",
        "Multi-Region"
      ],
      "question": {
        "en": "A content management system stores files on Amazon EFS in us-east-1. The company needs a DR copy in us-west-2 with an RPO of minutes and the ability to fail over by mounting the replica, with the LEAST operational effort.\nWhich solution meets these requirements?",
        "ko": "콘텐츠 관리 시스템이 us-east-1의 Amazon EFS에 파일을 저장합니다. 회사는 RPO 몇 분 수준의 DR 사본을 us-west-2에 두고, 복제본을 탑재하여 장애 조치할 수 있기를 원하며 운영 노력은 최소화해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Amazon EFS replication to a file system in us-west-2.",
          "ko": "us-west-2의 파일 시스템으로 Amazon EFS 복제를 켭니다."
        },
        {
          "k": "B",
          "en": "Use S3 Cross-Region Replication.",
          "ko": "S3 교차 리전 복제를 사용합니다."
        },
        {
          "k": "C",
          "en": "Back up EFS daily with AWS Backup and copy to us-west-2.",
          "ko": "AWS Backup으로 매일 EFS를 백업하고 us-west-2로 복사합니다."
        },
        {
          "k": "D",
          "en": "Run rsync from an EC2 instance every hour.",
          "ko": "EC2 인스턴스에서 매시간 rsync를 실행합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**EFS replication** continuously replicates to another Region with an RPO typically **within 15 minutes**; during a disaster you fail over to the read-only replica by making it writable.",
        "ko": "**EFS 복제**는 다른 리전으로 지속 복제하며 RPO가 보통 **15분 이내**입니다. 재해 시 읽기 전용 복제본을 쓰기 가능으로 전환해 장애 조치합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Not applicable to EFS.",
          "ko": "EFS에 적용되지 않습니다."
        },
        "C": {
          "en": "RPO up to 24 hours and a slow restore.",
          "ko": "RPO가 최대 24시간이고 복원이 느립니다."
        },
        "D": {
          "en": "Custom, hourly, and error-prone.",
          "ko": "사용자 지정 작업이고 1시간 주기이며 오류가 나기 쉽습니다."
        }
      }
    },
    {
      "id": "weak2-56",
      "number": 56,
      "domain": "secure",
      "tags": [
        "IAM",
        "Permissions Boundary",
        "Delegation",
        "Least Privilege"
      ],
      "question": {
        "en": "A platform team wants to let application developers create their own IAM roles for Lambda functions. Developers must not be able to create a role with more permissions than a predefined set, which prevents privilege escalation.\nWhich solution meets this requirement?",
        "ko": "플랫폼팀은 애플리케이션 개발자가 Lambda 함수용 IAM 역할을 직접 만들 수 있게 하려 합니다. 개발자가 미리 정한 권한 집합보다 더 많은 권한을 가진 역할을 만들 수 없어야 하며, 이를 통해 권한 상승을 막아야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Allow iam:CreateRole only when the iam:PermissionsBoundary condition requires a specific boundary policy on every role created.",
          "ko": "생성되는 모든 역할에 특정 경계 정책이 붙도록 iam:PermissionsBoundary 조건을 걸어 iam:CreateRole을 허용합니다."
        },
        {
          "k": "B",
          "en": "Give developers AdministratorAccess and review CloudTrail weekly.",
          "ko": "개발자에게 AdministratorAccess를 주고 매주 CloudTrail을 검토합니다."
        },
        {
          "k": "C",
          "en": "Create one shared role for all Lambda functions.",
          "ko": "모든 Lambda 함수가 공유하는 역할 하나를 만듭니다."
        },
        {
          "k": "D",
          "en": "Use an SCP to deny iam:CreateRole for everyone.",
          "ko": "SCP로 모든 사람의 iam:CreateRole을 거부합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Permissions boundaries** cap the maximum permissions of a role. Requiring the boundary via the **iam:PermissionsBoundary condition** lets developers self-serve without escalating privileges.",
        "ko": "**권한 경계**는 역할이 가질 수 있는 최대 권한을 제한합니다. **iam:PermissionsBoundary 조건**으로 경계를 필수로 하면 개발자가 직접 역할을 만들어도 권한 상승이 불가능합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Detective and grossly over-privileged.",
          "ko": "사후 검토일 뿐이며 과도한 권한입니다."
        },
        "C": {
          "en": "Violates least privilege across functions.",
          "ko": "함수 간 최소 권한을 위반합니다."
        },
        "D": {
          "en": "Prevents developers from creating roles at all.",
          "ko": "역할 생성 자체를 막아 요구 사항과 다릅니다."
        }
      }
    },
    {
      "id": "weak2-57",
      "number": 57,
      "domain": "secure",
      "tags": [
        "IAM",
        "SCP",
        "Policy Evaluation",
        "AWS Organizations"
      ],
      "question": {
        "en": "A developer in a member account has an IAM policy that allows ec2:* on all resources. The account's OU has an SCP that allows only ec2:Describe* and s3:*. The developer tries to launch an EC2 instance.\nWhat happens?",
        "ko": "멤버 계정의 개발자에게 모든 리소스에 ec2:*를 허용하는 IAM 정책이 있습니다. 해당 계정의 OU에는 ec2:Describe*와 s3:*만 허용하는 SCP가 연결되어 있습니다. 개발자가 EC2 인스턴스를 시작하려고 합니다.\n어떻게 됩니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "The launch succeeds only if the developer uses the root user.",
          "ko": "개발자가 루트 사용자를 사용할 때만 성공합니다."
        },
        {
          "k": "B",
          "en": "The launch is denied because the SCP does not allow ec2:RunInstances.",
          "ko": "SCP가 ec2:RunInstances를 허용하지 않으므로 거부됩니다."
        },
        {
          "k": "C",
          "en": "The launch succeeds but the instance is stopped automatically.",
          "ko": "시작은 되지만 인스턴스가 자동으로 중지됩니다."
        },
        {
          "k": "D",
          "en": "The launch succeeds because the IAM policy explicitly allows ec2:*.",
          "ko": "IAM 정책이 ec2:*를 명시적으로 허용하므로 시작에 성공합니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "Effective permissions are the **intersection** of the SCP and IAM policies. An action not allowed by the SCP is implicitly denied, regardless of IAM allows — even for the member account root user.",
        "ko": "유효 권한은 SCP와 IAM 정책의 **교집합**입니다. SCP가 허용하지 않은 작업은 IAM이 허용해도 암시적으로 거부되며, 멤버 계정 루트 사용자도 마찬가지입니다."
      },
      "why_wrong": {
        "A": {
          "en": "SCPs also restrict the member account root user.",
          "ko": "SCP는 멤버 계정 루트 사용자도 제한합니다."
        },
        "C": {
          "en": "The API call itself is denied.",
          "ko": "API 호출 자체가 거부됩니다."
        },
        "D": {
          "en": "IAM allow cannot exceed the SCP boundary.",
          "ko": "IAM 허용은 SCP 경계를 넘을 수 없습니다."
        }
      }
    },
    {
      "id": "weak2-58",
      "number": 58,
      "domain": "performance",
      "tags": [
        "Amazon ElastiCache for Redis",
        "Caching Strategy",
        "Write-Through",
        "Lazy Loading"
      ],
      "question": {
        "en": "An application caches database query results in Amazon ElastiCache using lazy loading. Users complain that after an update, they sometimes see stale data for several minutes. The application must always read fresh data after a write, and the team accepts extra write latency.\nWhich caching strategy should be used?",
        "ko": "애플리케이션이 지연 로딩(lazy loading) 방식으로 데이터베이스 쿼리 결과를 Amazon ElastiCache에 캐시합니다. 사용자는 업데이트 후 몇 분 동안 오래된 데이터를 보는 경우가 있다고 불평합니다. 애플리케이션은 쓰기 후 항상 최신 데이터를 읽어야 하며, 팀은 추가 쓰기 지연을 감수할 수 있습니다.\n어떤 캐싱 전략을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Write-through: update the cache whenever the database is written",
          "ko": "Write-through: 데이터베이스에 쓸 때마다 캐시도 갱신"
        },
        {
          "k": "B",
          "en": "Lazy loading with no TTL",
          "ko": "TTL 없는 지연 로딩"
        },
        {
          "k": "C",
          "en": "Increase the TTL to 24 hours",
          "ko": "TTL을 24시간으로 늘림"
        },
        {
          "k": "D",
          "en": "Remove the cache entirely",
          "ko": "캐시를 완전히 제거"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Write-through** updates the cache on every write, so reads never return stale data (at the cost of extra write work). Lazy loading only refreshes on a cache miss or TTL expiry.",
        "ko": "**Write-through**는 쓰기마다 캐시를 갱신하므로 읽을 때 오래된 데이터가 나오지 않습니다(쓰기 작업이 늘어나는 대가). 지연 로딩은 캐시 미스나 TTL 만료 시에만 갱신합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Data could stay stale forever.",
          "ko": "데이터가 계속 오래된 채로 남을 수 있습니다."
        },
        "C": {
          "en": "Makes staleness worse.",
          "ko": "오래된 데이터 문제가 더 심해집니다."
        },
        "D": {
          "en": "Hurts performance.",
          "ko": "성능이 나빠집니다."
        }
      }
    },
    {
      "id": "weak2-59",
      "number": 59,
      "domain": "cost",
      "tags": [
        "Amazon EC2 Auto Scaling",
        "Mixed Instances Policy",
        "EC2 Spot",
        "Cost Optimization"
      ],
      "question": {
        "en": "A stateless web tier in an Auto Scaling group needs at least 4 instances at all times and scales up to 40 during peaks. The application tolerates the loss of individual instances. The company wants to minimize cost without risking the baseline capacity.\nWhich configuration is MOST cost-effective?",
        "ko": "Auto Scaling 그룹의 상태 비저장 웹 계층은 항상 최소 4대가 필요하고 피크에는 40대까지 확장됩니다. 애플리케이션은 개별 인스턴스 손실을 견딥니다. 회사는 기준 용량을 위험에 빠뜨리지 않으면서 비용을 최소화하고 싶어 합니다.\n가장 비용 효율적인 구성은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Dedicated Instances",
          "ko": "전용 인스턴스"
        },
        {
          "k": "B",
          "en": "A mixed instances policy with an On-Demand base capacity of 4 and Spot Instances for capacity above the base, across multiple instance types",
          "ko": "온디맨드 기본 용량 4대와 그 이상은 여러 인스턴스 유형의 스팟 인스턴스로 채우는 혼합 인스턴스 정책"
        },
        {
          "k": "C",
          "en": "All On-Demand Instances",
          "ko": "모두 온디맨드 인스턴스"
        },
        {
          "k": "D",
          "en": "All Spot Instances of a single instance type",
          "ko": "단일 인스턴스 유형의 스팟 인스턴스만 사용"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **mixed instances policy** keeps an **On-Demand base** (which can be covered by Savings Plans) for guaranteed capacity and uses diversified **Spot** for the burst.",
        "ko": "**혼합 인스턴스 정책**은 보장된 용량을 위한 **온디맨드 기본 용량**(Savings Plans 적용 가능)을 유지하고, 급증분은 다양화된 **스팟**으로 처리합니다."
      },
      "why_wrong": {
        "A": {
          "en": "More expensive.",
          "ko": "더 비쌉니다."
        },
        "C": {
          "en": "Pays full price for the burst.",
          "ko": "급증분까지 정가를 냅니다."
        },
        "D": {
          "en": "A single Spot pool risks losing the baseline.",
          "ko": "단일 스팟 풀은 기준 용량을 잃을 위험이 있습니다."
        }
      }
    },
    {
      "id": "weak2-60",
      "number": 60,
      "domain": "secure",
      "tags": [
        "Amazon API Gateway",
        "Private API",
        "Interface Endpoint",
        "Resource Policy"
      ],
      "question": {
        "en": "An internal REST API must be reachable only from applications inside the company's VPCs and never from the internet.\nWhich solution meets this requirement?",
        "ko": "내부 REST API는 회사 VPC 안의 애플리케이션에서만 접근 가능해야 하며 인터넷에서는 절대 접근되면 안 됩니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Create an edge-optimized API behind CloudFront with geo restriction.",
          "ko": "지역 제한이 있는 CloudFront 뒤에 엣지 최적화 API를 만듭니다."
        },
        {
          "k": "B",
          "en": "Put the API in a private subnet.",
          "ko": "API를 프라이빗 서브넷에 둡니다."
        },
        {
          "k": "C",
          "en": "Create a private API Gateway endpoint, access it through an execute-api interface VPC endpoint, and use a resource policy that allows only that VPC endpoint.",
          "ko": "프라이빗 API Gateway 엔드포인트를 만들고 execute-api 인터페이스 VPC 엔드포인트로 접근하며, 해당 VPC 엔드포인트만 허용하는 리소스 정책을 사용합니다."
        },
        {
          "k": "D",
          "en": "Create a Regional API with an API key.",
          "ko": "API 키를 사용하는 Regional API를 만듭니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Private APIs** are reachable only through an **interface VPC endpoint (execute-api)**, and a **resource policy** restricts which endpoints/VPCs may invoke them.",
        "ko": "**프라이빗 API**는 **인터페이스 VPC 엔드포인트(execute-api)**로만 접근할 수 있고, **리소스 정책**으로 호출 가능한 엔드포인트/VPC를 제한합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Still internet-facing.",
          "ko": "여전히 인터넷에 노출됩니다."
        },
        "B": {
          "en": "API Gateway endpoints are not placed in subnets.",
          "ko": "API Gateway 엔드포인트는 서브넷에 배치되지 않습니다."
        },
        "D": {
          "en": "Still publicly reachable; API keys are not security.",
          "ko": "여전히 공개 접근이 가능하며 API 키는 보안 수단이 아닙니다."
        }
      }
    },
    {
      "id": "weak2-61",
      "number": 61,
      "domain": "resilient",
      "tags": [
        "AWS Lambda",
        "Asynchronous Invocation",
        "Destinations",
        "Error Handling"
      ],
      "question": {
        "en": "An S3 event invokes a Lambda function asynchronously. When processing fails after all retries, the team wants the failed event and error details sent automatically to an SQS queue, and successful results sent to an EventBridge bus, without code changes.\nWhich feature should be used?",
        "ko": "S3 이벤트가 Lambda 함수를 비동기로 호출합니다. 모든 재시도 후에도 처리에 실패하면 실패한 이벤트와 오류 정보가 SQS 대기열로, 성공 결과는 EventBridge 버스로 자동 전송되기를 원하며, 코드 변경은 없어야 합니다.\n어떤 기능을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Lambda reserved concurrency",
          "ko": "Lambda 예약된 동시성"
        },
        {
          "k": "B",
          "en": "Lambda layers",
          "ko": "Lambda 계층"
        },
        {
          "k": "C",
          "en": "Lambda destinations for on-failure and on-success",
          "ko": "실패 시·성공 시 Lambda 대상(destinations)"
        },
        {
          "k": "D",
          "en": "Lambda provisioned concurrency",
          "ko": "Lambda 프로비저닝된 동시성"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Lambda destinations** route asynchronous invocation records — including the error and request payload — to SQS, SNS, Lambda, EventBridge, or S3 on failure or success.",
        "ko": "**Lambda 대상**은 비동기 호출 기록(오류와 요청 페이로드 포함)을 실패 또는 성공 시 SQS, SNS, Lambda, EventBridge, S3로 보냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Limits concurrency only.",
          "ko": "동시성만 제한합니다."
        },
        "B": {
          "en": "Shares code/dependencies.",
          "ko": "코드와 종속성을 공유하는 기능입니다."
        },
        "D": {
          "en": "Reduces cold starts.",
          "ko": "콜드 스타트를 줄이는 기능입니다."
        }
      }
    },
    {
      "id": "weak2-62",
      "number": 62,
      "domain": "performance",
      "tags": [
        "Amazon Data Firehose",
        "Near Real-Time",
        "Amazon S3",
        "Data Transformation"
      ],
      "question": {
        "en": "Application servers produce JSON logs. The company wants them delivered to Amazon S3 in near real time, converted to Parquet and partitioned, without managing any servers or writing consumer applications.\nWhich solution meets these requirements?",
        "ko": "애플리케이션 서버가 JSON 로그를 생성합니다. 회사는 서버를 관리하거나 소비자 애플리케이션을 작성하지 않고, 로그를 준실시간으로 Parquet로 변환·파티션하여 Amazon S3에 전달하기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Data Firehose with record format conversion to Parquet and dynamic partitioning to S3",
          "ko": "Parquet 레코드 형식 변환과 동적 파티셔닝을 사용해 S3로 전달하는 Amazon Data Firehose"
        },
        {
          "k": "B",
          "en": "A nightly AWS Glue job",
          "ko": "야간 AWS Glue 작업"
        },
        {
          "k": "C",
          "en": "Kinesis Data Streams with a custom KCL application on EC2",
          "ko": "EC2의 사용자 지정 KCL 애플리케이션과 Kinesis Data Streams"
        },
        {
          "k": "D",
          "en": "Amazon SQS with a Lambda function that writes CSV files",
          "ko": "CSV 파일을 쓰는 Lambda 함수와 Amazon SQS"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Firehose** is fully managed delivery to S3 (and other destinations) with buffering, **format conversion to Parquet/ORC**, and **dynamic partitioning** — no consumer code.",
        "ko": "**Firehose**는 버퍼링, **Parquet/ORC 형식 변환**, **동적 파티셔닝**을 갖춘 완전관리형 S3(및 기타 대상) 전달 서비스이며 소비자 코드가 필요 없습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Not near real time.",
          "ko": "준실시간이 아닙니다."
        },
        "C": {
          "en": "Requires writing and running consumers.",
          "ko": "소비자를 작성하고 운영해야 합니다."
        },
        "D": {
          "en": "Custom code and wrong format.",
          "ko": "사용자 지정 코드이며 형식도 다릅니다."
        }
      }
    },
    {
      "id": "weak2-63",
      "number": 63,
      "domain": "secure",
      "tags": [
        "Amazon API Gateway",
        "Amazon Cognito",
        "Authorizer",
        "Authentication"
      ],
      "question": {
        "en": "A mobile app's users sign in through an Amazon Cognito user pool. The app calls a REST API on Amazon API Gateway. Only signed-in users must be able to call the API, with the LEAST custom code.\nWhich solution meets this requirement?",
        "ko": "모바일 앱 사용자는 Amazon Cognito 사용자 풀로 로그인합니다. 앱은 Amazon API Gateway의 REST API를 호출합니다. 로그인한 사용자만 API를 호출할 수 있어야 하며, 사용자 지정 코드는 최소화해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Require API keys with a usage plan.",
          "ko": "사용량 계획과 함께 API 키를 요구합니다."
        },
        {
          "k": "B",
          "en": "Write a Lambda authorizer that validates JWTs manually.",
          "ko": "JWT를 직접 검증하는 Lambda 권한 부여자를 작성합니다."
        },
        {
          "k": "C",
          "en": "Configure a Cognito user pool authorizer on the API methods.",
          "ko": "API 메서드에 Cognito 사용자 풀 권한 부여자를 구성합니다."
        },
        {
          "k": "D",
          "en": "Restrict the API with a resource policy by IP.",
          "ko": "리소스 정책으로 IP별로 API를 제한합니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **Cognito user pool authorizer** validates the ID/access token natively — no code required.",
        "ko": "**Cognito 사용자 풀 권한 부여자**는 ID/액세스 토큰을 기본적으로 검증하므로 코드가 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "API keys are for metering, not user authentication.",
          "ko": "API 키는 사용량 측정용이며 사용자 인증이 아닙니다."
        },
        "B": {
          "en": "Works but is custom code to maintain.",
          "ko": "동작하지만 관리할 사용자 지정 코드입니다."
        },
        "D": {
          "en": "Mobile IPs change and are not user identity.",
          "ko": "모바일 IP는 바뀌며 사용자 신원이 아닙니다."
        }
      }
    },
    {
      "id": "weak2-64",
      "number": 64,
      "domain": "resilient",
      "tags": [
        "Amazon SNS",
        "Message Filtering",
        "Fan-Out",
        "Decoupling"
      ],
      "question": {
        "en": "An SNS topic receives order events and fans out to several SQS queues. The fraud queue should receive only orders over $1,000, and the shipping queue should receive only orders with type=physical. Today, each consumer discards unwanted messages itself.\nWhich solution reduces this waste with the LEAST effort?",
        "ko": "SNS 주제가 주문 이벤트를 받아 여러 SQS 대기열로 팬아웃합니다. 사기 탐지 대기열은 1,000달러 초과 주문만, 배송 대기열은 type=physical 주문만 받아야 합니다. 현재는 각 소비자가 원치 않는 메시지를 스스로 버립니다.\n최소한의 노력으로 이 낭비를 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use SQS FIFO queues.",
          "ko": "SQS FIFO 대기열을 사용합니다."
        },
        {
          "k": "B",
          "en": "Insert a Lambda function between SNS and each queue.",
          "ko": "SNS와 각 대기열 사이에 Lambda 함수를 넣습니다."
        },
        {
          "k": "C",
          "en": "Add SNS subscription filter policies to each queue's subscription.",
          "ko": "각 대기열 구독에 SNS 구독 필터 정책을 추가합니다."
        },
        {
          "k": "D",
          "en": "Create a separate SNS topic for every combination of attributes.",
          "ko": "속성 조합마다 별도의 SNS 주제를 만듭니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**SNS filter policies** on each subscription deliver only messages whose attributes (or body) match, with no extra code.",
        "ko": "구독별 **SNS 필터 정책**을 쓰면 속성(또는 본문)이 일치하는 메시지만 전달되며, 추가 코드가 필요 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Ordering does not filter messages.",
          "ko": "순서 보장은 필터링이 아닙니다."
        },
        "B": {
          "en": "Custom code and more cost.",
          "ko": "사용자 지정 코드와 추가 비용이 듭니다."
        },
        "D": {
          "en": "Publishers must know every combination.",
          "ko": "게시자가 모든 조합을 알아야 합니다."
        }
      }
    },
    {
      "id": "weak2-65",
      "number": 65,
      "domain": "cost",
      "tags": [
        "AWS Fargate Spot",
        "Amazon ECS",
        "Batch Processing",
        "Cost Optimization"
      ],
      "question": {
        "en": "A company runs fault-tolerant, interruptible batch tasks on Amazon ECS with AWS Fargate. Tasks can be retried if stopped. The company wants to reduce cost without managing EC2 instances.\nWhich solution meets these requirements?",
        "ko": "회사는 AWS Fargate 기반 Amazon ECS에서 내결함성이 있고 중단 가능한 배치 작업을 실행합니다. 작업은 중지되면 재시도할 수 있습니다. 회사는 EC2 인스턴스를 관리하지 않고 비용을 줄이고 싶어 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move to EC2 Reserved Instances.",
          "ko": "EC2 예약 인스턴스로 옮깁니다."
        },
        {
          "k": "B",
          "en": "Increase task CPU and memory.",
          "ko": "작업 CPU와 메모리를 늘립니다."
        },
        {
          "k": "C",
          "en": "Run the tasks on Lambda with provisioned concurrency.",
          "ko": "프로비저닝된 동시성을 쓰는 Lambda에서 작업을 실행합니다."
        },
        {
          "k": "D",
          "en": "Use the FARGATE_SPOT capacity provider for the tasks.",
          "ko": "작업에 FARGATE_SPOT 용량 공급자를 사용합니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Fargate Spot** runs interruptible tasks on spare capacity at up to 70% off Fargate prices, with no instances to manage.",
        "ko": "**Fargate Spot**은 여유 용량에서 중단 가능한 작업을 Fargate 가격 대비 최대 70% 할인으로 실행하며, 관리할 인스턴스가 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Requires managing EC2.",
          "ko": "EC2를 관리해야 합니다."
        },
        "B": {
          "en": "Adds cost.",
          "ko": "비용이 늘어납니다."
        },
        "C": {
          "en": "Adds cost and Lambda has a 15-minute limit.",
          "ko": "비용이 늘고 Lambda는 15분 제한이 있습니다."
        }
      }
    }
  ]
});

/* 같은 문제를 실전 시험 세트 목록에도 노출한다 (mock-exams.js 다음에 로드되어야 함). */
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "weak2",
  title: "약점 보완 2",
  note: "오답률 높은 주제 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
