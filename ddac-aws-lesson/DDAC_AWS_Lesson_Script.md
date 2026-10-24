# AWS from the Ground Up — DDAC (CT071-3-3) study script

Source for NotebookLM. This is the full narration of an 85-scene lesson covering CT071-3-3 DDAC Chapters 1–6 (cloud basics, history and virtualisation, AWS Global Infrastructure, cloud development phases and tools, securing access with IAM, compute with EC2 and Elastic Beanstalk) plus storage, databases, networking, serverless, containers, monitoring and the Smart Agriculture & Flood Early Warning assignment.

Lines starting "Exam:" give the lecturer's expected exam answer where it differs from how AWS works today. For the exam, use the lecturer's version; for the assignment, use the real AWS version.

## Chapter 1: Cloud basics

### Life before the cloud

Keywords: Traditional computing model; Infrastructure as hardware; Procurement cycle; Guessing capacity; Overestimated capacity; Underestimated capacity

Before the cloud, infrastructure meant hardware. To launch a system, a company needed space, staff, physical security, planning and a large up-front payment called capital expenditure. Hardware also has a long procurement cycle. Ordering, shipping and installing a server takes weeks. Worst of all, you have to guess. The amber line is what users really need over time. The dashed line is what you bought, sized by guessing the theoretical maximum peak. Most of the year, the gap between the two is money spent on idle machines. That is overestimated capacity. Then on a peak day, like an eleven-eleven sale or a flood warning sent to a whole state, demand jumps above what you bought. That is underestimated capacity: the site slows down or crashes. Your lecturer's picture: traditional IT is like owning a generator. You buy it up front, guess how big it must be, and repair it yourself.

### What cloud computing is

Keywords: Cloud computing definition; On-demand delivery; Pay-as-you-go pricing; Infrastructure as software; Undifferentiated heavy lifting

So what is cloud computing? The definition on your slide, from AWS, is: the on-demand delivery... ...of compute power, database, storage, applications and other IT resources... ...via the internet... ...with pay-as-you-go pricing. Your lecturer's tip: don't memorise it, rebuild it from keywords. Internet: you need it. Demand: no demand, no cloud. Resources to meet the demand: compute, storage, database. Service: they are sold as a service. Measured: you pay for what you use. The big shift is in how you think. Stop treating infrastructure as hardware... ...and treat it as software. Software can change quickly, easily and cheaply. AWS takes away the undifferentiated heavy lifting, like racking servers, power and cooling, so your team spends its time on the app itself. In everyday terms, the cloud is TNB electricity instead of your own generator. Switch it on when you need it, and pay for what you used.

### Characteristics: BOMMPRE

Keywords: Broad network access; On-demand self-service; Measured service; Multi-tenancy; Pay as you go; Resource pooling; Elasticity; NIST five characteristics; Rapid elasticity

Your lecturer built the characteristics of cloud computing into one memory word: BOMMPRE. B, O, M, M, P, R, E. B is broad network access. The cloud is reached over the network, from any standard device. That comes from the words via the internet. O is on-demand self-service. You create resources yourself, whenever you need them, without asking someone at the provider. M is measured service. Usage is monitored and metered, so it can be charged by consumption. The second M is multi-tenancy. Ten thousand customers cannot each get a physical server, so virtualisation splits one server into many virtual machines that are kept apart. Think of a condominium: one building, many families, each behind a locked door. P is pay as you go. You pay only for what you use. R is resource pooling. Idle computing sits in a pool. You take it when you need it and give it back when you don't, like a shared bicycle station. That is how a provider can hand you a server in minutes. E is elasticity. Resources grow and shrink automatically with demand. Her example: an AirAsia zero-fare sale, when everyone logs in at once. If a question asks for the official definition, NIST lists five: on-demand self-service, broad network access, resource pooling, rapid elasticity and measured service.

### Scalability, elasticity and the four scaling terms

Keywords: Scalability; Elasticity vs scalability; Vertical scaling; Scale up; Scale down; Horizontal scaling; Scale out; Scale in; Auto Scaling supports elasticity

Two words get mixed up in exams: scalability and elasticity. Scalability is the general ability to handle more work by adding resources, whether a person does it or a machine does. Elasticity is automatic. Resources grow and shrink by themselves as demand changes. In AWS, the technology that supports elasticity is Auto Scaling. Now the four scaling terms. Vertical scaling changes the size of one machine. Scale up means better hardware, like going from a t3.micro to a t3.large. Scale down means a smaller machine. Like upgrading your laptop's RAM instead of buying a new laptop. It is simple, but there is always a biggest size, and changing size usually means a short stop and restart. Horizontal scaling changes the number of machines. Scale out means adding servers. Scale in means removing them. You need a load balancer to spread the work across them. Like a supermarket opening more checkout counters, with a staff member sending shoppers to the shortest queue. Memory trick: scale out puts more servers out on the floor. Scale up makes the same server taller.

### High availability and its friends

Keywords: High availability; Redundancy; Fault tolerance; Disaster recovery; Reliability; Availability vs reliability; 99.99% availability; Load balancer failover

Your lecturer said she will ask this in the final exam: how does a cloud provider give you ninety-nine point nine nine percent availability? Here is the answer, step by step. First, redundancy: keep extra copies. Here the app runs on two servers instead of one, ideally in different places. Users reach a load balancer, which spreads requests across both copies. Now server A fails. The load balancer notices and moves all traffic to server B. That is fault tolerance: the system keeps working when a part fails. The result is high availability: the service stays accessible, with minimal downtime. Disaster recovery is the bigger version: getting services back after a major failure, using copies kept somewhere else. And don't mix up availability with reliability. Availability means it is reachable when you need it. Reliability means it keeps giving correct results over time. A fill-in-the-blank from your notes: a load balancer moves traffic from a failed server to a working server.

### IaaS, PaaS and SaaS

Keywords: Cloud service models; IaaS; PaaS; SaaS; XaaS; FaaS; DBaaS; More control, more cost; Target users of service models

Cloud models are templates for how you use the cloud. There are two kinds: service models and deployment models. First, the service models. To compare them, look at who manages each layer, from networking at the bottom up to the application. On-premises, in your own server room, you manage all eight layers yourself. With Infrastructure as a Service, IaaS, the provider runs the networking, storage, servers and virtualisation. You still manage the operating system, runtime, data and application. Amazon EC2 is IaaS. You get the most control, and it suits system and network administrators. With Platform as a Service, PaaS, the provider also runs the operating system and runtime. You bring only your code and data. Elastic Beanstalk is PaaS. Its target user is the developer. With Software as a Service, SaaS, you just use a finished application, like Gmail or Office 365. Its target user is the end user. Your lecturer's pyramid: SaaS has the most users sharing the cost, IaaS the fewest. So her rule is, the more you can control, the more you pay. On the slide's arrow: more control on the left, less control on the right. Later models joined the list, like Function as a Service and Database as a Service. All of them together are called XaaS, everything as a service.

### Deployment models

Keywords: Cloud deployment models; Public cloud; Private cloud; Community cloud; Hybrid cloud; Multi-cloud; On-site private cloud; Off-site private cloud; Hybrid vs multi-cloud

The second kind of cloud model is the deployment model: which kind of cloud you put your system on. Your lecturer listed five. Public cloud: the provider's infrastructure is open to the general public. AWS, Azure and Google Cloud are public clouds. Your assignment runs on a public cloud. Private cloud: infrastructure dedicated to one organisation only. There are two kinds of private cloud. On-site, the provider sets up the hardware at your company. Off-site, the hardware stays at the provider and only your staff reach it through a VPN, like the company VPN you used during your internship. Community cloud: shared by organisations with common requirements, such as a group of hospitals or government agencies. The cost is shared among the members. Hybrid cloud: private and public combined. For example, a company keeps sensitive systems private but uses the public cloud for everything else. Multi-cloud is the current trend: using several providers and picking the strongest for each job. PayPal tested several providers before choosing. Exam: in class, hybrid was defined as mixing deployment models, and multi-cloud as several providers. And careful: public and private subnets inside one VPC is not a hybrid cloud.

### Deployment models compared

Keywords: Deployment model comparison table

Here is the comparison table from your slides. Public cloud is the easiest to set up. The others need IT skills. Data security and privacy: public is marked low, but that really means you control less of it. The big providers' data centres are very secure. Private and hybrid are high. Data control follows the same pattern. Reliability: public is marked vulnerable, private and hybrid high. Scalability: high everywhere except community, which has a fixed capacity. Cost: public is the cheapest, private the most expensive, community shares the cost among members, and hybrid sits between public and private. And in-house hardware: public needs none; for the others, it depends on how they are built.

### Six advantages of the cloud

Keywords: Trade capital expense for variable expense; Massive economies of scale; Stop guessing capacity; Increase speed and agility; Stop spending money on running data centres; Go global in minutes; Easy collaboration; Cost-efficiency; Automatic updates; Productivity; Flexibility; Global reach; Agility

AWS describes six advantages of cloud computing. Learn all six by name. One: trade capital expense for variable expense. Instead of building a data centre based on a forecast, you pay only for what you consume. Two: benefit from massive economies of scale. Because millions of customers share AWS, it buys and runs hardware more cheaply, and passes the savings on as lower prices. Three: stop guessing capacity. Remember the overestimated and underestimated lines? Now you scale on demand. Four: increase speed and agility. Getting a new server goes from weeks to minutes, so teams can experiment more. Five: stop spending money on running and maintaining data centres. Your money goes into the business and its customers instead of the heavy lifting. Six: go global in minutes. You can deploy your app in Regions all over the world with a few clicks. The opening slide of this topic also lists everyday advantages: easy collaboration, like working with a friend in Melaka from Johor, cost-efficiency, disaster recovery, productivity, automatic updates, high availability and flexibility.

### CapEx, OpEx and TCO

Keywords: CapEx; OpEx; Capital expenditure; Operational expenditure; Variable cost; Fixed cost; Balance sheet and depreciation; TCO; Total cost of ownership; Four TCO cost factors; Direct and indirect costs

Two money words appear in every cloud exam. CapEx, capital expenditure, is a large up-front payment for something you own and use for years. Buying your own servers is CapEx. So are land, delivery trucks, factory machinery, and a custom ERP system built for long-term use. OpEx, operational expenditure, is the regular cost of keeping things running. Rent, electricity, salaries, printer ink, ads, and your monthly cloud bill. An annual SaaS subscription is still OpEx, because you rent the service and lose it when you stop paying. The test: does it buy, or extend the life of, an asset you own for over a year? Then it's CapEx, which is why a major engine overhaul counts. A routine cost or a rented service is OpEx. CapEx goes on the balance sheet and is depreciated. OpEx is fully expensed in the current period. Variable cost changes with usage; fixed cost stays the same whatever you use. To decide whether moving to the cloud is worth it, companies calculate TCO, the total cost of ownership. It estimates all direct and indirect costs of a system, on-premises versus cloud, over the same period, such as three years. It has four cost factors: server, storage, network and IT labour. Direct costs are hardware and licences. Indirect costs are electricity, cooling, space, staff time and downtime. Think of a car: its true cost includes insurance, road tax, petrol and servicing, and only then do you compare it with Grab.

### How AWS charges you

Keywords: Compute, storage, data transfer charges; Data transfer in is free; Pay as you go; Pay less when you reserve; Pay less when you use more; Reserved Instances; AURI, PURI, NURI; EC2 billing by state

AWS charges for three main things: compute, storage, and data transfer. Data coming into AWS is generally free. Data going out to the internet is charged. There are three pricing models. Pay as you go: no commitment, pay for what you use. That's On-Demand. Pay less when you reserve: commit for one or three years to get a discount. That's Reserved Instances. Payment options are all upfront, partial upfront or no upfront. All upfront gives the biggest discount. Your notes say those three options are certification level, not final exam. Pay less when you use more: volume tiers inside one service. For example, the more gigabytes you store in S3, the lower the price per gigabyte. It is not a discount for using many different services. And a classic fill-in-the-blank. A stopped EC2 instance is not charged for compute, but it is still charged for storage, its EBS disk. Terminate it and nothing is charged, unless you chose to keep the disk.

### Same jobs, new names

Keywords: Traditional IT vs AWS; Firewalls vs security groups; Router and switch vs ELB and VPC; DAS, SAN, NAS, RDBMS

