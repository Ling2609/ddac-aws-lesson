# AWS from the Ground Up: Gossip version (DDAC CT071-3-3)

Two friends, Mei and Aina, spill the tea on every DDAC topic. Same facts and keywords as the lesson script. Lines with "exam answer" give the lecturer's expected exam answer.

## Start

### AWS from the Ground Up

**Mei:** Aina. Sit. Put down your bubble tea. I got AWS gossip.

**Aina:** AWS also got gossip ah?

**Mei:** So much drama. From the very first idea of the cloud, all the way to the services in our assignment. Every keyword from our slides, I promise.

**Aina:** Okay fine. Spill.

**Mei:** First, the gangs. Each colour is one gang. Amber is compute. Teal is storage and databases.

**Aina:** Let me guess. Violet is networking, rose is security?

**Mei:** Yes! And blue is application and integration services. Same colours until the very end.

**Mei:** And whenever you see a box marked Exam, that's our lecturer's expected answer. Insider tea.

**Aina:** Wah, leaked answers. Okay, I'm listening.

## Chapter 1: Cloud basics

### Life before the cloud

Keywords: Traditional computing model; Infrastructure as hardware; Procurement cycle; Guessing capacity; Overestimated capacity; Underestimated capacity

**Mei:** Okay, first, the dark ages. The traditional computing model. Infrastructure as hardware.

**Aina:** Dark ages? So dramatic.

**Mei:** Seriously. To launch anything, you needed space, staff, physical security, planning, and one giant payment upfront. They call it capital expenditure.

**Aina:** Then just buy a server lah. What's so hard?

**Mei:** Cannot just like that. Hardware has a long procurement cycle. Order, ship, install. Weeks.

**Aina:** Weeks? I'd cry.

**Mei:** And here's the painful part. You have to guess. See the amber line? That's what users really need over time.

**Aina:** And the dashed line?

**Mei:** What you bought. Sized by guessing capacity, the theoretical maximum peak. Pure guessing.

**Aina:** So most of the year, that big gap is just... empty?

**Mei:** Empty. Idle machines you already paid for. That's overestimated capacity.

**Aina:** Walao. Money burning.

**Mei:** Then peak day comes. Eleven-eleven sale. Or a flood warning blasted to a whole state.

**Aina:** Wait, demand goes above what they bought?

**Mei:** Yup. Underestimated capacity. Site slows down or straight crashes.

**Mei:** Our lecturer's picture: traditional IT is like owning a generator.

**Aina:** Buy it upfront, guess the size, repair it yourself?

**Mei:** Exactly. Very old-school uncle energy.

### What cloud computing is

Keywords: Cloud computing definition; On-demand delivery; Pay-as-you-go pricing; Infrastructure as software; Undifferentiated heavy lifting

**Aina:** Okay so what actually is cloud computing?

**Mei:** Straight from Uncle AWS himself. Cloud computing is the on-demand delivery...

**Aina:** Dramatic pause. Continue.

**Mei:** ...of compute power, database, storage, applications, and other IT resources...

**Aina:** So basically everything.

**Mei:** ...via the internet...

**Aina:** No internet, no cloud. Obviously.

**Mei:** ...with pay-as-you-go pricing.

**Aina:** Pay only for what you use. I like that part the most.

**Aina:** But this cloud computing definition so long. Confirm I forget.

**Mei:** Here's the real tea. Our lecturer said don't memorise. Rebuild it from keywords. Internet, you need it. Demand, no demand, no cloud. Resources, like compute, storage, database.

**Aina:** And then?

**Mei:** Service, because they sell it as a service. Measured, because you pay for what you use. Done.

**Mei:** Now the big plot twist. Stop treating infrastructure as hardware.

**Aina:** Because hardware is slow and costly to change?

**Mei:** Bingo.

**Mei:** Treat it as infrastructure as software. Software changes quickly, easily, cheaply.

**Aina:** So who does the boring stuff?

**Mei:** Uncle AWS. He takes the undifferentiated heavy lifting. Racking servers, power, cooling. Your team just builds the app.

**Aina:** So the cloud is like...

**Mei:** TNB electricity instead of your own generator. Switch on when you need it.

**Aina:** And pay for what I used. Okay, makes sense.

### Characteristics: BOMMPRE

Keywords: Broad network access; On-demand self-service; Measured service; Multi-tenancy; Pay as you go; Resource pooling; Elasticity; NIST five characteristics; Rapid elasticity

**Mei:** Our lecturer hid all the characteristics of cloud computing inside one word. BOMMPRE.

**Aina:** Bom-pre? Sounds like a kuih.

**Mei:** B, O, M, M, P, R, E. Each letter is one characteristic. Let's go.

**Mei:** B. Broad network access.

**Aina:** Because the cloud is reached over the network?

**Mei:** Yes, from any standard device. It comes from the words via the internet.

**Mei:** O. On-demand self-service. You create resources yourself, whenever you want.

**Aina:** No need to call some provider staff and wait for days?

**Mei:** Nope. Self-service. Like a self-checkout.

**Mei:** M. Measured service. Usage is monitored and metered.

**Aina:** Ah, so they know exactly how much to charge by consumption. Sneaky.

**Mei:** Second M. Multi-tenancy. Here's the tea: ten thousand customers cannot each get their own physical server.

**Aina:** Then how?

**Mei:** Virtualisation splits one server into many virtual machines, kept apart.

**Aina:** Like a condo. One building, many families, each behind a locked door.

**Mei:** P. Pay as you go.

**Aina:** Pay only for what you use. Free marks.

**Mei:** R. Resource pooling. Idle computing sits in a pool. Take it when you need it, give it back when you don't.

**Aina:** Like the shared bicycle station!

**Mei:** Yes. That's how Uncle AWS can hand you a server in minutes.

**Mei:** E. Elasticity. Resources grow and shrink automatically with demand.

**Aina:** Our lecturer's example! The AirAsia zero-fare sale, everyone logging in at once.

**Mei:** That one.

**Aina:** Wait, but what if the question says official?

**Mei:** Then switch to the NIST five characteristics. On-demand self-service, broad network access, resource pooling...

**Aina:** Rapid elasticity?

**Mei:** Yes. And measured service. Five.

### Scalability, elasticity and the four scaling terms

Keywords: Scalability; Elasticity vs scalability; Vertical scaling; Scale up; Scale down; Horizontal scaling; Scale out; Scale in; Auto Scaling supports elasticity

**Mei:** Exam trap couple incoming. Scalability and elasticity.

**Aina:** Aren't they the same person?

**Mei:** Nope. Scalability is the general ability to handle more work by adding resources. A person can do it, or a machine can.

**Mei:** Elasticity is the lazy-genius one. It grows and shrinks automatically as demand changes.

**Aina:** Who's doing it behind the scenes?

**Mei:** Auto Scaling. Think HR, hiring during peak and letting people go after. Auto Scaling supports elasticity.

**Mei:** Now the four scaling terms. Vertical scaling changes the size of one machine.

**Aina:** So scale up means a bigger machine?

**Mei:** Yes. Like going from a t3.micro to a t3.large.

**Aina:** And scale down is going smaller.

**Mei:** Right. Like upgrading your laptop's RAM instead of buying a new laptop.

**Mei:** But two catches. There's always a biggest size, and changing size usually needs a short stop and restart.

**Aina:** Ah, so it has a ceiling.

**Mei:** Horizontal scaling is different. It changes the number of machines.

**Aina:** So scale out means adding servers?

**Mei:** Correct. And scale in means removing them.

**Aina:** But who decides which server gets which customer?

**Mei:** The load balancer. Our queue manager. He spreads the requests.

**Aina:** Like a supermarket opening more counters, with a staff sending people to the shortest queue.

**Mei:** Memory trick. Scale out puts more servers out on the floor.

**Aina:** And scale up makes the same server taller. Okay, cute.

### High availability and its friends

Keywords: High availability; Redundancy; Fault tolerance; Disaster recovery; Reliability; Availability vs reliability; 99.99% availability; Load balancer failover

**Mei:** Okay, this one is hot. Our lecturer said she will ask it in the final.

**Aina:** No way. Which one?

**Mei:** How does a cloud provider give you 99.99 percent availability?

**Mei:** Answer starts with redundancy. Keep extra copies. The app runs on two servers instead of one.

**Aina:** Ideally in different places?

**Mei:** Exactly.

**Mei:** Then the users don't go straight to a server. They go to a load balancer.

**Aina:** Our queue manager again.

**Mei:** Yes. He spreads requests across both copies.

**Mei:** Plot twist. Server A dies.

**Aina:** Alamak! Everything down?

**Mei:** Nope. The load balancer notices and sends all traffic to server B. That's load balancer failover.

**Aina:** And the system keeps working when a part fails. That's fault tolerance, right?

**Mei:** Correct. And the result is high availability.

**Aina:** The service stays accessible, minimal downtime?

**Mei:** Yes. Users don't even notice.

**Mei:** Disaster recovery is the bigger drama. Getting everything back after a major failure, using copies kept somewhere else.

**Aina:** Like a whole data centre flooding?

**Mei:** That level.

**Aina:** Okay, availability and reliability. Same thing.

**Mei:** Wrong! Exam trap. Availability means reachable when you need it. Reliability means it keeps giving correct results over time.

**Aina:** Okay, noted.

**Mei:** And a free fill-in-the-blank: a load balancer moves traffic from a failed server to a working server.

### IaaS, PaaS and SaaS

Keywords: Cloud service models; IaaS; PaaS; SaaS; XaaS; FaaS; DBaaS; More control, more cost; Target users of service models

**Mei:** Next drama: cloud models. There are two kinds. Service models and deployment models.

**Aina:** Start with the cloud service models.

**Mei:** Okay. The trick is, look at who manages each layer, from networking at the bottom up to the application.

**Aina:** On-premises means our own server room, right?

**Mei:** Yes. And there, you manage all eight layers yourself.

**Aina:** All eight? Exhausting.

**Mei:** Then IaaS, infrastructure as a service. Uncle AWS takes the networking, storage, servers and virtualisation.

**Aina:** And we still handle the rest?

**Mei:** The operating system, runtime, data and application. EC2 is IaaS. Most control. Made for system and network administrators.

**Mei:** PaaS, platform as a service. The provider also takes the operating system and runtime.

**Aina:** So we only bring code and data. Like Elastic Beanstalk?

**Mei:** Yes. And its target user is the developer.

**Mei:** SaaS, software as a service. You just use a finished app. Gmail, Office 365.

**Aina:** So the target users are the end users.

**Mei:** Yup.

**Aina:** Okay, so who's the most expensive?

**Mei:** Our lecturer's pyramid. SaaS has the most users sharing the cost. IaaS has the fewest.

**Aina:** So more control, more cost.

**Mei:** Exactly. On the slide's arrow, more control on the left, less control on the right.

**Mei:** Then a bunch of newer models joined. FaaS, function as a service. DBaaS, database as a service.

**Aina:** And the whole family together?

**Mei:** XaaS. Everything as a service.

### Deployment models

Keywords: Cloud deployment models; Public cloud; Private cloud; Community cloud; Hybrid cloud; Multi-cloud; On-site private cloud; Off-site private cloud; Hybrid vs multi-cloud

**Mei:** Second kind: cloud deployment models. Basically, which kind of cloud you put your system on.

**Aina:** How many?

**Mei:** Our lecturer listed five.

**Mei:** First, public cloud. The provider's infrastructure is open to the general public.

**Aina:** AWS, Azure, Google Cloud?

**Mei:** Yes. And our assignment runs on a public cloud.

**Mei:** Then private cloud. Dedicated to one organisation only.

**Aina:** Very VIP.

**Mei:** And the private cloud has two versions. On-site private cloud, the provider sets up the hardware at your company.

**Aina:** And off-site private cloud?

**Mei:** The hardware stays at the provider, and only your staff can reach it through a VPN.

**Aina:** Like the company VPN during internship!

**Mei:** Community cloud. Shared by organisations with common requirements.

**Aina:** Like a group of hospitals?

**Mei:** Yes, or government agencies. And they share the cost among members.

**Mei:** Hybrid cloud. Private and public combined.

**Aina:** So the sensitive stuff stays private, and the rest goes to the public cloud?

**Mei:** Exactly that.

**Mei:** And now the trendy one. Multi-cloud. Several providers, picking the strongest for each job.

**Aina:** Like AI on Google, infrastructure on AWS?

**Mei:** Yes. Even PayPal tested several providers before choosing.

**Aina:** So hybrid versus multi-cloud is the same lah. Both mix things.

**Mei:** Wrong! Exam answer: hybrid mixes deployment models. Multi-cloud uses several providers.

**Aina:** Okay okay.

**Mei:** And another trap. Public and private subnets inside one VPC is not a hybrid cloud.

### Deployment models compared

Keywords: Deployment model comparison table

**Mei:** Okay, now they get compared on our slides. Who's easiest to set up?

**Aina:** Public cloud?

**Mei:** Yes. The rest all need IT skills.

**Mei:** Then security and privacy. Public gets marked low.

**Aina:** Low? So Uncle AWS not safe meh?

**Mei:** No, here's the real tea. Low means you control less. Their data centres are very secure.

**Aina:** And private and hybrid get high? Same for data control?

**Mei:** Yes, same pattern.

**Mei:** Reliability. Public is marked vulnerable. Private and hybrid are high.

**Aina:** And scalability?

**Mei:** High for everyone, except community. Community is stuck with fixed capacity.

**Aina:** Okay, cheapest one. Public, confirm.

**Mei:** Correct. Private is the most expensive.

**Aina:** Community shares the cost among members, and hybrid?

**Mei:** Hybrid sits between public and private.

**Mei:** Last row. Does it need in-house hardware?

**Aina:** Public doesn't. The others?

**Mei:** Depends on how they're built. And that's the whole deployment model comparison table.

### Six advantages of the cloud

Keywords: Trade capital expense for variable expense; Massive economies of scale; Stop guessing capacity; Increase speed and agility; Stop spending money on running data centres; Go global in minutes; Easy collaboration; Cost-efficiency; Automatic updates; Productivity; Flexibility; Global reach; Agility

**Mei:** Uncle AWS loves to brag about six advantages. Learn all six by name.

**Aina:** Number one?

**Mei:** Trade capital expense for variable expense. No data centre built from a forecast. You just pay for what you consume.

**Mei:** Two. Benefit from massive economies of scale.

**Aina:** Because millions of customers share AWS?

**Mei:** Yes. So he buys and runs hardware cheaper, and passes the savings to us as lower prices.

**Mei:** Three. Stop guessing capacity.

**Aina:** Bye bye, overestimated and underestimated lines!

**Mei:** Now you just scale on demand.

**Mei:** Four. Increase speed and agility.

**Aina:** Because a new server takes minutes, not weeks?

**Mei:** Yes. So teams can experiment more.

**Mei:** Five. Stop spending money on running and maintaining data centres.

**Aina:** So the money goes to the business and customers instead?

**Mei:** Exactly. Not to racking and powering.

**Mei:** Six. Go global in minutes.

**Aina:** Deploy in Regions around the world, few clicks only. Global reach!

**Mei:** Bonus tea. The very first slide also lists everyday advantages. Easy collaboration, like working with a friend in Melaka from Johor.

**Aina:** What else?

**Mei:** Cost-efficiency, disaster recovery, productivity, automatic updates, high availability and flexibility.

### CapEx, OpEx and TCO

Keywords: CapEx; OpEx; Capital expenditure; Operational expenditure; Variable cost; Fixed cost; Balance sheet and depreciation; TCO; Total cost of ownership; Four TCO cost factors; Direct and indirect costs

**Mei:** Money gossip now. CapEx. Capital expenditure.

**Aina:** The big scary upfront payment?

**Mei:** Yes. For something you own and use for years. Your own servers, land, delivery trucks, factory machinery, a custom ERP system for long-term use.

**Mei:** And OpEx. Operational expenditure. The regular cost of keeping things running. Rent, electricity, salaries, printer ink, ads, your monthly cloud bill.

