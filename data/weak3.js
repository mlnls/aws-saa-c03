/* 약점 보완 3
 * 실전 모의고사 1~10회 응시 기록(2026-12-09 기준) 오답률이 높았던 주제를 중심으로 새로 만든 실전형 세트.
 * 실제 시험 구성: 65문항 · 보안 20 / 복원력 17 / 고성능 15 / 비용 13 · 복수 선택 7
 *
 * 파일 이름이 exam*.js 가 아니므로 scripts/build-mock-exams.js 의 원본 풀에 섞이지 않는다
 * (기존 실전 모의고사 배치와 응시 기록이 그대로 유지됨). index.html 에서 mock-exams.js 다음에 로드한다.
 */
window.SAA_EXAMS = window.SAA_EXAMS || [];
window.SAA_EXAMS.push({
  "id": "weak3",
  "title": "약점 보완 3",
  "note": "오답률 높은 주제 · 65문항",
  "questions": [
    {
      "id": "weak3-1",
      "number": 1,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Multi-AZ DB Cluster",
        "Readable Standby",
        "Failover"
      ],
      "question": {
        "en": "A company runs Amazon RDS for PostgreSQL. It needs automatic failover that typically completes in under 35 seconds, and it wants the standby capacity to serve read traffic instead of sitting idle.\nWhich deployment option meets these requirements?",
        "ko": "회사는 Amazon RDS for PostgreSQL을 운영합니다. 보통 35초 안에 완료되는 자동 장애 조치가 필요하고, 대기 용량이 유휴 상태로 있지 않고 읽기 트래픽을 처리하기를 원합니다.\n어떤 배포 옵션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "A read replica in the same AZ",
          "ko": "같은 AZ의 읽기 전용 복제본"
        },
        {
          "k": "B",
          "en": "Multi-AZ DB cluster deployment with two readable standbys",
          "ko": "읽기 가능한 대기 인스턴스 2개를 가진 다중 AZ DB 클러스터 배포"
        },
        {
          "k": "C",
          "en": "Single-AZ DB instance with automated backups",
          "ko": "자동 백업이 있는 단일 AZ DB 인스턴스"
        },
        {
          "k": "D",
          "en": "Multi-AZ DB instance deployment",
          "ko": "다중 AZ DB 인스턴스 배포"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **Multi-AZ DB cluster** has a writer and **two readable standbys** in different AZs, offers faster failover (typically under 35 seconds), and serves reads through the reader endpoint.",
        "ko": "**다중 AZ DB 클러스터**는 쓰기 인스턴스와 서로 다른 AZ의 **읽기 가능한 대기 인스턴스 2개**로 구성되어 장애 조치가 더 빠르고(보통 35초 미만), 리더 엔드포인트로 읽기를 처리합니다."
      },
      "why_wrong": {
        "A": {
          "en": "No automatic failover and no AZ resilience.",
          "ko": "자동 장애 조치도 AZ 복원력도 없습니다."
        },
        "C": {
          "en": "No automatic failover.",
          "ko": "자동 장애 조치가 없습니다."
        },
        "D": {
          "en": "The standby cannot serve reads, and failover typically takes 1–2 minutes.",
          "ko": "대기 인스턴스가 읽기를 처리하지 못하고 장애 조치는 보통 1~2분 걸립니다."
        }
      }
    },
    {
      "id": "weak3-2",
      "number": 2,
      "domain": "cost",
      "tags": [
        "Amazon FSx for Windows File Server",
        "HDD Storage",
        "Data Deduplication",
        "Cost Optimization"
      ],
      "question": {
        "en": "A company uses Amazon FSx for Windows File Server for 40 TB of user home directories. Throughput needs are modest, and many files are duplicates.\nWhich combination reduces storage cost the MOST?",
        "ko": "회사는 Amazon FSx for Windows File Server를 사용자 홈 디렉터리 40TB에 사용합니다. 처리량 요구는 크지 않고, 중복 파일이 많습니다.\n스토리지 비용을 가장 크게 줄이는 조합은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use HDD storage and enable Data Deduplication.",
          "ko": "HDD 스토리지를 쓰고 데이터 중복 제거를 켭니다."
        },
        {
          "k": "B",
          "en": "Move to Amazon EFS.",
          "ko": "Amazon EFS로 옮깁니다."
        },
        {
          "k": "C",
          "en": "Use SSD storage and enable shadow copies.",
          "ko": "SSD 스토리지를 쓰고 섀도 복사본을 켭니다."
        },
        {
          "k": "D",
          "en": "Increase throughput capacity.",
          "ko": "처리량 용량을 늘립니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**HDD storage** is much cheaper per GB for general file shares with modest performance needs, and **Data Deduplication** typically saves 30–50% on user shares.",
        "ko": "**HDD 스토리지**는 성능 요구가 크지 않은 일반 파일 공유에 GB당 훨씬 저렴하고, **데이터 중복 제거**는 사용자 공유에서 보통 30~50%를 절약합니다."
      },
      "why_wrong": {
        "B": {
          "en": "EFS does not support SMB/NTFS for Windows users.",
          "ko": "EFS는 Windows 사용자용 SMB/NTFS를 지원하지 않습니다."
        },
        "C": {
          "en": "SSD costs more; shadow copies add storage.",
          "ko": "SSD가 더 비싸고 섀도 복사본은 스토리지를 더 씁니다."
        },
        "D": {
          "en": "Adds cost.",
          "ko": "비용이 늘어납니다."
        }
      }
    },
    {
      "id": "weak3-3",
      "number": 3,
      "domain": "secure",
      "tags": [
        "AWS Transfer Family",
        "SFTP",
        "Amazon S3",
        "Partners"
      ],
      "question": {
        "en": "Dozens of external partners upload files to the company's on-premises SFTP server every day using their existing SFTP clients and SSH keys. The company wants to retire the server, store files directly in Amazon S3, and keep the partner experience unchanged.\nWhich solution meets these requirements?",
        "ko": "수십 개의 외부 파트너가 기존 SFTP 클라이언트와 SSH 키로 매일 회사의 온프레미스 SFTP 서버에 파일을 업로드합니다. 회사는 서버를 폐기하고 파일을 Amazon S3에 직접 저장하면서 파트너 사용 경험은 그대로 유지하고 싶어 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use an AWS Transfer Family SFTP server backed by Amazon S3, with a custom hostname pointed to the endpoint.",
          "ko": "Amazon S3를 저장소로 쓰는 AWS Transfer Family SFTP 서버를 사용하고, 사용자 지정 호스트 이름이 그 엔드포인트를 가리키게 합니다."
        },
        {
          "k": "B",
          "en": "Ask partners to use the S3 console.",
          "ko": "파트너에게 S3 콘솔을 사용하도록 요청합니다."
        },
        {
          "k": "C",
          "en": "Run an SFTP server on EC2 that copies files to S3 with a cron job.",
          "ko": "cron 작업으로 파일을 S3에 복사하는 SFTP 서버를 EC2에서 실행합니다."
        },
        {
          "k": "D",
          "en": "Use AWS DataSync from partner sites.",
          "ko": "파트너 사이트에서 AWS DataSync를 사용합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Transfer Family** provides fully managed SFTP/FTPS/FTP endpoints that store files directly in **S3 or EFS**, supporting existing SSH keys and clients.",
        "ko": "**Transfer Family**는 파일을 **S3 또는 EFS**에 직접 저장하는 완전관리형 SFTP/FTPS/FTP 엔드포인트를 제공하며, 기존 SSH 키와 클라이언트를 그대로 지원합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Changes the partner experience and needs IAM access.",
          "ko": "파트너 경험이 바뀌고 IAM 접근이 필요합니다."
        },
        "C": {
          "en": "A server to manage — what the company wants to retire.",
          "ko": "회사가 없애려는 서버 관리가 그대로 남습니다."
        },
        "D": {
          "en": "Requires agents at partner sites.",
          "ko": "파트너 사이트에 에이전트가 필요합니다."
        }
      }
    },
    {
      "id": "weak3-4",
      "number": 4,
      "domain": "performance",
      "tags": [
        "Amazon DocumentDB",
        "MongoDB Compatibility",
        "Database Migration"
      ],
      "question": {
        "en": "A company runs a self-managed MongoDB replica set on EC2 that stores JSON product documents. It wants a fully managed, MongoDB-compatible database that scales reads with replicas, with minimal code changes.\nWhich service should be used?",
        "ko": "회사는 EC2에서 JSON 상품 문서를 저장하는 자체 관리형 MongoDB 복제본 세트를 운영합니다. 최소한의 코드 변경으로 복제본을 통해 읽기를 확장할 수 있는 완전관리형 MongoDB 호환 데이터베이스를 원합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon RDS for PostgreSQL with JSONB",
          "ko": "JSONB를 쓰는 Amazon RDS for PostgreSQL"
        },
        {
          "k": "B",
          "en": "Amazon DynamoDB",
          "ko": "Amazon DynamoDB"
        },
        {
          "k": "C",
          "en": "Amazon DocumentDB (with MongoDB compatibility)",
          "ko": "Amazon DocumentDB(MongoDB 호환)"
        },
        {
          "k": "D",
          "en": "Amazon Neptune",
          "ko": "Amazon Neptune"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**Amazon DocumentDB** is a managed document database compatible with MongoDB APIs and drivers, with up to 15 read replicas.",
        "ko": "**Amazon DocumentDB**는 MongoDB API와 드라이버와 호환되는 관리형 문서 데이터베이스이며, 읽기 전용 복제본을 최대 15개까지 둘 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Requires rewriting queries for SQL.",
          "ko": "SQL로 쿼리를 다시 써야 합니다."
        },
        "B": {
          "en": "Different API; requires rewriting data access.",
          "ko": "API가 달라 데이터 접근 코드를 다시 써야 합니다."
        },
        "D": {
          "en": "Graph database.",
          "ko": "그래프 데이터베이스입니다."
        }
      }
    },
    {
      "id": "weak3-5",
      "number": 5,
      "domain": "secure",
      "tags": [
        "Amazon DynamoDB",
        "Fine-Grained Access Control",
        "Amazon Cognito",
        "dynamodb:LeadingKeys"
      ],
      "question": {
        "en": "A mobile app writes user data directly to a DynamoDB table by using temporary credentials from an Amazon Cognito identity pool. Each user must be able to read and write only items whose partition key equals their own Cognito identity ID.\nWhich solution meets this requirement?",
        "ko": "모바일 앱이 Amazon Cognito 자격 증명 풀의 임시 자격 증명으로 DynamoDB 테이블에 사용자 데이터를 직접 씁니다. 각 사용자는 파티션 키가 자신의 Cognito 자격 증명 ID와 같은 항목만 읽고 쓸 수 있어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable DynamoDB encryption with a customer managed key.",
          "ko": "고객 관리형 키로 DynamoDB 암호화를 켭니다."
        },
        {
          "k": "B",
          "en": "Create a separate table for each user.",
          "ko": "사용자마다 별도의 테이블을 만듭니다."
        },
        {
          "k": "C",
          "en": "Filter items in the app after reading the whole table.",
          "ko": "전체 테이블을 읽은 후 앱에서 항목을 필터링합니다."
        },
        {
          "k": "D",
          "en": "Use an IAM policy with a dynamodb:LeadingKeys condition set to ${cognito-identity.amazonaws.com:sub}.",
          "ko": "dynamodb:LeadingKeys 조건을 ${cognito-identity.amazonaws.com:sub}로 설정한 IAM 정책을 사용합니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "The **dynamodb:LeadingKeys** condition with the **Cognito identity policy variable** restricts access to items whose partition key matches the caller's identity — fine-grained, row-level control.",
        "ko": "**dynamodb:LeadingKeys** 조건과 **Cognito 자격 증명 정책 변수**를 쓰면 파티션 키가 호출자 신원과 일치하는 항목만 접근할 수 있습니다. 행 수준의 세밀한 제어입니다."
      },
      "why_wrong": {
        "A": {
          "en": "Encryption does not restrict which rows a user reads.",
          "ko": "암호화는 사용자가 읽는 행을 제한하지 않습니다."
        },
        "B": {
          "en": "Does not scale and hits table limits.",
          "ko": "확장되지 않고 테이블 한도에 걸립니다."
        },
        "C": {
          "en": "Users could still read everything with the credentials.",
          "ko": "자격 증명으로 여전히 전부 읽을 수 있습니다."
        }
      }
    },
    {
      "id": "weak3-6",
      "number": 6,
      "domain": "cost",
      "tags": [
        "Amazon EMR",
        "EC2 Spot",
        "Big Data",
        "Cost Optimization",
        "Choose two"
      ],
      "question": {
        "en": "A nightly Spark job on Amazon EMR runs for 4 hours. The company wants to reduce cost while making sure HDFS data and the cluster itself are not lost if instances are interrupted.\nWhich TWO configurations meet these requirements? (Choose two.)",
        "ko": "Amazon EMR의 야간 Spark 작업이 4시간 동안 실행됩니다. 회사는 인스턴스가 중단되어도 HDFS 데이터와 클러스터 자체를 잃지 않으면서 비용을 줄이고 싶어 합니다.\n이 요구 사항을 충족하는 구성 두 가지는 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Run task nodes on Spot Instances with instance fleets across several instance types.",
          "ko": "여러 인스턴스 유형에 걸친 인스턴스 플릿으로 태스크 노드를 스팟 인스턴스에서 실행합니다."
        },
        {
          "k": "B",
          "en": "Run the primary node on Spot.",
          "ko": "기본 노드를 스팟으로 실행합니다."
        },
        {
          "k": "C",
          "en": "Run all nodes on Dedicated Hosts.",
          "ko": "모든 노드를 전용 호스트에서 실행합니다."
        },
        {
          "k": "D",
          "en": "Run the primary (master) and core nodes on On-Demand Instances.",
          "ko": "기본(마스터) 노드와 코어 노드를 온디맨드 인스턴스로 실행합니다."
        },
        {
          "k": "E",
          "en": "Keep the cluster running 24/7.",
          "ko": "클러스터를 24시간 실행해 둡니다."
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "**Primary and core nodes** hold cluster state and HDFS, so keep them On-Demand. **Task nodes** only compute and can safely use diversified **Spot** for large savings.",
        "ko": "**기본 노드와 코어 노드**는 클러스터 상태와 HDFS를 갖고 있으므로 온디맨드로 둡니다. **태스크 노드**는 연산만 하므로 다양화한 **스팟**을 안전하게 써서 크게 절약할 수 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Losing the primary node terminates the cluster.",
          "ko": "기본 노드를 잃으면 클러스터가 종료됩니다."
        },
        "C": {
          "en": "Most expensive.",
          "ko": "가장 비쌉니다."
        },
        "E": {
          "en": "Pays for 20 idle hours a day.",
          "ko": "하루 20시간의 유휴 비용을 냅니다."
        }
      }
    },
    {
      "id": "weak3-7",
      "number": 7,
      "domain": "performance",
      "tags": [
        "Amazon Kinesis Data Streams",
        "Enhanced Fan-Out",
        "Multiple Consumers",
        "Latency"
      ],
      "question": {
        "en": "Five consumer applications read from the same Kinesis data stream with shared-throughput GetRecords polling. They experience ReadProvisionedThroughputExceeded errors and about 1 second of latency, and each needs its full read throughput with about 70 ms latency.\nWhich solution meets these requirements?",
        "ko": "소비자 애플리케이션 5개가 공유 처리량 방식의 GetRecords 폴링으로 같은 Kinesis 데이터 스트림을 읽습니다. ReadProvisionedThroughputExceeded 오류와 약 1초의 지연이 발생하며, 각 소비자는 전체 읽기 처리량과 약 70ms 지연이 필요합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Register each consumer for enhanced fan-out (SubscribeToShard).",
          "ko": "각 소비자를 향상된 팬아웃(SubscribeToShard)으로 등록합니다."
        },
        {
          "k": "B",
          "en": "Increase the retention period.",
          "ko": "보존 기간을 늘립니다."
        },
        {
          "k": "C",
          "en": "Make all consumers poll more frequently.",
          "ko": "모든 소비자가 더 자주 폴링하게 합니다."
        },
        {
          "k": "D",
          "en": "Reduce the number of shards.",
          "ko": "샤드 수를 줄입니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Enhanced fan-out** gives each registered consumer its own **2 MB/s per shard** pushed over HTTP/2, with roughly 70 ms latency, instead of sharing the 2 MB/s read limit.",
        "ko": "**향상된 팬아웃**은 등록된 소비자마다 HTTP/2 푸시 방식으로 **샤드당 2MB/s**를 따로 제공하며 지연은 약 70ms입니다. 2MB/s 읽기 한도를 나눠 쓰지 않아도 됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Unrelated to read throughput.",
          "ko": "읽기 처리량과 무관합니다."
        },
        "C": {
          "en": "Hits the shared limit even harder (5 GetRecords/s per shard).",
          "ko": "공유 한도(샤드당 초당 5회 GetRecords)에 더 심하게 걸립니다."
        },
        "D": {
          "en": "Lowers total throughput.",
          "ko": "전체 처리량이 줄어듭니다."
        }
      }
    },
    {
      "id": "weak3-8",
      "number": 8,
      "domain": "resilient",
      "tags": [
        "Spread Placement Group",
        "High Availability",
        "Amazon EC2"
      ],
      "question": {
        "en": "A company runs six critical EC2 instances that form a quorum-based cluster in one Availability Zone. It must minimize the chance that a single hardware failure takes down more than one instance.\nWhich solution meets this requirement?",
        "ko": "회사는 한 가용 영역에서 쿼럼 기반 클러스터를 이루는 중요한 EC2 인스턴스 6대를 운영합니다. 하드웨어 장애 하나로 두 대 이상이 함께 중단될 가능성을 최소화해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Launch the instances in a cluster placement group.",
          "ko": "클러스터 배치 그룹에서 인스턴스를 시작합니다."
        },
        {
          "k": "B",
          "en": "Use larger instance types.",
          "ko": "더 큰 인스턴스 유형을 사용합니다."
        },
        {
          "k": "C",
          "en": "Launch the instances in a spread placement group.",
          "ko": "분산(spread) 배치 그룹에서 인스턴스를 시작합니다."
        },
        {
          "k": "D",
          "en": "Use Dedicated Hosts.",
          "ko": "전용 호스트를 사용합니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "A **spread placement group** puts each instance on **distinct racks** with separate network and power (up to 7 per AZ), so one hardware failure affects at most one instance.",
        "ko": "**분산 배치 그룹**은 인스턴스를 네트워크와 전원이 분리된 **서로 다른 랙**에 배치합니다(AZ당 최대 7대). 하드웨어 장애 하나가 최대 한 대에만 영향을 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Packs instances close together — the opposite.",
          "ko": "인스턴스를 가깝게 몰아 배치해 정반대입니다."
        },
        "B": {
          "en": "Does not affect placement.",
          "ko": "배치에 영향을 주지 않습니다."
        },
        "D": {
          "en": "Instances may share the same host.",
          "ko": "인스턴스가 같은 호스트를 공유할 수 있습니다."
        }
      }
    },
    {
      "id": "weak3-9",
      "number": 9,
      "domain": "resilient",
      "tags": [
        "Amazon S3",
        "S3 Versioning",
        "Data Protection",
        "Accidental Deletion"
      ],
      "question": {
        "en": "Users of a document management system sometimes overwrite or delete files in an S3 bucket by mistake. The company must be able to recover any previous version of an object at any time.\nWhich solution meets this requirement with the LEAST effort?",
        "ko": "문서 관리 시스템 사용자가 가끔 S3 버킷의 파일을 실수로 덮어쓰거나 삭제합니다. 회사는 언제든 객체의 이전 버전을 복구할 수 있어야 합니다.\n최소한의 노력으로 이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Transfer Acceleration.",
          "ko": "S3 Transfer Acceleration을 켭니다."
        },
        {
          "k": "B",
          "en": "Copy the bucket to another bucket every night.",
          "ko": "매일 밤 버킷을 다른 버킷으로 복사합니다."
        },
        {
          "k": "C",
          "en": "Turn on server access logging.",
          "ko": "서버 액세스 로깅을 켭니다."
        },
        {
          "k": "D",
          "en": "Enable S3 Versioning on the bucket.",
          "ko": "버킷에 S3 버전 관리를 켭니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Versioning** keeps every version of an object. An overwrite creates a new version, and a delete adds a delete marker, so any earlier version can be restored.",
        "ko": "**버전 관리**는 객체의 모든 버전을 보관합니다. 덮어쓰면 새 버전이 생기고 삭제하면 삭제 마커만 추가되므로, 이전 버전을 언제든 복원할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Unrelated.",
          "ko": "무관합니다."
        },
        "B": {
          "en": "Loses changes made during the day and doubles storage.",
          "ko": "하루 중 변경분을 잃고 스토리지가 두 배가 됩니다."
        },
        "C": {
          "en": "Logs requests; cannot restore data.",
          "ko": "요청을 기록할 뿐 데이터를 복원하지 못합니다."
        }
      }
    },
    {
      "id": "weak3-10",
      "number": 10,
      "domain": "secure",
      "tags": [
        "AWS CloudTrail",
        "Organization Trail",
        "Log File Validation",
        "Audit"
      ],
      "question": {
        "en": "Auditors require that API activity from all accounts and Regions be collected in one central, tamper-evident location that member account administrators cannot disable.\nWhich solution meets these requirements?",
        "ko": "감사인은 모든 계정과 리전의 API 활동을 멤버 계정 관리자가 끌 수 없는, 변조 여부를 확인할 수 있는 중앙 위치 한곳에 모으라고 요구합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Ask each account to create its own trail.",
          "ko": "각 계정에 자체 추적을 만들도록 요청합니다."
        },
        {
          "k": "B",
          "en": "Create a multi-Region organization trail from the management (or delegated admin) account to a central S3 bucket in a log archive account, with log file validation enabled.",
          "ko": "관리(또는 위임 관리자) 계정에서 로그 보관 계정의 중앙 S3 버킷으로 가는 다중 리전 조직 추적을 만들고 로그 파일 무결성 검증을 켭니다."
        },
        {
          "k": "C",
          "en": "Use CloudWatch Logs Insights in each account.",
          "ko": "각 계정에서 CloudWatch Logs Insights를 사용합니다."
        },
        {
          "k": "D",
          "en": "Enable VPC Flow Logs in every VPC.",
          "ko": "모든 VPC에서 VPC 흐름 로그를 켭니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "An **organization trail** applies to all accounts, and member accounts **cannot modify or delete it**. **Log file validation** produces digest files that prove whether logs were altered.",
        "ko": "**조직 추적**은 모든 계정에 적용되며 멤버 계정은 **수정하거나 삭제할 수 없습니다.** **로그 파일 무결성 검증**은 로그 변경 여부를 증명하는 다이제스트 파일을 생성합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Admins can stop their own trails; not central.",
          "ko": "관리자가 자기 추적을 끌 수 있고 중앙화도 아닙니다."
        },
        "C": {
          "en": "Query tool; does not collect API activity centrally.",
          "ko": "조회 도구이며 API 활동을 중앙 수집하지 않습니다."
        },
        "D": {
          "en": "Network metadata, not API activity.",
          "ko": "네트워크 메타데이터이며 API 활동이 아닙니다."
        }
      }
    },
    {
      "id": "weak3-11",
      "number": 11,
      "domain": "performance",
      "tags": [
        "Amazon DynamoDB",
        "Hot Partition",
        "Write Sharding"
      ],
      "question": {
        "en": "A voting application writes every vote to a DynamoDB table with partition key CandidateId. There are only 3 candidates, and during peak events writes are throttled even though total consumed capacity is far below the table's provisioned capacity.\nWhat should a solutions architect do?",
        "ko": "투표 애플리케이션이 파티션 키가 CandidateId인 DynamoDB 테이블에 모든 표를 씁니다. 후보는 3명뿐이며, 피크 이벤트 때 전체 소비 용량이 테이블의 프로비저닝 용량보다 훨씬 낮은데도 쓰기가 스로틀링됩니다.\n무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a global secondary index on CandidateId.",
          "ko": "CandidateId에 글로벌 보조 인덱스를 추가합니다."
        },
        {
          "k": "B",
          "en": "Enable DAX.",
          "ko": "DAX를 켭니다."
        },
        {
          "k": "C",
          "en": "Add a random suffix (for example, CandidateId#1–#20) to spread writes across many partitions, and aggregate the shards when reading totals.",
          "ko": "무작위 접미사(예: CandidateId#1–#20)를 붙여 쓰기를 여러 파티션에 분산하고, 합계를 읽을 때 샤드를 집계합니다."
        },
        {
          "k": "D",
          "en": "Increase provisioned write capacity tenfold.",
          "ko": "프로비저닝 쓰기 용량을 10배로 늘립니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Only three partition key values create **hot partitions** (each partition has a per-partition throughput limit). **Write sharding** with a suffix spreads writes across many partitions.",
        "ko": "파티션 키 값이 3개뿐이라 **핫 파티션**이 생깁니다(파티션마다 처리량 한도가 있음). 접미사를 붙이는 **쓰기 샤딩**으로 쓰기를 여러 파티션에 분산합니다."
      },
      "why_wrong": {
        "A": {
          "en": "The GSI would have the same hot keys.",
          "ko": "GSI에도 같은 핫 키가 생깁니다."
        },
        "B": {
          "en": "DAX caches reads, not writes.",
          "ko": "DAX는 읽기 캐시이며 쓰기를 분산하지 않습니다."
        },
        "D": {
          "en": "Per-partition limits still apply to the three hot keys.",
          "ko": "세 핫 키에는 여전히 파티션별 한도가 적용됩니다."
        }
      }
    },
    {
      "id": "weak3-12",
      "number": 12,
      "domain": "secure",
      "tags": [
        "IAM Access Analyzer",
        "External Access",
        "Least Privilege"
      ],
      "question": {
        "en": "A security team must find every S3 bucket, KMS key, IAM role, and Lambda function in the organization that can be accessed by principals outside the organization, and be alerted when new ones appear.\nWhich solution meets this requirement with the LEAST effort?",
        "ko": "보안팀은 조직 외부 주체가 접근할 수 있는 조직 내 모든 S3 버킷, KMS 키, IAM 역할, Lambda 함수를 찾아야 하며, 새로 생기면 알림을 받아야 합니다.\n최소한의 노력으로 이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable AWS CloudTrail data events.",
          "ko": "AWS CloudTrail 데이터 이벤트를 켭니다."
        },
        {
          "k": "B",
          "en": "Review every resource policy manually each quarter.",
          "ko": "분기마다 모든 리소스 정책을 수동으로 검토합니다."
        },
        {
          "k": "C",
          "en": "Enable Amazon GuardDuty.",
          "ko": "Amazon GuardDuty를 활성화합니다."
        },
        {
          "k": "D",
          "en": "Create an IAM Access Analyzer external access analyzer with the organization as the zone of trust.",
          "ko": "조직을 신뢰 영역으로 하는 IAM Access Analyzer 외부 접근 분석기를 만듭니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**IAM Access Analyzer** uses automated reasoning on resource policies to report resources shared **outside the zone of trust** (account or organization) and continuously generates findings for new ones.",
        "ko": "**IAM Access Analyzer**는 리소스 정책을 자동 추론으로 분석해 **신뢰 영역(계정 또는 조직) 밖**과 공유된 리소스를 보고하고, 새 리소스에 대해서도 계속 결과를 생성합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Logs access after the fact; does not analyze policies.",
          "ko": "사후 접근 기록일 뿐 정책을 분석하지 않습니다."
        },
        "B": {
          "en": "Manual, slow, and error-prone.",
          "ko": "수동이며 느리고 오류가 나기 쉽습니다."
        },
        "C": {
          "en": "Detects threats, not policy-level exposure.",
          "ko": "위협 탐지이며 정책 수준 노출 분석이 아닙니다."
        }
      }
    },
    {
      "id": "weak3-13",
      "number": 13,
      "domain": "cost",
      "tags": [
        "EC2 Instance Savings Plans",
        "Savings Plans",
        "Cost Optimization"
      ],
      "question": {
        "en": "A company has a steady baseline of m7i instances in us-east-1 that will not change instance family or Region for the next 3 years. It wants the deepest commitment discount for this usage while still being able to change instance sizes and OS.\nWhich option is MOST cost-effective?",
        "ko": "회사는 향후 3년간 인스턴스 패밀리나 리전을 바꾸지 않을 us-east-1의 m7i 인스턴스 기준 사용량이 꾸준히 있습니다. 인스턴스 크기와 OS는 바꿀 수 있으면서 이 사용량에 가장 큰 약정 할인을 원합니다.\n가장 비용 효율적인 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "On-Demand Capacity Reservations",
          "ko": "온디맨드 용량 예약"
        },
        {
          "k": "B",
          "en": "Spot Instances",
          "ko": "스팟 인스턴스"
        },
        {
          "k": "C",
          "en": "Compute Savings Plans",
          "ko": "Compute Savings Plans"
        },
        {
          "k": "D",
          "en": "EC2 Instance Savings Plans for the m7i family in us-east-1",
          "ko": "us-east-1 m7i 패밀리에 대한 EC2 Instance Savings Plans"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**EC2 Instance Savings Plans** give the largest Savings Plans discount (up to about 72%) when committed to one instance family in one Region, while allowing size, OS, and tenancy changes.",
        "ko": "**EC2 Instance Savings Plans**는 한 리전의 한 인스턴스 패밀리에 약정할 때 Savings Plans 중 가장 큰 할인(최대 약 72%)을 주며, 크기·OS·테넌시 변경은 허용됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Reserves capacity but gives no discount by itself.",
          "ko": "용량만 예약할 뿐 자체 할인은 없습니다."
        },
        "B": {
          "en": "Not suitable for a steady baseline that must not be interrupted.",
          "ko": "중단되면 안 되는 꾸준한 기준 사용량에 맞지 않습니다."
        },
        "C": {
          "en": "More flexible but a smaller discount; that flexibility isn't needed here.",
          "ko": "더 유연하지만 할인이 작고, 여기서는 그 유연성이 필요 없습니다."
        }
      }
    },
    {
      "id": "weak3-14",
      "number": 14,
      "domain": "resilient",
      "tags": [
        "Amazon EKS",
        "Managed Node Groups",
        "Multi-AZ",
        "Kubernetes"
      ],
      "question": {
        "en": "A company is moving Kubernetes workloads to AWS. It wants the control plane managed by AWS and worker nodes that are patched and replaced with minimal effort, spread across three Availability Zones so that pods survive an AZ failure.\nWhich solution meets these requirements?",
        "ko": "회사는 Kubernetes 워크로드를 AWS로 옮기고 있습니다. 컨트롤 플레인은 AWS가 관리하고, 워커 노드는 최소한의 노력으로 패치·교체되며, AZ 장애에도 파드가 살아남도록 세 가용 영역에 분산되기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Elastic Beanstalk with Docker",
          "ko": "Docker를 사용하는 AWS Elastic Beanstalk"
        },
        {
          "k": "B",
          "en": "Self-managed Kubernetes on EC2 in one AZ",
          "ko": "단일 AZ의 EC2에서 자체 관리 Kubernetes"
        },
        {
          "k": "C",
          "en": "Amazon ECS on a single EC2 instance",
          "ko": "단일 EC2 인스턴스의 Amazon ECS"
        },
        {
          "k": "D",
          "en": "Amazon EKS with managed node groups spanning subnets in three AZs",
          "ko": "세 AZ의 서브넷에 걸친 관리형 노드 그룹을 사용하는 Amazon EKS"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**EKS** runs a highly available managed control plane, and **managed node groups** handle node provisioning and updates through an Auto Scaling group spread across the chosen AZs.",
        "ko": "**EKS**는 고가용성 관리형 컨트롤 플레인을 제공하고, **관리형 노드 그룹**은 선택한 AZ에 분산된 Auto Scaling 그룹으로 노드 프로비저닝과 업데이트를 처리합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Not Kubernetes.",
          "ko": "Kubernetes가 아닙니다."
        },
        "B": {
          "en": "Self-managed and single-AZ.",
          "ko": "직접 관리해야 하고 단일 AZ입니다."
        },
        "C": {
          "en": "Not Kubernetes and a single point of failure.",
          "ko": "Kubernetes가 아니며 단일 장애 지점입니다."
        }
      }
    },
    {
      "id": "weak3-15",
      "number": 15,
      "domain": "secure",
      "tags": [
        "Application Load Balancer",
        "End-to-End Encryption",
        "TLS",
        "HTTPS"
      ],
      "question": {
        "en": "A healthcare application must encrypt data in transit all the way from clients to the EC2 instances behind an Application Load Balancer. Certificates on the ALB must renew automatically.\nWhich solution meets these requirements?",
        "ko": "의료 애플리케이션은 클라이언트부터 Application Load Balancer 뒤의 EC2 인스턴스까지 전 구간에서 전송 중 데이터를 암호화해야 합니다. ALB의 인증서는 자동으로 갱신되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use an HTTPS listener with an ACM certificate on the ALB and an HTTPS target group, with certificates installed on the instances.",
          "ko": "ALB에 ACM 인증서를 쓰는 HTTPS 리스너와 HTTPS 대상 그룹을 사용하고, 인스턴스에도 인증서를 설치합니다."
        },
        {
          "k": "B",
          "en": "Enable encryption at rest on the EBS volumes.",
          "ko": "EBS 볼륨에 저장 시 암호화를 켭니다."
        },
        {
          "k": "C",
          "en": "Use an HTTPS listener with an ACM certificate on the ALB and an HTTP target group.",
          "ko": "ALB에 ACM 인증서를 쓰는 HTTPS 리스너와 HTTP 대상 그룹을 사용합니다."
        },
        {
          "k": "D",
          "en": "Use a TCP listener on the ALB.",
          "ko": "ALB에 TCP 리스너를 사용합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**End-to-end encryption** needs TLS on both legs: an **HTTPS listener** (ACM cert, auto-renewing) and an **HTTPS target group** so the ALB re-encrypts traffic to the instances.",
        "ko": "**종단 간 암호화**에는 두 구간 모두 TLS가 필요합니다. **HTTPS 리스너**(자동 갱신되는 ACM 인증서)와 **HTTPS 대상 그룹**을 써서 ALB가 인스턴스로 가는 트래픽도 다시 암호화해야 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "At rest, not in transit.",
          "ko": "저장 시 암호화이며 전송 중이 아닙니다."
        },
        "C": {
          "en": "The ALB-to-instance leg is unencrypted.",
          "ko": "ALB와 인스턴스 사이 구간이 암호화되지 않습니다."
        },
        "D": {
          "en": "ALB does not support TCP listeners.",
          "ko": "ALB는 TCP 리스너를 지원하지 않습니다."
        }
      }
    },
    {
      "id": "weak3-16",
      "number": 16,
      "domain": "performance",
      "tags": [
        "Warm Pools",
        "Amazon EC2 Auto Scaling",
        "Boot Time"
      ],
      "question": {
        "en": "An application's EC2 instances take 15 minutes to boot because they load large datasets into memory during initialization. Traffic spikes are unpredictable, and the company wants new instances in service within about 1 minute without paying full price for idle running instances.\nWhich solution meets these requirements?",
        "ko": "애플리케이션의 EC2 인스턴스는 초기화 중 대용량 데이터를 메모리에 올리느라 부팅에 15분이 걸립니다. 트래픽 급증은 예측할 수 없으며, 회사는 유휴 실행 인스턴스 비용을 다 내지 않고 약 1분 안에 새 인스턴스가 서비스에 들어가기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Keep the maximum capacity running at all times.",
          "ko": "최대 용량을 항상 실행해 둡니다."
        },
        {
          "k": "B",
          "en": "Configure an Auto Scaling warm pool with pre-initialized instances in the Stopped (or Hibernated) state.",
          "ko": "미리 초기화된 인스턴스를 중지(또는 최대 절전) 상태로 두는 Auto Scaling 웜 풀을 구성합니다."
        },
        {
          "k": "C",
          "en": "Use scheduled scaling.",
          "ko": "예약 조정을 사용합니다."
        },
        {
          "k": "D",
          "en": "Use smaller instance types.",
          "ko": "더 작은 인스턴스 유형을 사용합니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **warm pool** keeps already-initialized instances stopped or hibernated (paying mainly for storage) and moves them into service quickly when the group scales out.",
        "ko": "**웜 풀**은 초기화를 마친 인스턴스를 중지 또는 최대 절전 상태로 보관하고(주로 스토리지 비용만 부담), 그룹이 확장될 때 빠르게 서비스에 투입합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Pays full price for idle capacity.",
          "ko": "유휴 용량에도 정가를 냅니다."
        },
        "C": {
          "en": "Spikes are unpredictable.",
          "ko": "급증 시점을 예측할 수 없습니다."
        },
        "D": {
          "en": "Doesn't shorten initialization.",
          "ko": "초기화 시간을 줄이지 않습니다."
        }
      }
    },
    {
      "id": "weak3-17",
      "number": 17,
      "domain": "resilient",
      "tags": [
        "Amazon EC2 Auto Scaling",
        "Self-Healing",
        "Legacy Application",
        "Multi-AZ"
      ],
      "question": {
        "en": "A legacy application can run on only one EC2 instance at a time and stores its state in Amazon EFS. If the instance or its Availability Zone fails, a replacement must start automatically in another AZ.\nWhich solution meets these requirements at the LOWEST cost?",
        "ko": "레거시 애플리케이션은 한 번에 EC2 인스턴스 한 대에서만 실행할 수 있고 상태를 Amazon EFS에 저장합니다. 인스턴스나 해당 가용 영역에 장애가 나면 다른 AZ에서 대체 인스턴스가 자동으로 시작되어야 합니다.\n가장 비용이 낮은 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run two instances in different AZs behind an ALB.",
          "ko": "ALB 뒤에서 서로 다른 AZ에 인스턴스 2대를 실행합니다."
        },
        {
          "k": "B",
          "en": "Create an Auto Scaling group with minimum, maximum, and desired capacity of 1, using subnets in multiple AZs.",
          "ko": "여러 AZ의 서브넷을 쓰고 최소·최대·원하는 용량을 모두 1로 한 Auto Scaling 그룹을 만듭니다."
        },
        {
          "k": "C",
          "en": "Use a CloudWatch alarm to reboot the instance.",
          "ko": "CloudWatch 경보로 인스턴스를 재부팅합니다."
        },
        {
          "k": "D",
          "en": "Take hourly AMIs and launch manually on failure.",
          "ko": "매시간 AMI를 만들고 장애 시 수동으로 시작합니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "An **ASG with 1/1/1 across multiple AZs** replaces a failed instance automatically, in another AZ if needed; state on EFS survives. Only one instance runs at a time.",
        "ko": "**여러 AZ에 걸친 1/1/1 ASG**는 장애 인스턴스를 자동으로 교체하며, 필요하면 다른 AZ에 띄웁니다. 상태는 EFS에 있어 유지됩니다. 항상 한 대만 실행됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "The application cannot run on two instances; also costs double.",
          "ko": "애플리케이션이 두 대에서 실행될 수 없고 비용도 두 배입니다."
        },
        "C": {
          "en": "A reboot does not help when the AZ fails.",
          "ko": "AZ 장애 시에는 재부팅이 소용없습니다."
        },
        "D": {
          "en": "Manual recovery.",
          "ko": "수동 복구입니다."
        }
      }
    },
    {
      "id": "weak3-18",
      "number": 18,
      "domain": "secure",
      "tags": [
        "AWS Resource Access Manager",
        "VPC Sharing",
        "Multi-Account",
        "Networking"
      ],
      "question": {
        "en": "A central network team manages one VPC. Several application teams, each in their own AWS account, must launch EC2 instances and RDS databases into subnets of that VPC while the network team keeps control of routing, NACLs, and gateways.\nWhich solution meets these requirements?",
        "ko": "중앙 네트워크팀이 VPC 하나를 관리합니다. 각자 AWS 계정을 가진 여러 애플리케이션팀이 그 VPC의 서브넷에 EC2 인스턴스와 RDS 데이터베이스를 시작해야 하며, 네트워크팀은 라우팅, NACL, 게이트웨이 제어권을 유지해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Give application teams IAM users in the network account.",
          "ko": "애플리케이션팀에게 네트워크 계정의 IAM 사용자를 줍니다."
        },
        {
          "k": "B",
          "en": "Create a Transit Gateway and attach the central VPC.",
          "ko": "Transit Gateway를 만들고 중앙 VPC를 연결합니다."
        },
        {
          "k": "C",
          "en": "Peer each application account's VPC with the central VPC.",
          "ko": "각 애플리케이션 계정의 VPC를 중앙 VPC와 피어링합니다."
        },
        {
          "k": "D",
          "en": "Share the subnets with the application accounts by using AWS Resource Access Manager (VPC sharing).",
          "ko": "AWS Resource Access Manager(VPC 공유)로 서브넷을 애플리케이션 계정과 공유합니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**VPC sharing via RAM** lets participant accounts create resources in shared subnets, while the **owner account keeps control** of the VPC, route tables, NACLs, and gateways.",
        "ko": "**RAM을 통한 VPC 공유**는 참여 계정이 공유된 서브넷에 리소스를 만들 수 있게 하며, VPC·라우팅 테이블·NACL·게이트웨이의 **제어권은 소유 계정이 유지**합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Breaks account isolation and billing separation.",
          "ko": "계정 격리와 비용 분리가 깨집니다."
        },
        "B": {
          "en": "Connects VPCs; does not let other accounts launch into the central subnets.",
          "ko": "VPC를 연결할 뿐 다른 계정이 중앙 서브넷에 리소스를 만들 수는 없습니다."
        },
        "C": {
          "en": "Teams would launch into their own VPCs, not the central one.",
          "ko": "팀은 중앙 VPC가 아니라 자기 VPC에 리소스를 만들게 됩니다."
        }
      }
    },
    {
      "id": "weak3-19",
      "number": 19,
      "domain": "cost",
      "tags": [
        "Amazon CloudWatch Logs",
        "Log Retention",
        "Cost Optimization"
      ],
      "question": {
        "en": "CloudWatch Logs costs are growing because all log groups use the default retention setting. Operations needs logs searchable for 30 days, and compliance needs them kept for 1 year at the lowest cost.\nWhich solution meets these requirements?",
        "ko": "모든 로그 그룹이 기본 보존 설정을 써서 CloudWatch Logs 비용이 늘고 있습니다. 운영팀은 30일간 로그를 검색할 수 있어야 하고, 규정 준수상 1년간 최저 비용으로 보관해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Delete all log groups every month.",
          "ko": "매달 모든 로그 그룹을 삭제합니다."
        },
        {
          "k": "B",
          "en": "Set log group retention to 30 days and stream or export logs to S3 with a lifecycle policy to an archival storage class for 1 year.",
          "ko": "로그 그룹 보존 기간을 30일로 설정하고, 로그를 S3로 스트리밍하거나 내보낸 뒤 수명 주기 정책으로 보관용 스토리지 클래스에 1년간 둡니다."
        },
        {
          "k": "C",
          "en": "Set retention to 1 year in CloudWatch Logs.",
          "ko": "CloudWatch Logs에서 보존 기간을 1년으로 설정합니다."
        },
        {
          "k": "D",
          "en": "Keep the default retention (never expire).",
          "ko": "기본 보존(만료 없음)을 유지합니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "The default CloudWatch Logs retention is **never expire**. Keep 30 days in CloudWatch for searching, and archive to **S3 (Glacier tiers)**, which is far cheaper for the 1-year compliance copy.",
        "ko": "CloudWatch Logs의 기본 보존은 **만료 없음**입니다. 검색용으로는 CloudWatch에 30일만 두고, 1년 규정 준수 사본은 훨씬 저렴한 **S3(Glacier 계층)**에 보관합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Violates both requirements.",
          "ko": "두 요구 사항을 모두 위반합니다."
        },
        "C": {
          "en": "CloudWatch storage is far pricier than S3 archival.",
          "ko": "CloudWatch 스토리지는 S3 보관보다 훨씬 비쌉니다."
        },
        "D": {
          "en": "Pays forever for all logs.",
          "ko": "모든 로그 비용을 계속 냅니다."
        }
      }
    },
    {
      "id": "weak3-20",
      "number": 20,
      "domain": "resilient",
      "tags": [
        "Amazon CloudFront",
        "Origin Failover",
        "Origin Group",
        "High Availability"
      ],
      "question": {
        "en": "A static website is served through CloudFront from an S3 bucket in us-east-1. The company wants CloudFront to automatically serve content from a replicated bucket in us-west-2 if the primary origin returns 5xx errors or is unreachable.\nWhich solution meets this requirement?",
        "ko": "정적 웹사이트가 us-east-1의 S3 버킷을 원본으로 CloudFront를 통해 제공됩니다. 회사는 기본 원본이 5xx 오류를 반환하거나 접근할 수 없으면 CloudFront가 us-west-2의 복제 버킷에서 콘텐츠를 자동으로 제공하기를 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Transfer Acceleration.",
          "ko": "S3 Transfer Acceleration을 켭니다."
        },
        {
          "k": "B",
          "en": "Configure a CloudFront origin group with the us-east-1 bucket as primary and the us-west-2 bucket as secondary, with failover status codes.",
          "ko": "us-east-1 버킷을 기본, us-west-2 버킷을 보조로 하고 장애 조치 상태 코드를 지정한 CloudFront 원본 그룹을 구성합니다."
        },
        {
          "k": "C",
          "en": "Create two distributions and use Route 53 weighted routing.",
          "ko": "배포 2개를 만들고 Route 53 가중치 라우팅을 사용합니다."
        },
        {
          "k": "D",
          "en": "Increase the CloudFront cache TTL to 1 year.",
          "ko": "CloudFront 캐시 TTL을 1년으로 늘립니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Origin groups** give CloudFront **origin failover**: when the primary returns configured error codes or times out, CloudFront retries the request against the secondary origin.",
        "ko": "**원본 그룹**은 CloudFront에 **원본 장애 조치** 기능을 줍니다. 기본 원본이 지정한 오류 코드를 반환하거나 시간 초과되면 보조 원본으로 요청을 다시 보냅니다."
      },
      "why_wrong": {
        "A": {
          "en": "Upload acceleration; not failover.",
          "ko": "업로드 가속이며 장애 조치가 아닙니다."
        },
        "C": {
          "en": "Weighted routing sends traffic to both and doesn't fail over on errors.",
          "ko": "가중치 라우팅은 양쪽에 트래픽을 보내며 오류 시 장애 조치하지 않습니다."
        },
        "D": {
          "en": "Cache misses still fail; content becomes stale.",
          "ko": "캐시 미스는 여전히 실패하고 콘텐츠가 오래됩니다."
        }
      }
    },
    {
      "id": "weak3-21",
      "number": 21,
      "domain": "performance",
      "tags": [
        "Amazon S3",
        "Byte-Range Fetches",
        "Parallel Download"
      ],
      "question": {
        "en": "An analytics job downloads 50 GB objects from S3 and is limited by single-connection throughput. Sometimes only the header section of each file (the first few MB) is needed.\nWhich technique improves performance in both cases?",
        "ko": "분석 작업이 S3에서 50GB 객체를 다운로드하는데 단일 연결 처리량에 막혀 있습니다. 가끔은 각 파일의 헤더 부분(처음 몇 MB)만 필요합니다.\n두 경우 모두 성능을 개선하는 기법은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use byte-range GET requests (Range header) in parallel.",
          "ko": "바이트 범위 GET 요청(Range 헤더)을 병렬로 사용합니다."
        },
        {
          "k": "B",
          "en": "Move the objects to S3 Glacier Instant Retrieval.",
          "ko": "객체를 S3 Glacier Instant Retrieval로 옮깁니다."
        },
        {
          "k": "C",
          "en": "Enable S3 Versioning.",
          "ko": "S3 버전 관리를 켭니다."
        },
        {
          "k": "D",
          "en": "Use S3 Batch Operations.",
          "ko": "S3 배치 작업을 사용합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Byte-range fetches** split a download into parallel ranges for higher aggregate throughput, and can fetch **only the needed part** of an object.",
        "ko": "**바이트 범위 가져오기**는 다운로드를 여러 범위로 나눠 병렬로 받아 전체 처리량을 높이고, 객체의 **필요한 부분만** 가져올 수도 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Adds retrieval cost; no speed gain.",
          "ko": "조회 비용만 늘고 속도는 그대로입니다."
        },
        "C": {
          "en": "Unrelated to download speed.",
          "ko": "다운로드 속도와 무관합니다."
        },
        "D": {
          "en": "Bulk management tasks, not reads.",
          "ko": "대량 관리 작업용이며 읽기 기능이 아닙니다."
        }
      }
    },
    {
      "id": "weak3-22",
      "number": 22,
      "domain": "secure",
      "tags": [
        "Amazon EBS",
        "Snapshot Sharing",
        "KMS",
        "Cross-Account",
        "Choose two"
      ],
      "question": {
        "en": "Account A needs to share an encrypted EBS snapshot with Account B so that Account B can create volumes from it. The snapshot is currently encrypted with the AWS managed key aws/ebs.\nWhich TWO steps are required? (Choose two.)",
        "ko": "계정 A가 암호화된 EBS 스냅샷을 계정 B와 공유하여 계정 B가 이를 이용해 볼륨을 만들 수 있게 해야 합니다. 스냅샷은 현재 AWS 관리형 키 aws/ebs로 암호화되어 있습니다.\n필요한 두 단계는 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Decrypt the snapshot before sharing.",
          "ko": "공유 전에 스냅샷을 복호화합니다."
        },
        {
          "k": "B",
          "en": "Copy the snapshot and re-encrypt it with a customer managed KMS key.",
          "ko": "스냅샷을 복사하면서 고객 관리형 KMS 키로 다시 암호화합니다."
        },
        {
          "k": "C",
          "en": "Make the snapshot public.",
          "ko": "스냅샷을 공개합니다."
        },
        {
          "k": "D",
          "en": "Share the aws/ebs key with Account B.",
          "ko": "aws/ebs 키를 계정 B와 공유합니다."
        },
        {
          "k": "E",
          "en": "Share the copied snapshot with Account B and allow Account B to use the customer managed key in its key policy.",
          "ko": "복사한 스냅샷을 계정 B와 공유하고, 키 정책에서 계정 B가 고객 관리형 키를 사용하도록 허용합니다."
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "Snapshots encrypted with the **AWS managed key cannot be shared**. Re-encrypt a copy with a **customer managed key**, share the snapshot, and grant the other account access in the **key policy**.",
        "ko": "**AWS 관리형 키로 암호화한 스냅샷은 공유할 수 없습니다.** **고객 관리형 키**로 다시 암호화한 사본을 만들어 공유하고, **키 정책**에서 상대 계정의 사용을 허용해야 합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Not possible in place and violates encryption requirements.",
          "ko": "그 자리에서 복호화할 수 없고 암호화 요구를 위반합니다."
        },
        "C": {
          "en": "Encrypted snapshots cannot be public, and it would be insecure.",
          "ko": "암호화된 스냅샷은 공개할 수 없고 안전하지도 않습니다."
        },
        "D": {
          "en": "AWS managed key policies cannot be changed.",
          "ko": "AWS 관리형 키 정책은 수정할 수 없습니다."
        }
      }
    },
    {
      "id": "weak3-23",
      "number": 23,
      "domain": "secure",
      "tags": [
        "Network ACL",
        "Deny Rule",
        "VPC",
        "Security"
      ],
      "question": {
        "en": "A web application is receiving malicious traffic from a small set of known IP addresses. The team must block these IPs from reaching any instance in the public subnet immediately.\nWhat should a solutions architect do?",
        "ko": "웹 애플리케이션이 알려진 소수의 IP 주소에서 악성 트래픽을 받고 있습니다. 팀은 이 IP들이 퍼블릭 서브넷의 어떤 인스턴스에도 도달하지 못하게 즉시 차단해야 합니다.\n무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add inbound deny rules for the IP addresses to the subnet's network ACL with rule numbers lower than the allow rules.",
          "ko": "서브넷의 네트워크 ACL에 허용 규칙보다 번호가 낮은 해당 IP의 인바운드 거부 규칙을 추가합니다."
        },
        {
          "k": "B",
          "en": "Add deny rules for the IP addresses to the security groups.",
          "ko": "보안 그룹에 해당 IP의 거부 규칙을 추가합니다."
        },
        {
          "k": "C",
          "en": "Enable GuardDuty.",
          "ko": "GuardDuty를 켭니다."
        },
        {
          "k": "D",
          "en": "Change the route table to drop the IP addresses.",
          "ko": "라우팅 테이블을 바꿔 해당 IP를 버립니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Network ACLs support explicit deny** and evaluate rules in **numeric order**, so a low-numbered deny blocks the IPs for the whole subnet. Security groups only allow.",
        "ko": "**네트워크 ACL은 명시적 거부를 지원**하고 규칙을 **번호 순서대로** 평가합니다. 번호가 낮은 거부 규칙으로 서브넷 전체에서 해당 IP를 막을 수 있습니다. 보안 그룹은 허용만 가능합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Security groups have no deny rules.",
          "ko": "보안 그룹에는 거부 규칙이 없습니다."
        },
        "C": {
          "en": "Detects threats but does not block.",
          "ko": "위협을 탐지할 뿐 차단하지 않습니다."
        },
        "D": {
          "en": "Route tables route by destination, not by source.",
          "ko": "라우팅 테이블은 출발지가 아니라 목적지 기준입니다."
        }
      }
    },
    {
      "id": "weak3-24",
      "number": 24,
      "domain": "cost",
      "tags": [
        "AWS Direct Connect",
        "Data Transfer",
        "Cost Optimization",
        "Hybrid"
      ],
      "question": {
        "en": "A company transfers about 200 TB per month from AWS back to its data center over a Site-to-Site VPN on the internet. Data transfer out is the largest cost on the bill, and the traffic is steady and long-term.\nWhich solution reduces this cost the MOST?",
        "ko": "회사는 인터넷 기반 Site-to-Site VPN으로 AWS에서 데이터 센터로 매달 약 200TB를 전송합니다. 데이터 송신 비용이 청구서에서 가장 크며, 트래픽은 꾸준하고 장기적입니다.\n이 비용을 가장 크게 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add more VPN tunnels.",
          "ko": "VPN 터널을 더 추가합니다."
        },
        {
          "k": "B",
          "en": "Set up AWS Direct Connect and route the traffic over it.",
          "ko": "AWS Direct Connect를 구성하고 트래픽을 그쪽으로 라우팅합니다."
        },
        {
          "k": "C",
          "en": "Use S3 Transfer Acceleration.",
          "ko": "S3 Transfer Acceleration을 사용합니다."
        },
        {
          "k": "D",
          "en": "Compress the data with a larger EC2 instance.",
          "ko": "더 큰 EC2 인스턴스로 데이터를 압축합니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Direct Connect** has much lower **data transfer out** rates than internet egress; for steady, high-volume traffic, the port fees are quickly offset.",
        "ko": "**Direct Connect**의 **데이터 송신** 요금은 인터넷 송신보다 훨씬 낮습니다. 꾸준한 대용량 트래픽이라면 포트 요금을 금방 상쇄합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Same internet egress pricing.",
          "ko": "인터넷 송신 요금은 그대로입니다."
        },
        "C": {
          "en": "Adds a fee; for uploads into S3.",
          "ko": "S3 업로드용이며 요금이 추가됩니다."
        },
        "D": {
          "en": "Marginal and adds compute cost.",
          "ko": "효과가 작고 컴퓨팅 비용이 늘어납니다."
        }
      }
    },
    {
      "id": "weak3-25",
      "number": 25,
      "domain": "resilient",
      "tags": [
        "AWS Application Migration Service",
        "Rehost",
        "Migration"
      ],
      "question": {
        "en": "A company must migrate 300 on-premises VMware and physical servers to EC2 within 3 months with minimal changes and short cutover windows. It wants automated, continuous block-level replication and the ability to run test instances before cutover.\nWhich service should be used?",
        "ko": "회사는 온프레미스 VMware 및 물리 서버 300대를 최소 변경과 짧은 전환 시간으로 3개월 안에 EC2로 마이그레이션해야 합니다. 자동화된 지속적 블록 수준 복제와 전환 전 테스트 인스턴스 실행 기능을 원합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS DataSync",
          "ko": "AWS DataSync"
        },
        {
          "k": "B",
          "en": "AWS Database Migration Service",
          "ko": "AWS Database Migration Service"
        },
        {
          "k": "C",
          "en": "AWS Application Migration Service (AWS MGN)",
          "ko": "AWS Application Migration Service(AWS MGN)"
        },
        {
          "k": "D",
          "en": "VM Import/Export for each server, run manually",
          "ko": "서버마다 수동으로 실행하는 VM Import/Export"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS MGN** is the primary rehost (lift-and-shift) service: it continuously replicates source servers, lets you launch test instances, and performs cutover with minimal downtime.",
        "ko": "**AWS MGN**은 대표적인 리호스팅(리프트 앤 시프트) 서비스입니다. 원본 서버를 지속 복제하고, 테스트 인스턴스를 띄울 수 있으며, 최소 중단으로 전환합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Moves files, not bootable servers.",
          "ko": "파일을 옮기며 부팅 가능한 서버가 아닙니다."
        },
        "B": {
          "en": "Migrates databases, not whole servers.",
          "ko": "데이터베이스만 이전하며 서버 전체가 아닙니다."
        },
        "D": {
          "en": "Manual, no continuous replication, long downtime.",
          "ko": "수동이고 지속 복제가 없으며 중단 시간이 깁니다."
        }
      }
    },
    {
      "id": "weak3-26",
      "number": 26,
      "domain": "performance",
      "tags": [
        "Amazon Route 53",
        "Geolocation Routing",
        "Localization",
        "Compliance"
      ],
      "question": {
        "en": "A company serves a website in multiple languages. Users in Germany must always be sent to the eu-central-1 deployment for legal reasons, users in Japan to ap-northeast-1, and everyone else to us-east-1.\nWhich Route 53 routing policy should be used?",
        "ko": "회사는 여러 언어로 웹사이트를 제공합니다. 법적 이유로 독일 사용자는 항상 eu-central-1 배포로, 일본 사용자는 ap-northeast-1로, 나머지는 us-east-1로 보내야 합니다.\n어떤 Route 53 라우팅 정책을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Geolocation routing with a default record",
          "ko": "기본 레코드가 있는 지리적 위치 라우팅"
        },
        {
          "k": "B",
          "en": "Multivalue answer routing",
          "ko": "다중 값 응답 라우팅"
        },
        {
          "k": "C",
          "en": "Weighted routing",
          "ko": "가중치 기반 라우팅"
        },
        {
          "k": "D",
          "en": "Latency-based routing",
          "ko": "지연 시간 기반 라우팅"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Geolocation routing** answers based on the user's country/continent, which guarantees legal placement; a **default record** catches all other locations.",
        "ko": "**지리적 위치 라우팅**은 사용자의 국가/대륙을 기준으로 응답하므로 법적 배치를 보장합니다. **기본 레코드**가 나머지 모든 위치를 처리합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Returns several healthy records at random.",
          "ko": "정상 레코드 여러 개를 무작위로 반환합니다."
        },
        "C": {
          "en": "Splits by percentage, not location.",
          "ko": "위치가 아니라 비율로 나눕니다."
        },
        "D": {
          "en": "Latency can change, so German users might be sent elsewhere.",
          "ko": "지연은 변할 수 있어 독일 사용자가 다른 곳으로 갈 수 있습니다."
        }
      }
    },
    {
      "id": "weak3-27",
      "number": 27,
      "domain": "secure",
      "tags": [
        "Amazon RDS",
        "IAM Database Authentication",
        "Authentication"
      ],
      "question": {
        "en": "Developers connect from EC2 instances to an Amazon RDS for MySQL database using a shared password stored in code. Security wants database authentication based on IAM roles with short-lived tokens and no stored database passwords.\nWhich solution meets these requirements?",
        "ko": "개발자는 코드에 저장된 공유 암호로 EC2 인스턴스에서 Amazon RDS for MySQL 데이터베이스에 연결합니다. 보안팀은 저장된 DB 암호 없이 IAM 역할 기반의 단기 토큰으로 데이터베이스 인증을 하길 원합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use security groups to authenticate users.",
          "ko": "보안 그룹으로 사용자를 인증합니다."
        },
        {
          "k": "B",
          "en": "Store the password in an environment variable.",
          "ko": "암호를 환경 변수에 저장합니다."
        },
        {
          "k": "C",
          "en": "Enable IAM database authentication and have instances generate auth tokens with their instance role.",
          "ko": "IAM 데이터베이스 인증을 켜고 인스턴스가 인스턴스 역할로 인증 토큰을 생성하게 합니다."
        },
        {
          "k": "D",
          "en": "Enable RDS encryption at rest.",
          "ko": "RDS 저장 시 암호화를 켭니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**IAM database authentication** lets clients connect with a **15-minute auth token** generated from IAM credentials, so no DB password is stored.",
        "ko": "**IAM 데이터베이스 인증**을 쓰면 클라이언트가 IAM 자격 증명으로 생성한 **15분짜리 인증 토큰**으로 연결하므로 DB 암호를 저장할 필요가 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Network control, not authentication.",
          "ko": "네트워크 제어이며 인증이 아닙니다."
        },
        "B": {
          "en": "Still a stored password.",
          "ko": "여전히 저장된 암호입니다."
        },
        "D": {
          "en": "Unrelated to authentication.",
          "ko": "인증과 무관합니다."
        }
      }
    },
    {
      "id": "weak3-28",
      "number": 28,
      "domain": "performance",
      "tags": [
        "Amazon CloudFront",
        "Origin Shield",
        "Cache Hit Ratio"
      ],
      "question": {
        "en": "A video platform's CloudFront distribution has a global audience. The origin (a fleet of packagers in one Region) is overloaded because many regional edge caches request the same objects separately.\nWhich CloudFront feature reduces origin load the MOST?",
        "ko": "동영상 플랫폼의 CloudFront 배포에는 전 세계 시청자가 있습니다. 여러 지역 엣지 캐시가 같은 객체를 각각 요청하는 바람에 원본(한 리전의 패키저 플릿)이 과부하되고 있습니다.\n원본 부하를 가장 크게 줄이는 CloudFront 기능은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Lower the TTL to 0.",
          "ko": "TTL을 0으로 낮춥니다."
        },
        {
          "k": "B",
          "en": "Enable field-level encryption.",
          "ko": "필드 수준 암호화를 켭니다."
        },
        {
          "k": "C",
          "en": "Use signed URLs.",
          "ko": "서명된 URL을 사용합니다."
        },
        {
          "k": "D",
          "en": "Enable CloudFront Origin Shield in the Region closest to the origin.",
          "ko": "원본과 가장 가까운 리전에 CloudFront Origin Shield를 켭니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Origin Shield** adds a centralized caching layer in front of the origin so that requests from all regional edge caches are consolidated, raising the cache hit ratio and reducing origin load.",
        "ko": "**Origin Shield**는 원본 앞에 중앙 캐시 계층을 추가해 모든 지역 엣지 캐시의 요청을 하나로 모읍니다. 캐시 적중률이 높아지고 원본 부하가 줄어듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Sends every request to the origin.",
          "ko": "모든 요청을 원본으로 보냅니다."
        },
        "B": {
          "en": "Security feature.",
          "ko": "보안 기능입니다."
        },
        "C": {
          "en": "Access control, not caching.",
          "ko": "접근 제어이며 캐싱이 아닙니다."
        }
      }
    },
    {
      "id": "weak3-29",
      "number": 29,
      "domain": "cost",
      "tags": [
        "Amazon EFS",
        "EFS Lifecycle Management",
        "Infrequent Access",
        "Cost Optimization"
      ],
      "question": {
        "en": "An Amazon EFS file system stores 80 TB of project files. Most files are not accessed after 30 days, but users must still be able to open any file from the same file system path without changing applications.\nWhich solution reduces cost the MOST?",
        "ko": "Amazon EFS 파일 시스템에 프로젝트 파일 80TB가 있습니다. 대부분의 파일은 30일 이후 접근되지 않지만, 사용자는 애플리케이션 변경 없이 같은 파일 시스템 경로에서 어떤 파일이든 열 수 있어야 합니다.\n비용을 가장 크게 줄이는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move old files to S3 manually.",
          "ko": "오래된 파일을 S3로 수동으로 옮깁니다."
        },
        {
          "k": "B",
          "en": "Switch to provisioned throughput mode.",
          "ko": "프로비저닝 처리량 모드로 전환합니다."
        },
        {
          "k": "C",
          "en": "Enable EFS lifecycle management to move files to EFS Infrequent Access after 30 days (and to Archive after a longer period).",
          "ko": "EFS 수명 주기 관리를 켜서 30일 후 파일을 EFS Infrequent Access로(더 오래되면 Archive로) 옮깁니다."
        },
        {
          "k": "D",
          "en": "Copy the file system to EBS volumes.",
          "ko": "파일 시스템을 EBS 볼륨으로 복사합니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**EFS lifecycle management** transparently moves cold files to cheaper **IA/Archive** storage classes; the files stay in the same namespace and path.",
        "ko": "**EFS 수명 주기 관리**는 오래된 파일을 더 저렴한 **IA/Archive** 스토리지 클래스로 투명하게 옮깁니다. 파일은 같은 네임스페이스와 경로에 그대로 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Changes paths and requires app changes.",
          "ko": "경로가 바뀌어 앱을 변경해야 합니다."
        },
        "B": {
          "en": "Affects throughput billing, not storage.",
          "ko": "처리량 요금에만 영향을 줍니다."
        },
        "D": {
          "en": "Not shared, and more expensive.",
          "ko": "공유가 안 되고 더 비쌉니다."
        }
      }
    },
    {
      "id": "weak3-30",
      "number": 30,
      "domain": "resilient",
      "tags": [
        "Amazon Aurora",
        "Backtrack",
        "Recovery"
      ],
      "question": {
        "en": "Developers on an Aurora MySQL cluster occasionally run a bad UPDATE without a WHERE clause. The team wants to rewind the existing cluster to a moment just before the mistake within minutes, without restoring to a new cluster.\nWhich feature should be used?",
        "ko": "Aurora MySQL 클러스터의 개발자가 가끔 WHERE 절 없는 잘못된 UPDATE를 실행합니다. 팀은 새 클러스터로 복원하지 않고, 기존 클러스터를 실수 직전 시점으로 몇 분 안에 되감고 싶어 합니다.\n어떤 기능을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Aurora Global Database",
          "ko": "Aurora 글로벌 데이터베이스"
        },
        {
          "k": "B",
          "en": "Aurora cloning",
          "ko": "Aurora 복제(cloning)"
        },
        {
          "k": "C",
          "en": "Point-in-time restore",
          "ko": "특정 시점 복원"
        },
        {
          "k": "D",
          "en": "Aurora Backtrack",
          "ko": "Aurora Backtrack"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Backtrack** rewinds an Aurora MySQL cluster **in place** to a prior time within the backtrack window, typically in minutes, without creating a new cluster.",
        "ko": "**Backtrack**은 Aurora MySQL 클러스터를 새 클러스터를 만들지 않고 **그 자리에서** 백트랙 기간 내 이전 시점으로 보통 몇 분 안에 되감습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Replicates the bad UPDATE to other Regions.",
          "ko": "잘못된 UPDATE도 다른 리전으로 복제됩니다."
        },
        "B": {
          "en": "Copies the current (already broken) data.",
          "ko": "현재의(이미 망가진) 데이터를 복사합니다."
        },
        "C": {
          "en": "Creates a new cluster and takes longer.",
          "ko": "새 클러스터를 만들고 시간이 더 걸립니다."
        }
      }
    },
    {
      "id": "weak3-31",
      "number": 31,
      "domain": "performance",
      "tags": [
        "Predictive Scaling",
        "Amazon EC2 Auto Scaling",
        "Recurring Pattern"
      ],
      "question": {
        "en": "An online learning platform sees a sharp traffic increase every weekday at 8 AM when classes start. Instances take 10 minutes to become ready, so reactive scaling is always late.\nWhich solution BEST addresses this?",
        "ko": "온라인 학습 플랫폼은 수업이 시작되는 평일 오전 8시마다 트래픽이 급증합니다. 인스턴스가 준비되는 데 10분이 걸려 반응형 조정은 항상 늦습니다.\n이를 가장 잘 해결하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add a cooldown period of 30 minutes.",
          "ko": "30분의 휴지 기간을 추가합니다."
        },
        {
          "k": "B",
          "en": "Lower the CPU target to 10%.",
          "ko": "CPU 목표를 10%로 낮춥니다."
        },
        {
          "k": "C",
          "en": "Use step scaling with larger steps.",
          "ko": "더 큰 단계의 단계 조정을 사용합니다."
        },
        {
          "k": "D",
          "en": "Enable predictive scaling on the Auto Scaling group.",
          "ko": "Auto Scaling 그룹에 예측 조정을 켭니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Predictive scaling** learns daily and weekly patterns and **launches capacity ahead of** forecasted demand, so instances are ready before 8 AM.",
        "ko": "**예측 조정**은 일간·주간 패턴을 학습해 예상 수요보다 **먼저 용량을 확보**하므로 오전 8시 전에 인스턴스가 준비됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Makes scaling slower.",
          "ko": "조정이 더 느려집니다."
        },
        "B": {
          "en": "Wastes money all day and still reacts late.",
          "ko": "하루 종일 비용을 낭비하면서도 여전히 늦게 반응합니다."
        },
        "C": {
          "en": "Still reactive.",
          "ko": "여전히 반응형입니다."
        }
      }
    },
    {
      "id": "weak3-32",
      "number": 32,
      "domain": "resilient",
      "tags": [
        "AWS DMS",
        "Change Data Capture",
        "Minimal Downtime",
        "Amazon RDS"
      ],
      "question": {
        "en": "A company is moving a 2 TB on-premises MySQL database to Amazon RDS for MySQL. The business allows only 10 minutes of downtime, and the source database keeps receiving writes during the migration.\nWhich approach meets these requirements?",
        "ko": "회사는 온프레미스 2TB MySQL 데이터베이스를 Amazon RDS for MySQL로 옮기고 있습니다. 업무상 중단은 10분만 허용되며, 마이그레이션 중에도 원본 데이터베이스에는 계속 쓰기가 들어옵니다.\n이 요구 사항을 충족하는 방법은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Stop the application, run mysqldump, and import into RDS.",
          "ko": "애플리케이션을 중지하고 mysqldump를 실행한 뒤 RDS로 가져옵니다."
        },
        {
          "k": "B",
          "en": "Copy the data files with AWS DataSync.",
          "ko": "AWS DataSync로 데이터 파일을 복사합니다."
        },
        {
          "k": "C",
          "en": "Ship the database on a Snowball Edge.",
          "ko": "데이터베이스를 Snowball Edge로 배송합니다."
        },
        {
          "k": "D",
          "en": "Use AWS DMS with a full load followed by ongoing replication (CDC), then cut over when replication lag is near zero.",
          "ko": "AWS DMS로 전체 로드 후 지속적 복제(CDC)를 수행하고, 복제 지연이 거의 0일 때 전환합니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**DMS full load + CDC** copies existing data while the source stays online and then streams ongoing changes; the cutover only waits for the last changes to apply.",
        "ko": "**DMS 전체 로드 + CDC**는 원본을 온라인으로 둔 채 기존 데이터를 복사하고 이후 변경분을 계속 전송합니다. 전환 시에는 마지막 변경분 적용만 기다리면 됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Dumping and importing 2 TB takes hours of downtime.",
          "ko": "2TB 덤프와 가져오기에 몇 시간의 중단이 생깁니다."
        },
        "B": {
          "en": "Copying live database files is inconsistent and not supported for RDS.",
          "ko": "실행 중인 DB 파일 복사는 일관성이 없고 RDS에서 지원되지 않습니다."
        },
        "C": {
          "en": "Offline transfer; changes during shipping are lost.",
          "ko": "오프라인 전송이라 배송 중 변경분을 잃습니다."
        }
      }
    },
    {
      "id": "weak3-33",
      "number": 33,
      "domain": "secure",
      "tags": [
        "Amazon EC2",
        "IMDSv2",
        "Instance Metadata",
        "SSRF"
      ],
      "question": {
        "en": "After a penetration test, a company learned that a server-side request forgery (SSRF) vulnerability in a web app could be used to read EC2 instance role credentials from the instance metadata service.\nWhich change BEST mitigates this risk?",
        "ko": "침투 테스트 결과, 웹 앱의 서버 측 요청 위조(SSRF) 취약점으로 인스턴스 메타데이터 서비스에서 EC2 인스턴스 역할 자격 증명을 읽을 수 있다는 사실이 드러났습니다.\n이 위험을 가장 잘 완화하는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Move the instances to a public subnet.",
          "ko": "인스턴스를 퍼블릭 서브넷으로 옮깁니다."
        },
        {
          "k": "B",
          "en": "Enable detailed monitoring.",
          "ko": "세부 모니터링을 켭니다."
        },
        {
          "k": "C",
          "en": "Require IMDSv2 (session tokens) on all instances and set the hop limit to 1.",
          "ko": "모든 인스턴스에 IMDSv2(세션 토큰)를 필수로 하고 홉 제한을 1로 설정합니다."
        },
        {
          "k": "D",
          "en": "Remove the IAM role and store access keys on the instance.",
          "ko": "IAM 역할을 제거하고 인스턴스에 액세스 키를 저장합니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**IMDSv2** requires a session token obtained with a PUT request, which typical SSRF attacks cannot perform; a hop limit of 1 also stops forwarding from containers or proxies.",
        "ko": "**IMDSv2**는 PUT 요청으로 받은 세션 토큰이 있어야 하는데, 일반적인 SSRF 공격은 이 요청을 수행할 수 없습니다. 홉 제한 1은 컨테이너나 프록시를 통한 전달도 막습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Increases exposure.",
          "ko": "노출이 늘어납니다."
        },
        "B": {
          "en": "Monitoring metrics only.",
          "ko": "모니터링 지표일 뿐입니다."
        },
        "D": {
          "en": "Long-term keys are worse.",
          "ko": "장기 키는 더 위험합니다."
        }
      }
    },
    {
      "id": "weak3-34",
      "number": 34,
      "domain": "cost",
      "tags": [
        "Amazon S3 Storage Lens",
        "Cost Visibility",
        "AWS Organizations"
      ],
      "question": {
        "en": "A company with 120 accounts wants organization-wide visibility into S3 usage, including which buckets have the most noncurrent versions or incomplete multipart uploads, with recommendations to reduce cost.\nWhich service meets this requirement with the LEAST effort?",
        "ko": "계정 120개를 가진 회사는 이전 버전이나 완료되지 않은 멀티파트 업로드가 가장 많은 버킷을 포함해 조직 전체의 S3 사용 현황을 보고, 비용 절감 권장 사항도 받고 싶어 합니다.\n최소한의 노력으로 이를 충족하는 서비스는 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Config in each account",
          "ko": "각 계정의 AWS Config"
        },
        {
          "k": "B",
          "en": "Amazon S3 Storage Lens with an organization-level dashboard",
          "ko": "조직 수준 대시보드를 사용하는 Amazon S3 Storage Lens"
        },
        {
          "k": "C",
          "en": "S3 server access logs analyzed with Athena in each account",
          "ko": "각 계정에서 Athena로 분석하는 S3 서버 액세스 로그"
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
        "en": "**S3 Storage Lens** aggregates usage and activity metrics across all accounts and Regions in an organization and highlights cost-optimization opportunities such as noncurrent versions and incomplete multipart uploads.",
        "ko": "**S3 Storage Lens**는 조직의 모든 계정과 리전에 걸쳐 사용량·활동 지표를 모으고, 이전 버전이나 완료되지 않은 멀티파트 업로드 같은 비용 최적화 기회를 보여 줍니다."
      },
      "why_wrong": {
        "A": {
          "en": "Tracks configuration, not storage usage.",
          "ko": "구성 추적이며 스토리지 사용량이 아닙니다."
        },
        "C": {
          "en": "Heavy per-account effort.",
          "ko": "계정마다 큰 작업이 필요합니다."
        },
        "D": {
          "en": "Finds sensitive data.",
          "ko": "민감 데이터를 찾습니다."
        }
      }
    },
    {
      "id": "weak3-35",
      "number": 35,
      "domain": "secure",
      "tags": [
        "Amazon S3",
        "Object Ownership",
        "ACLs",
        "Cross-Account"
      ],
      "question": {
        "en": "Partner accounts upload objects into a company's S3 bucket. The company cannot read some of these objects because the uploading accounts own them. The company wants to own every object and stop using ACLs.\nWhat should a solutions architect do?",
        "ko": "파트너 계정이 회사의 S3 버킷에 객체를 업로드합니다. 업로드한 계정이 객체를 소유하고 있어 회사가 일부 객체를 읽을 수 없습니다. 회사는 모든 객체를 소유하고 ACL 사용을 중단하고 싶어 합니다.\n무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable S3 Versioning.",
          "ko": "S3 버전 관리를 켭니다."
        },
        {
          "k": "B",
          "en": "Set S3 Object Ownership to Bucket owner enforced.",
          "ko": "S3 객체 소유권을 버킷 소유자 적용(Bucket owner enforced)으로 설정합니다."
        },
        {
          "k": "C",
          "en": "Ask partners to send objects by email.",
          "ko": "파트너에게 객체를 이메일로 보내 달라고 요청합니다."
        },
        {
          "k": "D",
          "en": "Enable S3 Requester Pays.",
          "ko": "S3 요청자 지불을 켭니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Bucket owner enforced** disables ACLs and makes the bucket owner **own every object automatically**, with access controlled only by policies.",
        "ko": "**버킷 소유자 적용**은 ACL을 비활성화하고 버킷 소유자가 **모든 객체를 자동으로 소유**하게 하며, 접근은 정책으로만 제어합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Unrelated to ownership.",
          "ko": "소유권과 무관합니다."
        },
        "C": {
          "en": "Not a technical solution.",
          "ko": "기술적 해결책이 아닙니다."
        },
        "D": {
          "en": "Shifts request costs; not ownership.",
          "ko": "요청 비용 부담 주체만 바꿉니다."
        }
      }
    },
    {
      "id": "weak3-36",
      "number": 36,
      "domain": "resilient",
      "tags": [
        "Amazon RDS",
        "Point-in-Time Recovery",
        "Automated Backups"
      ],
      "question": {
        "en": "At 14:05 an engineer accidentally deleted a critical table in an Amazon RDS for PostgreSQL database that has automated backups enabled. The team needs the data as it was at 14:04.\nWhat should a solutions architect do?",
        "ko": "14시 05분에 엔지니어가 자동 백업이 켜진 Amazon RDS for PostgreSQL 데이터베이스의 중요한 테이블을 실수로 삭제했습니다. 팀은 14시 04분 시점의 데이터가 필요합니다.\n무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Perform a point-in-time restore to 14:04, which creates a new DB instance, and recover the table from it.",
          "ko": "14시 04분으로 특정 시점 복원을 수행해 새 DB 인스턴스를 만들고, 거기서 테이블을 복구합니다."
        },
        {
          "k": "B",
          "en": "Promote the read replica.",
          "ko": "읽기 전용 복제본을 승격합니다."
        },
        {
          "k": "C",
          "en": "Fail over the Multi-AZ standby.",
          "ko": "다중 AZ 대기 인스턴스로 장애 조치합니다."
        },
        {
          "k": "D",
          "en": "Restore the latest daily snapshot in place.",
          "ko": "최신 일일 스냅샷을 그 자리에 복원합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Automated backups plus transaction logs allow **point-in-time restore** to any second within the retention period (typically up to about 5 minutes ago). The restore always creates a **new instance**.",
        "ko": "자동 백업과 트랜잭션 로그로 보존 기간 내 원하는 초 시점(보통 약 5분 전까지)으로 **특정 시점 복원**을 할 수 있습니다. 복원은 항상 **새 인스턴스**를 만듭니다."
      },
      "why_wrong": {
        "B": {
          "en": "The replica already replicated the DROP.",
          "ko": "복제본에도 DROP이 이미 복제되었습니다."
        },
        "C": {
          "en": "The standby is synchronous, so the table is gone there too.",
          "ko": "대기 인스턴스는 동기식이라 거기서도 테이블이 사라졌습니다."
        },
        "D": {
          "en": "Loses everything since the snapshot, and RDS cannot restore in place.",
          "ko": "스냅샷 이후 데이터를 모두 잃고, RDS는 그 자리에 복원할 수 없습니다."
        }
      }
    },
    {
      "id": "weak3-37",
      "number": 37,
      "domain": "secure",
      "tags": [
        "Amazon SNS",
        "KMS",
        "S3 Event Notifications",
        "Encryption"
      ],
      "question": {
        "en": "A company enabled SSE-KMS with a customer managed key on an SNS topic. Since then, S3 event notifications configured to publish to the topic have stopped arriving.\nWhat must be changed?",
        "ko": "회사는 SNS 주제에 고객 관리형 키로 SSE-KMS를 켰습니다. 그 이후 이 주제로 게시하도록 구성된 S3 이벤트 알림이 도착하지 않습니다.\n무엇을 바꿔야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Disable S3 default encryption on the bucket.",
          "ko": "버킷의 S3 기본 암호화를 끕니다."
        },
        {
          "k": "B",
          "en": "Add a statement to the KMS key policy that allows the s3.amazonaws.com service principal to use kms:GenerateDataKey and kms:Decrypt.",
          "ko": "KMS 키 정책에 s3.amazonaws.com 서비스 주체가 kms:GenerateDataKey와 kms:Decrypt를 사용하도록 허용하는 문을 추가합니다."
        },
        {
          "k": "C",
          "en": "Enable S3 Transfer Acceleration.",
          "ko": "S3 Transfer Acceleration을 켭니다."
        },
        {
          "k": "D",
          "en": "Use the AWS managed key alias/aws/sns.",
          "ko": "AWS 관리형 키 alias/aws/sns를 사용합니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "To publish to an encrypted topic, the **publishing service (S3) needs permission on the KMS key**. Only a **customer managed key** policy can grant this; the AWS managed SNS key cannot.",
        "ko": "암호화된 주제에 게시하려면 **게시하는 서비스(S3)가 KMS 키 사용 권한**을 가져야 합니다. 이 권한은 **고객 관리형 키** 정책에서만 줄 수 있고, AWS 관리형 SNS 키로는 줄 수 없습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Bucket encryption is unrelated to SNS publishing.",
          "ko": "버킷 암호화는 SNS 게시와 무관합니다."
        },
        "C": {
          "en": "Unrelated.",
          "ko": "무관합니다."
        },
        "D": {
          "en": "The AWS managed key policy cannot be edited to allow S3.",
          "ko": "AWS 관리형 키 정책은 S3를 허용하도록 수정할 수 없습니다."
        }
      }
    },
    {
      "id": "weak3-38",
      "number": 38,
      "domain": "performance",
      "tags": [
        "AWS Glue",
        "Data Catalog",
        "Amazon Athena",
        "Data Lake",
        "Choose two"
      ],
      "question": {
        "en": "New datasets land in an S3 data lake every day with evolving schemas. Analysts want to query them with SQL in Amazon Athena without manually defining table schemas or managing servers.\nWhich TWO actions meet these requirements? (Choose two.)",
        "ko": "S3 데이터 레이크에 스키마가 계속 바뀌는 새 데이터 세트가 매일 들어옵니다. 분석가는 테이블 스키마를 수동으로 정의하거나 서버를 관리하지 않고 Amazon Athena에서 SQL로 조회하고 싶어 합니다.\n이 요구 사항을 충족하는 두 가지 작업은 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Run a Hive metastore on EC2.",
          "ko": "EC2에서 Hive 메타스토어를 실행합니다."
        },
        {
          "k": "B",
          "en": "Schedule an AWS Glue crawler to infer schemas and update the AWS Glue Data Catalog.",
          "ko": "AWS Glue 크롤러를 예약 실행해 스키마를 추론하고 AWS Glue 데이터 카탈로그를 갱신합니다."
        },
        {
          "k": "C",
          "en": "Load every dataset into Amazon RDS first.",
          "ko": "모든 데이터 세트를 먼저 Amazon RDS에 로드합니다."
        },
        {
          "k": "D",
          "en": "Write DDL statements by hand every day.",
          "ko": "매일 DDL 문을 직접 작성합니다."
        },
        {
          "k": "E",
          "en": "Query the cataloged tables with Amazon Athena.",
          "ko": "카탈로그에 등록된 테이블을 Amazon Athena로 조회합니다."
        }
      ],
      "answer": [
        "B",
        "E"
      ],
      "explanation": {
        "en": "A **Glue crawler** discovers schemas and partitions and keeps the **Data Catalog** current; **Athena** uses that catalog to query S3 directly with SQL.",
        "ko": "**Glue 크롤러**는 스키마와 파티션을 찾아 **데이터 카탈로그**를 최신으로 유지하고, **Athena**는 그 카탈로그로 S3를 SQL로 직접 조회합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Server to manage.",
          "ko": "관리할 서버가 생깁니다."
        },
        "C": {
          "en": "Adds servers and loading work.",
          "ko": "서버와 로드 작업이 늘어납니다."
        },
        "D": {
          "en": "Manual work the requirement excludes.",
          "ko": "요구 사항이 배제한 수동 작업입니다."
        }
      }
    },
    {
      "id": "weak3-39",
      "number": 39,
      "domain": "secure",
      "tags": [
        "AWS Directory Service",
        "AWS Managed Microsoft AD",
        "Active Directory",
        "Trust"
      ],
      "question": {
        "en": "Windows applications on EC2 require Active Directory authentication with Kerberos and Group Policy. Users exist in the on-premises AD. The applications must keep authenticating AWS-hosted service accounts even if the on-premises connection fails.\nWhich solution meets these requirements?",
        "ko": "EC2의 Windows 애플리케이션은 Kerberos와 그룹 정책을 사용하는 Active Directory 인증이 필요합니다. 사용자는 온프레미스 AD에 있습니다. 온프레미스 연결이 끊겨도 AWS에 있는 서비스 계정은 계속 인증되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon Cognito user pool",
          "ko": "Amazon Cognito 사용자 풀"
        },
        {
          "k": "B",
          "en": "Simple AD",
          "ko": "Simple AD"
        },
        {
          "k": "C",
          "en": "AWS Managed Microsoft AD in the VPC with a forest trust to the on-premises AD",
          "ko": "온프레미스 AD와 포리스트 트러스트를 맺은 VPC 내 AWS Managed Microsoft AD"
        },
        {
          "k": "D",
          "en": "AD Connector pointing to the on-premises domain controllers",
          "ko": "온프레미스 도메인 컨트롤러를 가리키는 AD Connector"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS Managed Microsoft AD** is a real AD in AWS (Kerberos, GPO) that keeps working if the link drops, and a **trust** lets on-premises users access AWS resources.",
        "ko": "**AWS Managed Microsoft AD**는 AWS에서 실행되는 실제 AD(Kerberos, GPO 지원)라 연결이 끊겨도 동작하며, **트러스트**로 온프레미스 사용자도 AWS 리소스에 접근할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "For app users, not Windows domain auth.",
          "ko": "앱 사용자용이며 Windows 도메인 인증이 아닙니다."
        },
        "B": {
          "en": "Limited Samba-based directory; no trusts.",
          "ko": "기능이 제한된 Samba 기반이며 트러스트를 지원하지 않습니다."
        },
        "D": {
          "en": "A proxy only; nothing authenticates when the link is down.",
          "ko": "프록시일 뿐이라 연결이 끊기면 인증이 안 됩니다."
        }
      }
    },
    {
      "id": "weak3-40",
      "number": 40,
      "domain": "cost",
      "tags": [
        "S3 Glacier Flexible Retrieval",
        "Bulk Retrieval",
        "Cost Optimization"
      ],
      "question": {
        "en": "A company needs to restore 300 TB of archived data from S3 Glacier Flexible Retrieval for an audit that starts in one week.\nWhich retrieval option is MOST cost-effective?",
        "ko": "회사는 1주일 후 시작되는 감사를 위해 S3 Glacier Flexible Retrieval에 보관된 300TB 데이터를 복원해야 합니다.\n가장 비용 효율적인 조회 옵션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Expedited retrieval",
          "ko": "신속(Expedited) 조회"
        },
        {
          "k": "B",
          "en": "Bulk retrieval",
          "ko": "대량(Bulk) 조회"
        },
        {
          "k": "C",
          "en": "Copy the data to S3 Standard first with S3 Replication",
          "ko": "S3 복제로 먼저 S3 Standard에 복사"
        },
        {
          "k": "D",
          "en": "Standard retrieval",
          "ko": "표준(Standard) 조회"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Bulk retrievals** are free for Glacier Flexible Retrieval and complete within 5–12 hours, which easily fits a one-week window.",
        "ko": "Glacier Flexible Retrieval의 **대량 조회**는 무료이며 5~12시간 안에 완료되므로 1주일 일정에 충분합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Most expensive; for urgent needs.",
          "ko": "가장 비싸며 긴급할 때 씁니다."
        },
        "C": {
          "en": "Archived objects must be restored first; replication does not avoid retrieval.",
          "ko": "보관된 객체는 먼저 복원해야 하며 복제로 조회를 피할 수 없습니다."
        },
        "D": {
          "en": "Costs more than bulk and is not needed.",
          "ko": "대량 조회보다 비싸고 필요 없습니다."
        }
      }
    },
    {
      "id": "weak3-41",
      "number": 41,
      "domain": "resilient",
      "tags": [
        "Disaster Recovery",
        "Backup and Restore",
        "RTO",
        "RPO"
      ],
      "question": {
        "en": "An internal reporting application has an RTO of 24 hours and an RPO of 24 hours. Management wants a cross-Region DR strategy with the LOWEST possible cost.\nWhich DR strategy should be used?",
        "ko": "사내 보고 애플리케이션의 RTO는 24시간, RPO는 24시간입니다. 경영진은 비용이 가장 낮은 리전 간 DR 전략을 원합니다.\n어떤 DR 전략을 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Multi-site active/active",
          "ko": "다중 사이트 액티브/액티브"
        },
        {
          "k": "B",
          "en": "Warm standby",
          "ko": "웜 스탠바이"
        },
        {
          "k": "C",
          "en": "Backup and restore with daily backups copied to the DR Region and infrastructure as code",
          "ko": "DR 리전으로 일일 백업을 복사하고 코드형 인프라를 쓰는 백업 및 복원"
        },
        {
          "k": "D",
          "en": "Pilot light",
          "ko": "파일럿 라이트"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "With hours-long RTO/RPO, **backup and restore** is the cheapest strategy: nothing runs in the DR Region until needed; IaC rebuilds the stack and data is restored from copied backups.",
        "ko": "RTO/RPO가 몇 시간 단위라면 **백업 및 복원**이 가장 저렴합니다. 필요할 때까지 DR 리전에서 아무것도 실행하지 않고, IaC로 스택을 다시 만들고 복사해 둔 백업으로 데이터를 복원합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Most expensive; for near-zero RTO.",
          "ko": "가장 비싸며 RTO가 거의 0일 때 씁니다."
        },
        "B": {
          "en": "Runs a scaled-down full stack continuously.",
          "ko": "축소된 전체 스택을 계속 실행합니다."
        },
        "D": {
          "en": "Keeps core databases running; costs more than needed here.",
          "ko": "핵심 DB를 계속 실행하므로 이 경우 필요 이상으로 비쌉니다."
        }
      }
    },
    {
      "id": "weak3-42",
      "number": 42,
      "domain": "cost",
      "tags": [
        "Amazon EBS",
        "Elastic IP",
        "Unused Resources",
        "Cost Optimization",
        "Choose two"
      ],
      "question": {
        "en": "A cost review shows charges for resources that no one uses after many short-lived test environments were torn down.\nWhich TWO resources are MOST likely still generating charges and should be cleaned up? (Choose two.)",
        "ko": "비용 검토 결과, 단기 테스트 환경을 많이 정리한 뒤에도 아무도 쓰지 않는 리소스에 요금이 나오고 있습니다.\n요금이 계속 발생하고 있을 가능성이 가장 높아 정리해야 할 리소스 두 가지는 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Empty security groups",
          "ko": "비어 있는 보안 그룹"
        },
        {
          "k": "B",
          "en": "Stopped instances' instance-hour charges",
          "ko": "중지된 인스턴스의 인스턴스 시간 요금"
        },
        {
          "k": "C",
          "en": "Unattached (available) EBS volumes left after instance termination",
          "ko": "인스턴스 종료 후 남은, 연결되지 않은(available) EBS 볼륨"
        },
        {
          "k": "D",
          "en": "Public IPv4 addresses, including Elastic IPs that are no longer associated with running instances",
          "ko": "실행 중인 인스턴스에 더 이상 연결되지 않은 탄력적 IP를 포함한 퍼블릭 IPv4 주소"
        },
        {
          "k": "E",
          "en": "IAM roles",
          "ko": "IAM 역할"
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": {
        "en": "**Unattached EBS volumes** keep billing for storage, and **public IPv4 addresses (including idle Elastic IPs)** are billed hourly. Tools such as Trusted Advisor or Cost Optimization Hub can find them.",
        "ko": "**연결되지 않은 EBS 볼륨**은 스토리지 요금이 계속 나오고, **퍼블릭 IPv4 주소(유휴 탄력적 IP 포함)**는 시간당 과금됩니다. Trusted Advisor나 Cost Optimization Hub로 찾을 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Security groups are free.",
          "ko": "보안 그룹은 무료입니다."
        },
        "B": {
          "en": "Stopped instances are not billed for instance hours (their EBS is).",
          "ko": "중지된 인스턴스는 인스턴스 시간 요금이 없습니다(EBS 요금만 있음)."
        },
        "E": {
          "en": "IAM is free.",
          "ko": "IAM은 무료입니다."
        }
      }
    },
    {
      "id": "weak3-43",
      "number": 43,
      "domain": "performance",
      "tags": [
        "Amazon ECS",
        "Service Auto Scaling",
        "Amazon SQS",
        "Backlog per Task"
      ],
      "question": {
        "en": "ECS tasks on Fargate process jobs from an SQS queue. Each task can process about 10 messages per minute, and the business wants the backlog cleared within about 5 minutes regardless of volume.\nWhich scaling approach is MOST appropriate?",
        "ko": "Fargate의 ECS 작업이 SQS 대기열의 작업을 처리합니다. 작업 하나는 분당 약 10개의 메시지를 처리할 수 있고, 업무상 양과 관계없이 약 5분 안에 백로그를 처리하기를 원합니다.\n가장 적절한 조정 방식은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Scheduled scaling every hour",
          "ko": "매시간 예약 조정"
        },
        {
          "k": "B",
          "en": "A fixed desired count of 2 tasks",
          "ko": "고정된 원하는 작업 수 2"
        },
        {
          "k": "C",
          "en": "Target tracking on a custom backlog-per-task metric (ApproximateNumberOfMessagesVisible divided by running tasks) with a target of about 50",
          "ko": "목표 약 50의 사용자 지정 작업당 백로그 지표(ApproximateNumberOfMessagesVisible ÷ 실행 중 작업 수) 목표 추적"
        },
        {
          "k": "D",
          "en": "Target tracking on the service's average CPU utilization",
          "ko": "서비스 평균 CPU 사용률 목표 추적"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "Scaling on **backlog per task** ties capacity to queue depth: 10 msg/min × 5 min ≈ **50 messages per task** as the target, so the service grows or shrinks with the queue.",
        "ko": "**작업당 백로그**로 조정하면 용량이 대기열 길이에 연동됩니다. 분당 10개 × 5분 ≈ **작업당 50개**를 목표로 하면 대기열에 따라 서비스가 늘고 줄어듭니다."
      },
      "why_wrong": {
        "A": {
          "en": "Not tied to actual demand.",
          "ko": "실제 수요와 연결되지 않습니다."
        },
        "B": {
          "en": "Cannot keep up with volume changes.",
          "ko": "양의 변화를 따라가지 못합니다."
        },
        "D": {
          "en": "CPU may not reflect queue depth.",
          "ko": "CPU는 대기열 길이를 반영하지 못할 수 있습니다."
        }
      }
    },
    {
      "id": "weak3-44",
      "number": 44,
      "domain": "performance",
      "tags": [
        "Amazon MQ",
        "ActiveMQ",
        "JMS",
        "Migration"
      ],
      "question": {
        "en": "A company is migrating an on-premises Java application that uses JMS with Apache ActiveMQ over the AMQP and STOMP protocols. It wants a managed broker on AWS without rewriting the messaging code.\nWhich service should be used?",
        "ko": "회사는 AMQP와 STOMP 프로토콜로 Apache ActiveMQ의 JMS를 사용하는 온프레미스 Java 애플리케이션을 마이그레이션하고 있습니다. 메시징 코드를 다시 쓰지 않고 AWS의 관리형 브로커를 원합니다.\n어떤 서비스를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon SQS",
          "ko": "Amazon SQS"
        },
        {
          "k": "B",
          "en": "Amazon Kinesis Data Streams",
          "ko": "Amazon Kinesis Data Streams"
        },
        {
          "k": "C",
          "en": "Amazon SNS",
          "ko": "Amazon SNS"
        },
        {
          "k": "D",
          "en": "Amazon MQ for ActiveMQ",
          "ko": "Amazon MQ for ActiveMQ"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**Amazon MQ** is a managed ActiveMQ/RabbitMQ broker that supports standard protocols (JMS, AMQP, STOMP, MQTT, OpenWire), so existing code works unchanged.",
        "ko": "**Amazon MQ**는 표준 프로토콜(JMS, AMQP, STOMP, MQTT, OpenWire)을 지원하는 관리형 ActiveMQ/RabbitMQ 브로커라 기존 코드를 그대로 쓸 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Proprietary API; code must change.",
          "ko": "고유 API라 코드를 바꿔야 합니다."
        },
        "B": {
          "en": "Streaming API; code must change.",
          "ko": "스트리밍 API라 코드를 바꿔야 합니다."
        },
        "C": {
          "en": "Pub/sub with a proprietary API.",
          "ko": "고유 API의 게시/구독 서비스입니다."
        }
      }
    },
    {
      "id": "weak3-45",
      "number": 45,
      "domain": "resilient",
      "tags": [
        "AWS DMS",
        "AWS SCT",
        "Database Migration",
        "Heterogeneous Migration",
        "Choose two"
      ],
      "question": {
        "en": "A company wants to migrate an on-premises Oracle database to Amazon Aurora PostgreSQL. The schema includes stored procedures, and the database must stay online during migration with only minutes of downtime at cutover.\nWhich TWO services should be used? (Choose two.)",
        "ko": "회사는 온프레미스 Oracle 데이터베이스를 Amazon Aurora PostgreSQL로 마이그레이션하려 합니다. 스키마에는 저장 프로시저가 있으며, 마이그레이션 중에도 데이터베이스는 온라인이어야 하고 전환 시 중단은 몇 분이어야 합니다.\n어떤 두 서비스를 사용해야 합니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS Database Migration Service with full load and change data capture (CDC)",
          "ko": "전체 로드와 변경 데이터 캡처(CDC)를 쓰는 AWS Database Migration Service"
        },
        {
          "k": "B",
          "en": "AWS Application Migration Service",
          "ko": "AWS Application Migration Service"
        },
        {
          "k": "C",
          "en": "AWS DataSync",
          "ko": "AWS DataSync"
        },
        {
          "k": "D",
          "en": "AWS Schema Conversion Tool (or DMS Schema Conversion) to convert the schema and code",
          "ko": "스키마와 코드를 변환하는 AWS Schema Conversion Tool(또는 DMS 스키마 변환)"
        },
        {
          "k": "E",
          "en": "AWS Snowball Edge",
          "ko": "AWS Snowball Edge"
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "For **heterogeneous** migrations, **SCT/DMS Schema Conversion** converts schema and procedural code, and **DMS full load + CDC** copies data and keeps it in sync until a short cutover.",
        "ko": "**이기종** 마이그레이션에서는 **SCT/DMS 스키마 변환**이 스키마와 프로시저 코드를 변환하고, **DMS 전체 로드 + CDC**가 데이터를 복사하며 짧은 전환 시점까지 동기화합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Rehosts servers; does not convert Oracle to PostgreSQL.",
          "ko": "서버 리호스팅이며 Oracle을 PostgreSQL로 변환하지 않습니다."
        },
        "C": {
          "en": "Copies files, not database changes.",
          "ko": "파일 복사이며 DB 변경분이 아닙니다."
        },
        "E": {
          "en": "Offline transfer; no ongoing sync.",
          "ko": "오프라인 전송이라 지속 동기화가 없습니다."
        }
      }
    },
    {
      "id": "weak3-46",
      "number": 46,
      "domain": "secure",
      "tags": [
        "AWS Lambda",
        "VPC",
        "NAT Gateway",
        "Private Subnet",
        "Choose two"
      ],
      "question": {
        "en": "A Lambda function must query an RDS database in private subnets and also call a public third-party API on the internet. Currently the function is attached to the VPC and the API calls time out.\nWhich TWO configurations are required? (Choose two.)",
        "ko": "Lambda 함수가 프라이빗 서브넷의 RDS 데이터베이스를 조회하면서 인터넷의 공개 타사 API도 호출해야 합니다. 현재 함수는 VPC에 연결되어 있고 API 호출이 시간 초과됩니다.\n필요한 구성 두 가지는 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Attach the Lambda function to private subnets.",
          "ko": "Lambda 함수를 프라이빗 서브넷에 연결합니다."
        },
        {
          "k": "B",
          "en": "Attach the Lambda function to public subnets so it gets a public IP.",
          "ko": "공인 IP를 받도록 Lambda 함수를 퍼블릭 서브넷에 연결합니다."
        },
        {
          "k": "C",
          "en": "Route 0.0.0.0/0 from those private subnets to a NAT gateway in a public subnet.",
          "ko": "해당 프라이빗 서브넷의 0.0.0.0/0 경로를 퍼블릭 서브넷의 NAT 게이트웨이로 보냅니다."
        },
        {
          "k": "D",
          "en": "Create a gateway VPC endpoint for the third-party API.",
          "ko": "타사 API용 게이트웨이 VPC 엔드포인트를 만듭니다."
        },
        {
          "k": "E",
          "en": "Add an inbound rule for 0.0.0.0/0 to the Lambda security group.",
          "ko": "Lambda 보안 그룹에 0.0.0.0/0 인바운드 규칙을 추가합니다."
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": {
        "en": "VPC-attached Lambda functions **never get public IPs**, so internet access must go through a **NAT gateway** from **private subnets**.",
        "ko": "VPC에 연결된 Lambda 함수는 **공인 IP를 받지 못하므로**, 인터넷 접근은 **프라이빗 서브넷**에서 **NAT 게이트웨이**를 거쳐야 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Lambda ENIs never receive public IPs, even in public subnets.",
          "ko": "Lambda ENI는 퍼블릭 서브넷에서도 공인 IP를 받지 않습니다."
        },
        "D": {
          "en": "Gateway endpoints exist only for S3 and DynamoDB.",
          "ko": "게이트웨이 엔드포인트는 S3와 DynamoDB만 있습니다."
        },
        "E": {
          "en": "Outbound calls don't need inbound rules.",
          "ko": "아웃바운드 호출에는 인바운드 규칙이 필요 없습니다."
        }
      }
    },
    {
      "id": "weak3-47",
      "number": 47,
      "domain": "secure",
      "tags": [
        "AWS Control Tower",
        "Landing Zone",
        "Multi-Account",
        "Governance"
      ],
      "question": {
        "en": "A startup is about to create its first 15 AWS accounts. It wants a well-architected multi-account environment with centralized logging, a security audit account, account vending, and preventive and detective guardrails, set up as quickly as possible.\nWhich solution meets these requirements?",
        "ko": "스타트업이 첫 AWS 계정 15개를 만들려고 합니다. 중앙 로깅, 보안 감사 계정, 계정 발급, 예방·탐지 가드레일을 갖춘 잘 설계된 다중 계정 환경을 가능한 빨리 구성하고 싶어 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Set up AWS Control Tower to create a landing zone and use Account Factory for new accounts.",
          "ko": "AWS Control Tower로 랜딩 존을 만들고 새 계정은 Account Factory로 생성합니다."
        },
        {
          "k": "B",
          "en": "Use a single account with many IAM users.",
          "ko": "많은 IAM 사용자를 둔 단일 계정을 사용합니다."
        },
        {
          "k": "C",
          "en": "Create accounts manually and copy IAM policies between them.",
          "ko": "계정을 수동으로 만들고 계정 간에 IAM 정책을 복사합니다."
        },
        {
          "k": "D",
          "en": "Use AWS Elastic Beanstalk environments per team.",
          "ko": "팀별 AWS Elastic Beanstalk 환경을 사용합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Control Tower** automates a landing zone on Organizations with log archive and audit accounts, guardrails (controls), and **Account Factory** for governed account vending.",
        "ko": "**Control Tower**는 Organizations 기반 랜딩 존을 로그 보관·감사 계정, 가드레일(컨트롤)과 함께 자동 구성하고, **Account Factory**로 통제된 계정 발급을 제공합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Not multi-account; weak isolation.",
          "ko": "다중 계정이 아니며 격리가 약합니다."
        },
        "C": {
          "en": "Slow, inconsistent, and no guardrails.",
          "ko": "느리고 일관성이 없으며 가드레일이 없습니다."
        },
        "D": {
          "en": "Application deployment, not account governance.",
          "ko": "애플리케이션 배포 서비스이며 계정 거버넌스가 아닙니다."
        }
      }
    },
    {
      "id": "weak3-48",
      "number": 48,
      "domain": "cost",
      "tags": [
        "Amazon Redshift Serverless",
        "Intermittent Workload",
        "Data Warehouse",
        "Cost Optimization"
      ],
      "question": {
        "en": "A marketing team runs data warehouse queries for about 2 hours per day at unpredictable times. The company currently pays for a provisioned Redshift cluster that runs 24/7.\nWhich solution is MOST cost-effective while keeping Redshift SQL compatibility?",
        "ko": "마케팅팀은 예측할 수 없는 시간에 하루 약 2시간 데이터 웨어하우스 쿼리를 실행합니다. 회사는 현재 24시간 실행되는 프로비저닝된 Redshift 클러스터 비용을 내고 있습니다.\nRedshift SQL 호환성을 유지하면서 가장 비용 효율적인 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Migrate to Amazon Redshift Serverless.",
          "ko": "Amazon Redshift Serverless로 마이그레이션합니다."
        },
        {
          "k": "B",
          "en": "Move to Amazon RDS for PostgreSQL.",
          "ko": "Amazon RDS for PostgreSQL로 옮깁니다."
        },
        {
          "k": "C",
          "en": "Purchase Reserved Nodes.",
          "ko": "예약 노드를 구매합니다."
        },
        {
          "k": "D",
          "en": "Add more nodes to finish faster.",
          "ko": "노드를 더 추가해 빨리 끝냅니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Redshift Serverless** charges only for compute (RPU-hours) while queries run and scales automatically, which suits intermittent, unpredictable usage.",
        "ko": "**Redshift Serverless**는 쿼리가 실행될 때의 컴퓨팅(RPU-시간)에만 과금하고 자동으로 확장되므로, 간헐적이고 예측할 수 없는 사용에 적합합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Not a data warehouse; loses Redshift features.",
          "ko": "데이터 웨어하우스가 아니며 Redshift 기능을 잃습니다."
        },
        "C": {
          "en": "Still pays for 24/7 capacity.",
          "ko": "여전히 24시간 용량 비용을 냅니다."
        },
        "D": {
          "en": "More always-on capacity.",
          "ko": "상시 용량이 늘어납니다."
        }
      }
    },
    {
      "id": "weak3-49",
      "number": 49,
      "domain": "resilient",
      "tags": [
        "AWS Snowball Edge",
        "Data Migration",
        "Limited Bandwidth"
      ],
      "question": {
        "en": "A company must move 600 TB from its data center to Amazon S3 within 4 weeks. Its internet connection is 200 Mbps and is heavily used during business hours.\nWhich solution meets this deadline MOST cost-effectively?",
        "ko": "회사는 데이터 센터의 600TB를 4주 안에 Amazon S3로 옮겨야 합니다. 인터넷 연결은 200Mbps이며 업무 시간에 사용량이 많습니다.\n마감을 가장 비용 효율적으로 맞추는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Use S3 Transfer Acceleration.",
          "ko": "S3 Transfer Acceleration을 사용합니다."
        },
        {
          "k": "B",
          "en": "Use AWS DataSync over the internet connection.",
          "ko": "인터넷 연결로 AWS DataSync를 사용합니다."
        },
        {
          "k": "C",
          "en": "Order multiple AWS Snowball Edge Storage Optimized devices.",
          "ko": "AWS Snowball Edge Storage Optimized 디바이스를 여러 대 주문합니다."
        },
        {
          "k": "D",
          "en": "Set up a new 10 Gbps Direct Connect connection.",
          "ko": "새 10Gbps Direct Connect 연결을 구성합니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "At 200 Mbps (~2 TB/day at best), 600 TB would take about 300 days. **Snowball Edge** devices ship data physically and finish in weeks.",
        "ko": "200Mbps(최대 하루 약 2TB)로는 600TB에 약 300일이 걸립니다. **Snowball Edge** 디바이스로 데이터를 물리적으로 배송하면 몇 주 안에 끝납니다."
      },
      "why_wrong": {
        "A": {
          "en": "Does not add bandwidth.",
          "ko": "대역폭을 늘리지 않습니다."
        },
        "B": {
          "en": "Bandwidth is far too low.",
          "ko": "대역폭이 턱없이 부족합니다."
        },
        "D": {
          "en": "Takes weeks to months to provision and is expensive for a one-time move.",
          "ko": "개통에 몇 주~몇 달이 걸리고 일회성 이전에는 비쌉니다."
        }
      }
    },
    {
      "id": "weak3-50",
      "number": 50,
      "domain": "performance",
      "tags": [
        "Amazon EC2 Auto Scaling",
        "Target Tracking",
        "Application Load Balancer",
        "Scaling Policy"
      ],
      "question": {
        "en": "A web application behind an ALB is I/O bound; CPU stays low even when response times degrade. Load tests show each instance handles about 1,000 requests per minute well.\nWhich scaling policy is MOST appropriate?",
        "ko": "ALB 뒤의 웹 애플리케이션은 I/O 집약적이라 응답 시간이 나빠져도 CPU는 낮게 유지됩니다. 부하 테스트 결과 인스턴스당 분당 약 1,000건을 잘 처리합니다.\n가장 적절한 조정 정책은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Target tracking on ALBRequestCountPerTarget at about 1,000",
          "ko": "ALBRequestCountPerTarget 약 1,000 목표 추적"
        },
        {
          "k": "B",
          "en": "Target tracking on average CPU utilization at 50%",
          "ko": "평균 CPU 사용률 50% 목표 추적"
        },
        {
          "k": "C",
          "en": "Simple scaling on NetworkIn",
          "ko": "NetworkIn 기준 단순 조정"
        },
        {
          "k": "D",
          "en": "Scheduled scaling at midnight",
          "ko": "자정 예약 조정"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "When CPU doesn't reflect load, scale on the metric that does. **ALBRequestCountPerTarget** target tracking keeps each instance near its tested capacity.",
        "ko": "CPU가 부하를 반영하지 못하면 부하를 반영하는 지표로 조정해야 합니다. **ALBRequestCountPerTarget** 목표 추적은 각 인스턴스를 테스트한 처리량 근처로 유지합니다."
      },
      "why_wrong": {
        "B": {
          "en": "CPU stays low, so it would never scale.",
          "ko": "CPU가 낮게 유지되어 확장되지 않습니다."
        },
        "C": {
          "en": "Coarse, slower to react, and not tied to request capacity.",
          "ko": "대략적이고 반응이 느리며 요청 처리량과 연결되지 않습니다."
        },
        "D": {
          "en": "Doesn't respond to actual load.",
          "ko": "실제 부하에 반응하지 않습니다."
        }
      }
    },
    {
      "id": "weak3-51",
      "number": 51,
      "domain": "resilient",
      "tags": [
        "Amazon API Gateway",
        "Amazon SQS",
        "Buffering",
        "Decoupling",
        "Choose two"
      ],
      "question": {
        "en": "A ticketing API on API Gateway invokes a Lambda function that writes to a database. During ticket launches, traffic spikes 50x and the database is overwhelmed, causing failed requests. Requests can be processed within a few minutes, but none may be lost.\nWhich TWO changes meet these requirements? (Choose two.)",
        "ko": "API Gateway의 티켓 API가 데이터베이스에 쓰는 Lambda 함수를 호출합니다. 티켓 오픈 시 트래픽이 50배로 급증해 데이터베이스가 과부하되고 요청이 실패합니다. 요청은 몇 분 안에만 처리되면 되지만 하나도 잃으면 안 됩니다.\n이 요구 사항을 충족하는 변경 두 가지는 무엇입니까? (2개 선택)"
      },
      "options": [
        {
          "k": "A",
          "en": "Integrate API Gateway directly with an Amazon SQS queue to accept requests.",
          "ko": "API Gateway를 Amazon SQS 대기열과 직접 통합하여 요청을 받습니다."
        },
        {
          "k": "B",
          "en": "Disable API Gateway throttling.",
          "ko": "API Gateway 스로틀링을 끕니다."
        },
        {
          "k": "C",
          "en": "Add more API Gateway stages.",
          "ko": "API Gateway 스테이지를 더 추가합니다."
        },
        {
          "k": "D",
          "en": "Have a Lambda function consume the queue with a batch size and maximum concurrency that the database can handle.",
          "ko": "데이터베이스가 감당할 수 있는 배치 크기와 최대 동시성으로 Lambda 함수가 대기열을 소비하게 합니다."
        },
        {
          "k": "E",
          "en": "Increase the Lambda timeout to 15 minutes.",
          "ko": "Lambda 제한 시간을 15분으로 늘립니다."
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": {
        "en": "An **SQS queue absorbs the spike** durably, and the **consumer's limited concurrency** drains it at a rate the database can sustain — load leveling without losing requests.",
        "ko": "**SQS 대기열이 급증을 내구성 있게 흡수**하고, **소비자의 제한된 동시성**으로 데이터베이스가 감당할 속도로 처리합니다. 요청을 잃지 않는 부하 평준화입니다."
      },
      "why_wrong": {
        "B": {
          "en": "Sends even more load to the database.",
          "ko": "데이터베이스로 더 많은 부하를 보냅니다."
        },
        "C": {
          "en": "Stages don't add capacity.",
          "ko": "스테이지는 용량을 늘리지 않습니다."
        },
        "E": {
          "en": "Requests still hammer the database.",
          "ko": "요청이 여전히 데이터베이스를 몰아칩니다."
        }
      }
    },
    {
      "id": "weak3-52",
      "number": 52,
      "domain": "secure",
      "tags": [
        "KMS",
        "Key Rotation",
        "Compliance"
      ],
      "question": {
        "en": "A compliance standard requires that the cryptographic material of the customer managed KMS keys used for S3 and EBS encryption be rotated at least yearly, without re-encrypting existing data or changing key IDs in applications.\nWhich solution meets this requirement with the LEAST effort?",
        "ko": "규정 준수 기준에 따라 S3와 EBS 암호화에 쓰는 고객 관리형 KMS 키의 암호화 구성 요소를 최소 1년에 한 번 교체해야 하며, 기존 데이터를 다시 암호화하거나 애플리케이션의 키 ID를 바꾸지 않아야 합니다.\n최소한의 노력으로 이를 충족하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Switch to SSE-C.",
          "ko": "SSE-C로 전환합니다."
        },
        {
          "k": "B",
          "en": "Enable automatic key rotation on the customer managed keys.",
          "ko": "고객 관리형 키에 자동 키 교체를 켭니다."
        },
        {
          "k": "C",
          "en": "Create new keys every year and update every application.",
          "ko": "매년 새 키를 만들고 모든 애플리케이션을 갱신합니다."
        },
        {
          "k": "D",
          "en": "Re-encrypt all objects yearly with S3 Batch Operations.",
          "ko": "매년 S3 배치 작업으로 모든 객체를 다시 암호화합니다."
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Automatic key rotation** creates new key material on a schedule (yearly by default, configurable) while keeping the **same key ID**; old material is retained to decrypt existing data.",
        "ko": "**자동 키 교체**는 **같은 키 ID**를 유지하면서 정해진 주기(기본 1년, 변경 가능)로 새 키 구성 요소를 만듭니다. 이전 구성 요소는 기존 데이터 복호화를 위해 보존됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Customer manages keys outside AWS; much more effort.",
          "ko": "고객이 AWS 밖에서 키를 관리해야 해 노력이 훨씬 큽니다."
        },
        "C": {
          "en": "Changes key IDs and needs app updates.",
          "ko": "키 ID가 바뀌고 앱 수정이 필요합니다."
        },
        "D": {
          "en": "Unnecessary re-encryption work.",
          "ko": "불필요한 재암호화 작업입니다."
        }
      }
    },
    {
      "id": "weak3-53",
      "number": 53,
      "domain": "cost",
      "tags": [
        "AWS Backup",
        "Cold Storage",
        "Lifecycle",
        "Cost Optimization"
      ],
      "question": {
        "en": "AWS Backup creates daily EFS and DynamoDB backups that must be kept for 5 years. Restores of backups older than 3 months are rare, and a slower restore is acceptable.\nWhich change reduces backup storage cost?",
        "ko": "AWS Backup이 매일 EFS와 DynamoDB 백업을 만들며 5년간 보관해야 합니다. 3개월보다 오래된 백업을 복원하는 일은 드물고, 복원이 느려도 괜찮습니다.\n백업 스토리지 비용을 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Copy every backup to a second Region.",
          "ko": "모든 백업을 두 번째 리전으로 복사합니다."
        },
        {
          "k": "B",
          "en": "Disable backup encryption.",
          "ko": "백업 암호화를 끕니다."
        },
        {
          "k": "C",
          "en": "Add a lifecycle rule to the backup plan that transitions recovery points to cold storage after 90 days.",
          "ko": "백업 계획에 90일 후 복구 지점을 콜드 스토리지로 전환하는 수명 주기 규칙을 추가합니다."
        },
        {
          "k": "D",
          "en": "Back up every hour instead of daily.",
          "ko": "매일이 아니라 매시간 백업합니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "AWS Backup **lifecycle to cold storage** moves supported recovery points (such as EFS and DynamoDB) to a lower-cost tier after the chosen period, with a 90-day minimum stay in cold storage.",
        "ko": "AWS Backup의 **콜드 스토리지 수명 주기**는 지원되는 복구 지점(EFS, DynamoDB 등)을 지정한 기간 후 저비용 계층으로 옮깁니다. 콜드 스토리지에는 최소 90일간 보관됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "Doubles storage cost.",
          "ko": "스토리지 비용이 두 배가 됩니다."
        },
        "B": {
          "en": "Weakens security; no savings.",
          "ko": "보안만 약해지고 절감은 없습니다."
        },
        "D": {
          "en": "More backups, more cost.",
          "ko": "백업이 늘어 비용도 늘어납니다."
        }
      }
    },
    {
      "id": "weak3-54",
      "number": 54,
      "domain": "performance",
      "tags": [
        "Amazon Aurora",
        "Aurora Global Database",
        "Low-Latency Reads",
        "Multi-Region"
      ],
      "question": {
        "en": "An application with its primary Aurora MySQL cluster in us-east-1 has a growing user base in Europe. European users experience slow reads. Writes are infrequent and can go to us-east-1, but reads must be served locally with low latency.\nWhich solution meets these requirements?",
        "ko": "us-east-1에 기본 Aurora MySQL 클러스터가 있는 애플리케이션의 유럽 사용자가 늘고 있습니다. 유럽 사용자는 읽기가 느립니다. 쓰기는 드물어 us-east-1로 보내도 되지만, 읽기는 낮은 지연으로 현지에서 처리되어야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Add more Aurora Replicas in us-east-1.",
          "ko": "us-east-1에 Aurora 복제본을 더 추가합니다."
        },
        {
          "k": "B",
          "en": "Put CloudFront in front of the database.",
          "ko": "데이터베이스 앞에 CloudFront를 둡니다."
        },
        {
          "k": "C",
          "en": "Add an Aurora Global Database secondary cluster in eu-west-1 and route European reads to it.",
          "ko": "eu-west-1에 Aurora 글로벌 데이터베이스 보조 클러스터를 추가하고 유럽의 읽기를 그곳으로 보냅니다."
        },
        {
          "k": "D",
          "en": "Increase the writer instance size.",
          "ko": "쓰기 인스턴스 크기를 늘립니다."
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "An **Aurora Global Database** secondary Region serves **local low-latency reads** with typically sub-second replication lag; writes can still go to the primary (or use write forwarding).",
        "ko": "**Aurora 글로벌 데이터베이스** 보조 리전은 보통 1초 미만의 복제 지연으로 **현지 저지연 읽기**를 제공합니다. 쓰기는 기본 리전으로 보내거나 쓰기 전달 기능을 쓸 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Still across the Atlantic.",
          "ko": "여전히 대서양을 건너야 합니다."
        },
        "B": {
          "en": "CloudFront does not cache database queries.",
          "ko": "CloudFront는 DB 쿼리를 캐시하지 않습니다."
        },
        "D": {
          "en": "Doesn't fix network distance.",
          "ko": "네트워크 거리 문제를 해결하지 못합니다."
        }
      }
    },
    {
      "id": "weak3-55",
      "number": 55,
      "domain": "secure",
      "tags": [
        "VPC Flow Logs",
        "Troubleshooting",
        "Networking"
      ],
      "question": {
        "en": "An application in a private subnet cannot connect to an RDS instance in another subnet. The team wants to see whether packets between the two ENIs are being ACCEPTED or REJECTED by security groups or network ACLs.\nWhich tool should be used?",
        "ko": "프라이빗 서브넷의 애플리케이션이 다른 서브넷의 RDS 인스턴스에 연결하지 못합니다. 팀은 두 ENI 사이의 패킷이 보안 그룹이나 네트워크 ACL에 의해 ACCEPT되는지 REJECT되는지 확인하고 싶어 합니다.\n어떤 도구를 사용해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "AWS CloudTrail",
          "ko": "AWS CloudTrail"
        },
        {
          "k": "B",
          "en": "Amazon Inspector",
          "ko": "Amazon Inspector"
        },
        {
          "k": "C",
          "en": "AWS X-Ray",
          "ko": "AWS X-Ray"
        },
        {
          "k": "D",
          "en": "VPC Flow Logs",
          "ko": "VPC 흐름 로그"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**VPC Flow Logs** record IP traffic metadata for ENIs, including the **ACCEPT/REJECT** action, which shows whether SG/NACL rules are blocking the connection.",
        "ko": "**VPC 흐름 로그**는 ENI의 IP 트래픽 메타데이터와 **ACCEPT/REJECT** 결과를 기록하므로, SG/NACL 규칙이 연결을 막는지 확인할 수 있습니다."
      },
      "why_wrong": {
        "A": {
          "en": "Records API calls, not packets.",
          "ko": "API 호출 기록이며 패킷이 아닙니다."
        },
        "B": {
          "en": "Vulnerability scanning.",
          "ko": "취약점 스캔입니다."
        },
        "C": {
          "en": "Traces application requests, not network accepts/rejects.",
          "ko": "애플리케이션 요청 추적이며 네트워크 허용/거부가 아닙니다."
        }
      }
    },
    {
      "id": "weak3-56",
      "number": 56,
      "domain": "secure",
      "tags": [
        "AWS Certificate Manager",
        "Certificate Renewal",
        "TLS"
      ],
      "question": {
        "en": "A company imported a third-party TLS certificate into ACM for its ALB. Last year the certificate expired unnoticed and caused an outage. The company wants certificates for its public domain to renew automatically from now on.\nWhat should a solutions architect do?",
        "ko": "회사는 ALB용으로 타사 TLS 인증서를 ACM에 가져왔습니다. 작년에 인증서가 모르는 사이 만료되어 장애가 발생했습니다. 회사는 앞으로 공개 도메인 인증서가 자동으로 갱신되기를 원합니다.\n무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Install the certificate on each EC2 instance.",
          "ko": "각 EC2 인스턴스에 인증서를 설치합니다."
        },
        {
          "k": "B",
          "en": "Re-import the third-party certificate every year.",
          "ko": "매년 타사 인증서를 다시 가져옵니다."
        },
        {
          "k": "C",
          "en": "Store the certificate in Secrets Manager with rotation.",
          "ko": "인증서를 교체 기능이 있는 Secrets Manager에 저장합니다."
        },
        {
          "k": "D",
          "en": "Request a public certificate from ACM with DNS validation and replace the imported certificate on the ALB.",
          "ko": "DNS 검증으로 ACM 공인 인증서를 요청하고 ALB의 가져온 인증서를 교체합니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "**ACM does not renew imported certificates.** ACM-issued public certificates with **DNS validation** renew automatically as long as the CNAME record stays in place.",
        "ko": "**ACM은 가져온 인증서를 갱신하지 않습니다.** **DNS 검증**을 쓴 ACM 발급 공인 인증서는 CNAME 레코드가 유지되는 한 자동으로 갱신됩니다."
      },
      "why_wrong": {
        "A": {
          "en": "More manual work; the ALB still needs a certificate.",
          "ko": "수동 작업이 늘고 ALB에는 여전히 인증서가 필요합니다."
        },
        "B": {
          "en": "Still manual and error-prone.",
          "ko": "여전히 수동이며 실수하기 쉽습니다."
        },
        "C": {
          "en": "Secrets Manager does not renew public TLS certificates or attach them to ALBs.",
          "ko": "Secrets Manager는 공인 TLS 인증서를 갱신하거나 ALB에 연결하지 않습니다."
        }
      }
    },
    {
      "id": "weak3-57",
      "number": 57,
      "domain": "resilient",
      "tags": [
        "Disaster Recovery",
        "Multi-Site Active-Active",
        "RTO",
        "Multi-Region"
      ],
      "question": {
        "en": "A global trading platform must keep serving users with near-zero downtime and near-zero data loss even if an entire AWS Region fails. Cost is a secondary concern.\nWhich DR strategy meets these requirements?",
        "ko": "글로벌 거래 플랫폼은 AWS 리전 하나 전체가 장애를 겪어도 거의 0에 가까운 중단 시간과 데이터 손실로 계속 사용자에게 서비스해야 합니다. 비용은 부차적인 문제입니다.\n어떤 DR 전략이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Backup and restore",
          "ko": "백업 및 복원"
        },
        {
          "k": "B",
          "en": "Multi-site active/active across two Regions with a multi-Region database such as DynamoDB global tables",
          "ko": "DynamoDB 글로벌 테이블 같은 다중 리전 데이터베이스를 쓰는 두 리전 간 다중 사이트 액티브/액티브"
        },
        {
          "k": "C",
          "en": "Pilot light",
          "ko": "파일럿 라이트"
        },
        {
          "k": "D",
          "en": "Warm standby with daily snapshots",
          "ko": "일일 스냅샷을 쓰는 웜 스탠바이"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**Multi-site active/active** serves traffic from multiple Regions at full scale with continuously replicated data, giving the lowest RTO and RPO.",
        "ko": "**다중 사이트 액티브/액티브**는 데이터를 지속 복제하면서 여러 리전에서 전체 규모로 트래픽을 처리하므로 RTO와 RPO가 가장 낮습니다."
      },
      "why_wrong": {
        "A": {
          "en": "RTO/RPO in hours.",
          "ko": "RTO/RPO가 몇 시간입니다."
        },
        "C": {
          "en": "Needs time to scale up the application tier.",
          "ko": "애플리케이션 계층을 키우는 데 시간이 걸립니다."
        },
        "D": {
          "en": "Daily snapshots mean up to 24 hours of data loss.",
          "ko": "일일 스냅샷이라 최대 24시간의 데이터를 잃습니다."
        }
      }
    },
    {
      "id": "weak3-58",
      "number": 58,
      "domain": "performance",
      "tags": [
        "Amazon EBS",
        "gp3",
        "Throughput",
        "Cost Optimization"
      ],
      "question": {
        "en": "A data processing job on EC2 reads large sequential files from a 2 TB gp3 volume configured with the default 125 MiB/s throughput. The job is throughput-bound, and the team wants about 1,000 MiB/s without changing the volume type or size.\nWhat should a solutions architect do?",
        "ko": "EC2의 데이터 처리 작업이 기본 처리량 125MiB/s로 구성된 2TB gp3 볼륨에서 큰 순차 파일을 읽습니다. 작업은 처리량에 막혀 있고, 팀은 볼륨 유형이나 크기를 바꾸지 않고 약 1,000MiB/s를 원합니다.\n무엇을 해야 합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Modify the gp3 volume to provision 1,000 MiB/s of throughput (and enough IOPS) and use an instance with sufficient EBS bandwidth.",
          "ko": "gp3 볼륨에 처리량 1,000MiB/s(와 충분한 IOPS)를 프로비저닝하고, EBS 대역폭이 충분한 인스턴스를 사용합니다."
        },
        {
          "k": "B",
          "en": "Enable EBS encryption.",
          "ko": "EBS 암호화를 켭니다."
        },
        {
          "k": "C",
          "en": "Change to sc1.",
          "ko": "sc1으로 변경합니다."
        },
        {
          "k": "D",
          "en": "Increase the volume size to 16 TB.",
          "ko": "볼륨 크기를 16TB로 늘립니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**gp3 decouples performance from size**: you can provision throughput (up to 1,000 MiB/s on standard gp3 volumes, more on newer ones) and IOPS independently, as long as the instance's EBS bandwidth supports it.",
        "ko": "**gp3는 성능과 크기가 분리**되어 있어 처리량(일반 gp3 볼륨 기준 최대 1,000MiB/s, 최신 볼륨은 그 이상)과 IOPS를 따로 프로비저닝할 수 있습니다. 단, 인스턴스의 EBS 대역폭이 받쳐 줘야 합니다."
      },
      "why_wrong": {
        "B": {
          "en": "Unrelated to throughput.",
          "ko": "처리량과 무관합니다."
        },
        "C": {
          "en": "Cold HDD; lower throughput.",
          "ko": "콜드 HDD라 처리량이 더 낮습니다."
        },
        "D": {
          "en": "gp3 throughput doesn't scale with size; and the requirement says no size change.",
          "ko": "gp3 처리량은 크기에 비례하지 않고, 크기를 바꾸지 말라는 요구도 있습니다."
        }
      }
    },
    {
      "id": "weak3-59",
      "number": 59,
      "domain": "resilient",
      "tags": [
        "Amazon FSx for NetApp ONTAP",
        "Multi-Protocol",
        "NFS",
        "SMB"
      ],
      "question": {
        "en": "A company is migrating a NetApp storage array that serves the same datasets to Linux clients over NFS and Windows clients over SMB. It wants a managed service with snapshots, SnapMirror replication, and Multi-AZ availability.\nWhich service meets these requirements?",
        "ko": "회사는 같은 데이터 세트를 Linux 클라이언트에는 NFS로, Windows 클라이언트에는 SMB로 제공하는 NetApp 스토리지 어레이를 마이그레이션하고 있습니다. 스냅샷, SnapMirror 복제, 다중 AZ 가용성을 갖춘 관리형 서비스를 원합니다.\n어떤 서비스가 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Amazon EFS",
          "ko": "Amazon EFS"
        },
        {
          "k": "B",
          "en": "Amazon FSx for NetApp ONTAP",
          "ko": "Amazon FSx for NetApp ONTAP"
        },
        {
          "k": "C",
          "en": "Amazon FSx for Lustre",
          "ko": "Amazon FSx for Lustre"
        },
        {
          "k": "D",
          "en": "Amazon FSx for Windows File Server",
          "ko": "Amazon FSx for Windows File Server"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "**FSx for NetApp ONTAP** supports **NFS, SMB, and iSCSI simultaneously**, with ONTAP snapshots, SnapMirror, and Multi-AZ deployments.",
        "ko": "**FSx for NetApp ONTAP**은 **NFS, SMB, iSCSI를 동시에** 지원하며, ONTAP 스냅샷, SnapMirror, 다중 AZ 배포를 제공합니다."
      },
      "why_wrong": {
        "A": {
          "en": "NFS only.",
          "ko": "NFS만 지원합니다."
        },
        "C": {
          "en": "HPC file system; no SMB.",
          "ko": "HPC 파일 시스템이며 SMB가 없습니다."
        },
        "D": {
          "en": "SMB only.",
          "ko": "SMB만 지원합니다."
        }
      }
    },
    {
      "id": "weak3-60",
      "number": 60,
      "domain": "cost",
      "tags": [
        "Amazon S3",
        "Requester Pays",
        "Data Sharing",
        "Cost Optimization"
      ],
      "question": {
        "en": "A research institute shares a 500 TB public dataset in S3 with other organizations that have AWS accounts. Download charges are becoming unaffordable for the institute.\nWhich solution shifts download costs to the users?",
        "ko": "연구소는 AWS 계정이 있는 다른 기관과 S3의 500TB 공개 데이터 세트를 공유합니다. 다운로드 요금을 연구소가 감당하기 어려워지고 있습니다.\n다운로드 비용을 사용자에게 넘기는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable Requester Pays on the bucket.",
          "ko": "버킷에 요청자 지불(Requester Pays)을 켭니다."
        },
        {
          "k": "B",
          "en": "Put CloudFront in front of the bucket.",
          "ko": "버킷 앞에 CloudFront를 둡니다."
        },
        {
          "k": "C",
          "en": "Enable S3 Transfer Acceleration.",
          "ko": "S3 Transfer Acceleration을 켭니다."
        },
        {
          "k": "D",
          "en": "Move the data to S3 Glacier Deep Archive.",
          "ko": "데이터를 S3 Glacier Deep Archive로 옮깁니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "With **Requester Pays**, the requester's AWS account pays request and data transfer charges, while the bucket owner pays only for storage.",
        "ko": "**요청자 지불**을 켜면 요청자의 AWS 계정이 요청 및 데이터 전송 요금을 내고, 버킷 소유자는 스토리지 비용만 냅니다."
      },
      "why_wrong": {
        "B": {
          "en": "The institute still pays for delivery.",
          "ko": "전송 비용은 여전히 연구소가 냅니다."
        },
        "C": {
          "en": "Adds cost for the owner.",
          "ko": "소유자 비용이 늘어납니다."
        },
        "D": {
          "en": "Breaks access for users.",
          "ko": "사용자 접근이 불편해집니다."
        }
      }
    },
    {
      "id": "weak3-61",
      "number": 61,
      "domain": "secure",
      "tags": [
        "SCP",
        "aws:RequestedRegion",
        "Governance",
        "AWS Organizations"
      ],
      "question": {
        "en": "For data residency, a company must prevent all member accounts from creating resources outside eu-central-1 and eu-west-1. Global services such as IAM, CloudFront, and Route 53 must keep working.\nWhich solution meets this requirement?",
        "ko": "데이터 상주 요건 때문에 회사는 모든 멤버 계정이 eu-central-1과 eu-west-1 밖에서 리소스를 만들지 못하게 해야 합니다. IAM, CloudFront, Route 53 같은 글로벌 서비스는 계속 동작해야 합니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "An AWS Config rule that deletes resources in other Regions",
          "ko": "다른 리전의 리소스를 삭제하는 AWS Config 규칙"
        },
        {
          "k": "B",
          "en": "An SCP that denies all actions when aws:RequestedRegion is not one of the two Regions, using NotAction to exempt global services",
          "ko": "aws:RequestedRegion이 두 리전이 아니면 모든 작업을 거부하되, NotAction으로 글로벌 서비스를 예외 처리한 SCP"
        },
        {
          "k": "C",
          "en": "Disable the other Regions in the AWS Management Console settings",
          "ko": "AWS Management Console 설정에서 다른 리전을 비활성화"
        },
        {
          "k": "D",
          "en": "An IAM policy in each account that allows only the two Regions",
          "ko": "각 계정에서 두 리전만 허용하는 IAM 정책"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": {
        "en": "A **Region-deny SCP** with the **aws:RequestedRegion** condition blocks other Regions for every principal, while **NotAction** exempts global services whose endpoints live in us-east-1.",
        "ko": "**aws:RequestedRegion** 조건을 쓴 **리전 거부 SCP**는 모든 주체에 대해 다른 리전을 차단하고, **NotAction**으로 us-east-1 엔드포인트를 쓰는 글로벌 서비스를 예외 처리합니다."
      },
      "why_wrong": {
        "A": {
          "en": "Reactive; resources exist before deletion.",
          "ko": "사후 조치라 삭제 전까지 리소스가 존재합니다."
        },
        "C": {
          "en": "The console setting does not enforce API access.",
          "ko": "콘솔 설정은 API 접근을 강제하지 않습니다."
        },
        "D": {
          "en": "Admins can change it, and new principals may lack it.",
          "ko": "관리자가 바꿀 수 있고 새 주체에는 빠질 수 있습니다."
        }
      }
    },
    {
      "id": "weak3-62",
      "number": 62,
      "domain": "resilient",
      "tags": [
        "AWS Elastic Disaster Recovery",
        "On-Premises",
        "Disaster Recovery",
        "RPO"
      ],
      "question": {
        "en": "A company wants to use AWS as the disaster recovery site for 200 on-premises physical and virtual servers. It requires an RPO of seconds and an RTO of minutes, and wants to avoid paying for full-size standby servers in AWS.\nWhich solution meets these requirements?",
        "ko": "회사는 온프레미스 물리·가상 서버 200대의 재해 복구 사이트로 AWS를 쓰려고 합니다. RPO는 수 초, RTO는 수 분이어야 하며, AWS에 전체 규모 대기 서버 비용을 내고 싶지 않습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Nightly backups to S3 with AWS Backup",
          "ko": "AWS Backup으로 S3에 야간 백업"
        },
        {
          "k": "B",
          "en": "AWS Snowball Edge shipments every week",
          "ko": "매주 AWS Snowball Edge 배송"
        },
        {
          "k": "C",
          "en": "AWS Elastic Disaster Recovery (AWS DRS)",
          "ko": "AWS Elastic Disaster Recovery(AWS DRS)"
        },
        {
          "k": "D",
          "en": "Running a full copy of every server on EC2 24/7",
          "ko": "모든 서버의 전체 사본을 EC2에서 24시간 실행"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": {
        "en": "**AWS DRS** continuously replicates block-level data to low-cost staging resources (RPO of seconds) and launches full-size recovery instances only during a drill or disaster (RTO of minutes).",
        "ko": "**AWS DRS**는 블록 수준 데이터를 저비용 스테이징 리소스에 지속 복제하고(RPO 수 초), 훈련이나 재해 시에만 전체 크기 복구 인스턴스를 시작합니다(RTO 수 분)."
      },
      "why_wrong": {
        "A": {
          "en": "RPO of a day and slow recovery.",
          "ko": "RPO가 하루이고 복구가 느립니다."
        },
        "B": {
          "en": "RPO of a week.",
          "ko": "RPO가 1주일입니다."
        },
        "D": {
          "en": "Pays for full-size standby servers.",
          "ko": "전체 규모 대기 서버 비용을 냅니다."
        }
      }
    },
    {
      "id": "weak3-63",
      "number": 63,
      "domain": "cost",
      "tags": [
        "Data Transfer",
        "Availability Zones",
        "Cost Optimization",
        "Architecture"
      ],
      "question": {
        "en": "A batch analytics cluster of 40 EC2 instances exchanges hundreds of terabytes per month between nodes. The instances are spread across three Availability Zones, and inter-AZ data transfer is now a major cost. The batch job can be rerun if an AZ fails.\nWhich change reduces cost the MOST?",
        "ko": "EC2 인스턴스 40대로 구성된 배치 분석 클러스터가 노드 간에 매달 수백 TB를 주고받습니다. 인스턴스가 세 가용 영역에 분산되어 있어 AZ 간 데이터 전송 비용이 크게 늘었습니다. AZ 장애 시 배치 작업은 다시 실행해도 됩니다.\n비용을 가장 크게 줄이는 변경은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Run the cluster in a single Availability Zone (for example, in a cluster placement group).",
          "ko": "클러스터를 단일 가용 영역(예: 클러스터 배치 그룹)에서 실행합니다."
        },
        {
          "k": "B",
          "en": "Add a NAT gateway in each AZ.",
          "ko": "각 AZ에 NAT 게이트웨이를 추가합니다."
        },
        {
          "k": "C",
          "en": "Spread the cluster across two Regions.",
          "ko": "클러스터를 두 리전에 분산합니다."
        },
        {
          "k": "D",
          "en": "Use public IP addresses for node-to-node traffic.",
          "ko": "노드 간 트래픽에 공인 IP 주소를 사용합니다."
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "Data transfer between instances in the **same AZ over private IPs is free**, while cross-AZ traffic is charged in both directions. Since the job is rerunnable, single-AZ placement is acceptable.",
        "ko": "**같은 AZ 안에서 프라이빗 IP로 주고받는 전송은 무료**이고, AZ 간 트래픽은 양방향으로 과금됩니다. 작업을 다시 실행할 수 있으므로 단일 AZ 배치가 허용됩니다."
      },
      "why_wrong": {
        "B": {
          "en": "Adds cost; unrelated to node-to-node traffic.",
          "ko": "비용이 늘고 노드 간 트래픽과 무관합니다."
        },
        "C": {
          "en": "Inter-Region transfer is even more expensive.",
          "ko": "리전 간 전송은 더 비쌉니다."
        },
        "D": {
          "en": "Public IP traffic is charged even within a Region.",
          "ko": "공인 IP 트래픽은 리전 안에서도 과금됩니다."
        }
      }
    },
    {
      "id": "weak3-64",
      "number": 64,
      "domain": "performance",
      "tags": [
        "AWS Lambda",
        "Reserved Concurrency",
        "Throttling",
        "Downstream Protection"
      ],
      "question": {
        "en": "A Lambda function triggered by an SQS queue writes to a legacy on-premises database that can handle at most 20 concurrent connections. During bursts, Lambda scales out and overwhelms the database.\nWhich solution protects the database with the LEAST effort?",
        "ko": "SQS 대기열이 트리거하는 Lambda 함수가 동시 연결을 최대 20개만 처리할 수 있는 온프레미스 레거시 데이터베이스에 씁니다. 급증 시 Lambda가 확장되면서 데이터베이스를 과부하시킵니다.\n최소한의 노력으로 데이터베이스를 보호하는 솔루션은 무엇입니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Enable provisioned concurrency of 1,000.",
          "ko": "프로비저닝된 동시성 1,000을 켭니다."
        },
        {
          "k": "B",
          "en": "Increase the function's memory.",
          "ko": "함수 메모리를 늘립니다."
        },
        {
          "k": "C",
          "en": "Reduce the SQS retention period.",
          "ko": "SQS 보존 기간을 줄입니다."
        },
        {
          "k": "D",
          "en": "Set the maximum concurrency on the SQS event source mapping (or reserved concurrency on the function) to 20.",
          "ko": "SQS 이벤트 소스 매핑의 최대 동시성(또는 함수의 예약된 동시성)을 20으로 설정합니다."
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": {
        "en": "Capping concurrency (**maximum concurrency** on the SQS trigger or **reserved concurrency**) limits simultaneous invocations; extra messages simply wait in the queue.",
        "ko": "동시성 상한(SQS 트리거의 **최대 동시성** 또는 **예약된 동시성**)을 두면 동시 호출 수가 제한되고, 나머지 메시지는 대기열에서 기다립니다."
      },
      "why_wrong": {
        "A": {
          "en": "Increases concurrency.",
          "ko": "동시성이 오히려 늘어납니다."
        },
        "B": {
          "en": "Doesn't limit connections.",
          "ko": "연결 수를 제한하지 않습니다."
        },
        "C": {
          "en": "Loses messages.",
          "ko": "메시지가 손실됩니다."
        }
      }
    },
    {
      "id": "weak3-65",
      "number": 65,
      "domain": "secure",
      "tags": [
        "AWS Systems Manager Parameter Store",
        "SecureString",
        "Configuration",
        "Cost Optimization"
      ],
      "question": {
        "en": "An application needs about 30 configuration values, including a few encrypted API tokens that change only when manually updated. The company wants encrypted storage with IAM access control and versioning at the LOWEST cost; automatic rotation is not required.\nWhich solution meets these requirements?",
        "ko": "애플리케이션에는 수동으로 갱신할 때만 바뀌는 암호화된 API 토큰 몇 개를 포함해 약 30개의 구성 값이 필요합니다. 회사는 IAM 접근 제어와 버전 관리가 되는 암호화 저장소를 최저 비용으로 원하며, 자동 교체는 필요 없습니다.\n어떤 솔루션이 이 요구 사항을 충족합니까?"
      },
      "options": [
        {
          "k": "A",
          "en": "Systems Manager Parameter Store standard parameters, using SecureString for the tokens",
          "ko": "Systems Manager Parameter Store 표준 파라미터(토큰은 SecureString)"
        },
        {
          "k": "B",
          "en": "AWS Secrets Manager for all 30 values",
          "ko": "30개 값 모두 AWS Secrets Manager"
        },
        {
          "k": "C",
          "en": "A DynamoDB table with client-side encryption",
          "ko": "클라이언트 측 암호화를 쓴 DynamoDB 테이블"
        },
        {
          "k": "D",
          "en": "Hardcode the values in the AMI",
          "ko": "AMI에 값을 하드코딩"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": {
        "en": "**Parameter Store standard parameters** are free, versioned, IAM-controlled, and **SecureString** encrypts values with KMS. Secrets Manager charges per secret and is worth it mainly for rotation.",
        "ko": "**Parameter Store 표준 파라미터**는 무료이고 버전 관리와 IAM 제어가 되며, **SecureString**은 KMS로 값을 암호화합니다. Secrets Manager는 보안 암호당 과금되며 주로 자동 교체가 필요할 때 가치가 있습니다."
      },
      "why_wrong": {
        "B": {
          "en": "Paid per secret per month; rotation is not needed.",
          "ko": "보안 암호당 월 요금이 들고 교체 기능은 필요 없습니다."
        },
        "C": {
          "en": "Custom code and more effort.",
          "ko": "사용자 지정 코드와 추가 노력이 필요합니다."
        },
        "D": {
          "en": "Insecure and not updatable.",
          "ko": "안전하지 않고 갱신할 수 없습니다."
        }
      }
    }
  ]
});

/* 같은 문제를 실전 시험 세트 목록에도 노출한다 (mock-exams.js 다음에 로드되어야 함). */
window.SAA_MOCK_EXAMS = window.SAA_MOCK_EXAMS || [];
window.SAA_MOCK_EXAMS.push({
  id: "weak3",
  title: "약점 보완 3",
  note: "오답률 높은 주제 · 65문항",
  questions: window.SAA_EXAMS[window.SAA_EXAMS.length - 1].questions.map((q) => ({ id: q.id, domain: q.domain }))
});