The last slide of chapter one maps old jobs to their new AWS names. Security: firewalls and ACLs become security groups and network ACLs, and administrators' access becomes IAM. Networking: routers, network pipelines and switches become Elastic Load Balancing and Amazon VPC. Compute: on-premises servers become EC2 instances, launched from AMIs. Storage and database: direct attached storage becomes EBS, network attached storage becomes EFS, storage area networks map to EBS and S3, and a relational database server becomes RDS. The key takeaway: almost anything you can build with traditional IT can also be built as an AWS service.

## Chapter 2: History & virtualisation

### How computing evolved

Keywords: Evolution of computing; Mainframe; Supercomputer; Cluster computing; Parallel computing; Distributed computing; Grid computing; Utility computing; Cloud computing stage; Fog computing stage; Edge computing stage; Six technologies behind cloud; Utility computing business model

Chapter two starts with history. Cloud computing is all about renting computing services, and that idea first appeared in the 1950s. Here is how we got from there to today. First, the mainframe: one big, expensive central computer shared by many users through terminals. It stored a lot of data, but processed it slowly. So came the supercomputer, built for maximum speed, for science problems like weather forecasting and physics. But it was extremely expensive. Cluster computing linked many cheaper computers so they worked together as one. Cluster computing is also known as parallel computing: like ten cooks in one kitchen working on the same order. Distributed computing split tasks across networked computers in different places, like restaurant branches in different towns sharing the work by phone. Grid computing shared idle resources across organisations and locations. But each member still had to maintain its own machines, which cost money. So utility computing appeared: computing sold as a metered service, like electricity. Computing became the fifth utility after water, electricity, gas and telephone. Then cloud computing: on-demand access to shared, scalable resources, owned and run by one central provider in huge automated data centres. Finally fog and edge computing moved some processing closer to devices, because of the flood of data from the Internet of Things. Memory trick for the first seven: My Super Cat Does Great Utility Clouds, then fog and edge. Two exam lines. Six technologies made the cloud: mainframes, parallel computing, supercomputers, distributed computing, grid computing and utility computing. And what makes cloud different from cluster and grid is the utility computing business model: you pay for what you use. The stages overlap and still exist side by side.

### Grid computing vs cloud computing

Keywords: Grid vs cloud; Grid middleware; Decentralised vs centralised; Batch vs interactive

A favourite short-answer question: differentiate grid and cloud computing. Start with the two key differences. Grid is decentralised, with many owners. Cloud is centralised, with one provider. Grid is reached through special grid middleware. Cloud is reached through standard web protocols, over the internet instead of only inside a corporate network. Grid spans multiple domains with normal scalability. Cloud is a single domain with high scalability. Grid uses distributed computing for maximum computing power on batch jobs. Cloud uses a client-server model, on demand, for interactive applications. And cloud charges per use. Think of it this way: grid is a potluck, everyone brings food and nobody is in charge. Cloud is a restaurant: one owner, and you pay for what you order.

### Fog and edge computing

Keywords: Fog computing; Edge computing; Low latency; Edge location vs edge computing; IoT data flow

The last two stages, fog and edge, came from the Internet of Things. Data flows from devices, through the edge and the fog, up to the cloud. Picture a factory. The devices are the machines. Edge computing is the worker at each machine, throwing out broken parts immediately. Fog is the floor supervisor, combining reports from many machines. The cloud is head office, reading the summary. Edge computing processes data at or right next to where it is generated. Its main reason is very low latency, so it suits real-time systems like self-driving cars and cameras. Fog computing is a layer between the cloud and the devices that filters data from many devices, reducing latency and network traffic. Used in smart cities and monitoring. The cloud stays the central place for big, scalable storage and analytics. Your flood sensors could use the same idea: filter readings near the river, and send only what matters to AWS. One trap: an AWS edge location is not edge computing. An edge location is a CloudFront site that caches copies of content near users. Edge computing means processing data near the device.

### Virtualisation

Keywords: Virtualisation; Transforms hardware into software; Traditional vs virtualised server; Virtual machine; Guest OS; Server consolidation; Multi-tenancy and virtualisation; Benefits of virtualisation

Now the technology that makes the cloud possible: virtualisation. The definition to learn: virtualisation is technology that transforms hardware into software. It creates virtual versions of servers, storage, networks and other physical machines. A traditional server runs one operating system and usually one app on the hardware. Most of the time, that machine sits idle. A virtualised server adds a virtualisation layer, the hypervisor, on top of the hardware. On top of that run several virtual machines. Each VM is a software-defined, isolated computer with its own guest operating system. One VM runs Windows and a web app, another runs Linux and a database. A third VM can belong to a completely different customer, and they cannot see each other. That is how virtualisation enables multi-tenancy. They are not the same word: virtualisation is the technology, multi-tenancy is the sharing it makes possible. The benefits: more agility, flexibility and scalability, with big cost savings. Ten idle servers can be consolidated onto two, saving power, cooling and space. VMs are also isolated, quick to create, and easy to copy for disaster recovery. Think of a condo: one plot of land, many separate units.

### Five types of virtualisation

Keywords: Server virtualisation; Hardware virtualisation; Network virtualisation; VLAN; VPN; SDN; Desktop virtualisation; VDI; VMware Horizon View; Application virtualisation; Office 365; Storage virtualisation; SAN; VMware vSAN; SDS; Classifying a virtualisation scenario

There are five common types of virtualisation. One: server virtualisation, also called hardware virtualisation. A hypervisor creates virtual machines and consolidates them onto one large physical server, so resources are used efficiently and different operating systems run at the same time. Examples: VMware ESXi, KVM and Hyper-V. On AWS: EC2. Two: network virtualisation. Network resources move from hardware into software. You can combine many physical networks into one virtual network, or divide one into separate ones. The example is a VLAN, a part of a LAN created in software that groups devices regardless of where they sit. A VPN is another. On AWS: the VPC. Three: desktop virtualisation. The whole desktop environment is separated from the device and hosted centrally, as a virtual desktop infrastructure, VDI. You get your files and apps on any PC, licences and patches are managed in one place. Example: VMware Horizon View. Four: application virtualisation. An app is delivered from a server to your laptop, phone or tablet over the internet, without installing it. It's secure, easy to manage, and available anytime, anywhere. The best example is Office 365. Five: storage virtualisation. Physical hard drives are combined into a single pool. It is cheap and easy, and data can be replicated to another location for disaster recovery. Example: VMware vSAN. A SAN, a storage area network, belongs here. Memory trick: S S N A D, Some Students Need Another Drink. To classify a scenario, find what is being pooled or faked. Routers, VLANs, tenant networks: network. Many servers onto a few hosts: server. Thin-client desktops: desktop. Pooled drives: storage. Microservices and containers: application. Exam note: in her classification, containers count as application or container virtualisation. Strictly, they are operating-system-level virtualisation that shares the host's kernel. And a SAN is storage virtualisation, even though network is in its name.

### Hypervisors: Type 1 vs Type 2

Keywords: Hypervisor; Virtual machine monitor (VMM); Type 1 bare-metal hypervisor; Type 2 hosted hypervisor; Host OS; VMware ESXi; Hyper-V; KVM; Xen; VirtualBox; VMware Workstation; Parallels Desktop; AWS Nitro

A hypervisor is a program for creating and running virtual machines. It is also called a virtual machine monitor, VMM. It isolates its own resources from the VMs and lets you create and manage them. There are two types. Type 1, the bare-metal hypervisor, is used by companies and the cloud. It has three layers: physical hardware, the hypervisor directly on top, then the virtual machines. There is no host operating system in between. Because it talks to the hardware directly, it is faster, near-native, with high isolation. It runs in enterprise data centres and clouds. Examples: VMware ESXi, Microsoft Hyper-V, KVM and Xen. Type 2, the hosted hypervisor, is for end users. It has four layers: hardware, then a host operating system like Windows, then the hypervisor as an ordinary app, then the VMs. Every request passes through the host OS, so there is more overhead, and if the host crashes, every VM goes down. But it's easy to install. It's used for development and testing on a PC. Examples: Oracle VirtualBox, VMware Workstation, Parallels Desktop. Two details from your notes. Hyper-V is Type 1, even though you switch it on inside Windows: it slides underneath Windows. And AWS EC2 runs on Type 1 hypervisors: today the Nitro system, based on KVM; older types like t2 used Xen. Think of Type 1 as shops built straight on the land, and Type 2 as rooms rented inside an existing house.

## Chapter 3: Global infrastructure

### AWS Regions

Keywords: AWS Global Infrastructure; Region; Selecting a Region; Data governance and legal requirements; Proximity to customers (latency); Services available in the Region; Cost varies by Region; Asia Pacific (Malaysia) Region; AWS backbone network; Learner Lab Regions

Chapter two ends with the AWS Global Infrastructure. It has three levels: Regions, Availability Zones and edge locations. First, the Region. A Region is a geographical area, like Northern Virginia, Ireland, Tokyo or Singapore. Since 2024 there is also an AWS Region in Malaysia, with three Availability Zones. Every Region has a code: Malaysia is ap-southeast-5. Regions are isolated from each other. Data is not copied to another Region automatically: replicating across Regions is your choice and your job. Regions talk to each other over the AWS backbone network, AWS's own private fibre. How do you select a Region? Your notes give four factors, in this order. First, data governance and legal requirements. Some laws require data to stay in the country, or let a government access stored data. For example, European customer data may have to stay in Frankfurt. Second, proximity to customers, which means latency. A Malaysian user loading data stored in London waits longer. Third, the services available within the Region. New services don't reach every Region on day one. Fourth, cost. The same setup costs a little more or less in different Regions. One practical note from your Learner Lab sheet: your sandbox only works in two Regions, US East North Virginia, us-east-1, and US West Oregon, us-west-2. That's why your resources say us-east-1.

### Availability Zones and data centres

Keywords: Availability Zone; Data centre; Discrete data centres; Fault isolation; High-speed private networking; Redundant power and networking; 50,000 to 80,000 servers; Replicate across AZs; Cloud infrastructure features

Inside every Region are several Availability Zones, or AZs. A Region typically has two or more. This one, Ireland, has three: eu-west-1a, b and c. Each Availability Zone is a fully isolated partition of the AWS infrastructure. It is made of one or more discrete data centres. Each data centre has redundant power, networking and connectivity, and is housed in a separate facility. A data centre typically holds fifty to eighty thousand physical servers. Its location is secret, and you never pick a data centre, only an AZ. AZs are physically separated, so a flood, fire or blackout in one should not affect the others. But they are close enough to be linked by high-speed private networking. They are designed for fault isolation. That gives you high availability. AWS recommends replicating data and resources across Availability Zones. Run copies of your app in two AZs... ...and if one AZ fails, the other copy keeps serving users. Why use AZs? Scalability and elasticity, because you can add servers in other data centres. Fault tolerance, because traffic moves if one fails. High availability, with minimal downtime. And replication, keeping copies in separate places. All with no human intervention. Think of it like this: a Region is a country, an AZ is a state with its own power supply, and a data centre is one building in that state.

### Edge locations and regional edge caches

Keywords: Points of Presence; Edge location; Regional edge cache; Amazon CloudFront; Content Delivery Network (CDN); Cache hit and miss; Hot vs less popular content

The third level is the Points of Presence. These are smaller sites in many more cities, separate from the Regions. They consist of edge locations and a much smaller number of regional edge caches. They are used by Amazon CloudFront, AWS's global content delivery network, or CDN, and also by Route 53 for DNS. Their job is low latency: getting content to users faster. The first time a user in Kuala Lumpur asks for a photo, the KL edge location doesn't have it. That's a miss, so it fetches it from the origin, far away in the Region. It keeps a copy, a cache. The next users nearby get it straight from the edge. That's a hit, and it's much faster. Popular, hot content stays at the edge location. Content that isn't used often enough to stay there is kept in a regional edge cache. Like your PC's cache versus its hard disk. Your notes' picture: an edge location is a 7-Eleven near your house, stocking only the most popular items, so you don't travel to the main warehouse.

### Global or Regional? And how many copies?

Keywords: Global services; Regional services; VPC is Regional; Subnet is per AZ; Locally redundant (LRS); Zone redundant (ZRS); Geo redundant (GRS); Geo-zone redundant (GZRS); Paired regions