**Aina:** So an annual SaaS subscription is CapEx, right? You pay one shot for the year.

**Mei:** Wrong! Still OpEx. You're renting the service. Stop paying and it's gone.

**Aina:** Walao, sneaky one.

**Mei:** The test: does it buy, or extend the life of, something you own for over a year? Then CapEx.

**Aina:** So a major engine overhaul counts as CapEx?

**Mei:** Yes. And CapEx sits on the balance sheet and loses value over the years. That's depreciation. OpEx is fully expensed in the current period.

**Aina:** And variable cost changes with usage, fixed cost stays the same whatever you use.

**Mei:** Now, how do companies decide if the cloud is worth it? They calculate TCO.

**Aina:** Total cost of ownership.

**Mei:** Yes. All direct and indirect costs, on-premises versus cloud, over the same period, like three years.

**Mei:** Four TCO cost factors. Server, storage...

**Aina:** Network, and IT labour?

**Mei:** Yes! Direct costs are hardware and licences. Indirect costs are electricity, cooling, space, staff time, downtime.

**Aina:** Like a car. Insurance, road tax, petrol, servicing. Only then compare with Grab.

### How AWS charges you

Keywords: Compute, storage, data transfer charges; Data transfer in is free; Pay as you go; Pay less when you reserve; Pay less when you use more; Reserved Instances; AURI, PURI, NURI; EC2 billing by state

**Aina:** Okay, how does Uncle AWS actually bill us?

**Mei:** Three main charges. Compute, storage and data transfer.

**Aina:** Any freebies?

**Mei:** Data transfer in is generally free. Data going out to the internet is charged.

**Mei:** Three pricing models. First one, pay as you go.

**Aina:** No commitment, pay for what you use. That's On-Demand, right?

**Mei:** Yes.

**Mei:** Second, pay less when you reserve. Commit one or three years for a discount. Reserved Instances.

**Aina:** And the payment options?

**Mei:** All upfront, partial upfront, no upfront. AURI, PURI, NURI. All upfront gets the biggest discount.

**Aina:** Exam?

**Mei:** Our notes say certification level only, not final exam.

**Mei:** Third, pay less when you use more.

**Aina:** Oh, a discount for using many different services!

**Mei:** Wrong! Volume tiers inside one service. The more gigabytes you store in S3, the lower the price per gigabyte.

**Mei:** Classic blank. EC2 billing by state. A stopped EC2 instance is not charged for compute...

**Aina:** ...but still charged for storage, its EBS disk!

**Mei:** Correct. Terminate it and nothing is charged, unless you chose to keep the disk.

### Same jobs, new names

Keywords: Traditional IT vs AWS; Firewalls vs security groups; Router and switch vs ELB and VPC; DAS, SAN, NAS, RDBMS

**Mei:** Last gossip of chapter one. Traditional IT versus AWS. Same jobs, new names.

**Aina:** Like celebrities changing their stage names?

**Mei:** Exactly. Firewalls and ACLs become security groups and network ACLs. And the administrators' access becomes IAM.

**Aina:** What about routers and switches?

**Mei:** Routers, network pipelines and switches become ELB, Elastic Load Balancing, and Amazon VPC.

**Aina:** And the on-premises servers?

**Mei:** They become EC2 instances, launched from AMIs.

**Mei:** Storage is the messy family. DAS, direct attached storage, becomes EBS. NAS, network attached storage, becomes EFS.

**Aina:** And SAN?

**Mei:** The storage area network maps to EBS and S3. And the RDBMS, the relational database server, becomes RDS.

**Aina:** So basically everything can move to the cloud?

**Mei:** That's the key takeaway. Almost anything you build with traditional IT can also be built as an AWS service.

## Chapter 2: History & virtualisation

### How computing evolved

Keywords: Evolution of computing; Mainframe; Supercomputer; Cluster computing; Parallel computing; Distributed computing; Grid computing; Utility computing; Cloud computing stage; Fog computing stage; Edge computing stage; Six technologies behind cloud; Utility computing business model

**Mei:** Chapter two. Family history. Cloud computing is all about renting computing services.

**Aina:** Since when?

**Mei:** The idea goes back to the 1950s. Here's the evolution of computing.

**Mei:** Great-grandpa first. The mainframe. One big, expensive central computer, shared by many users through terminals.

**Aina:** Stored a lot, but slow?

**Mei:** Yes, processed slowly.

**Mei:** So the supercomputer came, obsessed with maximum speed. For science like weather forecasting and physics.

**Aina:** Let me guess. Super expensive.

**Mei:** Extremely.

**Mei:** Then cluster computing. Linking many cheaper computers to work together as one.

**Aina:** Isn't that also called parallel computing?

**Mei:** Yes! Cluster computing is also known as parallel computing. Ten cooks in one kitchen, working on the same order.

**Mei:** Then distributed computing. Tasks split across networked computers in different places.

**Aina:** Restaurant branches in different towns sharing work by phone.

**Mei:** Grid computing. Sharing idle resources across organisations and locations.

**Aina:** Sounds nice. What's the catch?

**Mei:** Each member still had to maintain their own machines. Costly.

**Mei:** So utility computing appeared. Computing sold as a metered service, like electricity.

**Aina:** The fifth utility! After water, electricity, gas and telephone.

**Mei:** Then the main character. The cloud computing stage.

**Aina:** On-demand, shared, scalable?

**Mei:** Yes. Owned and run by one central provider, in huge automated data centres.

**Mei:** Finally, the fog computing stage and the edge computing stage. Processing moved closer to devices.

**Aina:** Why?

**Mei:** The Internet of Things made a flood of data.

**Mei:** Memory trick for the first seven: My Super Cat Does Great Utility Clouds.

**Aina:** Then fog and edge. Clever cat.

**Mei:** Two exam lines. Six technologies behind cloud: mainframes, parallel computing, supercomputers, distributed computing...

**Aina:** Grid computing and utility computing!

**Mei:** Yes. And the thing that makes cloud different from cluster and grid is the utility computing business model. Pay for what you use.

**Aina:** And the stages overlap. They still exist side by side.

### Grid computing vs cloud computing

Keywords: Grid vs cloud; Grid middleware; Decentralised vs centralised; Batch vs interactive

**Mei:** Favourite short question. Grid versus cloud. Two key differences first.

**Aina:** Go.

**Mei:** Grid is decentralised, with many owners. Cloud is centralised, with one provider.

**Aina:** How do people even reach a grid?

**Mei:** Through special grid middleware. Cloud uses standard web protocols, over the internet, not only inside a corporate network.

**Mei:** Grid spans multiple domains, with normal scalability.

**Aina:** And cloud is a single domain with high scalability.

**Mei:** Grid uses distributed computing for maximum computing power, on batch jobs.

**Aina:** And cloud?

**Mei:** Client-server, on demand, for interactive applications.

**Mei:** And of course, cloud charges per use.

**Aina:** So grid is a potluck. Everyone brings food, nobody in charge.

**Mei:** And cloud is a restaurant. One owner, pay for what you order.

### Fog and edge computing

Keywords: Fog computing; Edge computing; Low latency; Edge location vs edge computing; IoT data flow

**Mei:** Fog and edge are the Internet of Things babies.

**Aina:** So the IoT data flow goes how?

**Mei:** From devices, through the edge and the fog, up to the cloud.

**Mei:** Picture a factory. The devices are the machines. Edge computing is the worker at each machine, throwing out broken parts on the spot.

**Aina:** And fog?

**Mei:** The floor supervisor, combining reports from many machines. And the cloud is head office, reading the summary.

**Mei:** Edge computing processes data at or right next to where it's generated.

**Aina:** Why so near?

**Mei:** Very low latency. Perfect for real-time systems like self-driving cars and cameras.

**Mei:** Fog computing sits between the cloud and the devices. It filters data from many devices.

**Aina:** So less latency and less network traffic?

**Mei:** Yes. Used in smart cities and monitoring.

**Mei:** The cloud stays the boss for big, scalable storage and analytics.

**Aina:** Hey, our flood sensors could do this!

**Mei:** Yes. Filter readings near the river, send only what matters to AWS.

**Aina:** So an AWS edge location is edge computing.

**Mei:** Wrong! Biggest trap. Edge location versus edge computing. An edge location is a CloudFront site caching content near users. Like a 7-Eleven near your house.

**Aina:** And edge computing?

**Mei:** Processing data near the device.

### Virtualisation

Keywords: Virtualisation; Transforms hardware into software; Traditional vs virtualised server; Virtual machine; Guest OS; Server consolidation; Multi-tenancy and virtualisation; Benefits of virtualisation

**Mei:** Now the secret weapon behind the whole cloud. Virtualisation.

**Aina:** Exam definition please.

**Mei:** Virtualisation is technology that transforms hardware into software. Virtual versions of servers, storage, networks and other machines.

**Mei:** First, the sad traditional server. One operating system, usually one app, on the hardware.

**Aina:** And most of the time, it just sits there idle?

**Mei:** Yes. Wasted.

**Mei:** Now the glow-up. A virtualised server adds a virtualisation layer on top of the hardware.

**Aina:** That's the hypervisor, right?

**Mei:** Yes.

**Mei:** On top of it run several virtual machines. Each virtual machine is a software-defined, isolated computer with its own guest OS.

**Aina:** So one VM runs Windows and a web app...

**Mei:** ...and another runs Linux and a database. Same machine.

**Mei:** And a third VM can belong to a totally different customer. They can't see each other.

**Aina:** So virtualisation is multi-tenancy.

**Mei:** Wrong! Not the same word. Virtualisation is the technology. Multi-tenancy is the sharing it makes possible.

**Aina:** Okay, so what are the benefits of virtualisation?

**Mei:** More agility, flexibility and scalability, with big cost savings.

**Aina:** And server consolidation?

**Mei:** Yes. Ten idle servers squeezed onto two. Less power, cooling and space. VMs are isolated, quick to create, and easy to copy for disaster recovery.

**Aina:** Like a condo. One plot of land, many separate units.

### Five types of virtualisation

Keywords: Server virtualisation; Hardware virtualisation; Network virtualisation; VLAN; VPN; SDN; Desktop virtualisation; VDI; VMware Horizon View; Application virtualisation; Office 365; Storage virtualisation; SAN; VMware vSAN; SDS; Classifying a virtualisation scenario

**Mei:** Five types of virtualisation. First, server virtualisation, also called hardware virtualisation.

**Aina:** The hypervisor one?

**Mei:** Yes. It creates virtual machines and consolidates them onto one large physical server, running different operating systems at the same time.

**Aina:** Like VMware ESXi, KVM, Hyper-V. And on AWS, EC2.

**Mei:** Second, network virtualisation. Network resources move from hardware into software. Combine many networks into one, or split one into many.

**Aina:** Example?

**Mei:** A VLAN. Part of a LAN made in software, grouping devices wherever they sit. A VPN too. They call it SDN, software-defined networking.

**Aina:** And on AWS, the VPC.

**Mei:** Third, desktop virtualisation. Your whole desktop is hosted centrally, as VDI, virtual desktop infrastructure.

**Aina:** So my files and apps follow me to any PC?

**Mei:** Yes. Licences and patches handled in one place. VMware Horizon View is the example.

**Mei:** Fourth, application virtualisation. One app delivered from a server to your laptop, phone or tablet. No install.

**Aina:** Office 365!

**Mei:** Correct. Secure, easy to manage, available anytime, anywhere.

**Mei:** Fifth, storage virtualisation. Physical drives pooled into one cluster. Cheap, easy, and data can be replicated somewhere else for disaster recovery.

**Aina:** Example?

**Mei:** VMware vSAN. That's software-defined storage, SDS. And a SAN, a storage area network, belongs here.

**Mei:** Memory trick. S S N A D. Some Students Need Another Drink.

**Aina:** Okay, but how do I do classifying a virtualisation scenario?

**Mei:** Find what's being pooled or faked. Routers, VLANs, tenant networks, network. Many servers onto a few hosts, server. Thin-client desktops, desktop.

**Aina:** Pooled drives, storage. And microservices and containers, application.

**Aina:** And containers are server virtualisation, right?

**Mei:** Wrong! Exam tea: in our lecturer's classification, containers count as application or container virtualisation.

**Mei:** Strictly, they're operating-system-level virtualisation sharing the host's kernel. And a SAN is storage virtualisation, even with network in its name.

**Aina:** Sneaky SAN.

### Hypervisors: Type 1 vs Type 2

Keywords: Hypervisor; Virtual machine monitor (VMM); Type 1 bare-metal hypervisor; Type 2 hosted hypervisor; Host OS; VMware ESXi; Hyper-V; KVM; Xen; VirtualBox; VMware Workstation; Parallels Desktop; AWS Nitro

**Mei:** Hypervisor gossip. A hypervisor is a program for creating and running virtual machines.

**Aina:** Any nickname?

**Mei:** Virtual machine monitor, VMM. It isolates its own resources from the VMs and manages them. And there are two types.

**Mei:** Type 1, the bare-metal hypervisor. The corporate one. Three layers: physical hardware, the hypervisor straight on top, then the virtual machines.

**Aina:** No host operating system in between?

**Mei:** None. Like shops built straight on the land.

**Aina:** So it's faster?

**Mei:** Much faster. Near-native, high isolation. It runs enterprise data centres and clouds.

**Aina:** Who's in that club?

**Mei:** VMware ESXi, Microsoft Hyper-V, KVM and Xen.

**Mei:** Type 2, the hosted hypervisor, is for end users. Four layers: hardware, a host OS like Windows, then the hypervisor as an ordinary app, then the VMs.

**Aina:** Like rooms rented inside someone's house.

**Mei:** Exactly.

**Mei:** So every request passes through the host OS. More overhead. And if the host crashes...

**Aina:** Every VM goes down. Tragic.

**Mei:** But it's easy to install, great for development and testing on a PC. Oracle VirtualBox, VMware Workstation, Parallels Desktop.

**Aina:** Hyper-V you switch on inside Windows, so it's Type 2.

**Mei:** Wrong! Hyper-V is Type 1. It sneaks underneath Windows.

**Aina:** Plot twist.

**Mei:** And the spicy one: AWS EC2 runs on Type 1 hypervisors. Today that's AWS Nitro, based on KVM. Older types like t2 used Xen.

## Chapter 3: Global infrastructure

### AWS Regions

Keywords: AWS Global Infrastructure; Region; Selecting a Region; Data governance and legal requirements; Proximity to customers (latency); Services available in the Region; Cost varies by Region; Asia Pacific (Malaysia) Region; AWS backbone network; Learner Lab Regions

**Mei:** Okay, sit down. I got tea about Uncle AWS and his property empire.

**Aina:** Empire? He owns that much meh?

**Mei:** It's called the AWS Global Infrastructure. Three levels: Regions, Availability Zones and edge locations. A Region is a whole geographical area, like a country. Northern Virginia, Ireland, Tokyo, Singapore.

**Aina:** Wah, he's everywhere.

**Aina:** Wait, does he have one in Malaysia or not?

**Mei:** Since 2024, yes! The Asia Pacific (Malaysia) Region, with three Availability Zones.

**Aina:** Finally! What's its name?

**Mei:** Every Region has a code. Ours is ap-southeast-5.

**Aina:** So if I save data in Singapore, Uncle quietly copies it to Malaysia for me?

**Mei:** No lah, he's not that nice. Regions are isolated. Copying across Regions is your choice and your job.

**Aina:** Then how do the Regions talk to each other?

**Mei:** Through the AWS backbone network. Uncle's own private fibre.

**Aina:** Choosing a Region is easy what. Just pick the nearest one.

**Mei:** Wrong! That's not even first. Selecting a Region has four factors, in order, and number one is data governance and legal requirements.

**Aina:** Law first? Why?

**Mei:** Some laws say data must stay in the country, or let the government access stored data. European customer data may have to stay in Frankfurt.

**Aina:** Okay so nearest one is number two?

**Mei:** Yes. Proximity to customers, meaning latency.

