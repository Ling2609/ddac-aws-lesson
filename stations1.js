/* Station content, part 1. [[word]] = exam keyword. In quizzes the first option is the right one; the page shuffles them.
   sc = scenes in gossip.html that go with this station. */
const LINES = [
  { name: "Basics Line", what: "Weeks 1 to 4", c: "a", st: ["kuih", "food", "juice", "copy", "dance"] },
  { name: "Guard Line", what: "Weeks 4 to 7", c: "b", st: ["guard", "condo", "shop"] },
  { name: "Data Line", what: "Weeks 8 and 10", c: "c", st: ["strict", "drawer", "hoard"] },
  { name: "Messenger Line", what: "Weeks 9 to 12", c: "d", st: ["bed", "queue", "snack", "parcel"] }
];
const ORDER = LINES.flatMap(l => l.st);
const ST = {
kuih: {
  t: "Kuih Stall", topic: "Cloud characteristics, scaling and cost", ev: "sure",
  evq: "“Give me an example: which one is vertical scaling, which one is horizontal scaling?” On fault tolerance: “I will ask during the final exam.”",
  hook: "A kuih stall called BOM-PRE. When a crowd comes, one uncle grows as tall as a tree while the auntie next door pulls out five more aunties.",
  story: [
    "M|First stop. The stall is called Bom-pre. Read the sign: [[broad network access]], [[on-demand self-service]], [[measured service]], [[multi-tenancy]], [[pay as you go]], [[resource pooling]], [[elasticity]].",
    "A|Seven words on one signboard? Uncle must be paying by the letter.",
    "M|He is! That's [[pay as you go]]. Now look, a tour bus is here. The uncle eats a magic kuih and grows as tall as a tree.",
    "A|One bigger uncle. That's [[vertical scaling]], scale up!",
    "M|Yes, but he had to close the stall to grow, and he hits the roof. The auntie beside him calls five more aunties. Many small workers, [[horizontal scaling]], scale out.",
    "A|And when the bus leaves, the extra aunties go home?",
    "M|By themselves. That's [[elasticity]]. Now one auntie faints. The queue moves to the next auntie and nobody notices. The stall keeps selling while a part is broken. [[Fault tolerance]].",
    "A|So more aunties means backup too. The tall uncle faints, everything stops. He's a [[single point of failure]]!",
    "M|Last thing, the account book. He buys an oven, [[CapEx]]. He pays the gas bill every month, [[OpEx]]. And the true cost of his own shop is [[server, storage, network and IT labour]]."
  ],
  kj: { t: "高个叔叔，一群阿姨", l: [
    ["宽自量众付池弹", "BOMMPRE: broad access, on-demand self-service, measured, multi-tenancy, pay as you go, pooling, elasticity"],
    ["一个变高是纵向", "Vertical scaling: one bigger server. It has a limit and usually needs downtime"],
    ["多叫几个是横向", "Horizontal scaling: more servers behind a load balancer. No single point of failure"],
    ["坏了一个还能卖", "Fault tolerance: the system keeps running when a component fails"],
    ["买炉 CapEx，煤气 OpEx", "CapEx: buy and own, depreciates. OpEx: day-to-day running cost, subscriptions"],
    ["服、储、网、人", "TCO factors: server, storage, network, IT labour"]
  ], en: "Up = one uncle grows. Out = aunties come out." },
  pairs: [
    ["Vertical scaling", "Horizontal scaling", "一个变高，多来几个", [["One bigger server", "More servers"], ["Scale up", "Scale out"], ["t3.small to t3.large", "2 instances to 5 instances"], ["Has a limit, needs downtime", "Elastic, no single point of failure"]], "Vertical scaling makes one server bigger, while horizontal scaling adds more servers behind a load balancer."],
    ["CapEx", "OpEx", "买下来，天天付", [["Buy and own the server", "Rent it from AWS"], ["Paid up front, depreciates", "Paid as you use it"], ["Guess the capacity first", "Match the real demand"]], "CapEx is money spent up front on assets you own, while OpEx is the running cost you pay as you use a service."],
    ["Scalability", "Elasticity", "能长大，会缩回", [["Can handle growth", "Grows and shrinks automatically"], ["Planned, longer term", "Follows demand, short term"]], "Scalability is the ability to handle growth, while elasticity adds and removes resources automatically as demand changes."]
  ],
  sims: ["scale"],
  quiz: [
    ["A shop changes its server from t3.small to t3.large before a sale. What is this?", ["Vertical scaling", "Horizontal scaling", "Elasticity", "Fault tolerance"], "One uncle got taller. Same number of servers."],
    ["Why does horizontal scaling remove the single point of failure?", ["If one server fails, the others keep serving", "One big server never fails", "It needs no load balancer", "It stops all traffic during repair"], "One auntie faints, the others keep selling."],
    ["Your bill shows exact hours and GB used. Which characteristic?", ["Measured service", "Multi-tenancy", "Broad network access", "Resource pooling"], "The uncle counts every piece."],
    ["Many customers share one physical server but can't see each other. Which characteristic?", ["Multi-tenancy", "Measured service", "Elasticity", "On-demand self-service"], "Many families, one long table."],
    ["Which TCO factor do people forget?", ["IT labour", "Server", "Storage", "Network"], "The intern who raises a hand."],
    ["A yearly software subscription is…", ["OpEx, because you are renting it", "CapEx, because it is paid once a year", "CapEx, because it is expensive", "Neither"], "Stop paying and it's gone, so you never owned it."]
  ],
  write: ["w-scale"], sc: [1, 2, 3, 4, 5, 9, 10, 11]
},
food: {
  t: "Food Court", topic: "Service models, deployment models, who is responsible", ev: "sure",
  evq: "“Focus on this chapter.” “Who is responsible for this task? Justify your answer.” Hybrid for banking, insurance and hospitals.",
  hook: "Three ways to get lunch: an empty kitchen, a ready stall, or just sit and eat. A cockroach appears, and everyone shouts about whose job it is.",
  story: [
    "M|I'm hungry. Three choices. Rent an empty kitchen and do everything yourself. That's [[IaaS]], like EC2.",
    "A|Too much work. I just want to bring my recipe.",
    "M|Then take a ready stall. The stove is there, you bring only your code. [[PaaS]], like Elastic Beanstalk.",
    "A|Or I sit down and eat. [[SaaS]]! Like Gmail.",
    "M|Eek, a cockroach! Whose job? If it's in the building wall, management. The building, the hardware and the [[virtualisation layer]] are security [[OF the cloud]], AWS's job.",
    "A|And if it's in my own cupboard?",
    "M|Yours. The [[guest OS]], [[security groups]], IAM and your data are security [[IN the cloud]], the [[customer]]'s job. The test is one question. [[Who configured it?]]",
    "A|But in the ready stall, the stove is theirs. So patching the RDS engine is AWS!",
    "M|Correct, because RDS is managed. Now look at the four tables. Open to everyone, [[public]]. One family only, [[private]]. UM, APU and UPM share a table for one research project, [[community]].",
    "A|And that bank uncle with one leg in the locked room and one leg in the food court?",
    "M|[[Hybrid]]. Sensitive data stays private, the busy website goes public. Banks, insurance, hospitals."
  ],
  kj: { t: "谁配置，谁负责", l: [
    ["I 自己煮，P 带食谱，S 坐下吃", "IaaS: you manage from the OS up. PaaS: you manage code and data. SaaS: you just use it"],
    ["云本身归 AWS", "Security OF the cloud: hardware, network, data centre, virtualisation layer"],
    ["云里面归你", "Security IN the cloud: guest OS, security groups, IAM, data, encryption"],
    ["谁配置，谁负责", "Who configured it? You clicked it, it's yours. You can't touch it, it's theirs"],
    ["大家用公共，一家用私有", "Public: anyone, on the provider's infrastructure. Private: one organisation"],
    ["同规矩用社区，两边放用混合", "Community: several organisations with the same needs. Hybrid: private for sensitive data, public for elasticity"]
  ], en: "OF is AWS. IN is me." },
  pairs: [
    ["Security OF the cloud", "Security IN the cloud", "云本身，云里面", [["AWS", "Customer"], ["Data centre and hardware", "Guest OS and patches on EC2"], ["Virtualisation layer", "Security groups and IAM"], ["Customer can't touch it", "Customer configures it"]], "AWS is responsible for security OF the cloud because customers cannot touch it, while the customer is responsible for security IN the cloud because they configure it."],
    ["IaaS", "PaaS", "空厨房，现成摊", [["EC2", "Elastic Beanstalk"], ["You patch the guest OS", "AWS manages the platform"], ["Most control, most work", "Bring only code and data"]], "With IaaS you manage the operating system upwards, while with PaaS you manage only your code and data."],
    ["Community cloud", "Hybrid cloud", "同规矩，两边放", [["Several organisations share", "One organisation uses two types"], ["Same rules or same project", "Sensitive part private, busy part public"], ["UM, APU and UPM research", "Bank, insurance, hospital"]], "A community cloud is shared by organisations with common requirements, while a hybrid cloud joins private and public clouds."]
  ],
  sims: ["resp", "deploy"],
  quiz: [
    ["Who patches the guest OS on an EC2 instance?", ["The customer, because EC2 is IaaS", "AWS, because it owns the server", "Both take turns", "Nobody, it patches itself"], "Your own cupboard, your own cockroach."],
    ["Who patches the MySQL engine on Amazon RDS?", ["AWS, because RDS is a managed service", "The customer, because it's their data", "The customer, through SSH", "The database users"], "You can't even open that cupboard."],
    ["A security group leaves port 22 open to the world. Whose fault?", ["The customer's, they configured it", "AWS's, it runs the network", "AWS's, it owns the port", "Nobody's"], "Who clicked it?"],
    ["A hospital keeps patient records on site, but its booking site must handle sudden crowds. Which model?", ["Hybrid", "Public", "Community", "Private"], "Sensitive part private, busy part public."],
    ["Three universities share one platform for the same research project. Which model?", ["Community", "Hybrid", "Private", "Multi-cloud"], "Same rules, shared table."],
    ["You only want to upload code and manage as little as possible. Which model?", ["PaaS", "IaaS", "On-premises", "Private cloud"], "Bring the recipe, not the stove."]
  ],
  write: ["w-resp", "w-hybrid"], sc: [6, 7, 8, 12, 34, 35]
},
juice: {
  t: "Juice Bar", topic: "Virtualisation and the evolution of computing", ev: "quiz",
  evq: "She will not ask “what is serverless” alone. She'll ask how virtualisation, containerisation and serverless differ.",
  hook: "One huge jug poured into many cups. A bare-chested man called Type 1 stands directly on the ice. Type 2 needs a chair called Windows.",
  story: [
    "M|The juice bar. One huge jug, poured into many cups. One physical server, many [[virtual machines]]. That's [[server virtualisation]].",
    "A|And the man pouring?",
    "M|He's the [[hypervisor]]. The bare-chested one stands directly on the ice. [[Type 1]], [[bare-metal]], fast, used in data centres.",
    "A|Bare chest, bare metal. I can't unsee that. And the one sitting on a chair?",
    "M|[[Type 2]], [[hosted]]. He needs a chair called an operating system. VirtualBox on your laptop.",
    "A|Five drinks on the menu: server, storage, network, application, desktop.",
    "M|Some Students Need Another Drink. Many bottles poured into one tank, [[storage]] virtualisation. Straws drawn by software, VLAN and VPN, [[network]]. A drink sent to your phone, Office 365, [[application]]. Your whole table follows you to any seat, [[desktop]], or VDI.",
    "A|Why is there a cat on the wall in nine photos?",
    "M|My Super Cat Does Great Utility Clouds, then Fog, Edge. [[Mainframe]], [[supercomputer]], [[cluster]], [[distributed]], [[grid]], [[utility]], [[cloud]], fog, edge.",
    "A|And containers? Those tiny cups?",
    "M|A VM carries its own [[guest OS]]. A container shares the host's [[kernel]], so it's light. Serverless? You never see the bar. You bring only your [[code]]."
  ],
  kj: { t: "光身踩冰，坐椅喝茶", l: [
    ["光身踩冰一型机", "Type 1, bare-metal: runs directly on hardware. Fast, for data centres"],
    ["坐在椅上二型机", "Type 2, hosted: runs on an operating system, like VirtualBox"],
    ["服储网应桌", "Five types: server, storage, network, application, desktop (Some Students Need Another Drink)"],
    ["大超集分网用云雾边", "Mainframe, super, cluster, distributed, grid, utility, cloud, fog, edge"],
    ["虚机带 OS，容器共内核，无服只写码", "VM has a guest OS, a container shares the kernel, serverless needs only code"]
  ], en: "Bare chest, bare metal." },
  pairs: [
    ["Type 1 hypervisor", "Type 2 hypervisor", "光身踩冰，坐在椅上", [["Bare-metal", "Hosted"], ["Directly on the hardware", "On top of an OS"], ["Faster, data centres", "Slower, testing on a laptop"], ["VMware ESXi, KVM", "VirtualBox"]], "A Type 1 hypervisor runs directly on the hardware, while a Type 2 hypervisor runs on top of a host operating system."],
    ["Virtual machine", "Container", "自带系统，共用内核", [["Has its own guest OS", "Shares the host kernel"], ["Heavy, minutes to start", "Light, seconds to start"], ["EC2", "ECS, EKS, Fargate"]], "A virtual machine includes a full guest OS, while a container shares the host's kernel and carries only the app and its libraries."],
    ["Grid computing", "Cloud computing", "借来凑，租来用", [["Decentralised, many owners", "Centralised, one provider"], ["Join idle machines for one big job", "Rent what you need, pay as you go"]], "Grid computing joins machines from many owners for one big task, while cloud computing rents resources from one provider."]
  ],
  sims: ["virt", "evo"],
  quiz: [
    ["Which hypervisor runs directly on the hardware?", ["Type 1, bare-metal", "Type 2, hosted", "Both", "Neither"], "Bare chest, straight on the ice."],
    ["Staff log in to their own desktop from any branch PC. Which virtualisation?", ["Desktop (VDI)", "Application", "Server", "Network"], "The whole table follows you."],
    ["VLAN and VPN are examples of…", ["Network virtualisation", "Storage virtualisation", "Server virtualisation", "Desktop virtualisation"], "Straws drawn by software."],
    ["Why is a container lighter than a VM?", ["It shares the host's OS kernel", "It has no code inside", "It runs without any OS", "It has a smaller hypervisor"], "No guest OS to carry."],
    ["20 servers each run one nearly idle app. What fixes the waste?", ["Server virtualisation", "Application virtualisation", "Buying faster servers", "Network virtualisation"], "Pour them into cups on fewer jugs."],
    ["Which idea gave cloud its pay-per-use business model?", ["Utility computing", "Grid computing", "Cluster computing", "Edge computing"], "Charged by the meter, like electricity."]
  ],
  write: ["w-vcs", "w-virt3"], sc: [13, 14, 15, 16, 17, 18, 95]
},
copy: {
  t: "Photocopy Shop", topic: "Regions, AZs, edge locations and redundancy", ev: "sure",
  evq: "“Zone A has three copies, Zone B has one copy… which one should I choose, and why?” Also how to choose a Region, and how the three places differ.",
  hook: "You photocopy your birth certificate. A drawer burns, a city floods, a country goes to war. The auntie asks: what are you afraid of?",
  story: [
    "M|The photocopy shop. The auntie asks one question. What are you afraid of?",
    "A|Losing my birth certificate!",
    "M|Three copies in the same drawer is [[locally redundant]]. Cheapest, but one fire and all three are gone.",
    "A|Then put copies in three branches across the city.",
    "M|[[Zone redundant]], three [[Availability Zones]]. One branch floods, you still have two. Medium price.",
    "A|And if the whole city goes under?",
    "M|A copy in another country. [[Geo redundant]], two [[Regions]], the most expensive. The CFO cries, the CEO sleeps well.",
    "A|So a Region is the city, and an AZ is a branch in it?",
    "M|A [[Region]] is a geographic area. An [[AZ]] is one or more [[data centres]] with separate power. An [[edge location]] is the 7-Eleven near your house. It keeps popular copies so you don't travel.",
    "A|How do I choose the city?",
    "M|Lecturers Love Strong Coffee. [[Law]] or data governance first, then [[latency]], then [[services]] available, and [[cost]] last. Illegal and cheap is still illegal."
  ],
  kj: { t: "你怕什么？", l: [
    ["怕火：同一抽屉三份", "Locally redundant: copies in one data centre. Cheapest, survives a disk or server failure"],
    ["怕水：同城三家分店", "Zone redundant: copies across AZs in one Region. Survives losing one AZ, medium cost"],
    ["怕战：另一个国家", "Geo redundant: copies in two Regions. Survives losing a Region, most expensive"],
    ["城市、分店、便利店", "Region: geographic area. AZ: data centres with separate power. Edge location: cache near users"],
    ["法、近、有、价", "Choose a Region: law, latency, services, cost, in that order"]
  ], en: "Lecturers Love Strong Coffee: law, latency, services, cost." },
  pairs: [
    ["Availability Zone", "Edge location", "分店，便利店", [["Runs your servers", "Caches copies of content"], ["For availability", "For low latency"], ["Inside a Region", "Many more, near users"], ["EC2, RDS", "CloudFront"]], "An Availability Zone hosts your resources for high availability, while an edge location caches content close to users for low latency."],
    ["Zone redundant", "Geo redundant", "同城三店，另一国家", [["Copies across AZs", "Copies across Regions"], ["Survives one AZ failing", "Survives a whole Region failing"], ["Medium cost", "Highest cost"]], "Zone redundancy survives the loss of one AZ, while geo redundancy survives the loss of a whole Region at a higher cost."],
    ["Regional service", "Global service", "分地区，通天下", [["EC2, Lambda, VPC, S3 buckets", "IAM, Route 53, CloudFront"], ["You pick the Region", "No Region to pick"]], "Regional services run in the Region you pick, while global services such as IAM apply everywhere."]
  ],
  sims: ["disaster", "region"],
  quiz: [
    ["Three copies sit in one data centre. What is it, and what can't it survive?", ["Locally redundant, and it can't survive losing the data centre", "Zone redundant, and it can't survive a disk failure", "Geo redundant, and it can't survive a flood", "It can survive everything"], "All three copies in one drawer."],
    ["The CEO wants to survive an AZ failure. The CFO wants low cost. Choose.", ["Zone redundant", "Locally redundant", "Geo redundant", "No redundancy"], "It survives an AZ and costs less than geo."],
    ["What is checked first when choosing a Region?", ["Data governance and law", "Cost", "Latency", "Number of AZs"], "Illegal and cheap is still illegal."],
    ["A subnet lives at which level?", ["Availability Zone", "Region", "Edge location", "Global"], "The VPC is Region level, a subnet sits in one AZ."],
    ["Which service has no Region setting?", ["IAM", "EC2", "Lambda", "RDS"], "IAM is global."],
    ["Fans worldwide say photos load slowly. What do you use?", ["CloudFront at edge locations", "A bigger EC2", "One more AZ", "RDS Multi-AZ"], "The 7-Eleven near their house."]
  ],
  write: ["w-red", "w-place"], sc: [19, 20, 21, 22]
},
dance: {
  t: "Dance Studio", topic: "Software life cycle, testing, microservices, IaC", ev: "maybe",
  evq: "“In the final exam I might ask: which of the following, or list down three.” About testing and the development life cycle.",
  hook: "Can Boys Try Dancing More? One dancer checks his own feet at home. On stage, six relatives judge while eating curry sandwiches.",
  story: [
    "M|The dance studio. The poster says, Can Boys Try Dancing More? [[Code]], [[build]], [[test]], [[deploy]], [[maintain]].",
    "A|That boy is practising alone, looking at his own feet.",
    "M|That's a [[unit test]]. One small part, checked by its own developer, in the [[build]] phase. Everybody writes test phase and loses the mark.",
    "A|And when they dance as a pair?",
    "M|[[Integration]] test, do the parts work together? The whole show is a [[system]] test. The audience tries it, [[user acceptance]]. And a thousand people on the floor is a [[load]] or performance test.",
    "A|One dancer in the corner does the singing, lights and tickets, all alone.",
    "M|That's a [[monolith]]. He sneezes, the whole show stops. Better, one job each, deployed separately. [[Microservices]].",
    "A|What is he reading?",
    "M|The stage plan, in text. Build the same stage again anywhere. [[Infrastructure as Code]], with [[CloudFormation]].",
    "A|And the six judges eating?",
    "M|Our Strict Relative Packs Curry Sandwiches. The six pillars. [[Operational excellence]], [[security]], [[reliability]], [[performance efficiency]], [[cost optimisation]], [[sustainability]]."
  ],
  kj: { t: "自己的脚，自己先看", l: [
    ["写、建、测、发、守", "Code, build, test, deploy, maintain"],
    ["单元测试在建不在测", "Unit tests belong to the build phase"],
    ["单、合、全、客、压", "Unit, integration, system, user acceptance, load or performance"],
    ["一人包办是单体，一人一职是微服", "Monolith: every feature in one app. Microservices: small services, deployed separately"],
    ["舞台写成字，哪里都能搭", "Infrastructure as Code: build the same environment from a template (CloudFormation)"],
    ["营、安、靠、效、省、绿", "Six pillars: operational excellence, security, reliability, performance, cost, sustainability"]
  ], en: "Check your own feet at home: unit tests are in build." },
  pairs: [
    ["Monolithic", "Microservices", "一人包办，一人一职", [["All features in one app", "One service for each feature"], ["One bug can stop everything", "Others keep running"], ["Redeploy the whole app", "Deploy one service alone"], ["Scale everything together", "Scale only the busy part"]], "A monolithic app puts every feature in one deployment, while microservices split it into small services that are deployed and scaled separately."],
    ["Unit test", "Integration test", "看自己的脚，看两人配合", [["One small part", "Parts working together"], ["Build phase", "Test phase"], ["By the developer", "By the test team or pipeline"]], "A unit test checks one part on its own, while an integration test checks that the parts work together."],
    ["Waterfall", "Agile", "一次走完，小步快跑", [["One phase after another", "Short repeated cycles"], ["Feedback at the end", "Feedback every cycle"]], "Waterfall finishes each phase once in order, while agile delivers in short cycles with frequent feedback."]
  ],
  sims: ["test", "pillar"],
  quiz: [
    ["Unit tests belong to which phase?", ["Build", "Test", "Deploy", "Maintain"], "He checks his own feet at home."],
    ["The payment part works and the order part works. Do they work together?", ["Integration test", "Unit test", "Load test", "Peer review"], "Dancing as a pair."],
    ["Only the search feature is busy. Which architecture lets you scale just that?", ["Microservices", "Monolithic", "Waterfall", "Client-server"], "Call more dancers for one job only."],
    ["What does CloudFormation give you?", ["The same environment, rebuilt from a template", "A dashboard of CPU use", "A list of who did what", "A cheaper EC2 price"], "The stage plan, written in text."],
    ["“Recover from failure” is which pillar?", ["Reliability", "Security", "Sustainability", "Cost optimisation"], "The relative who always cooks a spare."],
    ["Your app calls S3 from C# code. What does it use?", ["AWS SDK", "The console", "A key pair", "CloudFormation"], "Code talks through the SDK."]
  ],
  write: ["w-test", "w-mono"], sc: [23, 24, 25, 28, 29, 32, 33, 79, 113]
},
guard: {
  t: "Guard House", topic: "IAM, authentication and authorization", ev: "sure",
  evq: "Least privilege is “one of the words I always ask during the final exam.” User, group, policy and role “will come up”.",
  hook: "Three aunties guard the gate. Silence means no. One yes lets you walk. Then one auntie screams NO and you freeze.",
  story: [
    "M|Passes out. The guard asks two questions. Who are you? That's [[authentication]]. What are you allowed to do? That's [[authorization]].",
    "A|I logged in, but he won't let me into the finance room.",
    "M|You passed the first and failed the second. Now the passes. A staff card with your name is an IAM [[user]], [[long-term]]. A department is a [[group]]. The rule sheet on the wall is a [[policy]], written in [[JSON]].",
    "A|And the auditor with a visitor sticker?",
    "M|A [[role]]. [[Temporary credentials]]. An app on EC2, a Lambda function, a person from another account, all wear the visitor sticker.",
    "A|Someone wrote the master key inside his code and pushed it to GitHub!",
    "M|Aiyo. Delete that key, attach a role. And never use [[root]] for daily work. Lock it with [[MFA]].",
    "A|Three aunties at the gate. I ask, can I come in? Nobody answers.",
    "M|Silence is no, [[implicit deny]]. One auntie says yes, [[explicit allow]]. You walk. Then another screams no. [[Explicit deny]] always wins.",
    "A|Can I just ask for all the keys, to save time?",
    "M|[[Least privilege]]. Only the keys your job needs. She asks this word every year."
  ],
  kj: { t: "三个阿姨守大门", l: [
    ["先问你是谁，再问你能干嘛", "Authentication: who you are. Authorization: what you may do. Always in this order"],
    ["用户长期，角色临时", "User: one person, long-term credentials. Role: temporary credentials for a service, app or visitor"],
    ["群组共享，策略说了算", "Group: users who share policies. Policy: a JSON document that allows or denies actions"],
    ["没说可以就是不可以", "Implicit deny: no matching allow means no"],
    ["一个说不，全部停下", "Explicit deny always wins over any allow"],
    ["只给够用的钥匙", "Least privilege: only the permissions the task needs"]
  ], en: "User stays, Role visits, Group shares, Policy decides." },
  pairs: [
    ["Authentication", "Authorization", "你是谁，你能干嘛", [["Who are you?", "What may you do?"], ["Password, access keys, MFA", "IAM policies"], ["First", "Second"], ["Fails: can't log in", "Fails: access denied"]], "Authentication proves who you are, while authorization decides what you are allowed to do after that."],
    ["IAM user", "IAM role", "长期员工，临时访客", [["Long-term credentials", "Temporary credentials"], ["One person", "A service, an app or another account"], ["Password and access keys", "Assumed, then expires"]], "An IAM user has long-term credentials for one person, while a role gives temporary credentials to whoever assumes it."],
    ["Identity-based policy", "Resource-based policy", "贴在人身上，贴在东西上", [["Attached to a user, group or role", "Attached to a resource, like a bucket"], ["What can this person do?", "Who can touch this thing?"]], "An identity-based policy is attached to a user, group or role, while a resource-based policy is attached to the resource itself."],
    ["Console access", "Programmatic access", "用眼点，用码叫", [["Username and password", "Access key ID and secret access key"], ["Management Console", "CLI, SDK, API calls"]], "Console access uses a username and password, while programmatic access uses an access key ID and a secret access key."]
  ],
  sims: ["iam", "who"],
  quiz: [
    ["A group policy allows S3. A user policy explicitly denies S3. Can the user open S3?", ["No, explicit deny always wins", "Yes, the group policy is stronger", "Yes, allow came first", "Only from the console"], "One auntie screamed."],
    ["No policy mentions DynamoDB at all. Can the user read a table?", ["No, implicit deny", "Yes, nothing blocks it", "Yes, but read-only", "Only with MFA"], "Silence is no."],
    ["An app on EC2 must read S3. The safest way?", ["Attach an IAM role to the instance", "Put access keys in the code", "Use the root key", "Make the bucket public"], "Visitor sticker, not a copied key."],
    ["An audit team from another AWS account needs two weeks of access. Give them…", ["A role they can assume", "An IAM user each", "Your root password", "A new group"], "Temporary means role."],
    ["Login works, but “Access denied” appears on the finance database. What failed?", ["Authorization", "Authentication", "MFA", "Encryption"], "He knows who you are. You just may not enter."],
    ["What is the best first step for the root account?", ["Turn on MFA and stop using it daily", "Share it with the team", "Create access keys for it", "Delete it"], "Lock the master key away."]
  ],
  write: ["w-auth", "w-keys", "w-four"], sc: [36, 37, 38, 39, 40, 41, 42, 43, 78]
},
condo: {
  t: "Condo Gate", topic: "VPC, subnets, security groups and network ACLs", ev: "maybe",
  evq: "“Security groups” is one of her sample blanks and worth 2 marks. Writing “Network ACL” there got only 1.",
  hook: "Your door guard remembers your face. The gate guard has no memory at all, and stops you again on the way back with your nasi lemak.",
  story: [
    "M|This condo is a [[VPC]], your private network. Rooms facing the street are the [[public subnet]]. Rooms deep inside are the [[private subnet]].",
    "A|The web server likes the street. Who's hiding inside?",
    "M|The [[database]]. Nobody from the street may knock on its door. The main gate is the [[internet gateway]].",
    "A|But the database needs to download updates!",
    "M|It sends the [[NAT gateway]], an errand boy who goes out for it. Outsiders can't use him to come in.",
    "A|Two guards here. One at my door, one at the gate.",
    "M|Your door guard is the [[security group]], on the [[instance]]. He remembers your face, so you go out and come back freely. [[Stateful]]. And he only has a list of who may enter, [[allow rules]] only.",
    "A|The gate guard stopped me on the way out, and again on the way back with my nasi lemak!",
    "M|He's the [[network ACL]], on the [[subnet]]. No memory, [[stateless]]. But he can do one thing the door guard can't. He can say no to one person. [[Deny]] rules.",
    "A|So, block one bad IP address…",
    "M|Network ACL. And let only the web server reach MySQL? Security group, [[port 3306]], source is the web server's security group."
  ],
  kj: { t: "门卫有记性，闸口没记性", l: [
    ["门卫认脸，出去能回来", "Security group: stateful. Return traffic is allowed automatically"],
    ["闸口忘光，来回都要查", "Network ACL: stateless. Check inbound and outbound rules both"],
    ["门卫守门口，闸口守小区", "Security group on the instance. Network ACL on the subnet"],
    ["门卫只会说好，闸口也会说不", "Security group: allow rules only. Network ACL: allow and deny"],
    ["网站靠街，数据库躲里面", "Web server in a public subnet, database in a private subnet"],
    ["跑腿小弟只出不进", "NAT gateway: private servers reach out, nobody outside can start a connection in"]
  ], en: "Door remembers. Gate forgets." },
  pairs: [
    ["Security group", "Network ACL", "有记性，没记性", [["Instance level", "Subnet level"], ["Stateful", "Stateless"], ["Allow rules only", "Allow and deny rules"], ["All rules checked", "Rules in number order"], ["Let the web server reach MySQL", "Block one IP address"]], "A security group is stateful and protects an instance, while a network ACL is stateless and protects a subnet."],
    ["Public subnet", "Private subnet", "靠街，躲里面", [["Route to the internet gateway", "No direct route from the internet"], ["Web server, load balancer", "Database"], ["Goes out through the internet gateway", "Goes out through a NAT gateway"]], "A public subnet has a route to the internet gateway, while a private subnet reaches out only through a NAT gateway."]
  ],
  sims: ["net"],
  quiz: [
    ["Which one can block a single bad IP address?", ["Network ACL", "Security group", "NAT gateway", "Route 53"], "Only the gate guard can say no."],
    ["You allow inbound port 80 in a security group. Do you need an outbound rule for the reply?", ["No, it is stateful", "Yes, always", "Only for HTTPS", "Only in a private subnet"], "The door guard remembers your face."],
    ["Where should an RDS database sit?", ["In a private subnet", "In a public subnet", "At an edge location", "Outside the VPC"], "It hides inside."],
    ["Servers in a private subnet must download patches. What do you add?", ["A NAT gateway", "A public IP on each server", "CloudFront", "A second VPC"], "Send the errand boy."],
    ["What controls network access to an RDS DB instance? (her blank)", ["Security groups", "Network ACLs", "IAM groups", "Route tables"], "Exact word, two marks."],
    ["A network ACL allows inbound 80 but nothing outbound. What happens?", ["The reply is blocked", "Everything works", "Only HTTPS works", "The security group fixes it"], "No memory, so he stops you on the way back."]
  ],
  write: ["w-sgacl", "w-secure"], sc: [66, 67, 50]
},
shop: {
  t: "Shop Lots", topic: "Choosing compute, paying for EC2, staying online", ev: "sure",
  evq: "“I will not ask you to list three types of compute service. I will ask you when to use each.” EC2 or Beanstalk is “a common question I like to ask”.",
  hook: "Five landlords fight over you: an empty lot, a food stall, a fixed-price kiosk, a glass display window, and a ghost who only appears when you ring.",
  story: [
    "M|Five landlords, one tenant. You. First, [[EC2]], the empty shop lot. You control everything, even the [[operating system]]. You also clean everything.",
    "A|I have one part-time developer and a normal web app.",
    "M|Then [[Elastic Beanstalk]]. Upload the code. He handles deployment, scaling and monitoring.",
    "A|My cousin has a small blog and hates surprise bills.",
    "M|[[Lightsail]], the kiosk with a [[fixed monthly price]]. And a [[React]] front end from Git goes to [[Amplify]], the display window. In her answer, Beanstalk doesn't do React.",
    "A|Who's that ghost?",
    "M|[[Lambda]]. Ring the bell, he appears, works a few seconds, disappears. No server, no bill when idle.",
    "A|And the canteen? People carrying lunchboxes.",
    "M|Containers. [[ECR]] is the shelf, [[ECS]] and [[EKS]] are the staff, and EKS speaks Kubernetes. [[Fargate]] is the canteen where you never see the kitchen.",
    "A|Now, how do I pay less rent?",
    "M|Always open, take a one or three year pass, [[Reserved]]. Can stop and restart any time, [[Spot]], up to ninety percent off with [[two minutes' warning]]. Not sure? [[On-Demand]]. Old licence per core? [[Dedicated Hosts]].",
    "A|And if my shop burns down?",
    "M|[[Load balancer]], [[Auto Scaling]], [[two AZs]]. Say all three, every time."
  ],
  kj: { t: "五个房东抢租客", l: [
    ["要控制，选 EC2", "EC2: full control of the OS, custom software. You patch and scale"],
    ["只上传，选 Beanstalk", "Elastic Beanstalk: a web app with little admin"],
    ["怕账单，选 Lightsail", "Lightsail: a simple site at a fixed monthly price"],
    ["写 React，选 Amplify", "Amplify: front end deployed from Git"],
    ["按铃才来，选 Lambda", "Lambda: event-driven, short jobs, no cost when idle"],
    ["随叫、月票、捡漏、包车", "On-Demand, Reserved or Savings Plans, Spot, Dedicated"],
    ["一个分流，自动加减，两个机房", "High availability: load balancer, Auto Scaling, two or more AZs"]
  ], en: "Good Cats Make Ah-ma Smile: general, compute, memory, accelerated, storage optimised." },
  pairs: [
    ["EC2", "Elastic Beanstalk", "空店，现成摊", [["IaaS", "PaaS"], ["You manage OS, patches, scaling", "AWS handles deployment, scaling, monitoring"], ["“Full control”, “custom software”", "“Small team”, “just upload the code”"]], "EC2 gives full control of the server, while Elastic Beanstalk deploys and scales a web app with little administration."],
    ["ECS", "Fargate", "看得见厨房，看不见厨房", [["Can run on a cluster of EC2 you manage", "No servers to manage"], ["“Docker across a cluster of EC2”", "“Containers, no provisioning”"]], "ECS can run containers on EC2 instances you manage, while Fargate runs them without any servers to manage."],
    ["Reserved Instances", "Spot Instances", "月票，捡漏", [["Commit 1 or 3 years", "Taken back with 2 minutes' warning"], ["Steady, always on", "Can stop and restart"], ["Database, payroll", "Batch jobs, rendering"]], "Reserved Instances suit steady workloads with a long commitment, while Spot Instances suit fault-tolerant jobs that can be interrupted."],
    ["EBS volume", "Instance store", "留得住，停了就没", [["Data stays after stop", "Data is lost on stop"], ["Snapshots go to S3", "Temporary cache only"]], "Data on an EBS volume persists after the instance stops, while data on an instance store is lost."]
  ],
  sims: ["landlord", "rent", "ha"],
  quiz: [
    ["“A React front end, deployed from GitHub.”", ["AWS Amplify", "Elastic Beanstalk", "Lightsail", "ECS"], "The glass display window."],
    ["“One part-time developer, an ASP.NET app, must scale during sales.”", ["Elastic Beanstalk", "EC2", "EKS", "Dedicated Hosts"], "Upload the code, he does the rest."],
    ["“Microservices, but not serverless.”", ["Containers on ECS", "Lambda", "Amplify", "Lightsail"], "They closed the Lambda door, so containers are left."],
    ["“Overnight batch job that can restart any time, cheapest possible.”", ["Spot Instances", "Reserved Instances", "On-Demand", "Dedicated Hosts"], "Standby ticket."],
    ["“A caching engine that keeps large datasets in memory.” Which instance family?", ["Memory optimised", "Storage optimised", "Compute optimised", "General purpose"], "The cat that never forgets."],
    ["What runs a script only the first time an instance starts?", ["User data", "Metadata", "AMI", "Key pair"], "The robot's first-day checklist."],
    ["Which three things keep a web app up when one data centre fails?", ["Load balancer, Auto Scaling, two or more AZs", "Bigger EC2, more EBS, a key pair", "CloudTrail, IAM, KMS", "Lightsail, Spot, S3"], "Say all three, every time."]
  ],
  write: ["w-comp", "w-ha"], sc: [44, 45, 46, 47, 48, 49, 51, 52, 53, 54, 55, 56, 57, 58, 68, 69, 70, 76, 86, 87, 88]
}
};