Some services are global and some are Regional. From the console activity: IAM and Route 53 are global, they are not tied to one Region. EC2 and Lambda are Regional: you choose where they run. Another activity answer: a VPC exists at the Region level, and a subnet exists at the Availability Zone level. Your W4 class also compared redundancy options. They were shown with Azure's storage names, but AWS gives the same choices by where you replicate. Locally redundant keeps three copies in one data centre: cheapest, but one building. Zone redundant spreads copies across three AZs in one Region. It survives one AZ going down, at a medium cost. Usually the balanced answer. Geo redundant adds copies in a second Region, a paired region a few hundred kilometres away. It survives a whole Region failing. Geo-zone redundant combines both, for the highest availability when cost is not an issue. Exam method: read what the company cares about. Cheap and not critical: local. Balanced: zone. Must survive a country-wide outage: geo. Maximum availability whatever it costs: geo-zone.

## Chapter 4: Building on AWS

### Delivering software: the SDLC

Keywords: Challenge of software delivery; Quickly, securely, reliably; Systems development lifecycle (SDLC); Plan, define, design, develop, deploy, maintain; Waterfall; Agile; Architecture diagram

Chapter three is about how software is built and delivered on the cloud. The challenge: enterprises must deliver software quickly, securely and reliably, with zero tolerance for outages. They must balance stable operations with fast new features. The systems development lifecycle, the SDLC, has six stages on your slide: plan, define requirements, design, develop, deploy and maintain. In cloud projects, the design stage means drawing the cloud architecture diagram with the provider's official service icons, showing how requests flow, for example API to Lambda to database. System development also includes installing new components, training users, testing performance and making adjustments. Two methodologies. Waterfall is sequential: each phase finishes before the next begins, so customers may wait months for feedback. Agile uses short, repeated cycles with frequent feedback, delivering small working pieces often.

### Code, build, test, deploy, maintain

Keywords: Major phases of software development; Code phase; Build phase; Unit tests; Test phase; Integration, load, UI and penetration tests; Deploy phase; Maintain phase; Peer review; Code metrics; Container images

The slide then shows the major phases of software development in more detail. Code: developers check in source code, like dot java files, and peer-review new code. Build: compile the code, run unit tests, run style checkers, gather code metrics, and create container images. Test: integration tests with other systems, load tests, user interface tests, and penetration tests. Deploy: deploy the code to production environments. Maintain: monitor the code in production to quickly detect unusual activity or errors. A favourite exam trap: unit tests belong to the build phase, not the test phase. Load and penetration tests are in the test phase.

### Monolithic vs microservices

Keywords: Monolithic architecture; Microservices; Lambda is not automatically microservices; Distributed database is not microservices; Food court analogy

Your notes add an important pair: monolithic versus microservices. A monolithic app puts every feature, the UI, login, payment and reports, in one application on one server. If one part breaks or gets busy, everything is affected. Every user hits the same server, and it runs all day even when parts are idle. Like one big shop where one broken counter disturbs everyone. Microservices split the back end by feature. Each service runs on its own server, container or function, and is deployed and scaled separately. If the payment service fails, only payment is affected. Like a food court, where each stall opens, closes or expands on its own. Two exam corrections. Lambda is not automatically microservices: Lambda, being serverless, is about cost; microservices is about splitting the app. And splitting only the database is not microservices, because every request still goes through the same server.

### Getting started on AWS: four steps

Keywords: Steps to start developing on AWS; AWS account; Root user; Set up AWS permissions; Identity = authentication; Access management = authorisation; Development environment; IDE toolkits; Interact with AWS services

How do you start developing on AWS? The slide gives four steps. Step one: get an AWS account at aws dot amazon dot com. The email that creates it becomes the root user, with full access. Don't use it day to day. Step two: set up AWS permissions with IAM. IAM has two halves. Identity, which is authentication: who can use your AWS resources. And access management, which is authorisation: which resources they can use, and in what ways. Step three: install your development environment. That's an IDE with the AWS toolkit, or AWS Cloud9 in the browser. Toolkits exist for many IDEs: Microsoft Visual Studio, Visual Studio Code, JetBrains Rider, IntelliJ IDEA and PyCharm, Eclipse, Azure DevOps, and AWS's own Cloud9. In your labs you use Visual Studio with the AWS Toolkit. Step four: interact with AWS services, through the Management Console, the command line, the SDKs or the service APIs. That's the next scenes.

### AWS Cloud9 and the AWS Toolkit

Keywords: AWS Cloud9; Browser-based IDE; Collaborative editing and chat; Cloud9 environment types; AWS CodeCommit; AWS Toolkit for Visual Studio; AWS Explorer

AWS Cloud9 is the cloud IDE on your slides. It runs in the web browser and is hosted on AWS, so you can code from any device with only a browser. It has a full editor, a debugger and a built-in terminal. Several people can edit the same code together in real time and chat. It has tools for building serverless applications, file-revision history and a continuous delivery toolchain. The setup has three parts. The development environment is your computer's browser. The runtime environment is either an EC2 instance running Cloud9, or your own server connected by SSH. And version control is AWS CodeCommit or another Git repository. In your labs you use the AWS Toolkit for Visual Studio instead. It's like a TV remote for your AWS account: through AWS Explorer you create S3 buckets, upload files and publish your app, without leaving Visual Studio. Exam note: Cloud9 is the expected answer for a cloud IDE, but in reality AWS stopped offering it to new customers in 2024.

### Four ways to talk to AWS

Keywords: AWS Management Console; AWS CLI; AWS Tools for PowerShell; AWS SAM; AWS Amplify; AWS SDKs; Service APIs; Programmatic access

There are four ways to interact with AWS services. The AWS Management Console is the web dashboard you click through. It's the easiest way to explore. The AWS Command Line Interface, the CLI, lets you type commands in a terminal on Windows, macOS or Linux, and put them in scripts. Other command line tools on the slide: AWS Tools for PowerShell, the AWS Serverless Application Model, called SAM, and AWS Amplify. The AWS SDKs are code libraries for each programming language. Your application calls AWS from its own code, for example to upload a user's photo to S3. Underneath them all are the service APIs. Every AWS service has an API, and the console, CLI and SDKs are all just different ways of calling it. The CLI and SDKs are called programmatic access. A typical short question: click through a dashboard, use the console. Create a bucket with a typed command, use the CLI. Upload photos from your app's code, use an SDK.

### How an SDK call works

Keywords: SDK request flow; Service client APIs; Resource APIs; Service endpoint; Boto3; AWS Mobile SDK; AWS IoT Device SDK; SDK languages

How does an SDK call actually work? One: your application calls a function in the AWS SDK. Two: the SDK, through its service client APIs and resource APIs, builds the request. Three: it sends an HTTPS request, signed with your credentials... ...four: to the service endpoint. An endpoint is the URL that's the entry point for a web service. Fill-in-the-blank answer: endpoint. Five: the service does the work and sends a response back to your app. SDKs exist for C plus plus, Go, Java, JavaScript, dot NET, PHP, Ruby and Python. Python's SDK is called Boto3: a popular blank in exams. There is also a Mobile SDK for Android and iOS, and an IoT Device SDK for small devices like Arduino, which your flood sensors could use.

### How AWS services are organised

Keywords: Foundational services; Infrastructure layer; Foundation services; Platform services; Applications layer; Service categories

AWS services stack in layers. At the bottom is the infrastructure you've already met: Regions, Availability Zones and edge locations. On top are the foundation services: compute, including virtual servers, automatic scaling and load balancing; networking; and storage, in object, block and archive forms. Then platform services: databases, relational, NoSQL and caching; analytics; app services like queuing, notifications, email and search; deployment and management tools like containers, DevOps tools, resource templates and monitoring; and mobile services. At the top, ready-made applications, like virtual desktops and collaboration tools. All of it runs as an on-demand utility with pay-as-you-go pricing.

### Service categories you must know

Keywords: Storage category; Compute category; Database category; Networking and content delivery; Security, identity and compliance; Amazon Redshift; Amazon Aurora; AWS Transit Gateway; AWS Direct Connect; AWS VPN; AWS Organizations; Amazon Cognito; AWS Artifact; AWS KMS; AWS Shield; S3 Glacier

These are the service categories in your syllabus, with the services you must recognise. Storage: S3, EBS, EFS and S3 Glacier, very cheap archive storage. Compute: EC2, EC2 Auto Scaling, Elastic Container Service, Elastic Container Registry, Elastic Beanstalk, Lambda, Elastic Kubernetes Service and Fargate. Database: RDS, Aurora, a MySQL and PostgreSQL compatible relational database, DynamoDB, and Redshift, the data warehouse for analytics. Networking and content delivery: VPC, Elastic Load Balancing, CloudFront, Route 53, Transit Gateway, a hub that connects many VPCs and on-premises networks, Direct Connect, a private dedicated line from your data centre to AWS, and AWS VPN, which goes over the internet. Security, identity and compliance: IAM, Organizations for managing many accounts, Cognito for sign-in to your own app, Artifact for compliance reports, KMS for encryption keys, and Shield against DDoS attacks. Your notes add monitoring: CloudWatch, CloudTrail and X-Ray. From the console activity: IAM appears under Security, Identity and Compliance, and VPC under Networking and Content Delivery.

### MVC: how your web app is organised

Keywords: ASP.NET Core MVC; Model; View; Controller; MVC request flow; Razor View; Razor Page; Routing; .NET Core cross-platform; DLL files; wwwroot; appsettings.json

Your labs build the app with ASP.NET Core MVC: model, view, controller. It splits the code into three parts so team members can work on separate pieces. Here's the request flow. A request arrives, say slash Home slash Index. The controller receives it first and decides what happens. If data is needed, the controller calls the model, which holds the data and business logic and may read the database. The controller passes the data to the view, which builds the page... ...and the response goes back to the browser. Picture a restaurant: the waiter is the controller, the recipes and ingredients are the model, and the plate is the view. A job-interview and exam question: Razor View versus Razor Page. A Razor View is only part of a page, the V in MVC, chosen by a controller. A Razor Page is a complete page with its own back end and no controller. The Identity login pages are Razor Pages. Inside the project: the default route opens the Home controller's Index action. Each controller has a matching Views folder. Your C# compiles into DLL files, and because dot NET Core is cross-platform, it runs on Linux, which is cheaper. Static files go in wwwroot. Connection strings go in appsettings dot json, but never put access keys there.

### Saving data: Identity, Entity Framework, migrations

Keywords: ASP.NET Core Identity; IdentityUser; ApplicationUser; Entity Framework (EF) Core; ORM; DbContext; Code-first; Add-Migration; Update-Database; Validation attributes; ModelState.IsValid; Tag helpers; Anti-forgery token (CSRF); Post-Redirect-Get; Role-based authorisation; Dependency injection; SQL Server LocalDB; CRUD

Your labs then add data. Every save follows the same path. A form fills an input model, which is checked by validation. Its values are copied into an entity, like Flower. Entity Framework, through the DbContext, saves it to SQL Server. Entity Framework is an ORM, object-relational mapping: a translator between C# objects and database tables. The DbContext is handed to your controller by dependency injection. In the labs the database is SQL Server LocalDB; later it can be Amazon RDS. ASP.NET Core Identity is a ready-made login system: register, login and logout pages, password hashing, and the AspNetUsers table. To add fields like full name, you create ApplicationUser, a child class that inherits from IdentityUser. In Lab 5.5, a user role column, Admin or Customer, sends each user to different pages: role-based authorisation. Tables are built code-first: your C# classes are the master copy. Add-Migration writes the plan. Update-Database applies it to the database. Like an architect's plan versus the contractor building it. Migrations change structure, not the data inside. Validation attributes like Required, StringLength and Range set the rules. Tag helpers like asp-for build the inputs. Validation runs in the browser and on the server, and only the server check, ModelState dot IsValid, is safe. The anti-forgery token blocks CSRF, and redirecting after a save stops a refresh inserting twice. Labs 5.1 to 5.3 then view, update and delete: the full set is called CRUD.

## Chapter 5: Securing access

### The shared responsibility model

Keywords: Shared responsibility model; Security OF the cloud; Security IN the cloud; Cloud service provider (CSP); Reduce customer operational burden; Client-side encryption; Server-side encryption; Network traffic protection