**Aina:** Like a Malaysian user loading data stored in London. Must wait longer.

**Mei:** Exactly. Closer Region, faster.

**Mei:** Number three is the sneaky one: services available in the Region.

**Aina:** Uncle doesn't open every shop everywhere?

**Mei:** Nope. New services don't reach every Region on day one.

**Aina:** And number four must be money.

**Mei:** Correct. Cost varies by Region.

**Aina:** Same setup, different price, just because of where? Walao.

**Mei:** A little more or less in different Regions, yes.

**Aina:** Then why does my Learner Lab always say us-east-1? I never chose that.

**Mei:** Here's the real tea. The Learner Lab Regions are only two: US East North Virginia, us-east-1, and US West Oregon, us-west-2.

**Aina:** Oh, so the sandbox chose for me.

**Mei:** That's why your resources sit in us-east-1.

### Availability Zones and data centres

Keywords: Availability Zone; Data centre; Discrete data centres; Fault isolation; High-speed private networking; Redundant power and networking; 50,000 to 80,000 servers; Replicate across AZs; Cloud infrastructure features

**Mei:** Next level down. Inside every Region are Availability Zones. AZs.

**Aina:** Like states inside a country?

**Mei:** Exactly. Usually two or more per Region. Ireland here has three: eu-west-1a, b and c.

**Aina:** And each AZ is just one building?

**Mei:** Nope. Each Availability Zone is a fully isolated partition of Uncle's infrastructure, made of one or more discrete data centres.

**Aina:** Discrete, meaning separate buildings. Okay.

**Mei:** And every data centre is extra. Redundant power and networking, plus connectivity, in its own separate facility.

**Aina:** How many servers inside one data centre?

**Mei:** 50,000 to 80,000 physical servers.

**Aina:** No way. And I can choose which one?

**Mei:** Never. The location is secret. You only pick an AZ.

**Aina:** If one AZ floods, the others also kena right?

**Mei:** That's the point, they don't. They're physically separated, so a flood, fire or blackout in one shouldn't touch the others. That's fault isolation.

**Aina:** But then they're far from each other, slow lah.

**Mei:** Close enough to be linked by high-speed private networking. Best of both.

**Mei:** So here's the secret behind high availability. AWS says: replicate across AZs.

**Aina:** Meaning I run copies of my app in two AZs?

**Mei:** Yes. Watch.

**Aina:** Oh no, one AZ just died!

**Mei:** Relax. The other copy keeps serving users.

**Aina:** Wah, nobody even noticed.

**Aina:** Okay, give me the reasons to use AZs. Exam style.

**Mei:** Scalability and elasticity, because you can add servers in other data centres. Fault tolerance, because traffic moves when one fails.

**Aina:** High availability with minimal downtime?

**Mei:** Yes, and replication, copies in separate places. The cloud infrastructure features, all with no human intervention.

**Mei:** Remember it like this: a Region is a country.

**Aina:** An AZ is a state with its own power supply.

**Mei:** And a data centre is one building in that state.

### Edge locations and regional edge caches

Keywords: Points of Presence; Edge location; Regional edge cache; Amazon CloudFront; Content Delivery Network (CDN); Cache hit and miss; Hot vs less popular content

**Mei:** Third level of the empire, the smallest but busiest: the Points of Presence.

**Aina:** Points of what?

**Mei:** Small sites in way more cities, separate from the Regions. Lots of edge locations, plus a much smaller number of regional edge caches.

**Aina:** Who even uses these little sites?

**Mei:** Amazon CloudFront, Uncle's global Content Delivery Network, CDN. And Route 53 for DNS.

**Aina:** For what?

**Mei:** Low latency. Getting content to users faster.

**Mei:** Drama time. A user in Kuala Lumpur asks for a photo for the very first time.

**Aina:** And the KL edge location has it?

**Mei:** Nope. That's a miss. It has to fetch the photo from the origin, far away in the Region.

**Aina:** Alamak, slow.

**Mei:** But here's the twist. It keeps a copy, a cache.

**Aina:** So the next person nearby gets it straight from the edge?

**Mei:** That's a hit, much faster. Cache hit and miss, done.

**Aina:** Then the edge keeps everything forever?

**Mei:** No space lah. Hot, popular content stays at the edge location. Less popular content gets pushed to a regional edge cache.

**Aina:** Like my PC's cache versus its hard disk.

**Mei:** Your notes' picture: an edge location is the 7-Eleven near your house.

**Aina:** Only the most popular items, so I don't travel to the main warehouse. Love it.

### Global or Regional? And how many copies?

Keywords: Global services; Regional services; VPC is Regional; Subnet is per AZ; Locally redundant (LRS); Zone redundant (ZRS); Geo redundant (GRS); Geo-zone redundant (GZRS); Paired regions

**Aina:** Are all of Uncle's services stuck in one Region?

**Mei:** No. Some are global services. From the console activity, IAM and Route 53 aren't tied to one Region.

**Aina:** And EC2? Lambda?

**Mei:** Regional services. You choose where they run.

**Mei:** Another activity answer, very exam ah. A VPC lives at the Region level.

**Aina:** So the subnet also Region level?

**Mei:** Trap! A subnet is per AZ. It lives at the Availability Zone level.

**Mei:** Now copies. Your W4 class compared redundancy options with Azure's names, but AWS gives the same choices by where you replicate.

**Aina:** Start with the cheapest.

**Mei:** Locally redundant, LRS. Three copies in one data centre.

**Aina:** Cheap, but all in one building. Scary.

**Mei:** Zone redundant, ZRS. Copies spread across three AZs in one Region.

**Aina:** So it survives one AZ going down?

**Mei:** Yes, at medium cost. Usually the balanced answer.

**Aina:** And if the whole Region goes down?

**Mei:** Geo redundant, GRS. Adds copies in a second Region, a paired region a few hundred kilometres away. Azure calls them paired regions.

**Aina:** Wah, it survives a whole Region failing.

**Mei:** And the rich-people option: geo-zone redundant, GZRS. Both combined, highest availability when cost is no issue.

**Aina:** Okay but how do I choose in the exam?

**Mei:** Read what the company cares about. Cheap and not critical?

**Aina:** Local. Balanced is zone. Must survive a country-wide outage is geo.

**Mei:** And maximum availability, whatever it costs, is geo-zone.

## Chapter 4: Building on AWS

### Delivering software: the SDLC

Keywords: Challenge of software delivery; Quickly, securely, reliably; Systems development lifecycle (SDLC); Plan, define, design, develop, deploy, maintain; Waterfall; Agile; Architecture diagram

**Mei:** New chapter, new drama: how software gets delivered on the cloud.

**Aina:** What's the problem?

**Mei:** The challenge of software delivery. Companies want to ship quickly, securely and reliably, with zero tolerance for outages.

**Aina:** Stable systems and fast new features at the same time? Stressful.

**Mei:** So they follow the systems development lifecycle, SDLC. Six stages on your slide. Plan, define requirements...

**Aina:** Design, develop...

**Mei:** Deploy and maintain. Perfect.

**Aina:** What does design even mean for a cloud project? Draw nice pictures?

**Mei:** Actually yes. You draw the cloud architecture diagram with the official service icons, showing how requests flow. Like API to Lambda to database.

**Aina:** Anything else in system development?

**Mei:** Installing new components, training users, testing performance and making adjustments.

**Mei:** Then two methodologies fight it out. Waterfall is sequential. Each phase finishes before the next begins.

**Aina:** So customers wait months before they see anything? Sian.

**Mei:** Agile is the opposite. Short, repeated cycles with frequent feedback.

**Aina:** Small working pieces delivered often. Team Agile.

### Code, build, test, deploy, maintain

Keywords: Major phases of software development; Code phase; Build phase; Unit tests; Test phase; Integration, load, UI and penetration tests; Deploy phase; Maintain phase; Peer review; Code metrics; Container images

**Mei:** The slide then zooms in on the major phases of software development. First, the code phase.

**Aina:** Where people just write code?

**Mei:** And check in source code, like dot java files, then do peer review of each other's new code.

**Mei:** Next comes the build phase, and it's busier than you think.

**Aina:** Compile the code?

**Mei:** Yes, plus run unit tests, run style checkers, gather code metrics, and create container images.

**Aina:** So many things for one phase.

**Aina:** Then the test phase is just more testing?

**Mei:** Four kinds: integration, load, UI and penetration tests.

**Aina:** Integration with other systems, load tests, user interface tests, penetration tests. Okay.

**Mei:** In the deploy phase, the code goes to production environments.

**Aina:** Short and sweet, finally.

**Mei:** And the maintain phase never ends.

**Aina:** Meaning?

**Mei:** You keep monitoring the code in production, so unusual activity or errors get spotted quickly.

**Aina:** Easy. Unit tests go in the test phase, obviously.

**Mei:** No! That's the favourite exam trap. Unit tests belong to the build phase, not the test phase.

**Aina:** Wait, seriously?

**Mei:** Seriously. The test phase is load and penetration tests and the rest.

### Monolithic vs microservices

Keywords: Monolithic architecture; Microservices; Lambda is not automatically microservices; Distributed database is not microservices; Food court analogy

**Mei:** Okay, juicy pair from your notes: monolithic versus microservices.

**Aina:** Monolithic sounds old.

**Mei:** Monolithic architecture puts every feature, UI, login, payment and reports, in one application on one server.

**Aina:** One server doing everything? That's EC2 never going home.

**Mei:** And the drama: if one part breaks or gets busy, everything is affected.

**Aina:** Everyone hits the same server, and it runs all day even when parts are idle?

**Mei:** Yes. Like one big shop where one broken counter disturbs everyone.

**Mei:** Microservices break up the family. The back end is split by feature.

**Aina:** Each one gets its own place?

**Mei:** Its own server, container or function. Deployed and scaled separately.

**Aina:** So if payment crashes?

**Mei:** Only payment is affected. The food court analogy: each stall opens, closes or expands on its own.

**Aina:** And the chicken rice stall doesn't care. Nice.

**Aina:** So if my app uses Lambda, it's microservices already, right?

**Mei:** Nope, exam correction! Lambda is not automatically microservices. Lambda, being serverless, is about cost. Microservices is about splitting the app.

**Aina:** Then if I split only the database?

**Mei:** Also no. A distributed database is not microservices, because every request still goes through the same server.

### Getting started on AWS: four steps

Keywords: Steps to start developing on AWS; AWS account; Root user; Set up AWS permissions; Identity = authentication; Access management = authorisation; Development environment; IDE toolkits; Interact with AWS services

**Aina:** Okay how do I even start building on AWS?

**Mei:** The slide gives four steps to start developing on AWS. First, get an AWS account at aws dot amazon dot com.

**Aina:** That's it?

**Mei:** Plot twist: the email that creates it becomes the root user. The boss with the master key, full access. Lock him away, don't use him day to day.

**Mei:** Then you set up AWS permissions with IAM, the strict guard aunty.

**Aina:** What does she check?

**Mei:** Identity equals authentication: who can use your resources. Access management equals authorisation: which resources, and in what ways.

**Aina:** And after the aunty lets me in?

**Mei:** You install your development environment. An IDE with the AWS toolkit.

**Aina:** Or Cloud9 in the browser, right?

**Mei:** Right.

**Mei:** IDE toolkits exist for so many. Microsoft Visual Studio, Visual Studio Code, JetBrains Rider...

**Aina:** IntelliJ IDEA and PyCharm?

**Mei:** Yes, plus Eclipse, Azure DevOps and AWS's own Cloud9.

**Aina:** And our labs use Visual Studio with the AWS Toolkit.

**Mei:** Last, you interact with AWS services. Management Console, command line, SDKs or service APIs.

**Aina:** Spill those next.

### AWS Cloud9 and the AWS Toolkit

Keywords: AWS Cloud9; Browser-based IDE; Collaborative editing and chat; Cloud9 environment types; AWS CodeCommit; AWS Toolkit for Visual Studio; AWS Explorer

**Mei:** Meet AWS Cloud9, the cloud IDE on your slides. A browser-based IDE hosted on AWS.

**Aina:** So I can code on any laptop, even a library one?

**Mei:** Any device, only a browser.

**Mei:** And it's loaded. Full editor, debugger and a built-in terminal.

**Aina:** Can my groupmates join?

**Mei:** Collaborative editing and chat. Several people edit the same code together in real time.

**Aina:** Plus serverless tools, file-revision history and a continuous delivery toolchain.

**Mei:** The Cloud9 environment types come in three parts. Your development environment is your computer's browser.

**Aina:** And where does the code actually run?

**Mei:** The runtime environment is an EC2 running Cloud9, or your own server connected by SSH. Version control is AWS CodeCommit or another Git repository.

**Aina:** But we never used Cloud9 in lab.

**Mei:** Right, labs use the AWS Toolkit for Visual Studio. A TV remote for your AWS account.

**Aina:** Through AWS Explorer?

**Mei:** Yes. Create S3 buckets, upload files, publish your app, without leaving Visual Studio.

**Mei:** Okay, here's the real tea about Cloud9.

**Aina:** What, it's dead?

**Mei:** In the exam, Cloud9 is the expected answer for a cloud IDE. But in real life, AWS stopped offering it to new customers in 2024.

**Aina:** Exam answer Cloud9, real life gone. Noted.

### Four ways to talk to AWS

Keywords: AWS Management Console; AWS CLI; AWS Tools for PowerShell; AWS SAM; AWS Amplify; AWS SDKs; Service APIs; Programmatic access

**Mei:** There are four ways to talk to Uncle AWS. The friendliest is the AWS Management Console.

**Aina:** The web dashboard I click through?

**Mei:** Yes, the easiest way to explore.

**Mei:** Then the keyboard warriors use the AWS CLI, the Command Line Interface.

**Aina:** Typing commands in a terminal?

**Mei:** On Windows, macOS or Linux, and you can put them in scripts. The slide also lists AWS Tools for PowerShell, AWS SAM, the Serverless Application Model, and AWS Amplify.

**Aina:** What if my app itself wants to talk to AWS?

**Mei:** That's the AWS SDKs. Code libraries for each programming language.

**Aina:** Like my app uploading a user's photo to S3?

**Mei:** Exactly.

**Mei:** Okay, secret. All three are actually calling the same thing underneath.

**Aina:** Wait, seriously?

**Mei:** The service APIs. Every AWS service has an API, and the console, CLI and SDKs are just different ways of calling it. The CLI and SDKs together are called programmatic access.

**Mei:** Quick quiz. Click through a dashboard?

**Aina:** Console. Create a bucket with a typed command?

**Mei:** CLI. Upload photos from your app's code?

**Aina:** SDK! Free marks.

### How an SDK call works

Keywords: SDK request flow; Service client APIs; Resource APIs; Service endpoint; Boto3; AWS Mobile SDK; AWS IoT Device SDK; SDK languages

**Mei:** Let me follow one SDK call around, the SDK request flow. It starts when your application calls a function in the AWS SDK.

**Aina:** Then the SDK does the hard work?

**Mei:** Yes. Using its service client APIs and resource APIs, it builds the request.

**Aina:** Like packing a parcel.

**Mei:** Then it sends an HTTPS request, signed with your credentials...

**Aina:** Sent to where?

**Mei:** To the service endpoint. An endpoint is the URL that's the entry point for a web service.

**Aina:** Fill-in-the-blank answer: endpoint. Noted.

**Aina:** And then?

**Mei:** The service does the work and sends a response back to your app.

**Mei:** SDK languages? C plus plus, Go, Java, JavaScript...

**Aina:** Dot NET, PHP, Ruby, Python?

**Mei:** Yes. And Python's SDK has a funny name.

**Aina:** Boto3! Popular exam blank.

**Mei:** There's also an AWS Mobile SDK for Android and iOS, and an AWS IoT Device SDK for small devices like Arduino. Your flood sensors could use that one.

### How AWS services are organised

Keywords: Foundational services; Infrastructure layer; Foundation services; Platform services; Applications layer; Service categories

**Mei:** Uncle's services stack up like a building. At the bottom is the infrastructure layer.

