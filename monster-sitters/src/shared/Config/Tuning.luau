--!strict
--[[
	All gameplay tuning in one place. Balance rationale and simulated pacing:
	docs/ECONOMY.md (generated with tools/simulate_economy.luau).
]]

local Tuning = {
	Version = "0.1.0",

	Shift = {
		FirstIntermissionSeconds = 12,
		IntermissionSeconds = 25,
		ShiftSeconds = 180,
		ShiftsPerDay = 5,
		ArrivalSpacingSeconds = 2.5,
		LeavingSeconds = 2,
	},

	Population = {
		Base = 0,
		PerPlayer = 2, -- babies per sitter on shift 1
		PerShiftInDay = 0.5, -- extra babies per sitter for each later shift in the day
		Min = 2,
		Max = 20,
	},

	Baby = {
		StartHappiness = 60,
		FulfilHappiness = 12,
		FastBonusHappiness = 8, -- when delivered in the first half of patience
		WaitDrainPerSecond = 0.9, -- happiness lost per second while a request is open
		TantrumHappinessPenalty = 30,
		TantrumEndPenalty = 10, -- if the tantrum runs out without being soothed
		StompInterval = 2,
		SleepSeconds = 12,
		PlaySeconds = 4,
		FirstRequestDelayMin = 3,
		FirstRequestDelayMax = 6,
		PatienceShiftDecay = 0.04, -- patience shrinks 4% per shift in the day
		PatienceMinFactor = 0.75,
		WanderPauseMin = 3,
		WanderPauseMax = 7,
	},

	Stars = { Three = 80, Two = 60, One = 40 },

	Rewards = {
		DeliverCoins = 4,
		FastBonusMax = 0.5, -- up to +50% for an instant delivery
		SootheCoins = 2,
		ShiftBaseCoins = 10,
		ShiftPerStarCoins = 8,
		DayCompleteCoinsPerStar = 6,
		DeliverXP = 10,
		SootheXP = 5,
		ShiftPerStarXP = 20,
		MinTasksForFullPayout = 2,
		BondPerDelivery = 1,
	},

	Rarity = {
		ShinyChance = 0.02,
		GlimmerChance = 0.04,
		GlimmerFromShift = 4,
		FeaturedWeightMultiplier = 2,
		FeaturedBondMultiplier = 2,
		ShinyBondMultiplier = 3,
	},

	Journal = {
		BondThresholds = { 5, 15, 35, 70, 120 },
		CoinBonusPerLevel = 0.04,
	},

	Social = {
		FriendBonusPerFriend = 0.10,
		FriendBonusMax = 0.30,
		PartyTreatsBonus = 0.5,
		PartyTreatsSeconds = 180,
	},

	Daily = {
		Rewards = { 50, 75, 100, 125, 150, 175, 250 },
	},

	Interaction = {
		SootheHoldSeconds = 1.2,
		MaxInteractDistance = 14, -- server-side check on top of the prompt's own distance
		PromptDistance = 10,
		MinSecondsBetweenSoothes = 0.6,
	},

	Movement = {
		BaseWalkSpeed = 16,
		SpeedTolerance = 1.4, -- multiplier over expected speed before a strike
		DistanceSlack = 6, -- studs of free slack per sample
		SampleSeconds = 0.5,
		StrikesToCorrect = 3,
		TeleportFactor = 4, -- one sample this many times over the allowance is corrected at once
		StrikeWindowSeconds = 10,
		KnockbackGraceSeconds = 2,
	},

	Data = {
		DataStoreName = "MonsterSitters_PlayerData_v1",
		KeyPrefix = "u_",
		AutosaveSeconds = 60,
		HeartbeatSaveSeconds = 300,
		LockTimeoutSeconds = 1800,
		LoadRetries = 5,
		LoadRetryWaitSeconds = 4,
		SyncDebounceSeconds = 0.2,
		MaxReceiptLedger = 100,
	},

	RateLimits = {
		-- capacity (burst), refill per second
		BuyUpgrade = { 6, 2 },
		ClaimDaily = { 3, 0.5 },
		RequestPurchase = { 3, 0.5 },
		UpdateSettings = { 6, 2 },
		DropItems = { 6, 3 },
		Default = { 10, 5 },
	},
}

return Tuning