Chapter four: securing access. Security and compliance are a shared responsibility between the cloud service provider and the customer. That way, after an outage or a data breach, it is clear who was at fault. AWS is responsible for security of the cloud: what you can't touch. The software that runs compute, storage, database and networking; the hardware and global infrastructure, meaning Regions, AZs and edge locations; the physical data centres; and the hypervisor that separates customers. The customer is responsible for security in the cloud: your data, your software and your settings. That means customer data; the platform, applications and IAM; the operating system, network and firewall configuration; client-side encryption and data integrity; and server-side encryption and network traffic protection. The model has two objectives: reduce the customer's operational burden, and still give the customer flexibility and control. Think of renting a condo unit. Management secures the building, the lifts and the guards. You lock your own door and decide who gets your key.

### Who is responsible? It depends on the model

Keywords: Responsibility by service model; Guest OS patching; Oracle on RDS vs EC2; S3 bucket access; Who configured it for you test; AWS-owned examples; Customer-owned examples

Your share changes with the service model. With IaaS, like EC2, you manage the data, the application and the guest operating system, including its updates and security patches, the firewall and security groups. With PaaS, like RDS or Elastic Beanstalk, AWS also handles the operating system and the platform. With SaaS you mainly handle your data and who can access it. Now the class scenarios. OS patches on an EC2 instance: customer. Oracle patches when Oracle runs on RDS: AWS, because RDS is PaaS and you never installed the engine. Oracle patches when Oracle runs on EC2: customer, because you installed it yourself. Security group settings and S3 bucket access: customer, because you decide who gets in. Virtualisation infrastructure and isolation between customers: AWS. Enforcing MFA for all user logins, securing SSH keys, configuring the VPC and subnet: customer. Making sure the Management Console itself isn't hacked, protecting against network outages in Regions, and low-latency links between EC2 and S3: AWS. Your lecturer's test: who configured it for you? If you clicked or typed it yourself, it's the customer's. If it was already there and you can't touch it, it's AWS's. And always give the reason, not just the answer. Note: in the exam, classify S3 as IaaS and justify that the customer configures bucket access.

### Authentication vs authorisation

Keywords: Authentication; Authorisation; Principal; Credentials; Allow or deny; UseAuthentication before UseAuthorization; Microsoft Entra ID

Two security fundamentals. Authentication asks: who is requesting access? The requester proves its identity with credentials, like a password, access keys or an MFA code. The requester can be a person or an application. IAM calls it a principal. Authorisation comes next. Assuming the requester is authenticated, what should they be allowed to do? IAM checks the policies relevant to the request... ...and decides to allow or deny it. Picture a hotel. The front desk checks your IC: that's authentication. Your key card then opens only your room and the gym, not the kitchen: that's authorisation. Authentication must come first, because permissions can't be checked for an unknown user. In ASP.NET Core, app dot UseAuthentication goes before app dot UseAuthorization. Reversed, you get sent back to the login page again and again. And IAM's name says both: identity is authentication, access management is authorisation. Azure's equivalent is Microsoft Entra ID.

### IAM: users, groups, roles, policies

Keywords: IAM; Identity and Access Management; IAM user; IAM group; IAM role; IAM policy; Root user; Fine-grained access; IAM is global and free; Group rules; Temporary security credentials; Long-term vs temporary access

IAM, Identity and Access Management, controls who can access your AWS resources, which resources and actions they get, and how. That's called fine-grained access, like: only EC2 admins may terminate instances. A resource is anything you work with, like an EC2 instance or an S3 bucket. The account starts with the root user: the email that created it, with full power that IAM policies can't limit. Protect it with MFA, delete or never create its access keys, and keep it for account-level tasks only, like closing the account. An IAM user is one person or application that can authenticate with the account, with long-term credentials. Like a staff ID card. Use it for permanent staff. An IAM group is a collection of users given identical permissions, like a department. Best practice: attach policies to the group, not person by person. An IAM policy is the JSON document that defines which resources can be accessed and at what level. You attach it to users, groups or roles. An IAM role is an identity with permissions that isn't tied to one person. Whoever is allowed can assume it, and gets temporary security credentials that expire on their own. Like a visitor pass. Roles are used by EC2 and Lambda to reach other services, by auditors or partners who need access for a few weeks, and by users from another AWS account. That's why your Learner Lab attaches LabRole to EC2, Lambda and Beanstalk instead of storing keys. Three group rules: a user can belong to several groups, groups cannot be nested, and there is no default group. And IAM is free and global: there is no Region setting, so its rules apply everywhere.

### Signing in: credentials and MFA

Keywords: Console access; Programmatic access; Access key ID; Secret access key; Session token; Multi-factor authentication (MFA); Credentials file; Credential profiles; Never store keys in code

How does a user prove who they are? For console access, the Management Console, it's a user name and password. For programmatic access, the CLI, SDKs and APIs, it's an access key ID and a secret access key. Fill-in-the-blank: programmatic access uses an access key ID and a secret access key. Multi-factor authentication adds an extra layer on top of the password. The user is asked for a code from a hardware device or a virtual device, like a phone app. Enable it for console users and API users. Like a bank card plus a PIN: a thief needs both. On your computer, keys live in a credentials file: in your user folder, under dot aws, credentials. It holds named profiles, like default and prod, and code can choose one, for example a Boto3 session with profile name prod. Your Learner Lab account is a temporary student account, so it needs a third value: the session token. All three change every lab session, which is why you paste them into Visual Studio each time. Best practice: never store AWS credentials in code or in public places, not even in appsettings dot json. Use the credentials file, or better, a role.

### Four authentication scenarios, and why roles win

Keywords: AWS authentication; Application authentication; Resource authentication; Database authentication; IAM role for EC2; Instance profile; Access key in AMI review question

Your slides show four authentication scenarios with a photo app. One, AWS authentication: a developer signs in to AWS to build the app. Two, application authentication: a user signs in to the photo app itself. Three, resource authentication: the app uploads the photo to S3, using its own credentials. Four, database authentication: the app writes an entry for the new photo into an RDS database. Scenarios three and four are done by your code, using access keys or, better, a role. Now the review question. A company stores an access key in a text file on a custom AMI so its instances can read DynamoDB. Putting the key in S3, in user data, or on a key server all still leave a long-term key that can leak. The answer is D: create an IAM role with permission to the table, and launch the instances with that role. On EC2, the role is kept in an instance profile, like your LabInstanceProfile. It gives temporary credentials, so roles are preferred for apps on EC2 and mobile apps.

### Reading an IAM policy

Keywords: Policy JSON structure; Version; Statement; Effect; Action; Resource; Principal; ARN (Amazon Resource Name); Wildcards

IAM policies are written in JSON, JavaScript Object Notation. You need to know the parts, not write them from memory. Here's a bucket policy. Version is the policy language version. The real value is always 2012-10-17. Your slide shows 2018, which is a typo. Statement holds one or more rules. Principal says who. It only appears in resource-based policies, like this bucket policy, which lets another account, account B, read the bucket. Effect is Allow or Deny. Action is the service and the action, like s3 colon GetObject. A star means any action, and s3 colon Get star means every action starting with Get. Resource says which resource, written as an ARN, an Amazon Resource Name: AWS's own address for a resource. A plain star means all resources. The order of these keys inside a statement doesn't matter.

### Types of IAM policy

Keywords: Identity-based policy; Resource-based policy; Bucket policy; Managed policy; AWS managed policy; Customer managed policy; Inline policy; AmazonS3ReadOnlyAccess; Versioning and rollback

There are two ways to classify policies. First, by where they attach. An identity-based policy is attached to a user, group or role, and answers: what does this identity have access to? Like your staff card listing the rooms you may enter. A resource-based policy is attached to a resource, like an S3 bucket policy, and answers: who has access to this resource? It has a Principal field and can share with another account. Like the list on a door of who may come in. Second, by how they're stored. A managed policy is standalone and can be attached to many identities. AWS managed ones, like AmazonS3ReadOnlyAccess, are written by AWS; customer managed ones are written by you. Benefits: reusability, central change management, versioning and rollback, and you can delegate permission management. An inline policy is embedded in one principal: a strict one-to-one relationship, not shared, and deleted with the identity. Use it for a precise permission that must never be reused, like starting and stopping specific EC2 instances. Exam note: the slide labels inline as resource-based. Strictly it is identity-based, just glued to one identity. Describe it as embedded, one-to-one, not shared.

### How IAM decides, and least privilege

Keywords: IAM policy evaluation; Implicit deny; Explicit deny; Explicit allow; Explicit deny always wins; Principle of least privilege

How does IAM decide whether to allow a request? First, all permissions are implicitly denied by default. Nothing is allowed unless a policy allows it. Step one: is the permission explicitly denied anywhere? If yes, the answer is deny. An explicit deny always wins, whatever order the statements are written in. Step two: if not, is it explicitly allowed? If yes, allow. If neither, it's an implicit deny. Fill-in-the-blank: all permissions are implicitly denied by default, and an explicit deny always overrides an allow. The best practice that goes with this is the principle of least privilege. Start by granting the minimum permissions needed for the job, then add more only when needed. Like an intern getting the meeting room key, not the server room key. Why? A mistake, an insider, or a stolen login can only damage what that identity can reach.

### Case study: BrightTech’s IAM design

Keywords: IAM case study; Designing users, groups and roles; ReadOnlyAccess; External accountant role

Let's apply it to the class activity, BrightTech Solutions. Three departments, each with different needs. First, every long-term staff member gets their own IAM user. Never share the root login. Engineering, Sharon and Carmen Lee, need EC2, S3 and RDS for development and testing, so they go in an Engineering group with those permissions. Finance, Ali and Joel Lee, need the finance bucket only, plus a policy letting them manage their own passwords and keys. IT Support, John, Coco Lim and Hunda Jessicca, need read-only access to everything, so their group gets the ReadOnlyAccess managed policy. John also holds the root credentials. Lock them away with MFA, and let John use his own IAM user in IT Support every day. The external accountant, Lonely Nex, only works the first week of each month. Give her a role, not a user: temporary access, with no permanent credentials to leak. In your answer, justify each choice: least privilege, groups for easier management, roles for temporary access, and MFA for everyone.

## Chapter 6: Compute: EC2

### What “compute” means

Keywords: Compute; Compute resources; CPU (millicores); Memory (bytes); AWS compute services; Amazon Lightsail; AWS Batch; AWS Outposts; VMware Cloud on AWS; AWS Serverless Application Repository

Chapter five is about compute. In cloud computing, compute is a general term for the processing power, memory, networking, storage and other resources a program needs to run successfully. Compute resources are measurable amounts you can request and consume. CPU, the brain of the computer, is measured in millicores. Memory is measured in bytes. On one physical device, an app is limited to that device. On the cloud, it can use resources from many machines at the same time. AWS offers many compute services. The module covers EC2, EC2 Auto Scaling, the container services ECR, ECS and EKS, Fargate, Elastic Beanstalk and Lambda. The slide also lists others you should recognise: Amazon Lightsail for simple virtual servers, AWS Batch for batch jobs, AWS Outposts, which puts AWS hardware in your own data centre, VMware Cloud on AWS, and the Serverless Application Repository.

### Four kinds of compute service

Keywords: Categorising compute services; Instance-based; Function-based; Container-based; Serverless computing; Choosing the optimal compute service; Performance efficiency

Your slide sorts compute services into four kinds. Amazon EC2 is infrastructure as a service, instance-based: you provision virtual machines and manage them however you like. A familiar idea for most IT people. AWS Lambda is serverless computing, function-based and low cost. You write code that runs on a schedule or when triggered by events. The slide's advice: use it when possible. ECS, EKS, Fargate and ECR are container-based. They let you spin up and run jobs more quickly. Fargate reduces the admin work. Elastic Beanstalk is platform as a service for web applications. You focus on your code, and it ties easily into databases and DNS. It's fast and easy to start. Which one is best depends on your use case. Ask: what is your application design, what are your usage patterns, and which settings do you want to manage yourself? Choosing the wrong one leads to lower performance efficiency.

### Amazon EC2

Keywords: Amazon EC2; Elastic Compute Cloud; EC2 instance; Guest operating system control; Example uses of EC2; aws ec2 run-instances