**Aina:** Regions, AZs and edge locations, the empire.

**Mei:** Correct.

**Mei:** On top sit the foundation services. Compute, with virtual servers, automatic scaling and load balancing.

**Aina:** Then networking?

**Mei:** Yes, and storage, in object, block and archive forms. The foundational services everything else stands on.

**Mei:** Above that, the platform services. Databases, relational, NoSQL and caching. Analytics.

**Aina:** App services like queuing, notifications, email and search?

**Mei:** Yes, plus deployment and management, like containers, DevOps tools, resource templates and monitoring. And mobile services.

**Aina:** And the penthouse?

**Mei:** The applications layer. Ready-made apps like virtual desktops and collaboration tools.

**Aina:** And all these service categories run as an on-demand utility, pay as you go.

### Service categories you must know

Keywords: Storage category; Compute category; Database category; Networking and content delivery; Security, identity and compliance; Amazon Redshift; Amazon Aurora; AWS Transit Gateway; AWS Direct Connect; AWS VPN; AWS Organizations; Amazon Cognito; AWS Artifact; AWS KMS; AWS Shield; S3 Glacier

**Mei:** Roll call! The service categories you must recognise. In the storage category, S3, EBS, EFS...

**Aina:** And S3 Glacier?

**Mei:** Yes, the very cheap archive storage.

**Mei:** The compute category is crowded. EC2, EC2 Auto Scaling, Elastic Container Service, Elastic Container Registry...

**Aina:** Elastic Beanstalk and Lambda?

**Mei:** Yes, plus Elastic Kubernetes Service and Fargate. Eight names.

**Aina:** Okay, deep breath.

**Aina:** The database category is RDS and DynamoDB, right?

**Mei:** Plus two. Amazon Aurora, which is MySQL and PostgreSQL compatible and still relational.

**Aina:** And the last one?

**Mei:** Amazon Redshift, the data warehouse for analytics.

**Mei:** Networking and content delivery has VPC, Elastic Load Balancing, CloudFront, Route 53...

**Aina:** And the confusing three?

**Mei:** AWS Transit Gateway is a hub connecting many VPCs and on-premises networks. AWS Direct Connect is a private dedicated line from your data centre. AWS VPN goes over the internet.

**Aina:** Direct Connect private, VPN internet. Got it.

**Mei:** Security, identity and compliance: IAM, plus AWS Organizations to manage many accounts, and Amazon Cognito for sign-in to your own app.

**Aina:** Then AWS Artifact for compliance reports, AWS KMS for encryption keys?

**Mei:** And AWS Shield against DDoS attacks.

**Aina:** Monitoring is CloudWatch, CloudTrail and X-Ray.

**Aina:** Where do I find IAM in the console?

**Mei:** Console activity answer: IAM sits under Security, Identity and Compliance.

**Aina:** And VPC under Networking and Content Delivery.

### MVC: how your web app is organised

Keywords: ASP.NET Core MVC; Model; View; Controller; MVC request flow; Razor View; Razor Page; Routing; .NET Core cross-platform; DLL files; wwwroot; appsettings.json

**Mei:** Lab gossip. Your app is built with ASP.NET Core MVC. Model, view, controller.

**Aina:** Why split it into three?

**Mei:** So team members can each work on their own pieces without fighting.

**Mei:** Follow the MVC request flow. A request arrives, say slash Home slash Index.

**Aina:** Who gets it first?

**Mei:** The controller. It decides what happens.

**Aina:** And if it needs data?

**Mei:** The controller calls the model. The model holds the data and business logic, and may read the database.

**Mei:** Then the controller hands the data to the view...

**Aina:** And the view builds the page.

**Mei:** ...and the response goes back to the browser.

**Aina:** Restaurant! Waiter is the controller, recipes and ingredients are the model, the plate is the view.

**Mei:** Perfect.

**Mei:** Job-interview tea, also exam: Razor View versus Razor Page.

**Aina:** Aren't they the same thing?

**Mei:** No. A Razor View is only part of a page, the V in MVC, chosen by a controller. A Razor Page is a complete page with its own back end and no controller.

**Aina:** Oh, so the Identity login pages are Razor Pages.

**Mei:** Inside the project, Routing sends the default route to the Home controller's Index action. Each controller has a matching Views folder.

**Aina:** And the C# becomes DLL files?

**Mei:** Yes, and dot NET Core is cross-platform, so it runs on cheaper Linux.

**Aina:** Static files in wwwroot, connection strings in appsettings.json, but never access keys there.

### Saving data: Identity, Entity Framework, migrations

Keywords: ASP.NET Core Identity; IdentityUser; ApplicationUser; Entity Framework (EF) Core; ORM; DbContext; Code-first; Add-Migration; Update-Database; Validation attributes; ModelState.IsValid; Tag helpers; Anti-forgery token (CSRF); Post-Redirect-Get; Role-based authorisation; Dependency injection; SQL Server LocalDB; CRUD

**Mei:** Every save in your labs follows the same journey. A form fills an input model, and validation checks it.

**Aina:** Then it's copied into an entity, like Flower?

**Mei:** Yes. And Entity Framework, through the DbContext, saves it to SQL Server.

**Aina:** Entity Framework, EF Core, is what exactly?

**Mei:** An ORM, object-relational mapping. A translator between C# objects and database tables.

**Aina:** And who gives my controller the DbContext?

**Mei:** Dependency injection. Labs use SQL Server LocalDB, later maybe Amazon RDS.

**Mei:** ASP.NET Core Identity is a ready-made login system. Register, login, logout, password hashing, and the AspNetUsers table.

**Aina:** And if I want a full name field?

**Mei:** Create ApplicationUser, a child class that inherits from IdentityUser.

**Aina:** And Lab 5.5 adds a user role column, Admin or Customer, sending users to different pages. Role-based authorisation.

**Mei:** Tables are code-first. Your C# classes are the master copy.

**Aina:** And Add-Migration builds the table?

**Mei:** No, Add-Migration only writes the plan. Update-Database applies it. Architect's plan versus the contractor building it.

**Aina:** And migrations change structure, not the data inside.

**Mei:** Validation attributes like Required, StringLength and Range set the rules. Tag helpers like asp-for build the inputs.

**Aina:** Browser validation is enough, right?

**Mei:** Nope. Only the server check, ModelState.IsValid, is safe. The anti-forgery token blocks CSRF, and Post-Redirect-Get stops a refresh inserting twice.

**Aina:** And Labs 5.1 to 5.3 add view, update and delete. The full set is CRUD.

## Chapter 5: Securing access

### The shared responsibility model

Keywords: Shared responsibility model; Security OF the cloud; Security IN the cloud; Cloud service provider (CSP); Reduce customer operational burden; Client-side encryption; Server-side encryption; Network traffic protection

**Mei:** Chapter four, securing access. And it starts with the blame game.

**Aina:** Blame game?

**Mei:** The shared responsibility model. Security and compliance are shared between the cloud service provider, the CSP, and the customer.

**Aina:** So after an outage or data breach, everyone knows whose fault.

**Mei:** Uncle AWS takes security OF the cloud. The stuff you can't touch.

**Aina:** Like what?

**Mei:** The software running compute, storage, database and networking. The hardware and global infrastructure, Regions, AZs and edge locations. The physical data centres. And the hypervisor that separates customers.

**Aina:** So what's left for me?

**Mei:** Security IN the cloud. Your data, your software and your settings.

**Mei:** Spelled out: customer data. The platform, applications and IAM.

**Aina:** The operating system, network and firewall configuration?

**Mei:** Yes. Client-side encryption and data integrity. Server-side encryption and network traffic protection.

**Aina:** Okay, that's a lot of mine.

**Mei:** But it has two objectives. Reduce customer operational burden, and still give the customer flexibility and control.

**Aina:** Like renting a condo. Management secures the building, lifts and guards. I lock my own door and decide who gets my key.

### Who is responsible? It depends on the model

Keywords: Responsibility by service model; Guest OS patching; Oracle on RDS vs EC2; S3 bucket access; Who configured it for you test; AWS-owned examples; Customer-owned examples

**Mei:** Responsibility by service model. With IaaS, like EC2, you manage the data, the app and the guest operating system.

**Aina:** So guest OS patching is me?

**Mei:** Security updates, the firewall and security groups too.

**Mei:** With PaaS, like RDS or Elastic Beanstalk, Uncle AWS also handles the OS and the platform.

**Aina:** And SaaS?

**Mei:** You mainly handle your data and who can access it.

**Mei:** Class scenarios. OS patches on an EC2 instance?

**Aina:** Customer.

**Mei:** Now the twist. Oracle on RDS vs EC2. Who patches Oracle?

**Aina:** Customer both times?

**Mei:** No! On RDS, AWS patches, because RDS is PaaS and you never installed the engine. On EC2, the customer, because you installed it yourself.

**Mei:** Security group settings and S3 bucket access?

**Aina:** Customer, because I decide who gets in.

**Mei:** And virtualisation infrastructure, isolation between customers?

**Aina:** AWS.

**Mei:** More customer-owned examples: enforcing MFA for all logins, securing SSH keys, configuring the VPC and subnet.

**Aina:** And AWS-owned examples?

**Mei:** Making sure the Management Console isn't hacked, protecting against Region network outages, and low-latency links between EC2 and S3.

**Mei:** Our lecturer's trick, the who configured it for you test.

**Aina:** If I clicked or typed it myself, customer. If it was already there and I can't touch it, AWS.

**Mei:** And always give the reason. Plus exam tea: classify S3 as IaaS, and justify that the customer configures bucket access.

### Authentication vs authorisation

Keywords: Authentication; Authorisation; Principal; Credentials; Allow or deny; UseAuthentication before UseAuthorization; Microsoft Entra ID

**Mei:** The guard aunty asks two questions. First, authentication: who are you?

**Aina:** And I prove it how?

**Mei:** With credentials. A password, access keys or an MFA code.

**Aina:** Only people can ask to come in?

**Mei:** Person or application. IAM calls the requester a principal.

**Mei:** Then authorisation: okay, you're authenticated, so what are you allowed to do?

**Aina:** She checks her rule book?

**Mei:** IAM checks the policies relevant to the request...

**Aina:** And decides?

**Mei:** ...allow or deny.

**Mei:** Hotel version. The front desk checks your IC.

**Aina:** Authentication! Then my key card opens only my room and the gym, not the kitchen. Authorisation.

**Aina:** Can the aunty check my key card before my IC?

**Mei:** Never. Permissions can't be checked for an unknown user. In ASP.NET Core, UseAuthentication before UseAuthorization. Reverse them and you bounce back to the login page again and again.

**Aina:** Walao, endless loop.

**Mei:** And IAM's name says both: identity is authentication, access management is authorisation. Azure's version is Microsoft Entra ID.

### IAM: users, groups, roles, policies

Keywords: IAM; Identity and Access Management; IAM user; IAM group; IAM role; IAM policy; Root user; Fine-grained access; IAM is global and free; Group rules; Temporary security credentials; Long-term vs temporary access

**Mei:** Full IAM tea. IAM, Identity and Access Management, decides who can access your AWS resources, which ones, and how.

**Aina:** Like a very detailed guest list?

**Mei:** Fine-grained access. Like: only EC2 admins may terminate instances. A resource is anything you work with, like an EC2 instance or an S3 bucket.

**Mei:** First character: the root user. The email that created the account. Full power, and IAM policies can't even limit him.

**Aina:** So lock the boss in the office?

**Mei:** Protect him with MFA, delete or never create his access keys, and only call him for account-level tasks like closing the account.

**Aina:** Then who does the daily work?

**Mei:** An IAM user. One person or application with long-term credentials.

**Aina:** Like a staff ID card for permanent staff.

**Mei:** An IAM group is a collection of users with identical permissions, like a department.

**Aina:** So I give rules to each person one by one?

**Mei:** No, best practice is attach policies to the group, not person by person.

**Mei:** And the IAM policy is the guard aunty's rule book. A JSON document saying which resources, at what level.

**Aina:** Attached to users, groups or roles.

**Mei:** Now my favourite, the IAM role. Not tied to one person. Whoever is allowed assumes it.

**Aina:** And gets what?

**Mei:** Temporary security credentials that expire on their own.

**Aina:** A visitor pass that expires!

**Aina:** Who uses visitor passes?

**Mei:** EC2 and Lambda reaching other services, auditors or partners for a few weeks, and users from another AWS account.

**Aina:** So that's why Learner Lab attaches LabRole instead of storing keys.

**Mei:** Yes. Long-term vs temporary access: user for permanent, role for temporary.

**Mei:** Group rules, quickly. A user can be in several groups.

**Aina:** Can I put a group inside a group?

**Mei:** No, groups cannot be nested. And there's no default group.

**Aina:** And IAM is global and free. No Region setting, rules apply everywhere.

### Signing in: credentials and MFA

Keywords: Console access; Programmatic access; Access key ID; Secret access key; Session token; Multi-factor authentication (MFA); Credentials file; Credential profiles; Never store keys in code

**Aina:** How does the guard aunty know it's really me?

**Mei:** For console access, the Management Console, you show your user name and password.

**Aina:** And for the CLI and SDKs?

**Mei:** Programmatic access uses an access key ID and a secret access key.

**Aina:** Fill-in-the-blank: access key ID and secret access key.

**Mei:** But a password alone is weak. Multi-factor authentication, MFA, adds an extra layer.

**Aina:** Like a code on my phone?

**Mei:** From a hardware device or a virtual device, like a phone app. Enable it for console users and API users.

**Aina:** Bank card plus PIN. A thief needs both.

**Aina:** Where do my keys actually live on my laptop?

**Mei:** In a credentials file, in your user folder, under dot aws, credentials.

**Aina:** Just one set?

**Mei:** It holds credential profiles like default and prod, and code chooses one, like a Boto3 session with profile name prod.

**Aina:** Why do I paste three things every lab? So annoying.

**Mei:** Your Learner Lab is a temporary student account, so it needs a third value: the session token.

**Aina:** And all three change every session.

**Mei:** Golden rule. Never store keys in code, or anywhere public.

**Aina:** Not even appsettings dot json?

**Mei:** Not even there. Use the credentials file, or better, a role.

### Four authentication scenarios, and why roles win

Keywords: AWS authentication; Application authentication; Resource authentication; Database authentication; IAM role for EC2; Instance profile; Access key in AMI review question

**Mei:** Your slides tell a photo app story with four authentication scenarios. First, AWS authentication.

**Aina:** The developer signing in to AWS to build the app?

**Mei:** Yes.

**Aina:** Then the user signs in to the photo app itself?

**Mei:** That's application authentication.

**Mei:** Then the app uploads the photo to S3, with its own credentials.

**Aina:** Resource authentication.

**Mei:** And the app writes the photo entry into an RDS database.

**Aina:** Database authentication. Those last two are done by my code?

**Mei:** Yes, with access keys, or better, a role.

**Mei:** Okay, review question drama. A company stores an access key in a text file on a custom AMI, so instances can read DynamoDB.

**Aina:** Easy, just move the key to S3, or user data, or a key server lah.

**Mei:** No! All of those still leave a long-term key that can leak.

**Aina:** Then what's the answer?

**Mei:** D. Create an IAM role for EC2 with permission to the table, and launch the instances with that role.

**Aina:** Visitor pass wins again.

**Mei:** On EC2 the role sits in an instance profile, like your LabInstanceProfile. Temporary credentials, so roles win for apps on EC2 and mobile apps.

### Reading an IAM policy

Keywords: Policy JSON structure; Version; Statement; Effect; Action; Resource; Principal; ARN (Amazon Resource Name); Wildcards

**Mei:** Let's peek inside the guard aunty's rule book. The policy JSON structure, JavaScript Object Notation.

**Aina:** I must write this from memory ah?

**Mei:** No, just know the parts. Here's a bucket policy.

**Mei:** Version is the policy language version. The real value is always 2012-10-17.

**Aina:** But my slide says 2018!

