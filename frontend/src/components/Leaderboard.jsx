import { Table, Container, Title, Card, Text } from '@mantine/core';

function getRankColor(rank) {
  if (rank === 1) return 'gold';
  if (rank === 2) return 'silver';
  if (rank === 3) return '#cd7f32'; // bronze
  return 'inherit';
}

function Leaderboard({ data }) {
  if (!data || data.length === 0) {
    return <Text>No data available</Text>;
  }

  return (
    <Container size="lg" mt="xl">
      <Card shadow="md" radius="md" p="lg" withBorder>
        <Title order={3} mb="md">
          🏆 Leaderboard
        </Title>

        <Table striped highlightOnHover withBorder withColumnBorders>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Rank</Table.Th>
              <Table.Th>Name</Table.Th>
              <Table.Th>Experience</Table.Th>
              <Table.Th>Skills</Table.Th>
              <Table.Th>Total Score</Table.Th>
            </Table.Tr>
          </Table.Thead>

          <Table.Tbody>
            {data.map((c) => (
              <Table.Tr key={c.id}>
                <Table.Td style={{ color: getRankColor(c.rank_position), fontWeight: 600 }}>
                  {c.rank_position}
                </Table.Td>
                <Table.Td>{c.name}</Table.Td>
                <Table.Td>{c.experience_years} yrs</Table.Td>
                <Table.Td>{c.skills}</Table.Td>
                <Table.Td>{c.total_score}</Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Card>
    </Container>
  );
}

export default Leaderboard;