Amazon EC2, Elastic Compute Cloud, gives you virtual machines in the cloud, called EC2 instances. In AWS compute, virtual machines are called instances. It gives you full control over the guest operating system, Windows or Linux, on each instance. You can launch instances of any size into an Availability Zone anywhere in the world, from Amazon Machine Images, with a few clicks or a line of code. They're ready in minutes, and you control the traffic to and from them. Anything an on-premises server does, an EC2 instance can do: web, application, database, game, mail, media, catalog, file, computing and proxy servers. Instances can also be created programmatically. This one AWS CLI command, aws ec2 run-instances, launches an instance from an image, with an instance type, a key pair, a security group and a Region. It assumes the key pair and security group already exist.

### Launching an instance: nine choices

Keywords: Basic components of EC2; Launch instance wizard; Network settings; User data; Storage options; Tags; Security group; Key pair; IAM role for EC2

When you launch an EC2 instance, the wizard asks for nine things. They are numbered on your slide, and a review question asks you to know them. One: the AMI, the template. Two: the instance type, which sets CPU, memory, storage and network. Three: network settings, meaning which VPC and subnet, and whether to give it a public IP. Four: an IAM role, if software on the instance needs other AWS services. Five: user data, a script that runs the first time it starts. Six: storage options for the root volume and any extra volumes. Seven: tags, labels you attach. Eight: the security group, its firewall. And nine: the key pair, for logging in securely. Let's look at each one.

### The AMI: your server template

Keywords: Amazon Machine Image (AMI); Quick Start AMIs; My AMIs; AWS Marketplace AMIs; Community AMIs; Creating a new AMI; Copy AMI to another Region

An Amazon Machine Image, an AMI, is the template used to create an EC2 instance. It contains a Windows or Linux operating system, and often some pre-installed software. You choose from four sources. Quick Start: Linux and Windows AMIs provided by AWS. My AMIs: any AMI you created. AWS Marketplace: pre-configured templates from third parties. And community AMIs, shared by others, which you use at your own risk. You can also create your own. In Region A, launch an instance from a starter AMI. Connect to it and modify it, by hand or with a script, for example upgrading the installed software. Then capture it as a new AMI. You can also import a virtual machine. Finally, copy the new AMI to any other Region where you want to use it. AMIs are Regional, so this copy step matters.

### Instance types

Keywords: Instance type; General purpose; Compute optimised; Memory optimised; Storage optimised; Accelerated computing; Instance family, generation, size; t2, t3, m5, c5, r5

The instance type determines the instance's memory, processing power, disk space and type, and network performance. Always start from the use case: how will this instance be used? There are five instance type categories. A review question asks for all five. General purpose, like t2, t3, m5, for broad use. Compute optimised, like c5, for high performance. Memory optimised, like r5, for in-memory databases. Accelerated computing, like p3 and g4, with GPUs for machine learning. And storage optimised, like i3, for distributed file systems. Every name has three parts: family, generation and size. t3 dot large means family t, generation 3, size large. Your Learner Lab only allows sizes from nano to large.

### Network settings, security group, key pair

Keywords: VPC and subnet for EC2; Public IP address; Security group rules; Port, protocol, source; TCP, UDP, ICMP; Common ports 22, 80, 443, 1433, 3306; Key pair; Public key and private key; .pem and .ppk; vockey

Network settings: where should the instance be deployed? Pick the VPC, and optionally the subnet. And should it get a public IP address automatically? Yes, if it must be reachable from the internet, like a web server in a public subnet. The security group is a set of firewall rules that control traffic to the instance. It sits outside the instance's guest operating system. Each rule names a port, a protocol, and a source. Protocols are TCP, UDP or ICMP. The source can be an IP address range or another security group. Common ports: SSH on 22, HTTP on 80, HTTPS on 443, Microsoft SQL on 1433, MySQL on 3306. A nice pattern: the database only accepts port 1433 from the web server's security group, not from the whole internet. Finally the key pair. AWS stores the public key on the instance; it's like a padlock on the door. You keep the private key file, a dot pem or dot ppk file, and it's the only key that opens it. On Linux you use it to SSH in. On Windows you use it to get the administrator password. In Learner Lab, the ready-made key pair is called vockey.

### Storage, user data, tags and the IAM role

Keywords: Root volume; Amazon EBS for EC2; Instance store; Ephemeral storage; Delete on termination; Volume encryption; User data script; Tags; Cost allocation tags; Instance profile; LabInstanceProfile

Storage options. You configure the root volume, where the guest operating system is installed, and you can attach more volumes. Amazon EBS gives durable, block-level storage volumes. You can stop the instance and start it again, and the data is still there. Instance store is ephemeral storage on disks attached to the host computer. If the instance stops, because of user error or a fault, the data is deleted. Other storage, not for the root volume, includes mounting Amazon EFS or connecting to S3. For each volume, you set the size in gigabytes, the type, solid state or hard disk, whether to delete it when the instance terminates, and whether to encrypt it. User data is an optional script you give at launch. It runs the first time the instance starts, for example updating and installing software. Used cleverly, it reduces the number of custom AMIs you have to maintain. Tags are labels: a key and an optional value, like Project equals FloodWarning. They attach metadata, which helps with filtering, automation, cost allocation and access control. And the IAM role: if software on the instance must talk to other AWS services, attach a role. A role attached to an EC2 instance is kept in an instance profile. In Learner Lab, that's LabInstanceProfile. You can attach it at launch or to a running instance.

### The instance lifecycle

Keywords: EC2 instance lifecycle; Pending; Running; Stopping; Stopped; Rebooting; Shutting-down; Terminated; Hibernate; Stop and start vs terminate; Only EBS-backed instances can stop; Elastic IP address; Termination protection

An EC2 instance moves through states. When you launch it from an AMI, it is pending while AWS prepares it. Then it is running. This is when you pay for compute. Reboot it and it goes to rebooting and back to running. Stop it, or stop with hibernate, and it goes through stopping to stopped. Only instances backed by Amazon EBS can be stopped. While stopped, you don't pay for compute, but you still pay for the EBS disk. Start it again and it goes back through pending to running. Terminate it and it goes through shutting-down to terminated. That's permanent. The recap question: stop and start keeps the instance and its EBS data, to use again later. Terminate deletes the instance for good. In the lab you also tested termination protection, which blocks accidental terminate. IP addresses: rebooting changes nothing. But stopping and starting gives a new public IP address and public DNS name, while the private ones stay. If you need a public IP that never changes, associate an Elastic IP address. It stays in your account until you release it.

### Instance metadata and CloudWatch monitoring

Keywords: Instance metadata; 169.254.169.254; Amazon CloudWatch for EC2; Basic monitoring; Detailed monitoring; 15 months of metric history; EC2 hands-on activity

Instance metadata is data about your instance. While connected to it, you can read it at a special address, 169.254.169.254, slash latest slash meta-data, in a browser or with curl. It returns values like the public and private IP address, the public hostname, the instance ID, its security groups, Region and Availability Zone, and any user data. Scripts can read it to configure the instance or its applications. Amazon CloudWatch monitors EC2 instances, with near-real-time metrics shown as charts on the console's Monitoring tab, and fifteen months of history. Basic monitoring is the default and costs nothing extra: metric data every five minutes. Detailed monitoring has a fixed monthly rate for seven pre-selected metrics, delivered every one minute. In your hands-on you launched a web server, viewed its system log, updated its security group, resized it from t2.micro to t2.small and its root volume from eight to ten gigabytes, explored EC2 limits, and tested termination protection. The next activity turned an EC2 into a PHP web server.

## Chapter 7: Compute: Elastic Beanstalk

### AWS Elastic Beanstalk

Keywords: AWS Elastic Beanstalk; Managed service; Infrastructure provisioning; Health monitoring; Elastic Beanstalk is free; Supported platforms; Apache, NGINX, Passenger, Puma, IIS; Benefits of Elastic Beanstalk

Chapter six: AWS Elastic Beanstalk, an easy way to get web applications up and running. It is platform as a service. It's a managed service that automatically handles infrastructure provisioning and configuration, deployment, load balancing, automatic scaling, health monitoring, analysis and debugging, and logging. You upload your code, and Beanstalk handles the deployment. You manage only your code. AWS manages the HTTP server, application server, language interpreter, operating system and host. It supports web apps written for Java, dot NET, PHP, Node.js, Python, Ruby, Go and Docker, and deploys on servers such as Apache, NGINX, Passenger, Puma and Microsoft IIS. Its benefits: fast and simple to start, better developer productivity, difficult to outgrow, and you still have complete resource control. Short question: Elastic Beanstalk is free, yet your account is still charged. Why? There's no charge for Beanstalk itself, but you pay for the resources it creates, like EC2, the load balancer and RDS.

### What you can still control

Keywords: Controllable elements in Elastic Beanstalk; On-Demand, Reserved and Spot instances; HTTPS on the load balancer; Environment variables; Run in more than one AZ

Beanstalk does a lot for you, but you can still control many things. You select the operating system, like Amazon Linux or Windows Server. You choose EC2 instances: On-Demand, Reserved or Spot. You pick from several database and storage options, and you can enable login access to the EC2 instances to troubleshoot directly. You can quickly improve reliability by running in more than one Availability Zone, and improve security by enabling HTTPS on the load balancer. You get built-in CloudWatch monitoring with notifications about application health. You can adjust server settings, like JVM settings, and pass environment variables. You can run other components side by side, like a memory caching service, and read the log files without logging in to the servers.

### Applications, environments and roles

Keywords: Beanstalk application; Beanstalk environment; Environment domain; Web server environment; Worker environment; Single instance preset; High availability preset; Service role; LabRole; Platform version

In Beanstalk, the application groups your app versions and environments. Each upload of your code is an app version, stored as a zip in S3. The environment is the running copy: its EC2 instances, load balancer and Auto Scaling group. And the domain is its address, something like name dot us-east-1 dot elasticbeanstalk dot com. The free address is http only. There are two environment tiers. A web server environment handles web requests. A worker environment runs background jobs taken from an SQS queue. And two presets: single instance, one EC2, cheap for testing; or high availability, with a load balancer and Auto Scaling. The most important setting in your lab: the two roles. The service role is LabRole, which lets Beanstalk build, change and delete resources. The EC2 instance profile is LabInstanceProfile. Choose wrong and you can't update or even terminate the environment. Also pick the platform dot NET Core on Linux with the same dot NET version as your project, because PaaS only supports the versions AWS lists.

### From Visual Studio to the cloud

Keywords: Publish to AWS; AWS Toolkit credentials; dotnet publish; Deployment flow; Nginx reverse proxy; CI/CD; AWS CodePipeline

Lab 2.3: deploying from Visual Studio. First, copy the Learner Lab credentials, the access key, secret key and session token, into the AWS Toolkit's credentials file. They change every session. Right-click the project and choose Publish to AWS. Your C# is compiled into DLLs, the wwwroot folder is copied, and it's all zipped. The zip is uploaded to Beanstalk's S3 bucket as a new application version. S3 is a version store here, not a backup of your data. Beanstalk, using LabRole, deploys it to the EC2 instance... ...where it's unpacked into slash var slash app slash current and restarted. Now a visitor opens the domain. The security group allows port 80. Nginx, like a receptionist on port 80, passes the request to your app, which runs controller, model and view, and returns the page. Note: the live site only changes when you publish again. There's no CI/CD, automatic build and deploy on every change. A tool like AWS CodePipeline would do that.

### EC2 or Elastic Beanstalk?

Keywords: IaaS vs PaaS; EC2 vs Elastic Beanstalk; Shop lot vs food-court stall

A common short question: differentiate IaaS and PaaS using EC2 and Elastic Beanstalk. EC2 gives you an empty virtual server. Beanstalk gives you a ready web platform. With EC2, you install and manage everything yourself: the operating system, updates, the web server and the app. With Beanstalk, you upload your app, and it creates the EC2, scaling, load balancer and even the database from your settings. EC2 can run any kind of server or software. Beanstalk only supports the platforms and versions AWS lists. So EC2 suits teams that need full control. Beanstalk suits a small team with no server administrator, like the FloraMart case study. Picture it: EC2 is an empty shop lot, where you bring your own kitchen. Beanstalk is a food-court stall: the stove is ready, but you cook only what the stall supports. And remember, Beanstalk still rents an EC2 underneath.

## Chapter 8: Storage & databases