**Mei:** Plot twist, the slide has a typo. Real one is 2012-10-17.

**Mei:** Statement holds one or more rules.

**Aina:** The actual rules. Okay.

**Aina:** Who's this Principal?

**Mei:** Principal says who. It only appears in resource-based policies, like this bucket policy letting account B read the bucket.

**Mei:** Effect is the verdict.

**Aina:** Allow or Deny.

**Mei:** Action is service and action, like s3 colon GetObject.

**Aina:** And the stars?

**Mei:** Wildcards. A star means any action, and s3 colon Get star means every action starting with Get.

**Mei:** Resource says which resource, written as an ARN, an Amazon Resource Name. AWS's own address for it.

**Aina:** And a plain star means all resources.

**Mei:** Yes. And the order of the keys inside a statement doesn't matter.

### Types of IAM policy

Keywords: Identity-based policy; Resource-based policy; Bucket policy; Managed policy; AWS managed policy; Customer managed policy; Inline policy; AmazonS3ReadOnlyAccess; Versioning and rollback

**Mei:** Policies have two family trees. First, by where they attach. An identity-based policy attaches to a user, group or role.

**Aina:** So it answers: what can this person access?

**Mei:** Exactly. Like your staff card listing the rooms you may enter.

**Mei:** A resource-based policy attaches to a resource, like an S3 bucket policy.

**Aina:** So it answers: who can get into this thing?

**Mei:** Yes. It has a Principal field and can share with another account. Like the list on a door of who may come in.

**Mei:** Second family tree, by how they're stored. A managed policy is standalone and attaches to many identities.

**Aina:** Who writes them?

**Mei:** An AWS managed policy, like AmazonS3ReadOnlyAccess, is written by AWS. A customer managed policy is written by you.

**Aina:** And the perks: reusability, central change management, versioning and rollback, and delegated permission management.

**Mei:** Last one, the inline policy. Embedded in one principal. Strict one-to-one, not shared, deleted with the identity.

**Aina:** Oh I know this. Inline is resource-based.

**Mei:** Careful! That's what the slide labels it. Strictly it's identity-based, just glued to one identity. Write embedded, one-to-one, not shared. Use it for precise permissions, like starting and stopping specific EC2 instances.

### How IAM decides, and least privilege

Keywords: IAM policy evaluation; Implicit deny; Explicit deny; Explicit allow; Explicit deny always wins; Principle of least privilege

**Mei:** How does the guard aunty decide? IAM policy evaluation starts with a grumpy default: implicit deny.

**Aina:** Meaning?

**Mei:** Everything is denied by default. Nothing's allowed unless a policy says so.

**Mei:** First she asks: is there an explicit deny anywhere?

**Aina:** And if yes?

**Mei:** Deny. Explicit deny always wins, whatever order the statements are written in.

**Aina:** And if there's no deny?

**Mei:** Then she looks for an explicit allow. If yes...

**Aina:** Allow.

**Aina:** And if neither?

**Mei:** Implicit deny again. Fill-in-the-blank: permissions are implicitly denied by default, and an explicit deny always overrides an allow.

**Mei:** Her favourite rule: the principle of least privilege. Start with the minimum permissions for the job, add more only when needed.

**Aina:** Like an intern getting the meeting room key, not the server room key.

**Mei:** Because a mistake, an insider or a stolen login can only damage what that identity can reach.

### Case study: BrightTech’s IAM design

Keywords: IAM case study; Designing users, groups and roles; ReadOnlyAccess; External accountant role

**Mei:** IAM case study gossip: BrightTech Solutions, three departments, all with different needs.

**Aina:** Where do I start?

**Mei:** When designing users, groups and roles, every long-term staff member gets their own IAM user. Never share the root login.

**Mei:** Engineering first. Sharon and Carmen Lee need EC2, S3 and RDS for development and testing.

**Aina:** So an Engineering group with those permissions.

**Mei:** Finance: Ali and Joel Lee. What do they get?

**Aina:** Everything finance?

**Mei:** Only the finance bucket, plus a policy to manage their own passwords and keys.

**Mei:** IT Support: John, Coco Lim and Hunda Jessicca. Read-only access to everything.

**Aina:** So their group gets the ReadOnlyAccess managed policy.

**Mei:** Plot twist. John also holds the root credentials.

**Aina:** Uh oh, the boss key.

**Mei:** Lock them away with MFA, and John uses his own IAM user in IT Support every day.

**Mei:** And then there's Lonely Nex, the external accountant. She only works the first week of each month.

**Aina:** Give her an IAM user lah.

**Mei:** No! Give her an external accountant role. Temporary access, no permanent credentials to leak.

**Aina:** Visitor pass for the part-timer. Makes sense.

**Mei:** In your answer, justify every choice.

**Aina:** Least privilege, groups for easier management, roles for temporary access, and MFA for everyone.

## Chapter 6: Compute: EC2

### What “compute” means

Keywords: Compute; Compute resources; CPU (millicores); Memory (bytes); AWS compute services; Amazon Lightsail; AWS Batch; AWS Outposts; VMware Cloud on AWS; AWS Serverless Application Repository

**Aina:** Mei, everyone keeps saying compute, compute. What is it actually?

**Mei:** Okay so compute is the umbrella word for everything a program needs to run. Processing power, memory, networking, storage, all of it.

**Aina:** So it's like the program's whole kitchen?

**Mei:** Exactly. No compute, your code is just a recipe sitting in a drawer.

**Mei:** And compute resources are things you can measure, ask for and use up. CPU is the brain, and it's measured in millicores.

**Aina:** Millicores, cute. Memory?

**Mei:** Bytes. But here's the real tea. On one physical machine, your app is stuck with that machine. On the cloud, it borrows from many machines at the same time.

**Aina:** Wait, seriously? That's so unfair to my laptop.

**Aina:** So who's in the AWS compute services gang?

**Mei:** The ones our module covers. EC2, EC2 Auto Scaling, Elastic Beanstalk, Lambda.

**Aina:** And the container people?

**Mei:** ECR, ECS, EKS, plus Fargate. Big family.

**Mei:** Then the slide name-drops some side characters. Amazon Lightsail for simple virtual servers, and AWS Batch for batch jobs.

**Aina:** Any juicier ones?

**Mei:** AWS Outposts. Uncle AWS literally moves his hardware into your own data centre. Plus VMware Cloud on AWS, and the AWS Serverless Application Repository.

**Aina:** Okay, names only. Noted lah.

### Four kinds of compute service

Keywords: Categorising compute services; Instance-based; Function-based; Container-based; Serverless computing; Choosing the optimal compute service; Performance efficiency

**Mei:** So the slide is basically categorising compute services into four personalities. Guess the first one.

**Aina:** EC2, the full-time worker who never goes home?

**Mei:** Yup. Infrastructure as a service, instance-based. You get virtual machines and run them however you want.

**Aina:** And everyone in IT already knows him.

**Aina:** Next is Lambda, the freelancer, right?

**Mei:** Right. Serverless computing, function-based, low cost. Runs on a schedule, or when an event triggers him.

**Aina:** Does the slide like him?

**Mei:** Loves him. The slide literally says, use it when possible.

**Mei:** Third personality, the container crew. ECS, EKS, Fargate and ECR.

**Aina:** Container-based, so totally different from instances?

**Mei:** Plot twist, the slide says container-based and instance-based. They spin up and run jobs more quickly, and Fargate cuts the admin work.

**Aina:** And the last one is the helpful manager?

**Mei:** Elastic Beanstalk. Platform as a service, made for web applications. You just focus on your code.

**Aina:** That's it?

**Mei:** He even ties into databases and DNS for you. Fast and easy to start.

**Aina:** Okay so which one is the best?

**Mei:** Trap question. Choosing the optimal compute service depends on your use case. Your app design, your usage pattern, which settings you want to manage.

**Aina:** And if I pick wrong?

**Mei:** You get lower performance efficiency. Remember that phrase, it's exam gold.

### Amazon EC2

Keywords: Amazon EC2; Elastic Compute Cloud; EC2 instance; Guest operating system control; Example uses of EC2; aws ec2 run-instances

**Mei:** Okay, full profile on EC2. Amazon Elastic Compute Cloud. He gives you virtual machines in the cloud.

**Aina:** And we call them virtual machines?

**Mei:** Nope. In AWS compute they're called instances. Each one is an EC2 instance.

**Aina:** So what do I get if I hire him?

**Mei:** Guest operating system control. Full control of Windows or Linux on each instance.

**Aina:** Ooh, power.

**Mei:** And you can launch any size into an Availability Zone anywhere, from an AMI, with a few clicks or one line of code. Ready in minutes, and you control his traffic in and out.

**Aina:** What jobs can he take?

**Mei:** Anything an on-premises server does. Example uses of EC2: web server, application server, database server, game server, mail server.

**Aina:** That's five. There's more?

**Mei:** Media, catalog, file, computing and proxy server. Ten jobs, one worker. And he bills you for all of it.

**Aina:** You said one line of code to launch him?

**Mei:** With the AWS CLI. The command is aws ec2 run-instances, with an image ID, count, instance type, key pair, security group and Region.

**Aina:** Walao, that easy?

**Mei:** Catch is, the key pair and security group must already exist first.

### Launching an instance: nine choices

Keywords: Basic components of EC2; Launch instance wizard; Network settings; User data; Storage options; Tags; Security group; Key pair; IAM role for EC2

**Mei:** When you hire EC2, the launch instance wizard interrogates you with nine questions. These are the basic components of EC2.

**Aina:** Nine? I'll confirm forget.

**Mei:** Review question is on them, so we go slow.

**Mei:** Number one, the AMI, his template. Number two?

**Aina:** Instance type?

**Mei:** Yes. That decides his CPU, memory, storage and network.

**Mei:** Three, network settings. Which VPC, which subnet, public IP or not.

**Aina:** Four?

**Mei:** An IAM role, only if his software needs to talk to other AWS services.

**Aina:** Like giving him a visitor pass. Okay.

**Mei:** Five, user data, a script he runs on his very first day.

**Aina:** And six is storage?

**Mei:** Storage options, for his root volume and any extra volumes.

**Mei:** Seven, tags, the name stickers. Eight, the security group, his firewall.

**Aina:** Nine is the key pair, for logging in securely.

**Mei:** Perfect. Now let's spill the tea on each one.

### The AMI: your server template

Keywords: Amazon Machine Image (AMI); Quick Start AMIs; My AMIs; AWS Marketplace AMIs; Community AMIs; Creating a new AMI; Copy AMI to another Region

**Mei:** First up, the AMI. Amazon Machine Image. It's literally the template EC2 is born from.

**Aina:** What's inside the template?

**Mei:** A Windows or Linux operating system, and often some software already installed.

**Mei:** You can shop for AMIs in four places. Quick Start AMIs, straight from AWS. My AMIs, the ones you made yourself.

**Aina:** And the other two?

**Mei:** AWS Marketplace AMIs, ready-made templates from third parties. And Community AMIs, shared by literally anyone.

**Aina:** Anyone? Sus.

**Mei:** That's why the slide says use at your own risk.

**Aina:** Can I make my own instead?

**Mei:** Yes. Creating a new AMI starts in Region A. Launch an instance from a starter AMI.

**Aina:** So I adopt a basic one first.

**Mei:** Then connect to it and modify it, by hand or with a script. Like upgrading the installed software.

**Aina:** Glow-up time.

**Mei:** Then capture him as a new AMI. Or you can import a virtual machine instead.

**Aina:** So now I own a custom worker template.

**Mei:** Last step, plot twist. You copy the AMI to another Region where you want to use it.

**Aina:** Why? It's already mine.

**Mei:** Because AMIs are Regional. Your template in Region A doesn't exist in Region B until you copy it.

### Instance types

Keywords: Instance type; General purpose; Compute optimised; Memory optimised; Storage optimised; Accelerated computing; Instance family, generation, size; t2, t3, m5, c5, r5

**Aina:** Next, instance type. What does it decide?

**Mei:** His memory, his processing power, his disk space and disk type, and his network performance.

**Aina:** So basically how strong he is.

**Mei:** Yes. And always start from the use case. How will this instance be used?

**Mei:** There are five categories, and the review question wants all five. First, general purpose, like t2, t3 and m5.

**Aina:** The all-rounder, for broad use?

**Mei:** Exactly.

**Mei:** Compute optimised, like c5, for high performance. Memory optimised, like r5, for in-memory databases.

**Aina:** Let me guess, there's one for machine learning?

**Mei:** Accelerated computing, like p3 and g4, with GPUs. And storage optimised, like i3, for distributed file systems.

**Aina:** General, compute, memory, accelerated, storage. Five.

**Aina:** And what's with names like t3 dot large?

**Mei:** Three parts: instance family, generation, size. t is the family, 3 is the generation, large is the size.

**Aina:** So I can hire an extra large?

**Mei:** Not in the Learner Lab. You're only allowed nano to large.

### Network settings, security group, key pair

Keywords: VPC and subnet for EC2; Public IP address; Security group rules; Port, protocol, source; TCP, UDP, ICMP; Common ports 22, 80, 443, 1433, 3306; Key pair; Public key and private key; .pem and .ppk; vockey

**Mei:** Network settings. You pick the VPC and subnet for EC2, basically which office he sits in.

**Aina:** And does he get a public IP address?

**Mei:** Only if he must be reachable from the internet. Like a web server in a public subnet.

**Mei:** Now his bodyguard, the security group. A set of firewall rules controlling traffic to him.

**Aina:** Inside his operating system, right?

**Mei:** Nope, common mistake. It sits outside the guest operating system.

**Mei:** Security group rules have three parts. Port, protocol and source.

**Aina:** Protocol like TCP?

**Mei:** TCP, UDP or ICMP. Source is an IP range, or another security group. And memorise the common ports: SSH 22, HTTP 80, HTTPS 443.

**Aina:** And the databases? Microsoft SQL 1433, MySQL 3306.

**Mei:** Okay here's the classy move. The database only accepts port 1433 from the web server's security group.

**Aina:** Not from the whole internet?

**Mei:** Never. Only his trusted friend, the web server.

**Mei:** Finally, the key pair. A public key and a private key.

**Aina:** Which one does Uncle AWS keep?

**Mei:** The public key, on the instance, like a padlock. You keep the private key file, a .pem or .ppk. It's the only key that opens it.

**Aina:** And I use it to SSH into Linux, or get the Windows admin password. In the Learner Lab the ready-made one is vockey.

### Storage, user data, tags and the IAM role

Keywords: Root volume; Amazon EBS for EC2; Instance store; Ephemeral storage; Delete on termination; Volume encryption; User data script; Tags; Cost allocation tags; Instance profile; LabInstanceProfile

**Mei:** Storage options. First you set his root volume, where the guest operating system lives.

**Aina:** And extra disks?

**Mei:** You can attach more volumes too. But the drama is where the data lives.

**Mei:** Option one, Amazon EBS for EC2. His personal locker. Durable, block-level storage.

**Aina:** And if I stop him?

**Mei:** Stop him, start him again, data's still there. Loyal locker.

**Mei:** Option two, the instance store. Ephemeral storage, on disks attached to the host computer.

**Aina:** Ephemeral meaning?

**Mei:** It forgets everything. If the instance stops, by user error or a fault, the data is deleted.

**Aina:** Walao, goldfish memory. Any other options?

**Mei:** Not for the root volume, but you can mount EFS, the shared office drive, or connect to S3.

**Mei:** For each volume you set four things. Size in gigabytes, and type, solid state or hard disk.

**Aina:** And the other two?

**Mei:** Delete on termination, so is it deleted when he terminates. And volume encryption, yes or no.

**Aina:** What's user data again?

**Mei:** A user data script you give at launch. It runs the first time he starts, like updating and installing software.

**Aina:** So his first-day checklist.

**Mei:** And it means fewer custom AMIs to build and maintain.

**Mei:** Tags are his name stickers. A key and an optional value, like Project equals FloodWarning.

**Aina:** Why bother labelling him?

**Mei:** Filtering, automation, access control. And cost allocation tags, so you know who spent what.

