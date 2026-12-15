--!strict
--[[
	Per-player runtime state that is not persisted:
	  * held items (server-authoritative; shown as a badge over the head and as
	    a "Held" attribute the owning client reads for its HUD)
	  * friends currently in the server (for the co-play coin bonus)
	  * walk speed applied from upgrades on every spawn
	  * leaderstats
]]

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Shared = ReplicatedStorage.Shared
local Items = require(Shared.Config.Items)
local Economy = require(Shared.Logic.Economy)

local PlayerService = {}

local held: { [Player]: { string } } = {}
local friends: { [Player]: { [number]: boolean } } = {}
local DataService: any

local function badgeText(list: { string }): string
	local parts = {}
	for _, itemId in list do
		table.insert(parts, Items.byId[itemId].icon)
	end
	return table.concat(parts, " ")
end

local function refreshHeld(player: Player)
	local list = held[player] or {}
	player:SetAttribute("Held", table.concat(list, ","))
	local character = player.Character
	local head = character and character:FindFirstChild("Head")
	if not head then
		return
	end
	local badge = head:FindFirstChild("HeldBadge") :: BillboardGui?
	if not badge then
		local gui = Instance.new("BillboardGui")
		gui.Name = "HeldBadge"
		gui.Size = UDim2.fromOffset(90, 44)
		gui.StudsOffset = Vector3.new(0, 3.2, 0)
		gui.MaxDistance = 80
		gui.LightInfluence = 0
		local text = Instance.new("TextLabel")
		text.Name = "Text"
		text.Size = UDim2.fromScale(1, 1)
		text.BackgroundTransparency = 1
		text.TextScaled = true
		text.Font = Enum.Font.FredokaOne
		text.Parent = gui
		gui.Parent = head
		badge = gui
	end
	local badgeGui = badge :: BillboardGui
	local textLabel = badgeGui:FindFirstChild("Text") :: TextLabel
	textLabel.Text = badgeText(list)
	badgeGui.Enabled = #list > 0
end

function PlayerService.capacity(player: Player): number
	local data = DataService.getData(player)
	return Economy.carryCapacity(if data then data.upgrades.BigPockets else 0)
end

function PlayerService.getHeld(player: Player): { string }
	return table.clone(held[player] or {})
end

-- Adds an item; if hands are full the oldest item is swapped out.
-- Returns the item that was dropped to make room (if any).
function PlayerService.giveItem(player: Player, itemId: string): string?
	local list = held[player]
	if not list then
		list = {}
		held[player] = list
	end
	local dropped: string? = nil
	if #list >= PlayerService.capacity(player) then
		dropped = table.remove(list, 1)
	end
	table.insert(list, itemId)
	refreshHeld(player)
	return dropped
end

-- Removes one matching item. Returns true if the player was holding it.
function PlayerService.takeItem(player: Player, itemId: string): boolean
	local list = held[player]
	if not list then
		return false
	end
	local index = table.find(list, itemId)
	if not index then
		return false
	end
	table.remove(list, index)
	refreshHeld(player)
	return true
end

function PlayerService.clearItems(player: Player)
	held[player] = {}
	refreshHeld(player)
end

function PlayerService.clearAllItems()
	for _, player in Players:GetPlayers() do
		PlayerService.clearItems(player)
	end
end

function PlayerService.friendCount(player: Player): number
	local set = friends[player]
	if not set then
		return 0
	end
	local n = 0
	for _, other in Players:GetPlayers() do
		if other ~= player and set[other.UserId] then
			n += 1
		end
	end
	return n
end

function PlayerService.rootPart(player: Player): BasePart?
	local character = player.Character
	if not character then
		return nil
	end
	local humanoid = character:FindFirstChildOfClass("Humanoid")
	if not humanoid or humanoid.Health <= 0 then
		return nil
	end
	return character:FindFirstChild("HumanoidRootPart") :: BasePart?
end

function PlayerService.applyStats(player: Player)
	local data = DataService.getData(player)
	local character = player.Character
	local humanoid = character and character:FindFirstChildOfClass("Humanoid")
	if data and humanoid then
		humanoid.WalkSpeed = Economy.walkSpeed(data.upgrades.Sneakers)
	end
	local stats = player:FindFirstChild("leaderstats")
	if data and stats then
		local rank = Economy.rankFromXP(data.xp)
		local rankValue = stats:FindFirstChild("🏅 Rank") :: IntValue
		local starsValue = stats:FindFirstChild("⭐ Stars") :: IntValue
		rankValue.Value = rank
		starsValue.Value = data.stats.starsEarned
	end
end

function PlayerService.walkSpeed(player: Player): number
	local data = DataService.getData(player)
	return Economy.walkSpeed(if data then data.upgrades.Sneakers else 0)
end

local function setupLeaderstats(player: Player)
	local stats = Instance.new("Folder")
	stats.Name = "leaderstats"
	local stars = Instance.new("IntValue")
	stars.Name = "⭐ Stars"
	stars.Parent = stats
	local rank = Instance.new("IntValue")
	rank.Name = "🏅 Rank"
	rank.Value = 1
	rank.Parent = stats
	stats.Parent = player
end

local function cacheFriends(player: Player)
	local set: { [number]: boolean } = {}
	friends[player] = set
	for _, other in Players:GetPlayers() do
		if other ~= player then
			local ok, isFriend = pcall(function()
				return player:IsFriendsWith(other.UserId)
			end)
			if ok and isFriend then
				set[other.UserId] = true
				local otherSet = friends[other]
				if otherSet then
					otherSet[player.UserId] = true
				end
			end
		end
	end
end

function PlayerService.init(services: { [string]: any })
	DataService = services.DataService
end

function PlayerService.start()
	local function onPlayer(player: Player)
		held[player] = {}
		setupLeaderstats(player)
		task.spawn(cacheFriends, player)
		player.CharacterAdded:Connect(function()
			held[player] = {}
			task.defer(function()
				refreshHeld(player)
				PlayerService.applyStats(player)
			end)
		end)
	end
	Players.PlayerAdded:Connect(onPlayer)
	for _, player in Players:GetPlayers() do
		onPlayer(player)
	end
	Players.PlayerRemoving:Connect(function(player)
		held[player] = nil
		friends[player] = nil
	end)
	DataService.Loaded:Connect(function(player: Player)
		PlayerService.applyStats(player)
	end)
end

return PlayerService