### Structured data, unstructured data and three storage types

Keywords: Structured data; Unstructured data; Schema; Block storage; File storage; Object storage; Archive storage; Amazon EBS; Amazon EFS; Amazon S3; S3 Glacier

Chapters seven to nine cover storage and databases, and your W1 lab already started them. First, two kinds of data. Structured data has a schema: every record has the same boxes, like a form with name, IC and phone. It goes in a database. Unstructured data has no schema: photos, PDFs, videos. It goes in storage, like S3. Rule: schema, database; no schema, storage. Storage comes in three types. Block storage is a disk, like your laptop's hard drive. On AWS it's Amazon EBS, attached to one EC2 instance. File storage is a shared folder, like an office network drive. On AWS it's Amazon EFS, which many instances can use at once. Object storage stores whole files, each with its own link, like Google Drive. On AWS it's Amazon S3. Your lecturer's key point: in object storage, changing one character replaces the entire file. That's why uploading a file with the same name overwrites the old one. There's also archive storage: S3 Glacier, very cheap but slow to get back. Memory trick: B F O. Block is a disk, File is a folder, Object is an online link.

### Amazon S3 basics

Keywords: S3 bucket; S3 object; Object key; Object URL; Bucket naming rules; Globally unique bucket names; No real folders; 11 nines durability; Default encryption; Two uses of S3

Amazon S3, Simple Storage Service, stores files, which it calls objects, inside containers called buckets. Think of a bucket as a top-level folder. Each object has a key: its full name. There are no real folders: photos slash 2026 slash station-07 dot jpg is one object whose name contains slashes. Each object also has a URL, made of the bucket name, s3, and the Region. AWS's internal address for it is an ARN, but users only need the URL. Because the bucket name is part of a web address, it must be globally unique across all of AWS. Only lowercase letters, numbers, hyphens and dots. No capitals. S3 is designed for eleven nines of durability. If you store ten million objects, you'd expect to lose one about every ten thousand years. New objects are encrypted by default. S3 has two uses: storing unstructured files, and hosting static websites. In W1 your class started with S3 because it's very cheap, so beginner mistakes don't burn the budget.

### S3 security: three locks

Keywords: Block Public Access; Object Ownership; ACLs enabled; Object ACL; Bucket policy; Authenticated users group; S3 ACL vs network ACL; Private by default; Server-side encryption

S3 is private by default. Your W1 notes describe three locks, using a hotel. Lock one, Block Public Access, is the main gate. Lock two, Object Ownership, decides whether rooms may have guest lists at all, by enabling ACLs. Lock three, the object ACL, is the guest list on one room's door. A guest gets in only if the gate is open, guest lists are allowed, and they're on the list. So the order to make one file public is: enable ACLs, turn off Block Public Access, and give Everyone object read only. Your lecturer's reasoning for essays: the public may read the object, but never the object's ACL. Reading it shows every account with access, so an attacker can find the weakest one. Writing it gives them every room. And authenticated users means anyone with any AWS account in the world, so it is almost public. Better ways: a bucket policy, a JSON rule for the whole bucket, which AWS now recommends over ACLs. Server-side encryption protects the disks, but doesn't hide a public file. And don't confuse an S3 ACL, a permission list on a file, with a network ACL, a firewall on a subnet.

### Versioning, Object Lock and pre-signed URLs

Keywords: S3 versioning; Delete marker; Versioning can only be suspended; Object Lock; Pre-signed URL

Bucket versioning. You upload a dot jpg, an apple. Without versioning, uploading another a dot jpg, an orange, throws the apple away. With versioning on, the orange is stacked on top, like plates. S3 shows the top plate, and the apple is still underneath. Delete it, and a delete marker goes on top. Remove the marker or the top version, and the old one is back. So mistakes can be undone. Every version is stored and billed. Turning versioning on is free; the cost is the extra copies. Once enabled, it can only be suspended, not fully turned off. Object Lock is stronger: nobody can update or delete the object at all. A pre-signed URL is a temporary link to a private object. The normal URL stays Access Denied... ...but the pre-signed link works for a set time, like five minutes, then expires. For your assignment, it's a strong design: the app checks the user is logged in, then generates a pre-signed URL so only that user sees the image, while the bucket stays private. Note it limits how long the link works, not copying.

### Hosting a static website on S3

Keywords: Static website; Dynamic website; S3 static website hosting; Index document; Error document; HTTP only website endpoint; CloudFront for HTTPS; Custom domain

Lab 1.3 hosts a static website on S3. A static site is fixed HTML, CSS and JavaScript, the same for everyone, with no back end. So no server is needed, and it's very cheap. Like a poster in a shop window: nobody needs to stand behind the counter. A dynamic site shows different content to each user, like a bank app showing your balance. That needs a back end and a database, on EC2, Beanstalk or Lambda. To host it: upload the pages with public read access, and turn on static website hosting for the bucket. Set the index document, the page opened when someone types only the website address, and the error document, shown when something goes wrong. Then open the bucket's website endpoint. That free address is http only. For HTTPS, put Amazon CloudFront in front. It's a CDN, so it also serves copies from edge locations near users and pages load faster. Add a custom domain for a proper name. For your assignment, a landing page can live on S3 instead of EC2 to save cost.

### Databases on AWS

Keywords: Amazon RDS; Managed relational database; RDS engines; Amazon Aurora; Amazon DynamoDB; NoSQL; Amazon Redshift; Data warehouse; RDS Multi-AZ; Read replica; Learner Lab RDS limits

Now the databases. Amazon RDS, Relational Database Service, runs a normal SQL database for you, like MySQL, PostgreSQL, MariaDB, Oracle or SQL Server. Managed means AWS handles setup, patching, backups and recovery. Amazon Aurora is MySQL and PostgreSQL compatible but faster. It's still a relational database. DynamoDB is AWS's NoSQL key-value database: serverless and very fast. Redshift is a data warehouse, for analytics over huge amounts of data. Your app connects to the RDS primary database, which handles reads and writes. With Multi-AZ, RDS keeps a standby copy in another Availability Zone, updated synchronously. If the primary fails, it switches to the standby automatically. Multi-AZ is for high availability. A read replica is different: an asynchronous copy that serves extra read traffic. It's for read performance and scaling. Exam trick: Multi-AZ for availability, read replicas for performance. One warning from your Learner Lab sheet: Multi-AZ deployments are not supported in the sandbox, and only Aurora, MySQL, PostgreSQL and MariaDB are listed. So for the high availability goal, mention Multi-AZ in your report as the real-world choice.

### DynamoDB: fast NoSQL tables

Keywords: DynamoDB table; Item; Attribute; Partition key; Sort key; On-demand capacity; DynamoDB Streams; RDS vs DynamoDB

DynamoDB is likely to be in your serverless design, so here is how it stores data. A table holds items, a bit like JSON objects, instead of rows with fixed columns. Every item needs a primary key. The partition key, here the station ID, decides where the data is stored. An optional sort key, here the timestamp, keeps one station's readings in time order. Apart from the key, items can have different attributes. This one also stores battery level, with no table change needed. It's serverless and very fast, with single-digit millisecond responses. In on-demand mode you pay per request. And DynamoDB Streams can send every change to a Lambda function. For example, raise a flood alert when a reading crosses the warning level. Choose RDS when you need SQL, joins and complex queries; DynamoDB for simple, known look-ups at high speed.

## Chapter 9: Networking & scaling

### VPC: your private network

Keywords: Amazon VPC; VPC; Virtual Private Cloud; CIDR block; Subnet; Public subnet; Private subnet; Internet gateway; Route table; NAT gateway; Default VPC; Bastion host; Session Manager

Networking. A VPC, Virtual Private Cloud, is your own private network inside an AWS Region: your fenced compound in AWS. You give it an IP address range, written in CIDR notation, like 10.0.0.0/16. A VPC is network virtualisation in action. You divide the VPC into subnets, and each subnet lives in exactly one Availability Zone. Here, a public and a private subnet in each of two AZs. A subnet is public when its route table sends internet traffic, 0.0.0.0/0, to an internet gateway: the compound's main gate to the road. Web servers and load balancers go here, like shop lots facing the street. A private subnet has no route from the internet. Databases go here, like a back storeroom with no street door. It's reached only through the app server, or a bastion host, VPN or Systems Manager Session Manager. If a private server needs to download updates, it goes out through a NAT gateway in the public subnet. Outbound is allowed, inbound from the internet is not. Your AWS account also has a default VPC, 172.31.0.0/16, with one public subnet in each Availability Zone: six in us-east-1. And remember: public and private subnets in one VPC are not a hybrid cloud.

### Security groups vs network ACLs

Keywords: Security group; Network ACL; NACL; Stateful; Stateless; Allow rules only; Allow and deny rules; Rule order; Two firewall layers

A VPC has two layers of firewall. The security group sits around each instance, and protects that one server. The network ACL sits at the edge of the subnet, and protects every server inside it. Security groups have allow rules only: anything not allowed is blocked. Network ACLs can allow and deny, which is handy to block one bad IP address. Security groups are stateful: if a request is allowed in, the reply is allowed out automatically. Network ACLs are stateless: you must allow both directions. Network ACL rules are numbered and checked from the lowest number up, stopping at the first match. Security groups check all rules together. Fill-in-the-blank: a security group is attached to an instance, a network ACL to a subnet.

### Load balancing, DNS and the CDN

Keywords: Elastic Load Balancing; Application Load Balancer; Health checks; Amazon Route 53; DNS; Amazon CloudFront; Path-based routing

How does a user reach your app? First they type your domain name. Amazon Route 53, AWS's DNS service, turns that name into an address. Route 53 is global. The request goes to an Application Load Balancer, part of Elastic Load Balancing. It spreads traffic across several servers in different Availability Zones. It also runs health checks. If a server stops answering, the load balancer stops sending it traffic until it's healthy again. So one broken server doesn't break the site. For images, scripts and video, put Amazon CloudFront in front. It caches them at edge locations near users, which makes pages faster and takes load off your servers. The Application Load Balancer can also route by path, sending slash api to one group of servers and everything else to another. Three more networking services from the category slide: Transit Gateway, a hub for many VPCs; Direct Connect, a private line from your data centre; and AWS VPN, an encrypted tunnel over the internet.

### Auto Scaling

Keywords: Amazon EC2 Auto Scaling; Auto Scaling group; Minimum, desired, maximum; CloudWatch alarm; Scaling policy; Target tracking; Replace unhealthy instances

Auto Scaling is the technology behind elasticity. You put EC2 instances in an Auto Scaling group and set a minimum, a desired number and a maximum. The minimum keeps enough running to stay up, even if one fails. The maximum caps your cost. Your notes' example: minimum two, maximum five or six. CloudWatch watches a metric, here average CPU. When it stays above seventy percent... ...an alarm fires, and a scaling policy adds instances. That's scaling out. When traffic drops, Auto Scaling removes them again, scaling in, so you stop paying for them. An easier option is target tracking: just say keep average CPU around fifty percent, and Auto Scaling works out the rest. It also replaces instances that fail their health checks, automatically.

### A highly available web app

Keywords: High availability architecture; Multi-AZ deployment; No single point of failure; Automatic recovery; ELB + Auto Scaling across two AZs

Let's put it together into a highly available web app, one of the three goals you can pick for your assignment. Everything lives in one Region, across two Availability Zones. Users reach an Application Load Balancer that runs in both AZs. Behind it, an Auto Scaling group keeps at least one web server in each AZ. The web servers use an RDS database with Multi-AZ, so a standby copy waits in the second AZ. Now imagine all of AZ a goes down, say a blackout. The load balancer sends all traffic to AZ b. RDS fails over to the standby. Auto Scaling launches a replacement web server in the healthy AZ. Users may notice a short pause, but the app stays up. That's the pattern: no single point of failure, at least two AZs, health checks, and automatic recovery. In the Learner Lab, RDS Multi-AZ isn't allowed, so ELB plus Auto Scaling across two AZs is your practical design, with Multi-AZ named in the report.

## Chapter 10: Serverless & containers

### Server vs serverless

Keywords: Serverless; Server-based (EC2); Serverless still has servers; Event trigger; Pay only when it runs; Constant heavy load