**Aina:** And the IAM role?

**Mei:** If his software needs other services, he gets a role. A role on EC2 is kept in an instance profile.

**Aina:** In the Learner Lab, that's LabInstanceProfile, right?

**Mei:** Yes. Attach it at launch or later. Visitor pass, stored in his wallet.

### The instance lifecycle

Keywords: EC2 instance lifecycle; Pending; Running; Stopping; Stopped; Rebooting; Shutting-down; Terminated; Hibernate; Stop and start vs terminate; Only EBS-backed instances can stop; Elastic IP address; Termination protection

**Mei:** Okay, the EC2 instance lifecycle. Our worker's whole life story.

**Aina:** Starting from birth?

**Mei:** From an AMI. When you launch him, he's pending, while Uncle AWS gets him ready.

**Mei:** Then he's running.

**Aina:** And that's when the billing starts.

**Mei:** Correct. Running is when you pay for compute.

**Aina:** What if I reboot him?

**Mei:** He goes rebooting, then back to running. Quick nap, nothing lost.

**Mei:** Now stop him, or stop with hibernate. He goes stopping, then stopped.

**Aina:** Oh nice, so stopped means free?

**Mei:** No way. Only compute stops charging. His EBS locker still costs money. And only EBS-backed instances can even stop.

**Aina:** So he's off duty, but his locker rent keeps running.

**Mei:** Start him again, and he goes back through pending to running.

**Aina:** He's back, new day.

**Mei:** But terminate him and he goes shutting-down, then terminated. Gone for good.

**Aina:** So stop and start versus terminate?

**Mei:** Stop and start keeps him and his EBS data. Terminate deletes him permanently. In the lab you tested termination protection, which blocks accidental terminate.

**Mei:** Last drama, his IP addresses. Reboot, nothing changes.

**Aina:** And stop and start?

**Mei:** He comes back with a new public IP and public DNS name. Private ones stay the same.

**Aina:** So if I want a public IP that never changes?

**Mei:** Attach an Elastic IP address. Stays in your account until you release it.

### Instance metadata and CloudWatch monitoring

Keywords: Instance metadata; 169.254.169.254; Amazon CloudWatch for EC2; Basic monitoring; Detailed monitoring; 15 months of metric history; EC2 hands-on activity

**Mei:** Instance metadata is data about your instance. Basically his personal file.

**Aina:** Where's the file kept?

**Mei:** While you're connected to him, at 169.254.169.254, slash latest slash meta-data. Browser or curl.

**Aina:** What's in his file?

**Mei:** Public and private IP, public hostname, instance ID, security groups, Region, Availability Zone, and any user data.

**Aina:** Why would I read it?

**Mei:** Scripts use it to configure him or his applications.

**Mei:** Now meet Amazon CloudWatch for EC2. The nosy neighbour who watches everything.

**Aina:** How nosy?

**Mei:** Near-real-time metrics as charts on the Monitoring tab, and 15 months of metric history.

**Aina:** Fifteen months? She keeps receipts.

**Mei:** Basic monitoring is the default, no extra cost. She reports every five minutes.

**Aina:** Free gossip every five minutes. Love it.

**Mei:** Detailed monitoring is a fixed monthly rate, for seven pre-selected metrics.

**Aina:** And she reports faster?

**Mei:** Every one minute. So five minutes free, one minute paid.

**Mei:** And our EC2 hands-on activity. Launched a web server, viewed the system log, fixed the security group.

**Aina:** And we resized him, t2.micro to t2.small, root volume eight to ten gigabytes.

**Mei:** Then explored EC2 limits and tested termination protection. Next activity turned him into a PHP web server.

## Chapter 7: Compute: Elastic Beanstalk

### AWS Elastic Beanstalk

Keywords: AWS Elastic Beanstalk; Managed service; Infrastructure provisioning; Health monitoring; Elastic Beanstalk is free; Supported platforms; Apache, NGINX, Passenger, Puma, IIS; Benefits of Elastic Beanstalk

**Mei:** Chapter six slides. Meet AWS Elastic Beanstalk, the helpful manager.

**Aina:** Helpful how?

**Mei:** He's the easy way to get web applications up and running. Platform as a service.

**Mei:** He's a managed service. Infrastructure provisioning and configuration, deployment, load balancing, automatic scaling.

**Aina:** That's already a lot.

**Mei:** Plus health monitoring, analysis and debugging, and logging.

**Aina:** Wah, so he does everything.

**Aina:** Then what's left for me?

**Mei:** Only your code. Uncle AWS handles the HTTP server, application server, language interpreter, operating system and host.

**Aina:** Which languages does he speak?

**Mei:** Supported platforms are Java, dot NET, PHP, Node.js, Python, Ruby, Go and Docker.

**Aina:** And his servers?

**Mei:** Apache, NGINX, Passenger, Puma and Microsoft IIS.

**Aina:** Why do people actually like him?

**Mei:** Fast and simple to start, and your developer productivity goes up.

**Aina:** Those are the benefits of Elastic Beanstalk?

**Mei:** Two more. Difficult to outgrow, and you still keep complete resource control.

**Mei:** Okay now the scandal. Elastic Beanstalk is free.

**Aina:** Then why is my account still charged?

**Mei:** Because he's free, but he orders expensive stuff on your behalf. EC2, the load balancer, RDS. You pay for those.

**Aina:** Walao, the free manager with my credit card.

### What you can still control

Keywords: Controllable elements in Elastic Beanstalk; On-Demand, Reserved and Spot instances; HTTPS on the load balancer; Environment variables; Run in more than one AZ

**Aina:** If he does everything, do I control anything?

**Mei:** Plenty. These are the controllable elements in Elastic Beanstalk. First, the operating system, like Amazon Linux or Windows Server.

**Aina:** And can I choose how to pay for the EC2?

**Mei:** Yes. On-Demand, Reserved or Spot instances.

**Mei:** You pick from several database and storage options.

**Aina:** And if something breaks, can I go in?

**Mei:** Enable login access to the EC2 and troubleshoot directly.

**Aina:** What about making it more reliable?

**Mei:** Run in more than one AZ. Quick reliability boost.

**Aina:** And security?

**Mei:** Turn on HTTPS on the load balancer.

**Mei:** You also get built-in CloudWatch monitoring, with notifications about app health.

**Aina:** The nosy neighbour again.

**Mei:** Yup. And you can adjust server settings like JVM settings, and pass environment variables.

**Mei:** You can run extra components side by side, like a memory caching service.

**Aina:** And the logs?

**Mei:** Read log files without logging in to the servers.

**Aina:** So he's helpful, but I'm still the boss.

### Applications, environments and roles

Keywords: Beanstalk application; Beanstalk environment; Environment domain; Web server environment; Worker environment; Single instance preset; High availability preset; Service role; LabRole; Platform version

**Mei:** In Beanstalk world, the Beanstalk application is the big folder.

**Aina:** Holding what?

**Mei:** Your app versions and your environments.

**Mei:** Every time you upload code, that's an app version, stored as a zip in S3.

**Aina:** S3 the hoarder keeps every single zip, of course.

**Aina:** And the Beanstalk environment is?

**Mei:** The running copy. Its EC2 instances, load balancer and Auto Scaling group.

**Mei:** The environment domain is its address, like name dot us-east-1 dot elasticbeanstalk dot com.

**Aina:** With https?

**Mei:** Nope, here's the tea. The free address is http only.

**Mei:** Two environment tiers. A web server environment handles web requests.

**Aina:** And the other?

**Mei:** A worker environment, running background jobs from an SQS queue.

**Aina:** Front counter and back kitchen.

**Mei:** Two presets too. Single instance preset, one EC2, cheap, for testing.

**Aina:** And for production?

**Mei:** High availability preset, with a load balancer plus Auto Scaling.

**Mei:** Now the setting that ruins people's labs. Two roles. The service role is LabRole, letting Beanstalk build, change and delete resources.

**Aina:** And the EC2 one is LabInstanceProfile?

**Mei:** Yes. Choose wrong and you can't update or even terminate the environment.

**Aina:** No way.

**Mei:** Also pick the dot NET Core on Linux platform version with the same dot NET version as your project, because PaaS only supports versions AWS lists.

### From Visual Studio to the cloud

Keywords: Publish to AWS; AWS Toolkit credentials; dotnet publish; Deployment flow; Nginx reverse proxy; CI/CD; AWS CodePipeline

**Mei:** Lab two point three tea, deploying from Visual Studio.

**Aina:** First I need credentials, right?

**Mei:** Copy the Learner Lab ones into the AWS Toolkit credentials file. Access key, secret key, session token.

**Aina:** And they change every session. So annoying.

**Aina:** Then I click Publish to AWS?

**Mei:** Right-click the project, Publish to AWS. Underneath it's like dotnet publish. C# becomes DLLs, wwwroot is copied, all zipped.

**Mei:** The zip goes to Beanstalk's S3 bucket as a new application version.

**Aina:** Oh nice, so that's a backup of my data.

**Mei:** Nope. S3 here is a version store, not a backup of your data.

**Mei:** Then Beanstalk, using LabRole, deploys it to the EC2.

**Aina:** The manager hands it to the worker.

**Mei:** Unpacked into slash var slash app slash current, then restarted.

**Aina:** That's the full deployment flow?

**Mei:** Laptop to cloud, yes.

**Mei:** Now a visitor opens your domain. The security group allows port 80.

**Aina:** Then who answers?

**Mei:** Nginx, the reverse proxy. Like a receptionist on port 80, passing the request to your app.

**Aina:** Which runs controller, model, view, and returns the page.

**Aina:** So if I change my code, the site updates by itself?

**Mei:** Wish lah. The live site only changes when you publish again. No CI/CD, meaning no automatic build and deploy.

**Aina:** Is there a tool for that?

**Mei:** AWS CodePipeline would do it.

### EC2 or Elastic Beanstalk?

Keywords: IaaS vs PaaS; EC2 vs Elastic Beanstalk; Shop lot vs food-court stall

**Mei:** Classic short question. EC2 versus Elastic Beanstalk, so IaaS versus PaaS.

**Aina:** EC2 gives me an empty server?

**Mei:** An empty virtual server. Beanstalk gives you a ready web platform.

**Aina:** And who does the setup?

**Mei:** With EC2, you install and manage everything. Operating system, updates, web server, app.

**Aina:** And Beanstalk?

**Mei:** You upload your app, and he creates the EC2, scaling, load balancer, even the database, from your settings.

**Aina:** So which is more flexible?

**Mei:** EC2 runs any server or software. Beanstalk only supports the platforms and versions AWS lists.

**Aina:** Who should choose which?

**Mei:** EC2 for full control and custom software. Beanstalk for a small team with no server admin.

**Aina:** Like the FloraMart case study.

**Mei:** Picture it. EC2 is an empty shop lot. Bring your own kitchen.

**Aina:** And Beanstalk is a food-court stall. Stove ready, but I cook only what the stall supports.

**Mei:** Yes. And secret: Beanstalk still rents EC2 underneath. He's just the manager on top.

## Chapter 8: Storage & databases

### Structured data, unstructured data and three storage types

Keywords: Structured data; Unstructured data; Schema; Block storage; File storage; Object storage; Archive storage; Amazon EBS; Amazon EFS; Amazon S3; S3 Glacier

**Mei:** Storage tea. Two kinds of data first. Structured data has a schema.

**Aina:** Schema meaning?

**Mei:** Every record has the same boxes, like a form with name, IC and phone. Structured data goes in a database.

**Aina:** So photos and PDFs go in the database too?

**Mei:** Nope. That's unstructured data, no schema. It goes in storage, like S3.

**Aina:** Schema, database. No schema, storage.

**Mei:** Now three storage types. Block storage is a disk, like your laptop's hard drive.

**Aina:** And on AWS?

**Mei:** Amazon EBS. EC2's personal locker, attached to one instance.

**Mei:** File storage is a shared folder, like the office network drive.

**Aina:** Amazon EFS?

**Mei:** Yes, and many instances can use it at once.

**Mei:** Object storage keeps whole files, each with its own link. Like Google Drive. That's Amazon S3.

**Aina:** Any drama with S3?

**Mei:** Big one. Change one character, and S3 replaces the entire file. That's why same-name uploads overwrite.

**Mei:** And archive storage, S3 Glacier. The basement storeroom. Cheap, but slow to get back.

**Aina:** Memory trick?

**Mei:** B F O. Block is a disk, File is a folder, Object is an online link.

### Amazon S3 basics

Keywords: S3 bucket; S3 object; Object key; Object URL; Bucket naming rules; Globally unique bucket names; No real folders; 11 nines durability; Default encryption; Two uses of S3

**Mei:** Now S3, the hoarder. Amazon Simple Storage Service.

**Aina:** What does she hoard?

**Mei:** Files, called S3 objects. They live in containers called S3 buckets, like top-level folders.

**Aina:** And inside, there are folders?

**Mei:** Here's the tea. No real folders. Every object has an object key, its full name.

**Aina:** So photos slash 2026 slash station-07 dot jpg is...

**Mei:** One object, with slashes in its name.

**Mei:** Each object also has an object URL. Bucket name, s3, and the Region.

**Aina:** Isn't there something called an ARN?

**Mei:** That's Uncle AWS's internal address. Users only need the URL.

**Aina:** Can I name my bucket Ling's Stuff?

**Mei:** Nope. The bucket naming rules say lowercase letters, numbers, hyphens and dots only. No capitals.

**Aina:** And can someone else have the same name?

**Mei:** No, they're globally unique bucket names across all of AWS, because the name is part of a web address.

**Mei:** And she never loses anything. 11 nines durability.

**Aina:** Meaning?

**Mei:** Store ten million objects, expect to lose one every ten thousand years or so. Plus default encryption, new objects are encrypted automatically.

**Aina:** So what are the two uses of S3?

**Mei:** Storing unstructured files, and hosting static websites.

**Aina:** And why did our class start with her?

**Mei:** She's very cheap, so beginner mistakes don't burn the budget.

### S3 security: three locks

Keywords: Block Public Access; Object Ownership; ACLs enabled; Object ACL; Bucket policy; Authenticated users group; S3 ACL vs network ACL; Private by default; Server-side encryption

**Mei:** S3 is private by default. Our W1 notes give her three locks, like a hotel.

**Aina:** Lock one?

**Mei:** Block Public Access. The main gate.

**Mei:** Lock two, Object Ownership.

**Aina:** Owning what?

**Mei:** It decides whether rooms can have guest lists at all, by setting ACLs enabled.

**Mei:** Lock three, the object ACL. The guest list on one room's door.

**Aina:** So a guest gets in when?

**Mei:** Only if the gate is open, guest lists are allowed, and they're on the list.

**Aina:** So to make one file public?

**Mei:** Enable ACLs, turn off Block Public Access, then give Everyone object read only.

**Aina:** Only read. Got it.

**Mei:** Essay tea. The public may read the object, but never the object's ACL.

**Aina:** Why so strict?

**Mei:** Reading it shows every account with access, so an attacker hunts the weakest. Writing it gives them every room.

**Aina:** And the authenticated users group sounds safe.

**Mei:** Trap. It means anyone with any AWS account in the world. Almost public.

**Mei:** Better ways. A bucket policy, one JSON rule for the whole bucket. AWS now prefers it over ACLs.

**Aina:** And server-side encryption hides public files?

**Mei:** No. It protects the disks, not a public file.

**Aina:** Wait, S3 ACL and network ACL are the same thing right?

**Mei:** Nope. S3 ACL is a permission list on a file. Network ACL is a firewall on a subnet.

### Versioning, Object Lock and pre-signed URLs

Keywords: S3 versioning; Delete marker; Versioning can only be suspended; Object Lock; Pre-signed URL

**Mei:** Okay, S3 versioning drama. You upload a dot jpg, an apple.

**Aina:** Then I upload another a dot jpg, an orange.

**Mei:** Without versioning? The apple is gone forever.

**Mei:** With versioning on, the orange is stacked on top of the apple, like plates.

