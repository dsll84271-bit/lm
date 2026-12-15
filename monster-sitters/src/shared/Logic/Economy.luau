--!strict
--[[
	Pure economy maths. The server is the only caller that grants rewards; the
	client uses these functions only to *display* prices and effects.
]]

local Config = script.Parent.Parent.Config
local Upgrades = require(Config.Upgrades)
local Tuning = require(Config.Tuning)

local Economy = {}

function Economy.upgradeCost(upgradeId: string, currentLevel: number): number?
	local def = Upgrades.byId[upgradeId]
	if not def then
		return nil
	end
	if currentLevel >= def.maxLevel then
		return nil
	end
	return math.floor(def.baseCost * def.growth ^ currentLevel + 0.5)
end

function Economy.walkSpeed(sneakersLevel: number): number
	return Tuning.Movement.BaseWalkSpeed + sneakersLevel
end

function Economy.holdMultiplier(gentleHandsLevel: number): number
	return math.max(0.5, 1 - 0.08 * gentleHandsLevel)
end

-- Seconds removed from a tantrum by one soothe.
function Economy.soothePower(lullabyLevel: number): number
	return 4 + lullabyLevel
end

function Economy.charmMultiplier(charmLevel: number): number
	return 1 + 0.1 * charmLevel
end

function Economy.carryCapacity(bigPocketsLevel: number): number
	return 1 + math.clamp(bigPocketsLevel, 0, 1)
end

export type MultiplierInput = {
	charmLevel: number,
	friendCount: number,
	partyActive: boolean,
	journalLevel: number?,
}

function Economy.friendBonus(friendCount: number): number
	return math.min(
		Tuning.Social.FriendBonusMax,
		math.max(0, friendCount) * Tuning.Social.FriendBonusPerFriend
	)
end

function Economy.coinMultiplier(input: MultiplierInput): number
	local friend = Economy.friendBonus(input.friendCount)
	local party = if input.partyActive then Tuning.Social.PartyTreatsBonus else 0
	local journal = (input.journalLevel or 0) * Tuning.Journal.CoinBonusPerLevel
	return Economy.charmMultiplier(input.charmLevel) * (1 + friend + party + journal)
end

-- remainingFraction: share of patience left when delivered (1 = instant).
function Economy.deliveryCoins(remainingFraction: number, multiplier: number): number
	local f = math.clamp(remainingFraction, 0, 1)
	local base = Tuning.Rewards.DeliverCoins * (1 + Tuning.Rewards.FastBonusMax * f)
	return math.max(1, math.floor(base * multiplier + 0.5))
end

function Economy.sootheCoins(multiplier: number): number
	return math.max(1, math.floor(Tuning.Rewards.SootheCoins * multiplier + 0.5))
end

function Economy.starsFor(averageHappiness: number): number
	local s = Tuning.Stars
	if averageHappiness >= s.Three then
		return 3
	elseif averageHappiness >= s.Two then
		return 2
	elseif averageHappiness >= s.One then
		return 1
	end
	return 0
end

function Economy.participation(tasks: number): number
	if tasks >= Tuning.Rewards.MinTasksForFullPayout then
		return 1
	elseif tasks >= 1 then
		return 0.5
	end
	return 0
end

function Economy.shiftPayout(stars: number, tasks: number, multiplier: number): number
	local r = Tuning.Rewards
	local raw = (r.ShiftBaseCoins + r.ShiftPerStarCoins * stars) * Economy.participation(tasks) * multiplier
	return math.floor(raw + 0.5)
end

function Economy.dayBonus(totalStarsInDay: number, multiplier: number): number
	return math.floor(Tuning.Rewards.DayCompleteCoinsPerStar * totalStarsInDay * multiplier + 0.5)
end

function Economy.shiftXP(stars: number, tasks: number): number
	return math.floor(Tuning.Rewards.ShiftPerStarXP * stars * Economy.participation(tasks) + 0.5)
end

-- XP needed to advance from `rank` to `rank + 1`.
function Economy.xpForRank(rank: number): number
	return math.floor(100 * rank ^ 1.5 + 0.5)
end

-- Returns rank (starting at 1), XP into the current rank, XP needed for the next.
function Economy.rankFromXP(xp: number): (number, number, number)
	local rank = 1
	local remaining = math.max(0, xp)
	while true do
		local need = Economy.xpForRank(rank)
		if remaining < need or rank >= 999 then
			return rank, remaining, need
		end
		remaining -= need
		rank += 1
	end
end

return Economy