Chapters ten and eleven cover serverless. Your lecturer's example: a three-hour analysis job on EC2 is charged twenty-four hours a day, because the server keeps running. With Lambda and an event trigger, you pay for the three hours it runs. The other twenty-one hours cost nothing. A server, like EC2, is renting a whole kitchen around the clock. You pay rent even at three a.m. when nobody orders. You also manage the operating system, updates and scaling. EC2 and RDS are among the most expensive services because they run all the time. Serverless, like Lambda, is a cook who appears only when an order comes in, cooks, and leaves. You pay per dish. It runs only when an event triggers it, like a file uploaded to S3, a request through API Gateway, a message in an SQS queue, or a schedule. Two exam points. Serverless does not mean no server: the server exists, you just don't manage it. And serverless is cost-effective for low or irregular traffic; under constant heavy load it can cost more than a server. Always give the reason.

### AWS Lambda

Keywords: AWS Lambda; Lambda function; Event sources; Automatic scaling; Pay per request and duration; 15-minute limit; Stateless; Cold start; LabRole for Lambda; Function as a Service

AWS Lambda runs your code without you managing any server. You upload a function, and AWS runs it when something happens. It's Function as a Service. That something is an event: a file uploaded to S3, an HTTP request through API Gateway, a message arriving in a queue, or a timer. If a thousand events arrive at once, Lambda runs many copies of your function in parallel. Scaling is automatic. You pay only for the number of requests and how long the code runs. When nothing happens, you pay nothing. There are limits. One run can last at most fifteen minutes, so Lambda suits short tasks. Functions are stateless: each run starts fresh, so keep data in S3 or DynamoDB. And the first run after a quiet period can be slower while AWS prepares it: a cold start. In the Learner Lab, attach the existing LabRole to any function that needs other services.

### Event-driven design

Keywords: Event-driven architecture; Event; Producer; Consumer; Tightly coupled; Loosely coupled (decoupled)

Event-driven design is the idea behind serverless apps. First, the old way: services call each other directly and wait for an answer. If the kitchen service is slow or down, the order service fails too. They're tightly coupled. In an event-driven design, a producer just announces that something happened. That announcement is an event, like order placed, or water level high. Consumers subscribe and react in their own time. The producer doesn't know or care who's listening. The parts are loosely coupled, or decoupled. If one consumer is down, events wait in the queue until it's back. Adding a feature means adding a consumer, without touching the producer. Think of a restaurant ticket rail: the waiter hangs the order and walks away, and the kitchen, bar and cashier each take what they need.

### SQS, SNS and EventBridge

Keywords: Amazon SQS; Queue; Dead-letter queue; Amazon SNS; Topic; Publish/subscribe; Fan-out; Amazon EventBridge; Event bus; Rules and targets; EventBridge Scheduler; AWS Step Functions

AWS has three main services for passing events. Amazon SQS, Simple Queue Service, is a queue. A producer drops messages in, and a consumer pulls them out and processes them. Each message is handled by one consumer. The queue buffers spikes, so nothing is lost when traffic jumps. If processing fails, the message is retried, and after too many failures it goes to a dead-letter queue. Amazon SNS, Simple Notification Service, is publish and subscribe. You publish one message to a topic, and SNS pushes a copy to every subscriber: email, SMS, a Lambda function, or an SQS queue. Sending one SNS message into several SQS queues is a classic pattern called fan-out. Amazon EventBridge is an event bus. Events arrive from your app or AWS services, rules match the ones you care about, and send them to targets, like Lambda, SQS or Step Functions, which runs multi-step workflows. EventBridge Scheduler can also run things on a timetable: every five minutes, or eight a.m. every day. Quick rule: SQS to buffer work, SNS to notify many, EventBridge to route events and run schedules.

### API Gateway, Lambda and DynamoDB

Keywords: Amazon API Gateway; REST API; Throttling; API stages; Serverless web back end

The most common serverless pattern is API Gateway, Lambda and DynamoDB. A client sends an HTTP request, for example POST slash readings, to Amazon API Gateway. It's the front door of your API. API Gateway passes the request to a Lambda function, which checks the data and saves it into DynamoDB. The response travels back the same way. There are no servers to patch, and each part scales by itself. API Gateway can also check who is calling, with API keys or Cognito, limit how many requests come in, which is throttling, validate the input, and keep separate stages like dev and prod.

### Containers

Keywords: Containerisation; Container; Container engine; Docker; Docker image; Shared host OS kernel; cgroups and namespaces; VM vs container; Amazon ECR; Amazon ECS; Amazon EKS; Kubernetes; AWS Fargate; Microservices with containers

Chapter twelve covers containers, and your tutorial compared them with virtual machines. A VM is hardware-level virtualisation: the hypervisor runs full guest operating systems, so each VM is gigabytes and takes a minute or more to boot. A container is operating-system-level virtualisation. It carries only the app and its libraries, and shares the host's kernel through a container engine like Docker, using Linux cgroups and namespaces for isolation. It's megabytes, and starts in seconds or less. VMs have stronger isolation; containers are lighter. You build a container image once, and it runs the same on your laptop and in the cloud. That ends the works-on-my-machine problem, and makes containers a natural fit for microservices. On AWS, Amazon ECR, Elastic Container Registry, stores your images. Amazon ECS runs and manages them: it's AWS's own container service. Amazon EKS does the same with Kubernetes. And with AWS Fargate, you don't manage the servers underneath at all. You just say how much CPU and memory each container needs.

## Chapter 11: Monitoring & extras

### CloudWatch, CloudTrail and X-Ray

Keywords: Amazon CloudWatch; Metrics; CloudWatch Logs; CloudWatch alarms; AWS CloudTrail; API call audit log; AWS X-Ray; Request tracing; Monitoring vs auditing

Chapter thirteen is monitoring and troubleshooting. Amazon CloudWatch collects metrics, like CPU, request counts and Lambda errors. It collects logs too. Everything your Lambda function prints lands in CloudWatch Logs, which is the first place to look when something breaks. And it has alarms. When a metric crosses a limit, an alarm can email you through SNS, or trigger Auto Scaling. AWS CloudTrail answers a different question: who did what, and when. It records the API calls made in your account, by people and by services. It's an audit log. AWS X-Ray traces a single request through your app, like API Gateway to Lambda to DynamoDB, to find the slow parts and errors. The classic exam pair: CloudWatch is performance and health. CloudTrail is auditing and security.

### More security services

Keywords: Amazon Cognito; AWS Organizations; AWS Artifact; AWS Key Management Service; AWS Shield; AWS WAF; DDoS protection; Cognito vs IAM

The security category has a few more names to recognise. Amazon Cognito adds sign-up and sign-in to your own web and mobile apps. Don't mix it up with IAM: Cognito is for your app's users, IAM is for people and services working on your AWS account. AWS Organizations manages many AWS accounts together and can restrict which services they use. It works at the account level, not the user level. AWS Artifact is a portal for AWS's compliance reports and agreements. It's documents, not a security tool. AWS KMS, Key Management Service, creates and manages encryption keys, used for server-side encryption. AWS Shield protects against DDoS attacks, and AWS WAF, a web application firewall, filters bad web requests before they reach CloudFront, API Gateway or a load balancer. Your global infrastructure tutorial noted both work right at the edge.

### The Well-Architected Framework

Keywords: AWS Well-Architected Framework; Operational excellence; Security pillar; Reliability pillar; Performance efficiency; Cost optimisation; Sustainability

Your exam covers most of the AWS Academy Cloud Foundations course, which ends with the Well-Architected Framework: AWS's checklist for good designs. It has six pillars. Operational excellence: run and improve the system, with automation, monitoring and learning from failures. Security: least privilege, encryption and traceability. Reliability: recover from failures, with multiple AZs, backups and automatic healing. Performance efficiency: choose the right type and size, use serverless and caching. Remember, picking the wrong compute service lowers performance efficiency. Cost optimisation: avoid waste, right-size, pay as you go, switch off what you don't use. And sustainability: use only what you need. Use these pillars as the vocabulary for justifying each service in your report. Reliability for Multi-AZ, cost optimisation for pay-per-request, and so on.

## Chapter 12: Your assignment

### Pick one goal, justify every service

Keywords: Assignment goals; High availability goal; High scalability goal; Cost-effective goal; A-S-C memory trick; CLO1, CLO2, CLO3

Now your assignment. It must achieve one of three goals, and you must justify every service you use. Goal A, high availability: always on. If something fails, a backup takes over. It's achieved by redundancy: a load balancer and Auto Scaling across two AZs, and a Multi-AZ database. Goal S, high scalability: the app grows and shrinks with the number of users. Your lecturer links it to microservices, where each part scales on its own. Goal C, cost-effective: pay only for what you use. That's serverless: Lambda, API Gateway and DynamoDB. Memory trick: A S C. Availability equals redundancy, scalability equals microservices, cost equals serverless. For every service, say why you chose it and how it reaches the goal. Your group is splitting by architecture: two members on the server-based monolith, two on event-driven serverless. Let's draw both versions of the flood system.

### Flood warning, version 1: server-based

Keywords: Monolithic flood warning design; ASP.NET Core MVC on EC2; RDS in the design; S3 for photos and reports; Strengths and weaknesses of the monolith

Your topic: Smart Agriculture and Flood Early Warning. Version one is the classic server-based design, a monolith, built in one Region across two AZs. Residents and officers use a web dashboard. River sensors send water-level readings every few minutes. Both reach an Application Load Balancer. One ASP.NET Core MVC app does everything: receives readings, shows the dashboard, checks the warning level and sends alerts. It runs on EC2 in an Auto Scaling group, one copy in each AZ. Readings go into RDS, with a Multi-AZ standby in the real world, and photos and daily reports go to S3. Strengths: familiar, one project to build and debug, and it maps directly to the high availability goal. Weaknesses: the servers run and cost money even at three a.m. when nothing happens, you patch the operating system, and the whole app scales as one block, even if only alert sending is busy.

### Flood warning, version 2: event-driven serverless

Keywords: Serverless flood warning design; IoT sensors to API Gateway; Ingest Lambda; DynamoDB stream trigger; SNS flood alerts; EventBridge daily report; S3 + CloudFront dashboard; AWS IoT Core

Version two is your side: event-driven and serverless. No EC2 at all. A sensor sends a reading to API Gateway. A small ingest Lambda checks it and saves it to a DynamoDB table called Readings. In a full IoT deployment, sensors could connect through AWS IoT Core instead; API Gateway keeps it simple. Every new reading appears on the DynamoDB stream, which triggers a second Lambda that compares the water level with the warning limit. If it's too high, that Lambda publishes one message to an SNS topic, and SNS fans it out to every subscriber by email or SMS. Every morning, an EventBridge schedule runs a report Lambda that writes a daily summary into S3. The dashboard is a static site in S3 behind CloudFront, calling API Gateway to read the latest levels. Each piece scales on its own and you pay only when events happen. All these services are on your Learner Lab's allowed list, but SMS may be restricted in the sandbox, so demo alerts by email. And attach LabRole to every function.

### Monolith or serverless?

Keywords: Monolith vs serverless comparison; Justifying service choices

Here are the two side by side, the comparison your report and your five-minute Q and A will lean on. Cost when idle: the server version pays for EC2 and RDS all the time; serverless costs almost nothing when no readings arrive. Scaling: the monolith scales as one block through Auto Scaling; serverless scales each function separately. Maintenance: you patch the OS on EC2; AWS manages Lambda's servers. Limits: the monolith handles long tasks; Lambda stops at fifteen minutes and has cold starts. Debugging: one project is easy to run locally; many small pieces need CloudWatch and X-Ray to trace. So the server version fits the high availability goal, and the serverless version fits the cost-effective goal. Whatever you choose, tie every service to its reason, using the six pillars as your vocabulary.

### The whole ladder

Keywords: Recap

That's AWS from the very first idea down to a real design, and every keyword from your materials. Here's the whole ladder in one picture. Below the player, the keyword index lets you jump to any term, and the practice questions are in DDAC exam style. Try answering out loud before opening each one. Good luck with DDAC.

## Practice questions (DDAC exam style)

**Q1 (Fill in).** Cloud computing is the ________ delivery of IT resources via the ________ with ________ pricing.

Answer: on-demand; internet; pay-as-you-go

**Q2 (Fill in).** The ability of resources to increase and decrease automatically with demand is called ________. The AWS technology that supports it is ________.