**Aina:** So the apple survives?

**Mei:** Yup. S3 shows the top plate, apple's still underneath.

**Aina:** And if I delete it?

**Mei:** A delete marker goes on top.

**Aina:** So it's really gone?

**Mei:** Plot twist, no. Remove the marker or the top version, and the old one is back.

**Aina:** Versioning sounds free.

**Mei:** Turning it on is free. But every version is stored and billed. And once enabled, versioning can only be suspended, never fully off.

**Aina:** And Object Lock?

**Mei:** Stronger. Nobody can update or delete the object at all.

**Mei:** Now pre-signed URLs. Start with a private object.

**Aina:** Normal link says Access Denied?

**Mei:** Exactly.

**Mei:** But a pre-signed URL is a temporary link that works for a set time, like five minutes.

**Aina:** Then expires? Like a visitor pass!

**Mei:** Exactly that.

**Mei:** Assignment tea. Your app checks the user is logged in, then makes a pre-signed URL. Only that user sees the image, bucket stays private.

**Aina:** So they can't save the photo?

**Mei:** They can, if they open it in time. It limits how long the link works, not copying.

### Hosting a static website on S3

Keywords: Static website; Dynamic website; S3 static website hosting; Index document; Error document; HTTP only website endpoint; CloudFront for HTTPS; Custom domain

**Mei:** Lab one point three, S3 static website hosting. A static website is fixed HTML, CSS and JavaScript, same for everyone.

**Aina:** No back end?

**Mei:** None. So no server, very cheap. Like a poster in a shop window.

**Aina:** Nobody needs to stand behind the counter.

**Aina:** And a dynamic website?

**Mei:** Different content per user, like your bank app showing your balance.

**Aina:** So it needs a back end and database.

**Mei:** Yes, on EC2, Beanstalk or Lambda.

**Aina:** How do I host the static one?

**Mei:** Upload the pages with public read access, then turn on static website hosting for the bucket.

**Mei:** Set the index document, the page opened when someone types only the address.

**Aina:** And the error document is for when something goes wrong.

**Mei:** Correct.

**Mei:** Then open the bucket's website endpoint.

**Aina:** And it's https, right?

**Mei:** Nope. That free address is HTTP only.

**Aina:** Then how do I get HTTPS?

**Mei:** Put CloudFront in front. It's a CDN, so it also serves copies from edge locations near users. Faster pages.

**Aina:** And a nice name?

**Mei:** Add a custom domain. And for your assignment, a landing page on S3 instead of EC2 saves cost.

### Databases on AWS

Keywords: Amazon RDS; Managed relational database; RDS engines; Amazon Aurora; Amazon DynamoDB; NoSQL; Amazon Redshift; Data warehouse; RDS Multi-AZ; Read replica; Learner Lab RDS limits

**Mei:** Database gossip. Amazon RDS, the database with its own caretaker.

**Aina:** Meaning AWS babysits it?

**Mei:** It's a managed relational database. RDS engines include MySQL, PostgreSQL, MariaDB, Oracle and SQL Server. AWS handles setup, patching, backups and recovery.

**Mei:** Amazon Aurora is MySQL and PostgreSQL compatible, but faster.

**Aina:** So Aurora is NoSQL?

**Mei:** No, still relational. Amazon DynamoDB is the NoSQL one, serverless and super fast. Amazon Redshift is the data warehouse for analytics.

**Mei:** Your app connects to the RDS primary database.

**Aina:** And it does both reads and writes?

**Mei:** Both.

**Mei:** With RDS Multi-AZ, there's a standby copy in another Availability Zone, updated synchronously.

**Aina:** And if the primary dies?

**Mei:** Automatic switch to the standby. Multi-AZ is for high availability.

**Aina:** So a read replica is the same as Multi-AZ, right?

**Mei:** Exam trap, no. A read replica is an asynchronous copy that serves extra read traffic.

**Aina:** So Multi-AZ for availability...

**Mei:** And read replicas for performance.

**Mei:** And the Learner Lab RDS limits. Multi-AZ deployments are not supported in the sandbox.

**Aina:** Walao. And the engines?

**Mei:** Only Aurora, MySQL, PostgreSQL and MariaDB are listed. So for high availability, mention Multi-AZ in your report as the real-world choice.

### DynamoDB: fast NoSQL tables

Keywords: DynamoDB table; Item; Attribute; Partition key; Sort key; On-demand capacity; DynamoDB Streams; RDS vs DynamoDB

**Mei:** DynamoDB, the super fast labelled drawer system. Probably in your serverless design.

**Aina:** Rows and columns like Excel?

**Mei:** Nope. A DynamoDB table holds items, a bit like JSON objects, not fixed rows.

**Mei:** Every item needs a primary key. The partition key, here the station ID, decides where data is stored.

**Aina:** So which drawer it goes in.

**Mei:** An optional sort key, here the timestamp, keeps one station's readings in time order.

**Aina:** Drawer label plus time. Neat.

**Mei:** Apart from the key, each attribute can differ per item. This one also stores battery level.

**Aina:** Wait, without changing the table?

**Mei:** No table change needed.

**Mei:** It's serverless and very fast, single-digit millisecond responses.

**Aina:** And the bill?

**Mei:** With on-demand capacity, you pay per request.

**Mei:** And DynamoDB Streams can send every change to Lambda. Like raising a flood alert when a reading crosses the warning level.

**Aina:** So RDS versus DynamoDB?

**Mei:** RDS for SQL, joins and complex queries. DynamoDB for simple, known look-ups at high speed.

## Chapter 9: Networking & scaling

### VPC: your private network

Keywords: Amazon VPC; VPC; Virtual Private Cloud; CIDR block; Subnet; Public subnet; Private subnet; Internet gateway; Route table; NAT gateway; Default VPC; Bastion host; Session Manager

**Mei:** Okay, networking tea. Uncle AWS lets you build your own gated housing estate inside a Region. Amazon VPC. Virtual Private Cloud.

**Aina:** Wait, my own fenced compound? Inside AWS?

**Mei:** Yes. You pick the land size with an IP range in CIDR notation, like 10.0.0.0/16. That CIDR block is your estate. And it's network virtualisation in action.

**Aina:** One big estate only?

**Mei:** No, you cut it into streets called subnets. And here's the rule: each subnet lives in exactly one Availability Zone. Never two.

**Aina:** So this picture got a public subnet and a private subnet in each of two AZs.

**Aina:** Let me guess. Public subnet means it has a nice sign board.

**Mei:** Haha, no. A subnet is public when its route table sends internet traffic, 0.0.0.0/0, to the internet gateway. The estate's main gate to the road.

**Aina:** Ohh. So web servers and load balancers stay there, like shop lots facing the street.

**Mei:** The private subnet is the mysterious one. No route from the internet at all. Databases hide there.

**Aina:** Like a back storeroom with no street door. So how do people get in?

**Mei:** Only through the app server, or a bastion host, a VPN, or Systems Manager Session Manager.

**Aina:** But walao, the database also needs updates, right?

**Mei:** It sneaks out through a NAT gateway in the public subnet. Outbound, can. Inbound from the internet, cannot.

**Aina:** One-way door. Sneaky.

**Mei:** Real tea: your account already came with a default VPC. 172.31.0.0/16, one public subnet in each Availability Zone. Six in us-east-1.

**Aina:** And public plus private subnets in one VPC, that's hybrid cloud, right?

**Mei:** Walao, no! Exam trap. Hybrid means mixing your own private servers with a public cloud. Subnets don't count.

### Security groups vs network ACLs

Keywords: Security group; Network ACL; NACL; Stateful; Stateless; Allow rules only; Allow and deny rules; Rule order; Two firewall layers

**Mei:** Your estate has two firewall layers. Two guards. And they are so different.

**Aina:** Spill.

**Mei:** First, the security group. The guard at your own front door. Sits around each instance, protects only that one server.

**Aina:** And the second guard?

**Mei:** The network ACL, people call him NACL. The estate gate guard. He sits at the edge of the subnet and protects every house inside.

**Aina:** Both of them can say yes and no, right?

**Mei:** Nope. Front-door guard only has allow rules. If you're not on the list, blocked.

**Aina:** And the gate guard?

**Mei:** Allow and deny rules. So he can ban one bad IP address by name. Petty, but useful.

**Aina:** Okay, I think the gate guard is stateful, because he's the bigger boss.

**Mei:** Opposite! The front-door guard is stateful. Let you in, he remembers your face and lets the reply out automatically.

**Aina:** So NACL is stateless?

**Mei:** Yes, zero memory. You must allow both directions.

**Mei:** Plot twist on rule order. NACL rules are numbered, checked from the lowest number up, and he stops at the first match.

**Aina:** And the front-door guard?

**Mei:** Reads all his rules together. And the exam blank: a security group is attached to an instance, a network ACL to a subnet.

### Load balancing, DNS and the CDN

Keywords: Elastic Load Balancing; Application Load Balancer; Health checks; Amazon Route 53; DNS; Amazon CloudFront; Path-based routing

**Aina:** Okay but how does a user even find our app?

**Mei:** They type the domain name. Amazon Route 53, AWS's DNS service, is the phone book. Name in, address out.

**Aina:** Regional one?

**Mei:** No, Route 53 is global.

**Mei:** Then the request meets the queue manager. The Application Load Balancer, part of Elastic Load Balancing.

**Aina:** And she does what?

**Mei:** Spreads traffic across several servers in different Availability Zones. Nobody gets overloaded.

**Aina:** What if one server pengsan halfway?

**Mei:** She runs health checks. Server stops answering, she stops sending it traffic until it's healthy again.

**Aina:** Wah, cold. But one broken server doesn't break the site.

**Mei:** Okay, secret weapon for images, scripts and video. Put Amazon CloudFront in front. It caches them at edge locations near users.

**Aina:** So pages faster, servers less tired.

**Mei:** Yes. And the queue manager can do path-based routing too. Slash api goes to one group of servers, everything else to another.

**Aina:** Any other networking names I must memorise?

**Mei:** Three from the category slide. Transit Gateway, a hub for many VPCs. Direct Connect, a private line from your data centre.

**Aina:** And the third?

**Mei:** AWS VPN. An encrypted tunnel, but over the internet.

### Auto Scaling

Keywords: Amazon EC2 Auto Scaling; Auto Scaling group; Minimum, desired, maximum; CloudWatch alarm; Scaling policy; Target tracking; Replace unhealthy instances

**Mei:** Meet HR. Amazon EC2 Auto Scaling. Hires workers at peak, lets them go after. It's the technology behind elasticity.

**Aina:** How does HR know how many to hire?

**Mei:** You put the EC2 instances in an Auto Scaling group and give her three numbers: minimum, desired and maximum.

**Aina:** Why need a minimum? Just hire when busy lah.

**Mei:** The minimum keeps enough running to stay up, even if one fails. The maximum caps your cost.

**Aina:** Our notes' example was minimum two, maximum five or six, right?

**Mei:** Correct.

**Mei:** Now the nosy neighbour joins. CloudWatch keeps staring at one metric, here average CPU.

**Aina:** And when it stays above seventy percent...

**Mei:** ...she reports! A CloudWatch alarm fires, and a scaling policy tells HR to hire more instances.

**Aina:** And that's called scaling out.

**Aina:** Then after the rush?

**Mei:** HR lets them go. Auto Scaling removes them again, scaling in, so you stop paying for them.

**Aina:** Brutal, but cheap.

**Aina:** Setting all those alarms sounds so leceh.

**Mei:** Then use target tracking. Just say keep average CPU around fifty percent, and HR works out the rest.

**Aina:** And if a worker falls sick?

**Mei:** HR replaces unhealthy instances that fail their health checks. Automatically.

### A highly available web app

Keywords: High availability architecture; Multi-AZ deployment; No single point of failure; Automatic recovery; ELB + Auto Scaling across two AZs

**Mei:** Okay, we combine everything now. A high availability architecture. It's one of the three goals we can pick for the assignment.

**Aina:** Where does it all live?

**Mei:** One Region, across two Availability Zones.

**Aina:** Users come in from where?

**Mei:** They reach an Application Load Balancer that runs in both AZs.

**Mei:** Behind her, HR, the Auto Scaling group, keeps at least one web server in each AZ.

**Aina:** One per state. Fair.

**Mei:** The web servers use an RDS database with a Multi-AZ deployment. So a standby copy waits quietly in the second AZ.

**Aina:** Backup girlfriend waiting. Wah, drama.

**Mei:** Now imagine all of AZ a goes down. Blackout.

**Aina:** Alamak. Everything gone?

**Mei:** Nope. The load balancer sends all traffic to AZ b. RDS fails over to the standby. Auto Scaling launches a replacement web server in the healthy AZ.

**Aina:** So users notice what?

**Mei:** Maybe a short pause. But the app stays up.

**Aina:** So the secret formula is?

**Mei:** No single point of failure, at least two AZs, health checks, and automatic recovery.

**Aina:** But can we use Multi-AZ in Learner Lab?

**Mei:** No, RDS Multi-AZ isn't allowed. So ELB plus Auto Scaling across two AZs is our practical design, and we name Multi-AZ in the report.

## Chapter 10: Serverless & containers

### Server vs serverless

Keywords: Serverless; Server-based (EC2); Serverless still has servers; Event trigger; Pay only when it runs; Constant heavy load

**Mei:** Okay, chapters ten and eleven. Our lecturer's favourite story. A three-hour analysis job on EC2 is charged twenty-four hours a day.

**Aina:** No way. Why?

**Mei:** Because EC2 is the full-time worker who never goes home. Server keeps running, meter keeps running.

**Aina:** And with Lambda?

**Mei:** With Lambda and an event trigger, you pay for the three hours it runs. The other twenty-one hours cost nothing.

**Mei:** A server-based setup like EC2 is renting a whole kitchen around the clock. Rent even at three a.m. when nobody orders.

**Aina:** And I still have to clean the kitchen?

**Mei:** Yes, you manage the operating system, updates and scaling. That's why EC2 and RDS are among the most expensive services. They run all the time.

**Mei:** Serverless, like Lambda, is the freelance cook. Comes when an order comes in, cooks, leaves. You pay per dish.

**Aina:** So I pay only when it runs. What calls the cook?

**Mei:** An event. A file uploaded to S3, a request through API Gateway, a message in an SQS queue, or a schedule.

**Aina:** Okay so serverless means got no server at all.

**Mei:** Wrong! Exam point one: serverless still has servers. They exist, you just don't manage them.

**Aina:** And point two?

**Mei:** It's cost-effective for low or irregular traffic. Under constant heavy load, it can cost more than a server. Always give the reason.

### AWS Lambda

Keywords: AWS Lambda; Lambda function; Event sources; Automatic scaling; Pay per request and duration; 15-minute limit; Stateless; Cold start; LabRole for Lambda; Function as a Service

**Mei:** Full profile of our freelancer. AWS Lambda runs your code with no server for you to manage.

**Aina:** So I just give him my code?

**Mei:** You upload a Lambda function, and AWS runs it when something happens. That model is called Function as a Service.

**Aina:** What counts as something happening?

**Mei:** His event sources. A file uploaded to S3, an HTTP request through API Gateway, a message arriving in a queue...

**Aina:** ...or a timer.

**Aina:** What if a thousand events come at once? He'll faint.

**Mei:** Plot twist, he clones himself. Many copies of your function run in parallel. Automatic scaling, no HR needed.

**Aina:** How does he charge?

**Mei:** Pay per request and duration. Number of requests, plus how long the code runs.

**Aina:** And if nothing happens?

**Mei:** You pay nothing.

**Aina:** Too good. What's the catch?

**Mei:** The 15-minute limit. One run lasts at most fifteen minutes, so he only takes short tasks.

**Aina:** And he's forgetful, right?

**Mei:** Very. He's stateless. Each run starts fresh, so keep your data in S3 or DynamoDB.

**Mei:** One more. If he's been sleeping, the first run is slower while AWS wakes him up. That's a cold start.

