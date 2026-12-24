/* Station content, part 2. */
Object.assign(ST, {
strict: {
  t: "Strict Family House", topic: "Amazon RDS and relational databases", ev: "sure",
  evq: "“When should I use RDS, when should I not use it? You must read this.” And why two RDS bills differ, even with the same service and engine.",
  hook: "Everyone in this house fills in the same form. A twin brother copies father's every move, and photocopied cousins outside answer all the visitors' questions.",
  story: [
    "M|Shoes off! This is the strict family. Everyone fills in the same form, [[fixed schema]], and everyone is related, [[joins]]. That's [[relational]], and the house manager is [[Amazon RDS]].",
    "A|What does the manager do?",
    "M|Backups, patches, failover. You only manage your data and queries. Every DB instance has three parts. [[DB engine]], [[DB instance class]], [[DB instance storage]].",
    "A|Engine, class, storage. E, C, S. Why does father have a twin who copies every move?",
    "M|[[Multi-AZ]]. The twin lives in another AZ and copies at the same moment, [[synchronous]]. Father faints, the twin takes the chair. Same [[endpoint]]. It's for [[high availability]].",
    "A|Can the twin answer visitors too?",
    "M|No, he only waits. For crowds of visitors we have photocopied cousins, [[read replicas]]. They copy a little late, [[asynchronous]], and they answer questions. That's for [[scalability]].",
    "A|How do I visit the house?",
    "M|Endpoint, [[port 3306]], security group.",
    "A|Two families, the same RDS, but one bill is double. Why?",
    "M|[[Hours running]], class, On-Demand or Reserved, storage, extra [[backups]], [[I/O requests]], the twin, and [[data transfer out]].",
    "A|When should I not come here?",
    "M|When there are a hundred and fifty thousand writes a second, [[sharding]], simple gets and puts, or you want to change the database software itself."
  ],
  kj: { t: "双胞胎顶班，表亲接客", l: [
    ["引擎、规格、存储", "A DB instance = DB engine + DB instance class + DB instance storage"],
    ["双胞胎同步，倒了就顶班", "Multi-AZ: synchronous standby in another AZ. For availability and failover"],
    ["表亲慢半拍，专门接读客", "Read replica: asynchronous copy that serves reads. For scalability"],
    ["门牌、门号、门卫", "To connect: endpoint, port 3306, security group"],
    ["要关系要交易，住严家", "Use RDS for structured data, joins, transactions, high durability"],
    ["时、级、存、备、读、双、出", "Bill: hours, class, storage, backups, I/O, Multi-AZ, transfer out"]
  ], en: "Twin = availability. Cousins = scalability." },
  pairs: [
    ["Multi-AZ", "Read replica", "双胞胎，表亲", [["Synchronous copy", "Asynchronous copy"], ["Availability, failover", "Scalability, read traffic"], ["Standby does not serve reads", "Serves reads"], ["Same endpoint after failover", "Its own endpoint"]], "Multi-AZ keeps a synchronous standby for availability, while read replicas are asynchronous copies that scale read traffic."],
    ["Use RDS", "Don't use RDS", "要关系，要海量", [["Structured data, fixed schema", "Flexible schema"], ["Joins and transactions", "Simple GET and PUT by key"], ["Medium to high rates (30,000 IOPS on the slide)", "Massive rates, like 150,000 writes a second"], ["Managed for you", "You must customise the database software"]], "Use RDS for structured data with joins and transactions, while DynamoDB suits massive simple requests with a flexible schema."],
    ["RDS", "Database on EC2", "请管家，自己来", [["AWS patches and backs up", "You patch and back up"], ["No OS access", "Full control of the software"]], "RDS is managed by AWS, while a database on EC2 gives you full control and all the work."]
  ],
  sims: ["rds", "bill"],
  quiz: [
    ["The database must keep working if one AZ fails.", ["RDS Multi-AZ", "Read replica", "A bigger class", "ElastiCache"], "The twin takes the chair."],
    ["Reports slow the database down. Reads are 90% of the traffic.", ["Add read replicas", "Turn on Multi-AZ", "Move to a public subnet", "Add storage"], "Send the visitors to the cousins."],
    ["A DB instance is made of the engine, the storage and…", ["The DB instance class", "The DB endpoint", "The DB subnet", "The DB snapshot"], "Engine, class, storage."],
    ["Which transfer is free?", ["Data in from the internet", "Data out to the internet", "Data out to another Region", "None"], "In is free, out is charged."],
    ["Which job is NOT for RDS?", ["150,000 simple writes a second", "Bank transfers", "Orders joined to customers", "A payroll database"], "Too fast for the strict family. Try DynamoDB."],
    ["Read replicas improve the ____ of your application. (her blank)", ["Scalability", "Latency", "Security", "Durability"], "Latency got one mark. Scalability gets two."],
    ["The web server can't reach RDS. Which three do you check?", ["Endpoint, port, security group", "AMI, key pair, tags", "Bucket, object, ACL", "Trace, segment, sampling"], "Address, door number, guard."]
  ],
  write: ["w-rdsuse", "w-rdsbill", "w-maz"], sc: [64, 90, 91, 59]
},
drawer: {
  t: "Drawer Cabinet", topic: "NoSQL and Amazon DynamoDB", ev: "sure",
  evq: "“The most important I will ask, maybe in the essay: differentiate between the four NoSQL databases.” And “the most important two words: eventually consistent and strongly consistent.”",
  hook: "A wall of drawers taller than a building. One boy opens every single drawer to find a sock. His sister reads the label and opens one.",
  story: [
    "M|The chill family lives here. No fixed form, [[flexible schema]]. They grow sideways, [[horizontal scaling]], by [[sharding]]. Four rooms. Kids Don't Clean Garages.",
    "A|Lockers with a number and one thing inside. [[Key-value]]!",
    "M|Sessions and shopping carts. Next, folders, each one different, [[document]], for profiles and catalogues. A tall shelf where you read one column, [[column-family]], for logs and time series. And photos joined by strings, who knows who, [[graph]]. That's [[Neptune]].",
    "A|This wall of drawers is DynamoDB?",
    "M|Yes. The label is the [[partition key]], or hash key. If the label is enough to find one thing, it's a [[simple primary key]].",
    "A|But SensorA is on five things in this drawer.",
    "M|The label repeats, so add the order inside, the [[sort key]]. Now it's a [[composite primary key]].",
    "A|Why is that boy opening every drawer?",
    "M|He's doing a [[Scan]]. Slow and expensive. His sister reads the label, [[Query]].",
    "A|What if I want to search by colour, not by label?",
    "M|A second cabinet, sorted your way. [[GSI]], a new partition key, add it any time. An [[LSI]] keeps the same drawers with a new order inside, only on the day the cabinet is built.",
    "A|Someone just changed the last cinema seat. Is this copy fresh?",
    "M|[[Eventually consistent]] may be a second old, at half the price. For seats, scores and money, pay for [[strongly consistent]].",
    "A|And the tickets?",
    "M|One [[RCU]] reads four kilobytes. One [[WCU]] writes one. Round up, times per second, halve if eventual."
  ],
  kj: { t: "看标签，开一格", l: [
    ["键值、文档、列、图", "Four NoSQL types: key-value, document, column-family, graph (Kids Don't Clean Garages)"],
    ["标签不重复，单键就够", "Partition key never repeats: simple primary key"],
    ["标签会重复，再加排序键", "Partition key repeats: composite primary key (partition + sort)"],
    ["全部打开叫 Scan，看标签叫 Query", "Scan reads every item, slow and costly. Query reads one partition key"],
    ["全局随时加，本地出生定", "GSI: new keys, any time, eventual only. LSI: same partition key, only at table creation"],
    ["旧一点半价，要最新全价", "Eventually consistent: maybe stale, half cost. Strongly consistent: latest write"],
    ["读四写一，进位再乘，最终减半", "RCU = 4 KB, WCU = 1 KB. Round up, times items per second, halve for eventual reads"]
  ], en: "Kids Don't Clean Garages." },
  pairs: [
    ["GSI", "LSI", "随时加，出生定", [["Different partition and sort key", "Same partition key, different sort key"], ["Add any time", "Only when the table is created"], ["Eventually consistent only", "Eventual or strong"]], "A GSI uses a different partition key and can be added any time, while an LSI keeps the same partition key and must be created with the table."],
    ["Eventually consistent", "Strongly consistent", "旧一点，最新", [["May be about a second old", "Always the latest write"], ["Half the read cost", "Full read cost"], ["Default in DynamoDB", "You ask for it"], ["Blog comments, likes", "Seats, scores, balances"]], "An eventually consistent read may return slightly old data at half the cost, while a strongly consistent read always returns the latest write."],
    ["Scan", "Query", "全部开，看标签", [["Reads the whole table", "Reads one partition key"], ["Slow and expensive", "Fast and cheap"]], "A Scan reads every item in the table, while a Query reads only the items with one partition key."],
    ["SQL (relational)", "NoSQL", "同一表格，各自随意", [["Fixed schema", "Flexible schema"], ["Scales vertically", "Scales horizontally by sharding"], ["Joins and transactions", "Simple look-ups at massive scale"], ["RDS, Aurora", "DynamoDB, Neptune"]], "Relational databases have a fixed schema and joins, while NoSQL databases have a flexible schema and scale horizontally."],
    ["Simple primary key", "Composite primary key", "一把，两把", [["Partition key only", "Partition key + sort key"], ["Partition key is unique", "Partition key repeats, the pair is unique"], ["UserID", "SensorID + Time"]], "A simple primary key uses only a partition key, while a composite key adds a sort key because the partition key repeats."]
  ],
  sims: ["rcu", "keys", "scanq", "nosql"],
  quiz: [
    ["“Friends of friends” and recommendations.", ["Graph", "Key-value", "Document", "Column-family"], "Photos joined by strings."],
    ["The partition key repeats in the table. Which key do you need?", ["Composite", "Simple", "Foreign", "Secondary only"], "Add the order inside the drawer."],
    ["You need to search by a new attribute on a table that already exists.", ["Add a GSI", "Add an LSI", "Scan every time", "Create a foreign key"], "Global, any time."],
    ["A cinema seat must never show old data.", ["Strongly consistent read", "Eventually consistent read", "Scan", "GSI"], "Pay full price for the latest."],
    ["10 items a second, 6 KB each, strongly consistent. How many RCU?", ["20", "10", "15", "60"], "6 rounds up to 8. 8 ÷ 4 = 2. 2 × 10 = 20."],
    ["Which are Partition key and Sort key also called?", ["Hash key and range key", "Primary key and foreign key", "Global key and local key", "Row key and column key"], "Stage names."],
    ["Which feature streams every change made to items?", ["DynamoDB Streams", "Global tables", "Kinesis Firehose", "Auto Scaling"], "A gift, if you remember it."]
  ],
  write: ["w-nosql", "w-key", "w-gsi", "w-dyn"], sc: [65, 89, 92, 93, 94]
},
hoard: {
  t: "Hoarder's Warehouse", topic: "S3, EBS, EFS and Glacier", ev: "sure",
  evq: "The 1 GB file where one character changes. “What are the factors?” that make two S3 bills differ. And which storage for a use case.",
  hook: "A hoarder wraps everything in plastic. Change one letter in your diary and she makes you wrap the whole diary again.",
  story: [
    "M|Mind your step, she keeps everything. This is [[S3]], the hoarder. Photos, videos, backups, all wrapped in plastic. Each one is an [[object]], with a label, [[metadata]], and a [[unique ID]].",
    "A|I spelled one word wrong in my one gigabyte diary.",
    "M|She makes you wrap the whole diary again. [[Object storage]] replaces the whole object.",
    "A|Walao! And my own laptop drive?",
    "M|That's [[EBS]], [[block storage]]. The diary is cut into small [[blocks]], so only one block changes. One disk for one EC2, in the [[same AZ]].",
    "A|And the office cupboard everybody opens?",
    "M|[[EFS]], [[file storage]]. Many Linux servers, one shared folder. Windows people use FSx.",
    "A|What's under the floor? It's freezing.",
    "M|[[Glacier]]. Things nobody opens for years. A [[lifecycle policy]] carries boxes down by itself. Thirty days, [[Standard-IA]]. Ninety days, Glacier.",
    "A|Two customers, both use S3, different bills?",
    "M|[[GB stored]], [[storage class]], number of [[requests]], [[transfer out]], and extras like replication. Bringing things in is free.",
    "A|How do I show one photo to a friend, only for today?",
    "M|A [[pre-signed URL]]. It expires. Everything else stays [[private]] by default.",
    "A|And the four cars outside?",
    "M|EBS types. The Myvi is General Purpose. The racing car is [[Provisioned IOPS]]. The lorry is [[Throughput Optimized HDD]], for a data warehouse. The old van is Cold HDD."
  ],
  kj: { t: "囤积狂的仓库", l: [
    ["改一字，整本重包", "Object storage (S3): the whole object is replaced. Metadata and unique ID"],
    ["改一字，只换一块", "Block storage (EBS): only the changed block is rewritten. Disks and databases"],
    ["一柜子，大家开", "File storage (EFS): one folder shared by many servers over the network"],
    ["一人 EBS，多人 EFS，网上 S3，多年 Glacier", "One EC2: EBS. Many servers: EFS. Media and backups: S3. Rarely read: Glacier"],
    ["量、级、请、出、加", "S3 bill: GB stored, storage class, requests, transfer out, extras"],
    ["日常、赛车、罗里、旧车", "EBS: General Purpose SSD, Provisioned IOPS SSD, Throughput Optimized HDD, Cold HDD"],
    ["旧了自动搬下楼", "Lifecycle policy: moves objects to cheaper classes as they age"]
  ], en: "Great Cats Request Tuna Every day: GB, class, requests, transfer out, extras." },
  pairs: [
    ["Block storage", "Object storage", "换一块，整个换", [["Fixed-size blocks", "Whole object with metadata and ID"], ["Only the changed block is rewritten", "The whole object is replaced"], ["Attached to one EC2", "Reached by URL"], ["EBS: databases, boot disk", "S3: images, videos, backups"]], "Block storage rewrites only the changed block, while object storage replaces the whole object."],
    ["EBS", "EFS", "一人用，多人用", [["One EC2, same AZ", "Many EC2, across AZs"], ["Block", "File (NFS)"], ["Fixed size, pay for what you provision", "Grows by itself, pay for what you use"]], "EBS is a disk for one instance in one AZ, while EFS is a shared file system for many instances across AZs."],
    ["S3 Standard", "S3 Glacier", "天天看，多年不看", [["Read often", "Read rarely, kept for years"], ["Opens at once", "Minutes to hours to retrieve"], ["Higher storage price", "Lowest storage price, retrieval fee"]], "S3 Standard suits data read often, while Glacier suits archives that can wait for retrieval."],
    ["SSD volumes", "HDD volumes", "跑得快，载得多", [["IOPS: many small reads and writes", "Throughput: big sequential reads"], ["Can boot", "Cannot boot"], ["Databases, boot disk", "Data warehouse, logs"]], "SSD volumes suit many small random operations, while HDD volumes suit large sequential reads at a low cost."]
  ],
  sims: ["typo", "store", "life", "ebslab"],
  quiz: [
    ["Many Linux EC2 instances must read and write the same folder.", ["EFS", "EBS", "S3", "Instance store"], "The office cupboard."],
    ["You change one character in a 1 GB object in S3. What happens?", ["The whole object is uploaded again", "Only one block is rewritten", "Only the metadata changes", "S3 edits the character"], "Wrap the whole diary again."],
    ["A data warehouse reads huge files in sequence at low cost. Which volume?", ["Throughput Optimized HDD", "Provisioned IOPS SSD", "General Purpose SSD", "Cold HDD"], "The lorry goes to the warehouse."],
    ["Records are kept for 7 years and almost never opened.", ["S3 Glacier", "S3 Standard", "EBS", "EFS"], "Under the freezing floor."],
    ["Give a customer a link to one private file for 10 minutes.", ["Pre-signed URL", "Public bucket", "IAM user", "CORS"], "It expires."],
    ["An EBS volume in AZ a. The EC2 is in AZ b. Can it attach?", ["No, it must be the same AZ", "Yes, any AZ", "Yes, through a VPC", "Only if it is an SSD"], "Take a snapshot and restore it in the other AZ."],
    ["Which one does NOT change the S3 bill?", ["Uploading data into S3 from the internet (the transfer)", "Number of requests", "Storage class", "Transfer out"], "Transfer in is free."]
  ],
  write: ["w-typo", "w-s3bill", "w-stor"], sc: [59, 60, 61, 62, 63, 103, 104, 105, 106, 107]
},
bed: {
  t: "Sleeping Freelancer", topic: "Lambda, serverless and API Gateway", ev: "sure",
  evq: "“If a developer needs full control, more complex requests, use REST. If it's simplified, HTTP.” Serverless is the most common missing piece in her ??? diagrams.",
  hook: "A man sleeps on a pay-per-second bed. A phone rings, a WhatsApp pings, a letterbox fills. He wakes, works, and sleeps again. After fifteen minutes the bed throws him out.",
  story: [
    "M|Shh. That's [[Lambda]], the freelancer. He sleeps for free. He's paid only [[when the code runs]].",
    "A|Best job in the world. Who wakes him?",
    "M|Three ways. A phone call, the caller waits on the line. [[Synchronous]]. That's API Gateway, with no retry.",
    "A|A WhatsApp, and the sender walks away?",
    "M|[[Asynchronous]]. S3 uploads and SNS. If he fails, he's [[retried two times]]. And sometimes he checks the letterbox himself, [[polling]]. That's SQS and Kinesis.",
    "A|Fifteen minutes! The bed just threw him out.",
    "M|[[15 minutes]] is his limit. His first job after a long sleep is slow, a [[cold start]]. And only so many of him can work at once, [[concurrency]].",
    "A|Two stickers on his shirt.",
    "M|Who may wake him, the [[resource-based policy]]. What he may touch, the [[execution role]].",
    "A|The receptionist has three menus.",
    "M|[[API Gateway]]. Full menu with full control, [[REST]]. Set lunch, simple and cheaper, [[HTTP]]. Two friends who never hang up, [[WebSocket]].",
    "A|The page says it's blocked because I'm from another domain.",
    "M|Enable [[CORS]]. And if you see [[502]], his answer is in the wrong format.",
    "A|What's version three on his name tag?",
    "M|A frozen snapshot, a [[version]]. The nickname prod is an [[alias]]. Move the nickname, and nobody changes their settings."
  ],
  kj: { t: "睡觉的自由工", l: [
    ["有活才醒，没活不收钱", "Serverless: event-driven, pay per request and compute time, nothing when idle"],
    ["电话等着，讯息走人，信箱自己看", "Synchronous (API Gateway), asynchronous (S3, SNS, 2 retries), polling (SQS, Kinesis, DynamoDB Streams)"],
    ["谁能叫他，他能碰谁", "Resource-based policy: who may invoke. Execution role: what it may access"],
    ["十五分钟赶下床", "Timeout: 15 minutes at most"],
    ["全餐 REST，快餐 HTTP，煲电话 WebSocket", "REST: full control. HTTP: simple, cheaper. WebSocket: two-way"],
    ["跨域开 CORS，502 改格式", "CORS: page on another domain. 502: wrong response format from Lambda"],
    ["版本冻住，别名会搬", "Version: frozen snapshot. Alias: a pointer you can move, like prod"]
  ], en: "Who can call me: resource policy. What can I touch: execution role." },
  pairs: [
    ["Resource-based policy", "Execution role", "谁叫他，他碰谁", [["Who may invoke the function", "What the function may do"], ["Lets S3 or API Gateway call it", "Lets it read DynamoDB, write logs"], ["The way in", "The way out"]], "The resource-based policy decides who may invoke the function, while the execution role decides what the function may access."],
    ["REST API", "HTTP API", "全餐，快餐", [["Full control, complex requests", "Simplified"], ["API keys, usage plans, caching, validation", "Basic proxy to Lambda"], ["Costs more", "Cheaper and faster"]], "A REST API gives full control with features such as API keys and caching, while an HTTP API is simpler, cheaper and faster."],
    ["GET", "POST", "明信片，信封", [["Data in the URL", "Data in the body"], ["Read data", "Insert or send sensitive data"]], "GET puts data in the URL and is used to read, while POST puts data in the body and is used to insert or send sensitive data."],
    ["Server-based (EC2)", "Serverless (Lambda)", "包月，按次", [["Pay while it runs, even idle", "Pay per request and run time"], ["You patch and scale", "AWS manages the servers"], ["Long-running work", "At most 15 minutes per run"]], "With EC2 you pay while the server runs, while with Lambda you pay only when your code runs."],
    ["Version", "Alias", "冻住，会搬", [["Frozen snapshot: 1, 2, 3", "A nickname: dev, prod"], ["Can't be changed", "Can point to another version"]], "A version is an immutable snapshot of the function, while an alias is a pointer you can move between versions."]
  ],
  sims: ["wake", "slips", "api"],
  quiz: [
    ["S3 uploads a file and Lambda fails. What happens by default?", ["Lambda retries two more times", "Nothing, the event is lost", "S3 waits on the line", "API Gateway returns 502"], "Asynchronous: retried twice."],
    ["API Gateway can call the function, but the function gets AccessDenied from DynamoDB. Fix…", ["The execution role", "The resource-based policy", "CORS", "The API key"], "What he may touch."],
    ["A live chat app needs which API?", ["WebSocket", "REST", "HTTP", "SOAP"], "Two friends who never hang up."],
    ["The browser says it is blocked by another origin. What do you enable?", ["CORS", "Throttling", "MFA", "Versioning"], "Different domains."],
    ["API Gateway returns 502. Most likely…", ["Lambda's response format is wrong", "The user has no permission", "Too many requests", "The table is empty"], "He answered in the wrong format."],
    ["You want prod to move from version 3 to version 4 without changing callers.", ["Point the alias to version 4", "Delete version 3", "Edit version 3", "Create a new API"], "Move the nickname."],
    ["A job runs for 3 hours without a break. Lambda?", ["No, the limit is 15 minutes", "Yes, set the timeout to 3 hours", "Yes, with a layer", "Yes, with provisioned concurrency"], "The bed throws him out."]
  ],
  write: ["w-slips", "w-api", "w-svl"], sc: [71, 72, 73, 75, 96, 97, 98]
},
queue: {
  t: "Bubble Tea Queue", topic: "SQS, SNS and Kinesis", ev: "sure",
  evq: "“If I process a high number of credit card validation requests, should I choose FIFO or Standard?” Her answer: Standard. She also told you to remember the SQS key terms.",
  hook: "Ah Meng becomes invisible the moment a worker picks him. If the worker faints, he pops back. After too many tries, he's sent to the naughty corner.",
  story: [
    "M|Bubble tea sale! Five hundred people, two workers. Without a queue the shop collapses.",
    "A|With a queue, the cashier just takes orders and smiles.",
    "M|That's [[decouple]]. The [[producer]] and the [[consumer]] don't wait for each other. [[SQS]], and the consumer [[pulls]].",
    "A|A worker just picked Ah Meng, and he disappeared!",
    "M|Hidden, not deleted. The [[visibility timeout]], thirty seconds. So two workers don't make the same drink. She gets a claim ticket, the [[receipt handle]], and needs it to [[delete]] him.",
    "A|The worker fainted! Oh, Ah Meng is back.",
    "M|Another worker takes him. If he fails too many times, the [[maxReceiveCount]], he goes to the naughty corner, the [[dead-letter queue]].",
    "A|Why does that worker keep asking, any order? Any order?",
    "M|[[Short polling]]. Annoying, and you pay each time. [[Long polling]] waits up to twenty seconds.",
    "A|This side is a mad crowd. That side is a bank with numbers.",
    "M|The crowd is [[Standard]]. Very fast, maybe counted twice, [[at least once]]. The bank is [[FIFO]], in order, [[exactly once]]. Checking many cards is a crowd. Charging a card is a bank.",
    "A|And the auntie with the loudspeaker?",
    "M|[[SNS]]. She [[pushes]] one message to everyone who [[subscribed]]. One topic, many queues, [[fan-out]]. And the river behind her that never stops, and you can rewind it, is [[Kinesis]]."
  ],
  kj: { t: "隐形的阿明", l: [
    ["发、收、藏、删", "Send, receive, hidden by the visibility timeout (30 s), delete with the receipt handle"],
    ["没删就回来，太多次进死信", "Not deleted: it reappears. After maxReceiveCount it moves to the dead-letter queue"],
    ["要快用 Standard，要顺序用 FIFO", "Standard: nearly unlimited, at least once. FIFO: in order, exactly once"],
    ["验卡是人潮，扣钱是银行", "Validating many cards: Standard. Charging a card: FIFO"],
    ["队列自己拿，喇叭人人听，河水可倒带", "SQS: pull, one consumer. SNS: push to all subscribers. Kinesis: stream, replay"],
    ["一个主题，几条队列", "Fan-out: one SNS topic to several SQS queues"],
    ["长等省钱，短问白花", "Long polling (up to 20 s) cuts empty replies and cost"]
  ], en: "Queue pulls one. SNS pushes all. Kinesis flows." },
  pairs: [
    ["SQS Standard", "SQS FIFO", "人潮，银行", [["Best-effort order", "First in, first out"], ["At least once, duplicates possible", "Exactly once"], ["Nearly unlimited throughput", "Limited throughput"], ["Card validation, resizing photos", "Card charging, deposit before withdrawal"]], "A Standard queue gives nearly unlimited throughput with at-least-once delivery, while a FIFO queue keeps the order and processes each message exactly once."],
    ["SQS", "SNS", "自己拿，人人听", [["Queue", "Topic (publish and subscribe)"], ["Consumer pulls", "Pushes to subscribers"], ["One consumer per message", "Every subscriber gets a copy"], ["Message is stored until processed", "Not stored for later"]], "SQS holds a message until one consumer pulls it, while SNS pushes a copy to every subscriber."],
    ["Short polling", "Long polling", "一直问，慢慢等", [["Replies at once, even when empty", "Waits up to 20 seconds"], ["More requests, more cost", "Fewer empty replies, less cost"]], "Short polling answers at once even if the queue is empty, while long polling waits and reduces cost."],
    ["Visibility timeout", "Delay queue", "收了才藏，一来就藏", [["Hidden after it is received", "Hidden when it first arrives"], ["Stops two consumers taking it", "Postpones new messages"]], "The visibility timeout hides a message after it is received, while a delay queue hides a new message before anyone receives it."],
    ["Synchronous", "Asynchronous", "打电话，发讯息", [["Caller waits", "Caller carries on"], ["Tightly coupled", "Decoupled"], ["API call", "Queue or topic"]], "In synchronous communication the caller waits, while in asynchronous communication it carries on and gets the result later."]
  ],
  sims: ["sqs", "fifo", "msgr"],
  quiz: [
    ["A message was received but not deleted, and the timeout ended. What happens?", ["It becomes visible again", "It is deleted", "It goes to SNS", "The queue stops"], "Ah Meng pops back."],
    ["What does the consumer need in order to delete a message?", ["The receipt handle", "The message group ID", "The queue name only", "The producer's key"], "The claim ticket."],
    ["“Validate a huge number of credit cards.” Which queue?", ["Standard", "FIFO", "Dead-letter", "Priority"], "A crowd. Volume matters, order doesn't."],
    ["One order must reach payment, warehouse and email at the same time.", ["SNS topic to several SQS queues", "One SQS queue with three consumers", "Three API Gateways", "A bigger EC2"], "Fan-out."],
    ["How do you cut the cost of empty replies?", ["Long polling", "Short polling", "FIFO", "A delay queue"], "Wait up to 20 seconds."],
    ["Millions of clicks a second, several apps read them and replay them.", ["Kinesis Data Streams", "SQS Standard", "SNS", "S3"], "The river you can rewind."],
    ["Which is NOT an SNS protocol?", ["SFTP", "Email", "SMS", "HTTP/S"], "The odd one out in her quiz."]
  ],
  write: ["w-sqslife", "w-order", "w-stdfifo"], sc: [74, 99, 100, 101, 102]
},
snack: {
  t: "Snack Desk", topic: "Caching, ElastiCache and CloudFront", ev: "maybe",
  evq: "It's in the Week 12 slides, a recap question and the quiz bank. In the notes I read, it had not been lectured yet.",
  hook: "Aina keeps snacks on her desk. One lazy drawer is filled only when she's already hungry. One nervous drawer refills every time the shop changes a price.",
  story: [
    "M|Your desk is full of snacks. Explain.",
    "A|The kitchen is far! I keep the popular ones here.",
    "M|That's a [[cache]]. Found on the desk, a [[hit]]. Not there, a [[miss]], so you walk to the kitchen, the [[origin]].",
    "A|This biscuit expired last week.",
    "M|It needs a [[TTL]], time to live. Before you cache, ask four things. Is it slow or expensive to get? Is it read often and rarely changed? Can it be a bit [[stale]]? Is it worth the trouble?",
    "A|My left drawer is lazy. I fill it only when I look and find nothing.",
    "M|[[Lazy loading]]. Holds only what you asked for, but the first time is slow and it can be stale.",
    "A|My right drawer is nervous. The shop changes something, I change it too.",
    "M|[[Write-through]]. [[Never stale]], but it's full of snacks nobody eats. The desk itself is [[ElastiCache]]. In memory, so it's under a millisecond.",
    "A|Memcached or Redis?",
    "M|[[Memcached]] is simple and multithreaded. [[Redis]] is the talented one, with persistence, replicas, failover and leaderboards.",
    "A|And the 7-Eleven downstairs?",
    "M|[[CloudFront]], at the [[edge location]]. Copies stay [[24 hours]] by default. Then it asks the origin, changed? No? [[304 Not Modified]]."
  ],
  kj: { t: "桌上的零食", l: [
    ["有就拿，没有走厨房", "Hit: found in the cache. Miss: fetch from the origin, then keep a copy"],
    ["慢不慢？常变吗？旧行吗？值吗？", "Four questions: slow or expensive query, static and read often, stale okay, worth the cost"],
    ["懒人饿了才补", "Lazy loading: filled after a miss. Can be stale, miss penalty"],
    ["紧张人一变就补", "Write-through: updated on every write. Never stale, but stores unused data"],
    ["M 简单，R 多才", "Memcached: simple, multithreaded. Redis: persistence, replication, failover, leaderboards"],
    ["楼下便利店，一天换一次", "CloudFront: edge cache, default TTL 24 hours, 304 if not changed"]
  ], en: "Lazy waits for hunger. Write-through is nervous." },
  pairs: [
    ["Lazy loading", "Write-through", "饿了才补，一变就补", [["Filled after a miss", "Updated on every write"], ["Can be stale", "Never stale"], ["Miss penalty", "Write penalty, stores unused data"], ["User profiles, product details", "Leaderboards, live dashboards"]], "Lazy loading fills the cache only after a miss, while write-through updates it every time the database is written."],
    ["Memcached", "Redis", "简单，多才", [["Simple data", "Complex data types"], ["Multithreaded, easy to scale out", "Replication and automatic failover"], ["No persistence", "Persistence"]], "Memcached is a simple multithreaded cache, while Redis supports persistence, replication and failover."],
    ["CloudFront", "ElastiCache", "楼下，桌上", [["At the edge, near users", "Next to the app and database"], ["Images, videos, web files", "Query results, sessions"], ["Slow because users are far", "Slow because the database is busy"]], "CloudFront caches content near users, while ElastiCache keeps query results in memory near the application."]
  ],
  sims: ["cache", "cacheit"],
  quiz: [
    ["A live scoreboard must never be stale. Which strategy?", ["Write-through", "Lazy loading", "Long TTL", "No cache at the edge"], "The nervous drawer."],
    ["Product details are read often and rarely change. Which strategy?", ["Lazy loading", "Write-through only", "No cache", "FIFO"], "Fill it only when someone asks."],
    ["A session store needs persistence and failover.", ["Redis", "Memcached", "CloudFront", "S3 Glacier"], "The talented one."],
    ["Which is a bad thing to cache?", ["A bank balance during a transfer", "Top ten news", "A product photo", "A list of countries"], "It can't be stale."],
    ["The origin says the file has not changed. Which code?", ["304", "200", "404", "502"], "Not Modified."],
    ["Users in Japan load images from a Malaysian server slowly.", ["CloudFront", "ElastiCache", "Read replica", "Multi-AZ"], "Far users: the 7-Eleven downstairs."]
  ],
  write: ["w-cache", "w-lazy"], sc: [108, 109, 110, 21]
},
parcel: {
  t: "Parcel Hub", topic: "CloudWatch, X-Ray and CloudTrail", ev: "quiz",
  evq: "Three types of monitoring, plus Lab 11. She said lab steps can be asked.",
  hook: "Your parcel is late. The van's dashboard is red, the tracker shows two hours stuck in Shah Alam, and the CCTV shows who ate your snacks.",
  story: [
    "M|Last stop. Your parcel is late. Three screens on the wall. Which one do you check?",
    "A|The van's dashboard. Engine hot, fuel low!",
    "M|[[CloudWatch]]. [[Metrics]], logs and [[alarms]]. Is the machine healthy?",
    "A|The dashboard is fine, but it's still late.",
    "M|Then the parcel tracker, [[X-Ray]]. The whole trip is a [[trace]]. Each depot is a [[segment]]. A small job inside a depot is a [[subsegment]].",
    "A|Two hours stuck in Shah Alam. Found it! And who opened my box?",
    "M|The CCTV, [[CloudTrail]]. [[Who did what, and when]].",
    "A|The map has coloured circles.",
    "M|Yellow is an [[error]], four hundred something, the client's mistake. Red is a [[fault]], five hundred something, the server's. Purple is a [[throttle]], too many requests, 429.",
    "A|Who carries the notes from the depot to the tracker?",
    "M|The office boy, the [[X-Ray daemon]], on UDP [[port 2000]]. He sends them in batches.",
    "A|I see no traces at all.",
    "M|Four suspects. The box wasn't [[ticked]], the [[role]] can't write to X-Ray, the time range is too short, or you're in the wrong [[Region]]."
  ],
  kj: { t: "包裹迟到了", l: [
    ["看健康 CloudWatch", "CloudWatch: metrics, logs, alarms. Is it healthy?"],
    ["看路程 X-Ray", "X-Ray: traces of one request. Which call is slow?"],
    ["看是谁 CloudTrail", "CloudTrail: who did what, and when"],
    ["全程、站、小活", "Trace: whole request. Segment: one service. Subsegment: one call inside it"],
    ["黄四红五紫太多", "Yellow: 4xx error. Red: 5xx fault. Purple: 429 throttle"],
    ["五分钟免费看，一分钟要给钱", "EC2 basic monitoring: every 5 minutes. Detailed: every 1 minute, paid"]
  ], en: "Dashboard, parcel, CCTV." },
  pairs: [
    ["CloudWatch", "CloudTrail", "看健康，看是谁", [["Metrics, logs, alarms", "Record of API calls"], ["Is it healthy?", "Who did it, and when?"], ["CPU over 80%", "Who deleted the bucket"]], "CloudWatch monitors the health of resources, while CloudTrail records who made each API call."],
    ["Segment", "Subsegment", "一站，一件小活", [["Work done by one service", "One call inside that service"], ["Your app on EC2, 37 ms", "Its call to S3, 26 ms"]], "A segment records the work of one service, while a subsegment records one call made inside it."],
    ["Error", "Fault", "客人错，店家错", [["4xx", "5xx"], ["Client's side", "Server's side"], ["Yellow", "Red"]], "An error is a 4xx response caused by the client, while a fault is a 5xx response caused by the server."],
    ["Annotation", "Metadata", "箱外标签，箱内纸条", [["Indexed, you can search it", "Stored only, not searchable"]], "Annotations are indexed so traces can be filtered by them, while metadata is only stored."]
  ],
  sims: ["trace", "mon", "xlab"],
  quiz: [
    ["Which call inside the request is slow?", ["X-Ray", "CloudTrail", "CloudWatch alarms", "AWS Config"], "The parcel tracker."],
    ["Someone deleted a bucket last night. Who?", ["CloudTrail", "X-Ray", "CloudWatch", "Route 53"], "The CCTV."],
    ["Send an email when CPU is above 80%.", ["CloudWatch alarm", "X-Ray sampling", "CloudTrail", "IAM policy"], "The van's dashboard."],
    ["One request followed across every service is a…", ["Trace", "Segment", "Subsegment", "Metric"], "The whole trip."],
    ["A red circle on the trace map means…", ["5xx, a server fault", "4xx, a client error", "429, throttled", "Everything is fine"], "Red five, yellow four."],
    ["Which port does the X-Ray daemon listen on?", ["UDP 2000", "TCP 3306", "TCP 443", "UDP 53"], "The office boy's counter."]
  ],
  write: ["w-mon", "w-xray"], sc: [77, 53, 111, 112]
}
});