Answer: Elasticity; Auto Scaling

**Q3 (Fill in).** Adding more servers is ________ scaling (scale ____ / scale ____). Upgrading one server is ________ scaling (scale ____ / scale ____).

Answer: Horizontal: scale out / scale in. Vertical: scale up / scale down.

**Q4 (Fill in).** The main difference between cloud and cluster/grid computing is that cloud is based on the ________ computing business model.

Answer: Utility

**Q5 (Fill in).** A hypervisor is also called a ________. Type 1 is called ________; Type 2 is called ________.

Answer: Virtual machine monitor (VMM); bare-metal; hosted

**Q6 (Fill in).** IAM and Route 53 are ________ services; EC2 and Lambda are ________ services. A VPC exists at the ________ level; a subnet at the ________ level.

Answer: Global; Regional. Region; Availability Zone.

**Q7 (Fill in).** Unit tests are performed in the ________ phase; load and penetration tests in the ________ phase.

Answer: Build; Test

**Q8 (Fill in).** AWS is responsible for security ____ the cloud; the customer for security ____ the cloud.

Answer: of; in

**Q9 (Fill in).** In IAM, all permissions are ________ denied by default, and an ________ deny always overrides an allow.

Answer: implicitly; explicit

**Q10 (Fill in).** The AWS SDK for Python is called ________. The URL that is the entry point of a web service is an ________.

Answer: Boto3; endpoint

**Q11 (Fill in).** A stopped EC2 instance is not charged for compute, but is still charged for ________.

Answer: Storage (its EBS volume)

**Q12 (Fill in).** A ________ is attached to an instance, while a ________ is attached to a subnet. A database should be placed in a ________ subnet.

Answer: Security group; network ACL; private

**Q13 (Short answer).** Differentiate a Region, an Availability Zone and an edge location. (6 marks)

Answer: Region: a geographical area with two or more AZs, chosen for compliance and latency; data is not replicated across Regions unless you do it. AZ: a fully isolated partition of a Region made of one or more data centres with redundant power and networking, linked by high-speed private networking; used for high availability and fault tolerance. Edge location: a site near users used by CloudFront and Route 53 to cache content for low latency.

**Q14 (Short answer).** State, in order, the four factors for selecting a Region. (4 marks)

Answer: 1. Data governance and legal requirements. 2. Proximity to customers (latency). 3. Services available in the Region. 4. Cost.

**Q15 (Short answer).** Differentiate Type 1 and Type 2 hypervisors with one example each. (6 marks)

Answer: Type 1 (bare-metal): installed directly on the hardware, no host OS, near-native performance, high isolation, used in data centres and cloud. Example: VMware ESXi, Hyper-V, KVM. Type 2 (hosted): runs as an app on a host OS, extra overhead, a host crash takes down all VMs, used for development and testing. Example: VirtualBox, VMware Workstation.

**Q16 (Short answer).** Name the five types of virtualisation and classify: (a) SSDs from 5 chassis pooled into one volume, (b) Windows desktops streamed to thin-client laptops, (c) 10 servers consolidated into VMs on 2 hosts, (d) virtual routers for tenant networks.

Answer: Server, network, desktop, application, storage. (a) Storage (b) Desktop (c) Server (d) Network.

**Q17 (Short answer).** Differentiate an IAM user and an IAM role, and say when you would use each. (6 marks)

Answer: User: one person or app with long-term credentials; use for permanent staff. Role: not tied to one person, assumed by whoever is allowed, gives temporary credentials that expire; use for temporary access (auditors, part-timers, other accounts) and for apps or services such as EC2 and Lambda that call other services.

**Q18 (Short answer).** Explain how IAM decides whether to allow a request. (3 marks)

Answer: Everything is implicitly denied by default. If any policy explicitly denies the request: deny (an explicit deny always wins). Otherwise, if a policy explicitly allows it: allow. Otherwise: implicit deny.

**Q19 (Short answer).** Explain “stop and start” vs “terminate” for an EC2 instance. (4 marks)

Answer: Stop: the instance moves to stopped; compute is not charged but its EBS volume is kept and charged; only EBS-backed instances can stop; start it later and it gets a new public IP (private IP stays). Terminate: shutting-down then terminated; the instance is permanently deleted, along with its root volume unless set to be kept.

**Q20 (Short answer).** Elastic Beanstalk is free, yet your account is still charged. Explain. (2 marks)

Answer: Beanstalk itself has no charge, but you pay for the resources it creates and runs, such as EC2 instances, the load balancer, S3 storage and any RDS database.

**Q21 (Short answer).** Oracle runs on Amazon RDS for one company and on EC2 for another. Who patches Oracle in each case? (4 marks)

Answer: RDS: AWS, because RDS is PaaS and AWS provides and manages the database engine. EC2: the customer, because EC2 is IaaS and the customer installed Oracle on their own instance.

**Q22 (Short answer).** Differentiate RDS Multi-AZ and read replicas. (4 marks)

Answer: Multi-AZ: a synchronous standby copy in another AZ that takes over automatically if the primary fails; it is for high availability and does not serve reads. Read replica: an asynchronous copy that serves extra read traffic; it is for read performance and scaling.

**Q23 (Short answer).** Explain why moving to Lambda alone does not make an application microservices. (3 marks)

Answer: Lambda (serverless) is about cost: paying only when code runs. Microservices means splitting the app into small, independently deployed services by feature, which can also be built with EC2 or containers. A Lambda design can still be one big function behind one entry point.

**Q24 (Case study).** FloraMart: a KL flower shop runs its ASP.NET Core MVC site on one shop PC. Orders jump 10× before Valentine’s Day; the site crashed last year. One part-time developer, no server admin. Customer data must not be reachable from the internet. Recommend IaaS or PaaS, explain how to handle the rush, and describe the network design. (15 marks)

Answer: (a) PaaS (Elastic Beanstalk): no server admin needed, ready .NET platform, load balancer, Auto Scaling and RDS by settings; Beanstalk itself is free. EC2 gives more control but needs someone to set up and patch everything. (b) Load-balanced environment (horizontal scaling); Auto Scaling e.g. min 2, max 6, triggered by CPU through CloudWatch; the load balancer spreads orders and skips unhealthy servers; On-Demand instances for the short rush. (c) VPC with web servers and load balancer in public subnets, RDS in private subnets, across two AZs. Web security group allows HTTP/HTTPS; database security group allows only the web servers’ security group. Network ACL on each subnet as the second layer.

**Q25 (Case study).** BukuKita: an online bookstore runs its own servers. Traffic jumps 5× during 11.11 and year-end sales. The CEO asks whether to move to AWS. Explain TCO, the change in CapEx/OpEx, and recommend pricing models. (16 marks)

Answer: (a) TCO compares all direct and indirect costs of on-premises vs AWS over the same period (e.g. 3 years), using four factors: server, storage, network and IT labour. On-premises must buy for the 11.11 peak and leave servers idle most of the year. (b) On-premises is CapEx (buy servers up front, sized for the peak); AWS is OpEx (pay monthly for what is used). (c) The always-on database: pay less when you reserve (Reserved Instance, 1 or 3 years). Sale-season web servers: pay as you go (On-Demand) with Auto Scaling so extra servers run only during sales.

**Q26 (Case study).** Your flood warning system must keep warning residents even if one data centre floods, and must cost little on dry days when readings are normal. Design it and justify each service. (20 marks)

Answer: Serverless across AZs by default: sensors → API Gateway → ingest Lambda → DynamoDB (on-demand, data stored across AZs) → DynamoDB stream → check-level Lambda → SNS topic → email/SMS. EventBridge schedule → report Lambda → S3. Dashboard on S3 + CloudFront calling API Gateway. Justify: cost-effective (pay per request, nothing idle), scalable (each function scales during a storm), reliable (managed services run across multiple AZs; no single EC2 to fail), secure (LabRole on each function, private S3 with CloudFront or pre-signed URLs, least privilege). Server-based alternative for the HA goal: ALB + Auto Scaling across 2 AZs, RDS Multi-AZ (named as real-world choice because Learner Lab does not support it).

## AWS services in plain words

- **Amazon EC2**: Virtual servers you rent and manage. Think of it as: Renting a computer by the hour.
- **EC2 Auto Scaling**: Adds and removes instances automatically. Think of it as: Opening more checkout counters at peak time.
- **Elastic Load Balancing**: Spreads traffic across healthy servers. Think of it as: Staff sending shoppers to the shortest queue.
- **AWS Elastic Beanstalk**: Deploys a web app and builds its servers for you. Think of it as: A food-court stall with the stove ready.
- **AWS Lambda**: Runs your code only when an event happens. Think of it as: A cook who appears only for each order.
- **Amazon ECS / EKS**: Run containers (EKS with Kubernetes). Think of it as: A port that loads shipping containers.
- **AWS Fargate**: Runs containers with no servers to manage. Think of it as: Shipping without owning the ship.
- **Amazon ECR**: Stores container images. Think of it as: A warehouse for packed containers.
- **Amazon S3**: Object storage in buckets; static websites. Think of it as: Google Drive for your app.
- **S3 Glacier**: Very cheap archive storage, slow to retrieve. Think of it as: A storeroom in the basement.
- **Amazon EBS**: Block storage disk for one EC2 instance. Think of it as: Your laptop’s hard disk.
- **Amazon EFS**: Shared file system for many instances. Think of it as: A shared office drive.
- **Amazon RDS**: Managed relational (SQL) database. Think of it as: A database with its own caretaker.
- **Amazon Aurora**: Fast MySQL/PostgreSQL-compatible database. Think of it as: RDS with a turbo engine.
- **Amazon DynamoDB**: Fast serverless NoSQL key-value tables. Think of it as: A labelled drawer system.
- **Amazon Redshift**: Data warehouse for analytics. Think of it as: A library built for researchers.
- **Amazon VPC**: Your private network in a Region. Think of it as: A gated housing estate.
- **Security group**: Stateful firewall around one instance. Think of it as: A guard at your front door.
- **Network ACL**: Stateless firewall at the subnet edge. Think of it as: A guard at the estate gate.
- **Internet gateway**: Connects a VPC to the internet. Think of it as: The estate’s main gate to the road.
- **Amazon Route 53**: DNS: turns names into addresses (global). Think of it as: The phone book.
- **Amazon CloudFront**: CDN caching content at edge locations. Think of it as: A 7-Eleven stocking popular items near you.
- **AWS Transit Gateway**: Hub that connects many VPCs and on-prem networks. Think of it as: A highway interchange.
- **AWS Direct Connect**: Private dedicated line to AWS. Think of it as: Your own private road.
- **Amazon API Gateway**: Front door for your APIs. Think of it as: A reception desk.
- **Amazon SQS**: Message queue: one message, one consumer. Think of it as: The kitchen’s ticket rail.
- **Amazon SNS**: Pub/sub notifications to many subscribers. Think of it as: A group announcement.
- **Amazon EventBridge**: Event bus with rules, plus schedules. Think of it as: A mail-sorting room with an alarm clock.
- **AWS IAM**: Who can do what in your account (global, free). Think of it as: The building’s access-card office.
- **Amazon Cognito**: Sign-up and sign-in for your app’s users. Think of it as: The membership desk of your shop.
- **AWS Organizations**: Manage many AWS accounts together. Think of it as: Head office over branches.
- **AWS KMS**: Creates and manages encryption keys. Think of it as: A key-cutting locksmith with a safe.
- **AWS Shield / WAF**: DDoS protection / web request filtering. Think of it as: Crowd control and a bouncer.
- **AWS Artifact**: Compliance reports and agreements. Think of it as: The certificate cabinet.
- **Amazon CloudWatch**: Metrics, logs and alarms. Think of it as: A car dashboard.
- **AWS CloudTrail**: Record of who called which API, when. Think of it as: CCTV recording.
- **AWS X-Ray**: Traces requests to find slow parts and errors. Think of it as: A parcel tracking number.
- **AWS Cloud9**: IDE in the browser (closed to new customers in 2024). Think of it as: A workshop you can open anywhere.
- **AWS Toolkit**: AWS inside Visual Studio (AWS Explorer). Think of it as: A TV remote for your account.
- **AWS CLI / SDKs**: Typed commands / code libraries that call AWS. Think of it as: Phoning in orders / an app that orders for you.