**Aina:** And the Learner Lab tip?

**Mei:** LabRole for Lambda. Attach the existing LabRole to any function that needs other services.

### Event-driven design

Keywords: Event-driven architecture; Event; Producer; Consumer; Tightly coupled; Loosely coupled (decoupled)

**Mei:** Okay, the secret behind serverless apps: event-driven architecture. But first, the old way.

**Aina:** Which is?

**Mei:** Services call each other directly and wait for an answer.

**Aina:** So if the kitchen service is slow or down...

**Mei:** ...the order service fails too. They're tightly coupled.

**Aina:** Toxic. Can't live without each other.

**Mei:** In an event-driven design, a producer just announces that something happened. That announcement is called an event.

**Aina:** Like what?

**Mei:** Like order placed. Or for our project, water level high.

**Mei:** Then consumers subscribe and react in their own time. The producer doesn't even know who's listening.

**Aina:** Healthy relationship! Loosely coupled.

**Mei:** Yes, also called decoupled.

**Aina:** But what if one consumer is down?

**Mei:** The events wait in the queue until it's back. And adding a feature means adding a consumer, without touching the producer.

**Aina:** Like the restaurant ticket rail. Waiter hangs the order and walks off, and the kitchen, bar and cashier each take what they need.

### SQS, SNS and EventBridge

Keywords: Amazon SQS; Queue; Dead-letter queue; Amazon SNS; Topic; Publish/subscribe; Fan-out; Amazon EventBridge; Event bus; Rules and targets; EventBridge Scheduler; AWS Step Functions

**Mei:** Three messengers in Uncle AWS's mall. First, Amazon SQS, Simple Queue Service. The ticket rail.

**Aina:** So it's a queue?

**Mei:** Yes. A producer drops messages in, a consumer pulls them out and processes them.

**Aina:** Can two consumers fight over one message?

**Mei:** No, each message goes to one consumer. And the queue buffers spikes, so nothing is lost when traffic jumps.

**Aina:** And if processing keeps failing?

**Mei:** Retried, and after too many failures, it goes to the naughty corner. The dead-letter queue.

**Mei:** Second, Amazon SNS, Simple Notification Service. The group-chat auntie who forwards everything.

**Aina:** Haha, publish and subscribe!

**Mei:** Exactly. You publish one message to a topic, and she pushes a copy to every subscriber: email, SMS, a Lambda function, or an SQS queue.

**Aina:** Wait, she can forward into SQS queues also?

**Mei:** Yes. One SNS message into several SQS queues. That classic pattern is called fan-out.

**Mei:** Third, Amazon EventBridge, the event planner. It's an event bus. Events arrive from your app or AWS services.

**Aina:** And she decides who gets what?

**Mei:** With rules and targets. Rules match the events you care about and send them to targets, like Lambda, SQS or AWS Step Functions, which runs multi-step workflows.

**Aina:** Does the planner also have an alarm clock?

**Mei:** Yes, EventBridge Scheduler. Every five minutes, or eight a.m. every day.

**Aina:** Okay, give me the one-liner.

**Mei:** SQS to buffer work, SNS to notify many, EventBridge to route events and run schedules.

### API Gateway, Lambda and DynamoDB

Keywords: Amazon API Gateway; REST API; Throttling; API stages; Serverless web back end

**Mei:** Okay, the most famous serverless trio. API Gateway, Lambda and DynamoDB.

**Aina:** Our serverless web back end gang.

**Mei:** A client sends an HTTP request, say POST slash readings, to Amazon API Gateway.

**Aina:** The reception desk?

**Mei:** Yes, the front door of your REST API.

**Mei:** Reception passes it to our freelancer, a Lambda function. He checks the data and saves it into DynamoDB, the super fast drawer system.

**Aina:** And the reply?

**Mei:** The response travels back the same way.

**Aina:** And nobody patches any server?

**Mei:** Nobody. Each part scales by itself.

**Aina:** Reception only passes messages, right?

**Mei:** Oh no, she's strict. She checks who is calling, with API keys or Cognito. She limits how many requests come in. That's throttling.

**Aina:** And she validates the input too?

**Mei:** Yes. And she keeps separate API stages, like dev and prod.

### Containers

Keywords: Containerisation; Container; Container engine; Docker; Docker image; Shared host OS kernel; cgroups and namespaces; VM vs container; Amazon ECR; Amazon ECS; Amazon EKS; Kubernetes; AWS Fargate; Microservices with containers

**Mei:** Chapter twelve tea. Containers. Our tutorial did VM vs container.

**Aina:** VM is the heavy one, right?

**Mei:** Yes. A VM is hardware-level virtualisation. The hypervisor runs full guest operating systems, so each VM is gigabytes and takes a minute or more to boot.

**Mei:** Containerisation is operating-system-level virtualisation. A container carries only the app and its libraries.

**Aina:** Then where's its OS?

**Mei:** It uses a shared host OS kernel, through a container engine like Docker, with Linux cgroups and namespaces for isolation. Megabytes, starts in seconds or less.

**Aina:** So containers win everything?

**Mei:** Not isolation. VMs isolate more strongly. Containers are just lighter.

**Mei:** You build a Docker image once, and it runs the same on your laptop and in the cloud.

**Aina:** Bye bye, works-on-my-machine!

**Mei:** That's why microservices with containers is such a natural fit.

**Aina:** Where do the images live?

**Mei:** Amazon ECR, Elastic Container Registry. The warehouse for your images.

**Mei:** Amazon ECS runs and manages them. It's AWS's own container service.

**Aina:** And EKS?

**Mei:** Amazon EKS does the same job, but with Kubernetes.

**Aina:** And if I don't want to manage any servers underneath?

**Mei:** AWS Fargate. You just say how much CPU and memory each container needs.

## Chapter 11: Monitoring & extras

### CloudWatch, CloudTrail and X-Ray

Keywords: Amazon CloudWatch; Metrics; CloudWatch Logs; CloudWatch alarms; AWS CloudTrail; API call audit log; AWS X-Ray; Request tracing; Monitoring vs auditing

**Mei:** Chapter thirteen. Monitoring and troubleshooting. Meet the nosy neighbour, Amazon CloudWatch.

**Aina:** What does she spy on?

**Mei:** Metrics. CPU, request counts, Lambda errors.

**Mei:** She keeps a diary too. Everything your Lambda function prints lands in CloudWatch Logs.

**Aina:** So when something breaks, I go ask the neighbour first?

**Mei:** Yes. First place to look.

**Aina:** Does she just watch, or she does something?

**Mei:** She has CloudWatch alarms. When a metric crosses a limit, an alarm can email you through SNS, or trigger Auto Scaling.

**Aina:** So CloudWatch also records who deleted my bucket?

**Mei:** No no. That's AWS CloudTrail, the CCTV. Who did what, and when. It records the API calls made in your account, by people and by services.

**Aina:** An API call audit log.

**Mei:** And AWS X-Ray is the parcel tracking number. Request tracing.

**Aina:** Following one parcel?

**Mei:** One request through your app, like API Gateway to Lambda to DynamoDB, to find the slow parts and errors.

**Aina:** Okay quiz me. CloudWatch is auditing, right?

**Mei:** Wrong again! Monitoring vs auditing. CloudWatch is performance and health. CloudTrail is auditing and security.

**Aina:** Neighbour watches health, CCTV catches culprits. Got it.

### More security services

Keywords: Amazon Cognito; AWS Organizations; AWS Artifact; AWS Key Management Service; AWS Shield; AWS WAF; DDoS protection; Cognito vs IAM

**Mei:** More security characters. Amazon Cognito adds sign-up and sign-in to your own web and mobile apps.

**Aina:** Isn't that the guard aunty IAM's job?

**Mei:** Classic trap. Cognito vs IAM: Cognito is for your app's users. IAM is for people and services working on your AWS account.

**Aina:** Next one?

**Mei:** AWS Organizations. Manages many AWS accounts together and can restrict which services they use.

**Aina:** So it's account level, not user level. Head office over branches.

**Mei:** AWS Artifact is a portal for AWS's compliance reports and agreements.

**Aina:** So a security tool?

**Mei:** Nope, it's documents. Not a security tool.

**Mei:** AWS KMS, the AWS Key Management Service. Creates and manages encryption keys.

**Aina:** Used for what?

**Mei:** Server-side encryption. Think of a locksmith with a safe.

**Mei:** And the bouncers. AWS Shield gives DDoS protection.

**Aina:** And AWS WAF?

**Mei:** Web application firewall. Filters bad web requests before they reach CloudFront, API Gateway or a load balancer. Our tutorial said both work right at the edge.

### The Well-Architected Framework

Keywords: AWS Well-Architected Framework; Operational excellence; Security pillar; Reliability pillar; Performance efficiency; Cost optimisation; Sustainability

**Mei:** Insider info. The exam covers most of the AWS Academy Cloud Foundations course, and it ends with the AWS Well-Architected Framework.

**Aina:** What's that?

**Mei:** Uncle AWS's checklist for good designs. Six pillars.

**Aina:** Pillar one?

**Mei:** Operational excellence. Run and improve the system, with automation, monitoring and learning from failures.

**Aina:** Then the security pillar: least privilege, encryption and traceability.

**Mei:** The reliability pillar. Recover from failures, with multiple AZs, backups and automatic healing.

**Aina:** And performance efficiency?

**Mei:** Choose the right type and size, use serverless and caching. Remember, picking the wrong compute service lowers performance efficiency.

**Aina:** Cost optimisation is my favourite.

**Mei:** Avoid waste, right-size, pay as you go, switch off what you don't use.

**Aina:** And the last one, sustainability: use only what you need.

**Aina:** But why do I care for the assignment?

**Mei:** Here's the real tea. These pillars are your vocabulary for justifying each service in the report.

**Aina:** Like reliability for Multi-AZ, cost optimisation for pay-per-request.

## Chapter 12: Your assignment

### Pick one goal, justify every service

Keywords: Assignment goals; High availability goal; High scalability goal; Cost-effective goal; A-S-C memory trick; CLO1, CLO2, CLO3

**Mei:** Okay, now OUR assignment. Remember, the assignment covers CLO2 and CLO3. The final exam covers CLO1.

**Aina:** So what do we actually have to do?

**Mei:** The design must achieve one of three assignment goals, and we must justify every service we use.

**Aina:** Goal A, the high availability goal. Always on?

**Mei:** Yes. If something fails, a backup takes over. Achieved by redundancy.

**Aina:** So a load balancer and Auto Scaling across two AZs, plus a Multi-AZ database.

**Mei:** Goal S, the high scalability goal. The app grows and shrinks with the number of users.

**Aina:** And our lecturer links that to what?

**Mei:** Microservices, where each part scales on its own.

**Aina:** And goal C?

**Mei:** The cost-effective goal. Pay only for what you use.

**Aina:** Serverless! Lambda, API Gateway and DynamoDB.

**Aina:** Help, too many goals, I'll forget.

**Mei:** A-S-C memory trick. Availability equals redundancy.

**Aina:** Scalability equals microservices. Cost equals serverless.

**Mei:** And for every service, we say why we chose it and how it reaches the goal.

**Aina:** And our group splits by architecture, right? Two of us on the server-based monolith, two on event-driven serverless.

**Mei:** And you're on serverless. So let's draw both versions of our flood system.

### Flood warning, version 1: server-based

Keywords: Monolithic flood warning design; ASP.NET Core MVC on EC2; RDS in the design; S3 for photos and reports; Strengths and weaknesses of the monolith

**Mei:** Our topic: Smart Agriculture and Flood Early Warning. Let's do our teammates' version first.

**Aina:** The monolithic flood warning design?

**Mei:** Yes, the classic server-based one. One Region, across two AZs.

**Aina:** Who uses it?

**Mei:** Residents and officers use a web dashboard. River sensors send water-level readings every few minutes.

**Aina:** And everything goes through the Application Load Balancer first.

**Mei:** Then one ASP.NET Core MVC app on EC2 does everything. Receives readings, shows the dashboard, checks the warning level, sends alerts.

**Aina:** One worker doing all the jobs? Kesian.

**Mei:** Well, it runs in an Auto Scaling group, one copy in each AZ.

**Aina:** Where do the readings go?

**Mei:** RDS is in the design for that, with a Multi-AZ standby in the real world.

**Aina:** And S3 for photos and reports, the hoarder keeps the daily reports.

**Mei:** Let's be fair to our teammates. Strengths and weaknesses of the monolith. Strengths first.

**Aina:** Familiar, one project to build and debug, and it maps directly to the high availability goal.

**Aina:** And the weaknesses?

**Mei:** The servers run and cost money even at three a.m. when nothing happens. And you patch the operating system.

**Aina:** Plus the whole app scales as one block, even if only alert sending is busy.

### Flood warning, version 2: event-driven serverless

Keywords: Serverless flood warning design; IoT sensors to API Gateway; Ingest Lambda; DynamoDB stream trigger; SNS flood alerts; EventBridge daily report; S3 + CloudFront dashboard; AWS IoT Core

**Mei:** Now OUR side. The serverless flood warning design. Event-driven. No EC2 at all.

**Aina:** Wait, seriously? No full-time worker?

**Mei:** Only freelancers.

**Aina:** So how does a reading get in?

**Mei:** Our IoT sensors send each reading to API Gateway. A small ingest Lambda checks it and saves it to a DynamoDB table called Readings.

**Aina:** Why not AWS IoT Core?

**Mei:** In a full IoT deployment, sensors could connect through AWS IoT Core instead. API Gateway keeps it simple for us.

**Aina:** Then who checks if the river is too high?

**Mei:** Here's the clever part. Every new reading appears on the DynamoDB stream, and that stream is the trigger for a second Lambda.

**Aina:** Which compares the water level with the warning limit.

**Aina:** And if it's too high?

**Mei:** That Lambda publishes one message to an SNS topic. And the group-chat auntie fans it out to every subscriber by email or SMS.

**Aina:** So our flood alerts go out through SNS. Love it.

**Aina:** What about the daily report?

**Mei:** Every morning, the event planner's alarm clock, an EventBridge schedule, runs a report Lambda.

**Aina:** And it writes a daily summary into S3.

**Aina:** And where do officers look at the levels?

**Mei:** The dashboard is a static site in S3 behind CloudFront, calling API Gateway to read the latest levels.

**Mei:** Each piece scales on its own, and we pay only when events happen. All these services are on the Learner Lab's allowed list.

**Aina:** Okay but any trap for our demo?

**Mei:** SMS may be restricted in the sandbox, so demo alerts by email. And attach LabRole to every function.

### Monolith or serverless?

Keywords: Monolith vs serverless comparison; Justifying service choices

**Mei:** Now the monolith vs serverless comparison. Our report and our five-minute Q and A will lean on this.

**Aina:** Start with money.

**Mei:** When idle, the server version pays for EC2 and RDS all the time. Serverless costs almost nothing when no readings arrive.

**Aina:** And scaling?

**Mei:** The monolith scales as one block through Auto Scaling. Serverless scales each function separately.

**Aina:** And the server version means patching the OS on EC2, while AWS manages Lambda's servers.

**Aina:** So serverless wins everything lah.

**Mei:** Not so fast. The monolith handles long tasks. Lambda stops at fifteen minutes and has cold starts.

**Aina:** And debugging?

**Mei:** One project is easy to run locally. Many small pieces need CloudWatch and X-Ray to trace.

**Aina:** So which goal fits which?

**Mei:** The server version fits the high availability goal. The serverless version fits the cost-effective goal.

**Aina:** And when justifying service choices, we tie every service to its reason, using the six pillars as our vocabulary.

### The whole ladder

Keywords: Recap

**Mei:** And that's all the tea. Quick recap: AWS from the very first idea down to a real design, with every keyword from our materials.

**Aina:** The whole ladder in one picture. Wah, we really climbed.

**Aina:** So what now?

**Mei:** Below the player, the keyword index jumps to any term, and the Check yourself questions are in DDAC exam style.

**Aina:** Answer out loud before opening each one. Good luck with DDAC!

