# Agents to show in pairrun's runs: 40, with two events each. The same every time.
user = User.find_by!(username: "admin")
now = Time.zone.local(2026, 1, 1)
40.times do |i|
  name = format("Pairrun agent %02d", i + 1)
  agent = Agents::ManualEventAgent.create!(user: user, name: name, options: { "payload" => "{}" }, created_at: now + i.minutes)
  2.times { |n| agent.events.create!(user: user, payload: { "number" => n }) }
end
